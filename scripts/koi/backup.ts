import * as p from "@clack/prompts"
import { closeSync, mkdirSync, openSync, readdirSync, renameSync, rmSync } from "node:fs"
import { homedir } from "node:os"
import { join } from "node:path"
import { fail } from "./cli"

/** Plan R17: outside the repo, the 7 newest kept. */
const BACKUP_DIR = join(homedir(), "koi-backups", "production")
const KEEP = 7
const BACKUP_NAME = /^koi-store-\d{8}T\d{6}Z\.sql\.gz$/

/**
 * Connects as the container's own POSTGRES_USER/POSTGRES_DB over its socket,
 * like db:copy, so no credentials or ports leave the container. `-Z` on the
 * plain format gzips the whole SQL output.
 */
const PG_DUMP = ["sh", "-c", 'exec pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" --clean --if-exists -Z 6']

/** e.g. 20261202T101112Z: sorts by name. */
function utcStamp(): string {
  return new Date().toISOString().replace(/\.\d{3}Z$/, "Z").replace(/[-:]/g, "")
}

/**
 * Plan R17: pg_dump of production into BACKUP_DIR. The dump streams straight
 * into a `.partial` file (never to the terminal) that becomes the backup only
 * when pg_dump exits 0; a failed dump ends the run. Older backups are pruned
 * only after a successful one. Returns the backup's path.
 */
export async function backupProduction(container: string): Promise<string> {
  mkdirSync(BACKUP_DIR, { recursive: true, mode: 0o700 })
  const file = join(BACKUP_DIR, `koi-store-${utcStamp()}.sql.gz`)
  const partial = `${file}.partial`
  p.log.step(`Backing up production (${container}) to ${file}`)

  const fd = openSync(partial, "wx", 0o600)
  let code: number
  try {
    const dump = Bun.spawn(["docker", "exec", container, ...PG_DUMP], { stdin: "ignore", stdout: fd, stderr: "inherit" })
    code = await dump.exited
  } finally {
    closeSync(fd)
  }
  if (code !== 0) {
    rmSync(partial, { force: true })
    fail(`pg_dump in ${container} failed (exit ${code}). Nothing was migrated. See the output above.`)
  }
  renameSync(partial, file)
  pruneBackups()
  return file
}

function pruneBackups(): void {
  const older = readdirSync(BACKUP_DIR).filter((name) => BACKUP_NAME.test(name)).sort().slice(0, -KEEP)
  for (const name of older) rmSync(join(BACKUP_DIR, name))
  if (older.length > 0) p.log.info(`Removed ${older.length} older backup(s); the ${KEEP} newest stay in ${BACKUP_DIR}.`)
}
