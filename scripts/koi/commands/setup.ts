import type { Handler } from "../handler"
import { fail, run } from "../cli"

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
