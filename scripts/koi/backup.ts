import * as p from "@clack/prompts"
import { closeSync, mkdirSync, openSync, readdirSync, renameSync, rmSync } from "node:fs"
import { homedir } from "node:os"
import { join } from "node:path"
import { fail } from "./cli"

const BACKUP_DIR = join(homedir(), "koi-backups", "production")
const KEEP = 7
const BACKUP_NAME = /^koi-store-\d{8}T\d{6}Z\.sql\.gz$/

const PG_DUMP = ["sh", "-c", 'exec pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" --clean --if-exists -Z 6']

function utcStamp(): string {
  return new Date().toISOString().replace(/\.\d{3}Z$/, "Z").replace(/[-:]/g, "")
}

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
