import * as p from "@clack/prompts"
import { join } from "node:path"
import { ROOT, run } from "./cli"
import { parseDatabaseUrl, requireOwnApi, requireSslmode, stagingPostgresEnv } from "./local-services"

const PROJECT = "koi-staging"
const COMPOSE_FILES = ["compose.apps.yaml", "compose.staging.yaml"]
const URL_SHAPE = "postgres://USER:PASSWORD@postgres:5432/DATABASE?sslmode=disable"
const API_HOST = "koi-staging-api"
const URLS = [
  "https://koi-staging.sunar.dev",
  "https://koi-backoffice-staging.sunar.dev",
  "https://api-koi-staging.sunar.dev",
]

function composeArgs(): string[] {
  const files = COMPOSE_FILES.flatMap((file) => ["-f", join(ROOT, file)])
  return ["docker", "compose", "-p", PROJECT, ...files, "--env-file", "/dev/null"]
}

function composeEnv(values: Record<string, string>): Record<string, string | undefined> {
  return { ...process.env, ...values, ...stagingPostgresEnv(values), KOI_ENV: "staging" }
}

export function preflight(values: Record<string, string>): void {
  const { url } = parseDatabaseUrl(values, "staging", URL_SHAPE)
  requireSslmode(url, "staging", URL_SHAPE)
  requireOwnApi(values, "staging", API_HOST)
}

export async function up(values: Record<string, string>): Promise<number> {
  p.log.step(`Starting staging (compose project ${PROJECT})`)
  return run([...composeArgs(), "up", "--detach", "--wait"], composeEnv(values))
}

export function stopApps(values: Record<string, string>): Promise<number> {
  return run([...composeArgs(), "stop", "api", "storefront", "admin"], composeEnv(values))
}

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
