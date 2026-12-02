import * as p from "@clack/prompts"
import { join } from "node:path"
import { ROOT, fail, run } from "./cli"
import { parseDatabaseUrl, requireOwnApi, requireSslmode } from "./local-services"

const PROJECT = "koi-production"
const COMPOSE_FILES = ["compose.apps.yaml", "compose.production.yaml"]
const IMAGE = "koi-store:production"
const URL_SHAPE = "postgres://USER@postgres:5432/koi-store?sslmode=disable"
/** Plan Subdomains: Caddy fronts these over `web` through the koi-api/koi-storefront/koi-admin aliases. */
const URLS = ["https://koi.sunar.dev", "https://koi-backoffice.sunar.dev", "https://api.koi.sunar.dev"]

/** The pre-cutover production project (US-120). Stopped since the cutover; its containers may still exist. */
const OLD_PROJECT = "koi-prod"

/**
 * Production Postgres on koi-store_pg_data: koi-production's since the cutover.
 * koi-prod's stays listed so a restarted old stack is still found, and so two
 * running at once are caught. A one-off container joins `network` to reach it
 * as `postgres`, the host in DATABASE_URL.
 */
export type ProductionPostgres = { container: string; network: string }
const POSTGRES: ProductionPostgres[] = [
  { container: "koi-prod-postgres-1", network: "koi-prod_default" },
  { container: "koi-production-postgres-1", network: "koi-production_default" },
]

/** What packages/api/medusa-config.ts reads; `medusa db:migrate` loads that config. */
const MIGRATE_ENV = [
  "DATABASE_URL",
  "STORE_CORS",
  "ADMIN_CORS",
  "VENDOR_CORS",
  "AUTH_CORS",
  "JWT_SECRET",
  "COOKIE_SECRET",
  "FILE_BACKEND_URL",
  "SMTP_HOST",
  "SMTP_PORT",
  "SMTP_SECURE",
  "SMTP_USER",
  "SMTP_PASS",
  "SMTP_FROM",
]

/**
 * DATABASE_URL must carry ?sslmode=disable (plan R18): Medusa turns TLS on for
 * any host but localhost, production Postgres has none, and the API then hangs
 * on connect. Checked, never rewritten: the value is the owner's. Returns the
 * user and database compose.production.yaml gives Postgres. Never prints the URL.
 */
export function requireDatabaseUrl(values: Record<string, string>): Record<string, string> {
  const { url, user, database } = parseDatabaseUrl(values, "production", URL_SHAPE, false)
  requireSslmode(url, "production", URL_SHAPE)
  return { POSTGRES_USER: user, POSTGRES_DB: database }
}

async function runningContainers(filters: string[] = []): Promise<string[]> {
  const result = await Bun.$`docker ps ${filters} --format ${"{{.Names}}"}`.quiet().nothrow()
  if (result.exitCode !== 0) fail(`docker ps failed: ${result.stderr.toString().trim() || `exit ${result.exitCode}`}`)
  return result.text().split("\n").filter(Boolean)
}

/**
 * koi-prod and koi-production must never run together: both mount
 * koi-store_pg_data (two Postgres servers on one data directory corrupt it) and
 * both claim the koi-api/koi-storefront/koi-admin aliases. This script never
 * stops koi-prod; the owner stopped it at the cutover and removes it.
 */
async function assertOldStackStopped(): Promise<void> {
  const running = await runningContainers(["--filter", `label=com.docker.compose.project=${OLD_PROJECT}`])
  if (running.length === 0) return
  fail(
    `${OLD_PROJECT} still runs (${running.join(", ")}), and it shares koi-store_pg_data and the web aliases ` +
      `with production. deploy --production never stops it: stopping it is the owner's cutover step (US-120). ` +
      `Nothing was built or started.`,
  )
}

/** Before deploy --production builds anything. */
export async function preflight(values: Record<string, string>): Promise<void> {
  requireDatabaseUrl(values)
  requireOwnApi(values, "production", "koi-api")
  await assertOldStackStopped()
}

function composeArgs(): string[] {
  const files = COMPOSE_FILES.flatMap((file) => ["-f", join(ROOT, file)])
  return ["docker", "compose", "-p", PROJECT, ...files, "--env-file", "/dev/null"]
}

/** Starts every production service and waits until its healthcheck passes. */
export function up(values: Record<string, string>): Promise<number> {
  p.log.step(`Starting production (compose project ${PROJECT})`)
  const env = { ...process.env, ...values, ...requireDatabaseUrl(values), KOI_ENV: "production" }
  return run([...composeArgs(), "up", "--detach", "--wait"], env)
}

export function printUrls(): void {
  p.log.success(`Production is healthy:\n  ${URLS.join("\n  ")}`)
}

/** Fails before the backup when migrate has no image to run. */
export async function requireImage(): Promise<void> {
  const inspect = await Bun.$`docker image inspect ${IMAGE}`.quiet().nothrow()
  if (inspect.exitCode !== 0) fail(`${IMAGE} not found. Build it first: bun run koi build --production --docker`)
}

/** The production Postgres that runs now (koi-production's; koi-prod's only if the old stack was restarted). */
export async function runningPostgres(): Promise<ProductionPostgres> {
  const names = new Set(await runningContainers())
  const running = POSTGRES.filter(({ container }) => names.has(container))
  const all = POSTGRES.map(({ container }) => container).join(" and ")
  if (running.length === 1) return running[0]!
  if (running.length === 0) {
    fail(`No production Postgres runs (looked for ${all}). Start production first; nothing was changed.`)
  }
  fail(`${all} both run on koi-store_pg_data. Stop the one that should not be live now (docker stop -t 60 <name>).`)
}

/**
 * `medusa db:migrate` in a throwaway koi-store:production container on the
 * running Postgres's network. Plain `docker run`, not `compose run`, so it works
 * on whichever production network runs and never starts a second Postgres on
 * koi-store_pg_data. Values reach docker through its env, never argv.
 */
export function migrateInOneOff(values: Record<string, string>, { network }: ProductionPostgres): Promise<number> {
  const passed = Object.fromEntries(MIGRATE_ENV.map((name) => [name, values[name]]))
  const envFlags = MIGRATE_ENV.flatMap((name) => ["-e", name])
  p.log.step(`Running medusa db:migrate from ${IMAGE} on ${network}`)
  return run(
    ["docker", "run", "--rm", "--pull", "never", "--network", network, "-e", "NODE_ENV=production", ...envFlags, IMAGE,
      "bun", "x", "medusa", "db:migrate"],
    { ...process.env, ...passed },
  )
}
