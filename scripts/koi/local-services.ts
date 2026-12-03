import * as p from "@clack/prompts"
import { join } from "node:path"
import { ROOT, fail, run } from "./cli"
import type { Environment } from "./matrix"

const COMPOSE_FILE = join(ROOT, "compose.local.yaml")
const URL_SHAPE = "postgres://USER:PASSWORD@127.0.0.1:5433/DATABASE"
const STAGING_URL_SHAPE = "postgres://USER:PASSWORD@postgres:5432/DATABASE"

/**
 * DATABASE_URL split into the values Postgres creates itself from, so the URL
 * stays the one home for user, password and database (plan R10). Errors never
 * print the URL: it holds the password.
 */
type DatabaseParts = { url: URL; user: string; password: string; database: string }

/** `needsPassword: false` for production, whose existing cluster trusts its own network (compose.production.yaml). */
export function parseDatabaseUrl(
  values: Record<string, string>,
  env: Environment,
  urlShape: string,
  needsPassword = true,
): DatabaseParts {
  const file = `.env.${env}`
  const setUrl = `Set it with: bun run koi env:edit --${env} set DATABASE_URL`
  if (!values.DATABASE_URL) fail(`DATABASE_URL is empty in ${file}; Postgres is created from it (${urlShape}). ${setUrl}`)
  let url: URL
  try {
    url = new URL(values.DATABASE_URL)
  } catch {
    fail(`DATABASE_URL in ${file} is not a URL. Expected ${urlShape}. ${setUrl}`)
  }
  const user = decodeURIComponent(url.username)
  const password = decodeURIComponent(url.password)
  const database = decodeURIComponent(url.pathname.slice(1))
  const missing = [!user && "user", needsPassword && !password && "password", !database && "database name"].filter(Boolean)
  if (missing.length > 0) fail(`DATABASE_URL in ${file} has no ${missing.join(", ")}. Expected ${urlShape}. ${setUrl}`)
  return { url, user, password, database }
}

/**
 * Plan R18: Medusa enables TLS for any host but localhost unless the URL says
 * sslmode=disable, and neither staging nor production Postgres has TLS, so the
 * API would hang on connect. Checked, never rewritten: the value is the owner's.
 */
export function requireSslmode(url: URL, env: Environment, urlShape: string): void {
  if (url.searchParams.get("sslmode") === "disable") return
  fail(
    `DATABASE_URL in .env.${env} has no sslmode=disable (plan R18). Medusa would try TLS against ` +
      `${env} Postgres, which has none, and hang. Add ?sslmode=disable to the end (${urlShape}): ` +
      `bun run koi env:edit --${env} set DATABASE_URL`,
  )
}

/**
 * Plan R19: every stack shares the external `web` network, so only the
 * environment-unique alias keeps server-side admin calls in this stack. A bare
 * `api`, another environment's alias or localhost reaches the wrong API.
 */
export function requireOwnApi(values: Record<string, string>, env: Environment, host: string): void {
  let actual = ""
  try {
    actual = new URL(values.BACKEND_INTERNAL_URL ?? "").hostname
  } catch {
    // An unparsable value fails the same way below.
  }
  if (actual === host) return
  fail(
    `BACKEND_INTERNAL_URL in .env.${env} resolves to ${actual ? `host "${actual}"` : "no host (empty or not a URL)"}. ` +
      `Expected http://${host}:9000, the ${env} alias; other hosts reach another stack. ` +
      `Set it with: bun run koi env:edit --${env} set BACKEND_INTERNAL_URL http://${host}:9000`,
  )
}

/**
 * Local Postgres is created from DATABASE_URL, so the password lives in one
 * value only (plan R10). The port must be the one compose publishes, so local
 * never reaches another database by mistake (AC4).
 */
export function postgresEnv(values: Record<string, string>): Record<string, string> {
  const { url, user, password, database } = parseDatabaseUrl(values, "local", URL_SHAPE)

  const hostPort = values.POSTGRES_HOST_PORT
  if (url.port !== hostPort) {
    fail(
      `DATABASE_URL in .env.local uses port ${url.port || "5432 (default)"}, but local Postgres listens on ` +
        `POSTGRES_HOST_PORT=${hostPort || "(empty)"}. Make them match (plan Ports: 5433).`,
    )
  }
  return { POSTGRES_USER: user, POSTGRES_PASSWORD: password, POSTGRES_DB: database }
}

/** Staging Postgres (compose.staging.yaml) is created from the same DATABASE_URL the API reaches it by. */
export function stagingPostgresEnv(values: Record<string, string>): Record<string, string> {
  const { user, password, database } = parseDatabaseUrl(values, "staging", STAGING_URL_SHAPE)
  return { POSTGRES_USER: user, POSTGRES_PASSWORD: password, POSTGRES_DB: database }
}

/**
 * DATABASE_URL as the app containers reach local Postgres (US-116): compose
 * service `postgres` on its in-network port, same user, password and database.
 */
export function containerDatabaseUrl(values: Record<string, string>): string {
  postgresEnv(values) // same checks: the URL parses and names a user, password and database
  const url = new URL(values.DATABASE_URL!)
  url.hostname = "postgres"
  url.port = "5432"
  url.searchParams.set("sslmode", "disable") // R18: in-network Postgres has no TLS.
  return url.toString()
}

/** With SMTP_PORT empty the API falls back to 1025, which is not local Mailpit. */
function warnMailPort(values: Record<string, string>): void {
  if (!values.SMTP_HOST || values.SMTP_PORT === values.MAILPIT_SMTP_HOST_PORT) return
  p.log.warn(
    `SMTP_PORT is ${values.SMTP_PORT || "empty (the API then uses 1025)"}, but local Mailpit listens on ` +
      `MAILPIT_SMTP_HOST_PORT=${values.MAILPIT_SMTP_HOST_PORT || "(empty)"}, so mail will not reach it. ` +
      `Set SMTP_PORT to match: bun run koi env:edit --local set SMTP_PORT`,
  )
}

/**
 * Starts compose project koi-local (Postgres, Redis, Mailpit) and waits until
 * the healthchecked services are ready. Compose reads its ${VAR} values from
 * the decrypted env passed here, never from an env file on disk
 * (`--env-file /dev/null` turns off its .env lookup).
 */
export async function startLocalServices(values: Record<string, string>): Promise<void> {
  const env = { ...process.env, ...values, ...postgresEnv(values) }
  warnMailPort(values)
  p.log.step("Starting local Postgres, Redis and Mailpit (compose project koi-local)")
  const code = await run(["docker", "compose", "-f", COMPOSE_FILE, "--env-file", "/dev/null", "up", "--detach", "--wait"], env)
  if (code !== 0) {
    fail(
      `Local Postgres, Redis or Mailpit did not start (docker compose exited ${code}). See the output above, ` +
        `and the containers' logs with: docker compose -p koi-local logs`,
    )
  }
}
