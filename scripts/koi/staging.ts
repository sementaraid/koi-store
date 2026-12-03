import * as p from "@clack/prompts"
import { join } from "node:path"
import { ROOT, run } from "./cli"
import { parseDatabaseUrl, requireOwnApi, requireSslmode, stagingPostgresEnv } from "./local-services"

const PROJECT = "koi-staging"
const COMPOSE_FILES = ["compose.apps.yaml", "compose.staging.yaml"]
/** Plan R18: staging Postgres has no TLS. Plan R19: the unique alias on `web`. */
const URL_SHAPE = "postgres://USER:PASSWORD@postgres:5432/DATABASE?sslmode=disable"
const API_HOST = "koi-staging-api"
/** Plan Subdomains (env-tooling-Q4): Caddy fronts these over the `web` network. */
const URLS = [
  "https://koi-staging.sunar.dev",
  "https://koi-backoffice-staging.sunar.dev",
  "https://api-koi-staging.sunar.dev",
]

function composeArgs(): string[] {
  const files = COMPOSE_FILES.flatMap((file) => ["-f", join(ROOT, file)])
  return ["docker", "compose", "-p", PROJECT, ...files, "--env-file", "/dev/null"]
}

/**
 * The decrypted .env.staging plus the Postgres credentials Postgres is created
 * with, read from the same DATABASE_URL (plan R10). `--env-file /dev/null`
 * turns off compose's own .env lookup, so only these values reach it.
 */
function composeEnv(values: Record<string, string>): Record<string, string | undefined> {
  return { ...process.env, ...values, ...stagingPostgresEnv(values), KOI_ENV: "staging" }
}

/**
 * Mirrors production's preflight (R18, R19) before staging builds anything or
 * runs a one-off container: a URL without sslmode hangs on connect, and a
 * non-unique BACKEND_INTERNAL_URL reaches another stack over the shared `web` network.
 */
export function preflight(values: Record<string, string>): void {
  const { url } = parseDatabaseUrl(values, "staging", URL_SHAPE)
  requireSslmode(url, "staging", URL_SHAPE)
  requireOwnApi(values, "staging", API_HOST)
}

/** Starts every staging service and waits until its healthcheck passes. */
export async function up(values: Record<string, string>): Promise<number> {
  p.log.step(`Starting staging (compose project ${PROJECT})`)
  return run([...composeArgs(), "up", "--detach", "--wait"], composeEnv(values))
}

/** Stops the app containers, leaving Postgres up, so db:copy can restore in peace (US-118). */
export function stopApps(values: Record<string, string>): Promise<number> {
  return run([...composeArgs(), "stop", "api", "storefront", "admin"], composeEnv(values))
}

/**
 * Runs one command in a throwaway api container on the staging network, so
 * `postgres` resolves and the database is never published (plan R13). Without
 * `--no-deps`, compose starts the api service's dependencies first: staging
 * Postgres, which migrate and seed need before the first deploy can succeed.
 */
export function runInApi(
  values: Record<string, string>,
  command: string[],
  extraEnv: Record<string, string | undefined> = {},
): Promise<number> {
  preflight(values)
  const envArgs = Object.entries(extraEnv).flatMap(([key, value]) => ["-e", `${key}=${value ?? ""}`])
  return run([...composeArgs(), "run", "--rm", ...envArgs, "api", ...command], composeEnv(values))
}

export function printUrls(): void {
  p.log.success(`Staging is healthy:\n  ${URLS.join("\n  ")}`)
}
