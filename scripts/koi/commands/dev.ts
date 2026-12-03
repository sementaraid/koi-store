import * as p from "@clack/prompts"
import { connect } from "node:net"
import { join } from "node:path"
import type { Handler } from "../handler"
import { ROOT, bin, fail, run } from "../cli"
import { containerDatabaseUrl, postgresEnv, startLocalServices } from "../local-services"
import { buildImage } from "./build"

const EXCLUDED_WORKSPACES = ["@acme/admin", "storefront", "@acme/vendor", "storefront-koi"]

const IMAGE = "koi-store:local"
const COMPOSE_FILES = ["compose.local.yaml", "compose.apps.yaml", "compose.docker-local.yaml"]
const APP_SERVICES = ["api", "storefront", "admin"]
const APP_PORTS = [
  { port: 9000, app: "api" },
  { port: 3002, app: "admin-koi" },
  { port: 3003, app: "storefront (Nuxt)" },
]

export const dev: Handler = async ({ values, docker }) => {
  if (docker) return devDocker(values)
  await startLocalServices(values)
  const filters = EXCLUDED_WORKSPACES.map((name) => `--filter=!${name}`)
  return run([bin("turbo"), "run", "dev", ...filters], { ...process.env, ...values })
}

async function devDocker(values: Record<string, string>): Promise<number> {
  await assertPortsFree()
  await ensureImage(values)
  await startLocalServices(values)
  p.log.step(`Starting api, storefront and admin from ${IMAGE} (Ctrl+C stops them)`)
  const files = COMPOSE_FILES.flatMap((file) => ["-f", join(ROOT, file)])
  return run(["docker", "compose", ...files, "--env-file", "/dev/null", "up", ...APP_SERVICES], containerEnv(values))
}

async function assertPortsFree(): Promise<void> {
  const listening = await Promise.all(APP_PORTS.map(({ port }) => isListening(port)))
  const held = APP_PORTS.filter((_, i) => listening[i]).map(({ port, app }) => `  127.0.0.1:${port} (${app})`)
  if (held.length === 0) return
  fail(
    `dev --docker needs these ports, but something already listens on them:\n${held.join("\n")}\n` +
      `Stop the host dev stack first (Ctrl+C in the terminal running bun run dev), then run bun run koi dev --docker again.`,
  )
}

function isListening(port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const socket = connect({ host: "127.0.0.1", port })
    socket.once("connect", () => {
      socket.destroy()
      resolve(true)
    })
    socket.once("error", () => resolve(false))
  })
}

async function ensureImage(values: Record<string, string>): Promise<void> {
  const inspect = await Bun.$`docker image inspect --format ${"{{.Created}}"} ${IMAGE}`.quiet().nothrow()
  if (inspect.exitCode === 0) {
    p.log.info(`Using ${IMAGE}, built ${inspect.text().trim()}. To rebuild it from the current code: bun run koi build --docker`)
    return
  }
  p.log.step(`${IMAGE} not found, so building it first (same as bun run koi build --docker)`)
  const code = await buildImage("local", values)
  if (code !== 0) fail(`Building ${IMAGE} failed (docker build exited ${code}). See the output above.`)
}

function containerEnv(values: Record<string, string>): Record<string, string | undefined> {
  return {
    ...process.env,
    ...values,
    ...postgresEnv(values),
    KOI_ENV: "local",
    DATABASE_URL: containerDatabaseUrl(values),
    REDIS_URL: "redis://redis:6379",
    SMTP_HOST: "mailpit",
    SMTP_PORT: "1025",
    BACKEND_INTERNAL_URL: "http://api:9000",
  }
}
