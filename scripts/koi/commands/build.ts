import type { Handler } from "../handler"
import type { Environment } from "../matrix"
import { bin, fail, run } from "../cli"

/** Dockerfile build args, each read from the env file (plan R11). */
const BUILD_ARGS = ["SITE_NAME"]

/**
 * The workspaces Dockerfile builds; keep the two in sync. The Mercur
 * panels and stock storefront are not deployed (D-002, D-004).
 */
const BUILD_WORKSPACES = ["@acme/api", "storefront-nuxt", "admin-koi"]

/**
 * Host: the Dockerfile's workspaces through turbo, with the decrypted env file
 * on top of the shell's env. turbo.json `build.env` lists which values reach
 * the builds. `--only` matters: @acme/api lists the panels as devDependencies,
 * so `^build` would build them first. Without them bundle-dashboards warns and
 * skips, as in the Dockerfile. `--docker`: the production image, tagged
 * koi-store:<env>.
 */
export const build: Handler = async ({ env, values, docker }) => {
  if (docker) return buildImage(env, values)
  const filters = BUILD_WORKSPACES.map((name) => `--filter=${name}`)
  return run([bin("turbo"), "run", "build", ...filters, "--only"], { ...process.env, ...values })
}

/**
 * Values reach docker through its env, never argv: `--build-arg NAME` without
 * a value reads NAME from the env, and NODE_AUTH_TOKEN goes in as a build
 * secret (plan R9), so neither shows in `ps` or the image history.
 */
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

/** Fails before docker starts, instead of after a long install inside it. */
function requireValues(env: Environment, values: Record<string, string>, names: string[]): void {
  const empty = names.filter((name) => !values[name])
  if (empty.length === 0) return
  fail(
    `${empty.join(", ")} empty in .env.${env}; the Docker build needs ${empty.length === 1 ? "it" : "them"}.\n` +
      empty.map((name) => `  bun run koi env:edit --${env} set ${name}`).join("\n"),
  )
}
