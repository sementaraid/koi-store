import type { Handler } from "../handler"
import { API_DIR, fail, run } from "../cli"
import { startLocalServices } from "../local-services"
import { runInApi } from "../staging"

/**
 * packages/api's `seed` script (src/scripts/seed-koi.ts). Local: against local
 * Postgres, started first. Staging: in a one-off api container on the staging
 * network, because Postgres is not published (US-117). The seed logs the
 * publishable key it creates.
 */
export const seed: Handler = async ({ env, values }) => {
  if (env === "staging") return runInApi(values, ["bun", "run", "seed"])
  if (env !== "local") fail(`seed does not run on ${env} (plan R6).`)
  await startLocalServices(values)
  return run([process.execPath, "run", "seed"], { ...process.env, ...values }, API_DIR)
}
