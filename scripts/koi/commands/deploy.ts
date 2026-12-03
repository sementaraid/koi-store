import * as p from "@clack/prompts"
import type { Handler } from "../handler"
import { fail } from "../cli"
import * as production from "../production"
import * as staging from "../staging"
import { buildImage } from "./build"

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
