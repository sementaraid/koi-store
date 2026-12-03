import * as p from "@clack/prompts"
import type { Handler } from "../handler"
import { API_DIR, bin, confirmOrExit, run } from "../cli"
import { backupProduction } from "../backup"
import { startLocalServices } from "../local-services"
import { migrateInOneOff, requireDatabaseUrl, requireImage, runningPostgres } from "../production"
import { runInApi } from "../staging"

export const migrate: Handler = async ({ env, values, yes }) => {
  if (env === "production") return migrateProduction(values, yes)
  if (env === "staging") return runInApi(values, ["bun", "x", "medusa", "db:migrate"])
  await startLocalServices(values)
  return run([bin("medusa", API_DIR), "db:migrate"], { ...process.env, ...values }, API_DIR)
}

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
