import type { Handler } from "../handler"
import { fail, run } from "../cli"

/**
 * Plan R9: `bun install` with NODE_AUTH_TOKEN from the env file. `.npmrc`
 * reads it to fetch @sementaraid packages from GitHub Packages (D-082).
 * Only that one value is passed on; installs need nothing else.
 */
export const setup: Handler = async ({ env, values }) => {
  const token = values.NODE_AUTH_TOKEN
  if (!token) {
    fail(
      `NODE_AUTH_TOKEN is empty in .env.${env}. @sementaraid packages need a GitHub PAT with read:packages.\n` +
        `Set it with: bun run koi env:edit --${env} set NODE_AUTH_TOKEN`,
    )
  }
  return run([process.execPath, "install"], { ...process.env, NODE_AUTH_TOKEN: token })
}
