import type { Handler } from "../handler"
import { API_DIR, fail, run } from "../cli"
import { startLocalServices } from "../local-services"
import { runInApi } from "../staging"

/**
 * packages/api's `seed` script (src/scripts/seed-koi.ts). Local: against local
 * Postgres, started first. Staging: in a one-off api container on the staging
 * network, because Postgres is not published (US-117). The seed makes the
 * seeded publishable key match PUBLISHABLE_KEY when the env file already has
 * one, so reseeding does not force an env edit.
 */
export const seed: Handler = async ({ env, values }) => {
  if (env === "staging") {
    // The api service does not carry this; only the seed needs it.
    return runInApi(values, ["bun", "run", "seed"], {
      PUBLISHABLE_KEY: values.PUBLISHABLE_KEY,
    })
  }
  if (env !== "local") fail(`seed does not run on ${env} (plan R6).`)
  await startLocalServices(values)
  return run([process.execPath, "run", "seed"], { ...process.env, ...values }, API_DIR)
}
