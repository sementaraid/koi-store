import * as p from "@clack/prompts"
import type { Handler } from "../handler"
import { fail } from "../cli"
import * as production from "../production"
import * as staging from "../staging"
import { buildImage } from "./build"

/**
 * Builds koi-store:<env>, then starts that environment's compose project and
 * waits for its healthchecks (plan R6, R11-R14).
 * - Staging (US-117) runs alongside production and never touches it.
 * - Production (US-120) refuses while the old koi-prod stack runs and never
 *   stops it: that is the owner's manual step. It runs on koi-store_pg_data
 *   and the existing upload volumes (compose.production.yaml).
 */
export const deploy: Handler = async ({ env, values }) => {
  if (env === "local") fail("deploy does not run on local (plan R6).")
  const stack = env === "production" ? production : staging
  if (env === "production") await production.preflight(values)
  else staging.preflight(values)

  p.log.step(`Building koi-store:${env}`)
  const built = await buildImage(env, values)
  if (built !== 0) fail(`Building koi-store:${env} failed (docker build exited ${built}). See the output above.`)

  const started = await stack.up(values)
  if (started !== 0) fail(`${env} did not become healthy (docker compose exited ${started}). See the output above.`)
  stack.printUrls()
  return 0
}
