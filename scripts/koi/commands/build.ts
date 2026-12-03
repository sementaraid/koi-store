import type { Handler } from "../handler"
import type { Environment } from "../matrix"
import { bin, fail, run } from "../cli"

const BUILD_ARGS = ["SITE_NAME"]

const BUILD_WORKSPACES = ["@acme/api", "storefront-nuxt", "admin-koi"]

export const build: Handler = async ({ env, values, docker }) => {
  if (docker) return buildImage(env, values)
  const filters = BUILD_WORKSPACES.map((name) => `--filter=${name}`)
  return run([bin("turbo"), "run", "build", ...filters, "--only"], { ...process.env, ...values })
}

export function buildImage(env: Environment, values: Record<string, string>): Promise<number> {
  const needed = [...BUILD_ARGS, "NODE_AUTH_TOKEN"]
  requireValues(env, values, needed)
  const buildArgs = BUILD_ARGS.flatMap((name) => ["--build-arg", name])
  const passed = Object.fromEntries(needed.map((name) => [name, values[name]]))
  return run(
    [
      "docker", "build",
      "-f", "Dockerfile",
      "-t", `koi-store:${env}`,
      ...buildArgs,
      "--secret", "id=node_auth_token,env=NODE_AUTH_TOKEN",
      ".",
    ],
    { ...process.env, ...passed },
  )
}

function requireValues(env: Environment, values: Record<string, string>, names: string[]): void {
  const empty = names.filter((name) => !values[name])
  if (empty.length === 0) return
  fail(
    `${empty.join(", ")} empty in .env.${env}; the Docker build needs ${empty.length === 1 ? "it" : "them"}.\n` +
      empty.map((name) => `  bun run koi env:edit --${env} set ${name}`).join("\n"),
  )
}
