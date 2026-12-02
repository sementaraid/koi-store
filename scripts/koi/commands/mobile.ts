import * as p from "@clack/prompts"
import { join } from "node:path"
import type { Environment } from "../matrix"
import type { Handler } from "../handler"
import { ROOT, bin, fail, run } from "../cli"

/** Both nuxt generate and cap sync run from here (apps/storefront-nuxt/CLAUDE.md). */
const APP_DIR = join(ROOT, "apps", "storefront-nuxt")

/**
 * The two keys nuxt.config.ts reads at build time (T-115.4). Mobile has no
 * runtime override, so the values must be in the build env.
 */
const REQUIRED = ["BACKEND_PUBLIC_URL", "PUBLISHABLE_KEY"] as const

/**
 * US-119: the `generate:mobile` script (nuxt generate --envName mobile) with
 * the chosen env file's API URL and publishable key, then cap sync android.
 */
export const mobile: Handler = async ({ env, values }) => {
  requireValues(env, values)
  const envVars = { ...process.env, ...values }

  p.log.step(`Building the Android app against ${values.BACKEND_PUBLIC_URL} (${env})`)
  const buildCode = await run([process.execPath, "run", "generate:mobile"], envVars, APP_DIR)
  if (buildCode !== 0) return buildCode
  return run([bin("cap", APP_DIR), "sync", "android"], envVars, APP_DIR)
}

/** Fails before nuxt starts, naming each empty key and how to set it. */
function requireValues(env: Environment, values: Record<string, string>): void {
  const empty = REQUIRED.filter((name) => !values[name])
  if (empty.length === 0) return
  fail(
    `${empty.join(", ")} empty in .env.${env}; the mobile build needs ${empty.length === 1 ? "it" : "them"}.\n` +
      empty.map((name) => `  bun run koi env:edit --${env} set ${name} <value>`).join("\n"),
  )
}
