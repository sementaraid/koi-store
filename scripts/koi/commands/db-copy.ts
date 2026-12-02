import * as p from "@clack/prompts"
import type { Handler } from "../handler"
import { fail, run } from "../cli"
import { runningPostgres } from "../production"
import { stopApps, up } from "../staging"

/** Staging's Postgres (compose.staging.yaml, project koi-staging, service `postgres`). */
const STAGING_POSTGRES = "koi-staging-postgres-1"
/** Holds the dump inside the staging container until the restore finishes. */
const DUMP_FILE = "/tmp/koi-db-copy.sql"

/**
 * Connects as the container's own POSTGRES_USER/POSTGRES_DB over the local
 * socket, so no credentials leave the container (plan R10, R12). The socket
 * is not TLS; PGSSLMODE=disable spells out what R18 asks for the URL path.
 */
function inContainer(container: string, command: string[], stdin = false): string[] {
  return ["docker", "exec", ...(stdin ? ["-i"] : []), "-e", "PGSSLMODE=disable", container, ...command]
}

const PG_DUMP = [
  "sh",
  "-c",
  'exec pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" --clean --if-exists --no-owner --no-privileges',
]

const PSQL_RESTORE = [
  "sh",
  "-c",
  `exec psql -v ON_ERROR_STOP=1 --single-transaction -U "$POSTGRES_USER" -d "$POSTGRES_DB" -f ${DUMP_FILE}`,
]

async function containerRunning(container: string): Promise<boolean> {
  const proc = Bun.spawn(["docker", "inspect", "--format", "{{.State.Running}}", container], {
    stdout: "pipe",
    stderr: "pipe",
  })
  const [out, err, code] = await Promise.all([
    new Response(proc.stdout).text(),
    new Response(proc.stderr).text(),
    proc.exited,
  ])
  if (code !== 0) fail(`Cannot inspect ${container}: ${err.trim() || `docker inspect exited ${code}`}`)
  return out.trim() === "true"
}

/** Production's running Postgres (read-only: only pg_dump touches it), then staging's. */
async function requirePostgresRunning(): Promise<string> {
  const { container } = await runningPostgres()
  if (!(await containerRunning(STAGING_POSTGRES))) {
    fail(`${STAGING_POSTGRES} is not running. Start staging first: bun run koi deploy --staging.`)
  }
  return container
}

/** Dumps production into the staging container, then restores. Staging is only written once the dump succeeded. */
async function dumpAndRestore(prodPostgres: string): Promise<string | undefined> {
  p.log.step(`Dumping production (${prodPostgres}) into ${STAGING_POSTGRES}`)
  const dump = Bun.spawn(inContainer(prodPostgres, PG_DUMP), { stdout: "pipe", stderr: "inherit" })
  const save = Bun.spawn(inContainer(STAGING_POSTGRES, ["sh", "-c", `exec cat > ${DUMP_FILE}`], true), {
    stdin: dump.stdout,
    stdout: "inherit",
    stderr: "inherit",
  })
  const [dumpCode, saveCode] = await Promise.all([dump.exited, save.exited])
  if (dumpCode !== 0) {
    return `pg_dump on production failed (exit ${dumpCode}). Staging was not changed. See the output above.`
  }
  if (saveCode !== 0) {
    return `Could not write the dump into ${STAGING_POSTGRES} (exit ${saveCode}). Staging was not changed.`
  }

  p.log.step("Restoring into staging")
  const restoreCode = await run(inContainer(STAGING_POSTGRES, PSQL_RESTORE), process.env)
  if (restoreCode !== 0) {
    return `Restoring into staging failed (psql exited ${restoreCode}). See the output above.`
  }
  return undefined
}

async function removeDump(): Promise<void> {
  const code = await run(inContainer(STAGING_POSTGRES, ["rm", "-f", DUMP_FILE]), process.env)
  if (code !== 0) p.log.warn(`Could not remove ${DUMP_FILE} inside ${STAGING_POSTGRES}.`)
}

/**
 * US-118: production's `koi-store` database into staging's, container to
 * container because production publishes no Postgres port (plan R13). PII is
 * copied as-is: it stays encrypted under the production key (plan R12,
 * env-tooling-Q8).
 */
export const dbCopy: Handler = async ({ env, values }) => {
  if (env !== "staging") fail(`db:copy only runs on staging (plan R6); it copies production into staging.`)

  const prodPostgres = await requirePostgresRunning()
  p.log.step("Stopping staging apps so nothing writes during the restore")
  if ((await stopApps(values)) !== 0) fail(`Could not stop the staging apps. Nothing was copied.`)

  let failure: string | undefined
  try {
    failure = await dumpAndRestore(prodPostgres)
  } finally {
    await removeDump()
    p.log.step("Starting staging apps again")
    if ((await up(values)) !== 0) fail(`Staging apps did not start after db:copy (docker compose failed). See the output above.`)
  }
  if (failure) fail(failure)

  p.log.success("Production data copied into staging. PII still needs the production key to decrypt (expected).")
  return 0
}
