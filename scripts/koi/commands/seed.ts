import type { Handler } from "../handler"
import { API_DIR, fail, run } from "../cli"
import { startLocalServices } from "../local-services"
import { runInApi } from "../staging"

export const seed: Handler = async ({ env, values }) => {
  if (env === "staging") {
    return runInApi(values, ["bun", "run", "seed"], {
      PUBLISHABLE_KEY: values.PUBLISHABLE_KEY,
    })
  }
  if (env !== "local") fail(`seed does not run on ${env} (plan R6).`)
  await startLocalServices(values)
  return run([process.execPath, "run", "seed"], { ...process.env, ...values }, API_DIR)
}
