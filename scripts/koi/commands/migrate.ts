import * as p from "@clack/prompts"
import type { Handler } from "../handler"
import { API_DIR, bin, confirmOrExit, run } from "../cli"
import { backupProduction } from "../backup"
import { startLocalServices } from "../local-services"
import { migrateInOneOff, requireDatabaseUrl, requireImage, runningPostgres } from "../production"
import { runInApi } from "../staging"

/**
 * Local: `medusa db:migrate` in packages/api against local Postgres, started
 * first. Staging: the same command in a one-off api container on the staging
 * network, because Postgres is not published (US-117). Production: backup,
 * confirm, then the same command in a one-off container (US-120).
 */
export const migrate: Handler = async ({ env, values, yes }) => {
  if (env === "production") return migrateProduction(values, yes)
  if (env === "staging") return runInApi(values, ["bun", "x", "medusa", "db:migrate"])
  await startLocalServices(values)
  return run([bin("medusa", API_DIR), "db:migrate"], { ...process.env, ...values }, API_DIR)
}

/**
 * Plan R17, matrix cell backup-then-confirm: every check runs before the dump,
 * the dump before the prompt, the prompt before the migration. A failed dump
 * ends the run. Runs on whichever production Postgres runs (runningPostgres).
 */
async function migrateProduction(values: Record<string, string>, yes: boolean): Promise<number> {
  requireDatabaseUrl(values)
  await requireImage()
  const postgres = await runningPostgres()

  const file = await backupProduction(postgres.container)
  p.log.success(`Backup saved: ${file}`)
  if (!yes) {
    await confirmOrExit(`Run migrations on production (${postgres.container})?`, `Migrations not run. The backup stays at ${file}.`)
  }
  return migrateInOneOff(values, postgres)
}
