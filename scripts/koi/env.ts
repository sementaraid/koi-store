import * as p from "@clack/prompts"
import { config, set } from "@dotenvx/dotenvx"
import { existsSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { ENVIRONMENTS, type Environment } from "./matrix"
import { ROOT, answer, bin, fail, isInteractive, run } from "./cli"

const TEMPLATE = ".env.template"
const KEYS_FILE = join(ROOT, ".env.keys")
const ENCRYPTED_PREFIX = "encrypted:"
/** Plan R8: per-workspace env files retired by the root env files. */
const RETIRED_ENV_FILES = [
  "packages/api/.env",
  "apps/storefront-koi/.env",
  "apps/admin-koi/.env",
  "apps/storefront-nuxt/.env",
]
/** Keep keys on this host only: no OS keychain, Armor or password-manager custody. */
const LOCAL_KEYS_ONLY = { noArmor: true, noNative: true, no1Password: true, noBitwarden: true }

export function envFileName(env: Environment): string {
  return `.env.${env}`
}

function privateKeyName(env: Environment): string {
  return `DOTENV_PRIVATE_KEY_${env.toUpperCase()}`
}

/** `KEY=value` lines as written, values left encrypted. */
function readEntries(file: string): { key: string; value: string }[] {
  const entries: { key: string; value: string }[] = []
  for (const line of readFileSync(join(ROOT, file), "utf8").split(/\r?\n/)) {
    const match = /^\s*(?:export\s+)?([A-Za-z_][\w.-]*)\s*=\s*(.*)$/.exec(line)
    if (match?.[1] !== undefined) entries.push({ key: match[1], value: unquote(match[2] ?? "") })
  }
  return entries
}

function unquote(raw: string): string {
  const quote = raw[0]
  if (quote === '"' || quote === "'" || quote === "`") {
    const end = raw.indexOf(quote, 1)
    return end === -1 ? raw.slice(1) : raw.slice(1, end)
  }
  return raw.split(" #")[0]!.trim()
}

function templateKeys(): string[] {
  return readEntries(TEMPLATE).map((entry) => entry.key)
}

function warnRetiredEnvFiles(env: Environment): void {
  for (const file of RETIRED_ENV_FILES.filter((f) => existsSync(join(ROOT, f)))) {
    p.log.warn(
      `${file} still exists. Values now come from ${envFileName(env)} at the repo root (plan R8). ` +
        `Delete ${file} once bun run dev works.`,
    )
  }
}

/** Plan R7: a committed env file holds only encrypted (or empty) values. */
function assertNoPlainValues(): void {
  const plain: string[] = []
  for (const env of ENVIRONMENTS) {
    const file = envFileName(env)
    if (!existsSync(join(ROOT, file))) continue
    for (const { key, value } of readEntries(file)) {
      const allowedPlain = key.startsWith("DOTENV_PUBLIC_KEY") || value === ""
      if (!allowedPlain && !value.startsWith(ENCRYPTED_PREFIX)) plain.push(`  ${file}: ${key}`)
    }
  }
  if (plain.length > 0) {
    fail(
      `Unencrypted values in committed env files:\n${plain.join("\n")}\n` +
        `Encrypt them in place with: bunx dotenvx encrypt -f <file>`,
    )
  }
}

/** Decrypts one env file into a fresh object; process.env is left untouched. */
function decrypt(env: Environment): Record<string, string> {
  const file = envFileName(env)
  const values: Record<string, string> = {}
  try {
    config({ path: join(ROOT, file), envKeysFile: KEYS_FILE, processEnv: values, strict: true, quiet: true, ...LOCAL_KEYS_ONLY })
  } catch (error) {
    fail(
      `Could not decrypt ${file}: ${error instanceof Error ? error.message : String(error)}\n` +
        `It needs ${privateKeyName(env)}, from .env.keys at the repo root or exported in the shell.`,
    )
  }
  const stillEncrypted = Object.keys(values).filter((key) => values[key]!.startsWith(ENCRYPTED_PREFIX))
  if (stillEncrypted.length > 0) {
    fail(`${file}: ${stillEncrypted.join(", ")} did not decrypt. Check ${privateKeyName(env)} in .env.keys.`)
  }
  return values
}

/**
 * Plan R7, run before every command: the env file exists, holds no plain
 * values, decrypts, and has every key in .env.template (an empty value counts).
 * Returns the decrypted values.
 */
export function checkEnv(env: Environment): Record<string, string> {
  const file = envFileName(env)
  warnRetiredEnvFiles(env)
  if (!existsSync(join(ROOT, file))) {
    fail(`${file} not found. Create it by setting a first value: bun run koi env:edit --${env}`)
  }
  assertNoPlainValues()
  const values = decrypt(env)
  const missing = templateKeys().filter((key) => !Object.hasOwn(values, key))
  if (missing.length > 0) {
    fail(
      `${file} lacks ${missing.length} key(s) from ${TEMPLATE}:\n  ${missing.join("\n  ")}\n` +
        `Add each with: bun run koi env:edit --${env} set KEY VALUE ` +
        `(use "" where a key does not apply to ${env}).`,
    )
  }
  return values
}

const EDIT_USAGE = "Usage: bun run koi env:edit --<env> set KEY [VALUE] | del KEY"
const KEY_PATTERN = /^[A-Z][A-Z0-9_]*$/

/** Plan R7/AC6: `set` and `del` through dotenvx, so the file stays encrypted. */
export async function editEnv(env: Environment, args: string[]): Promise<number> {
  const interactive = isInteractive()
  const action = args[0] ?? (interactive ? await askAction() : fail(`env:edit needs an action. ${EDIT_USAGE}`))
  if (action !== "set" && action !== "del") fail(`Unknown env:edit action "${action}". ${EDIT_USAGE}`)
  if (args.length > (action === "set" ? 3 : 2)) {
    fail(
      action === "set"
        ? `env:edit set takes too many arguments. Wrap a value with spaces in quotes: ` +
            `bun run koi env:edit --${env} set KEY "VALUE"`
        : `env:edit del takes too many arguments: bun run koi env:edit --${env} del KEY`,
    )
  }

  const key = args[1] ?? (interactive ? await askKey() : fail(`env:edit ${action} needs a KEY. ${EDIT_USAGE}`))
  if (!KEY_PATTERN.test(key)) fail(`"${key}" is not a valid key: use upper case letters, digits and _.`)

  const file = envFileName(env)
  if (action === "del") {
    return run([bin("dotenvx"), "del", key, "-f", file], process.env)
  }
  const value = args[2] ?? (interactive ? await askValue(key) : fail(`env:edit set ${key} needs a VALUE. ${EDIT_USAGE}`))
  await setEncrypted(file, key, value)
  p.log.success(`${key} set in ${file} (encrypted).`)
  return 0
}

/** The value goes through dotenvx's API, not argv, so it never shows in `ps`. */
async function setEncrypted(file: string, key: string, value: string): Promise<void> {
  const { processedEnvs } = await set(key, value, { path: join(ROOT, file), envKeysFile: KEYS_FILE, encrypt: true, ...LOCAL_KEYS_ONLY })
  const error = processedEnvs.find((processed) => processed.error)?.error
  if (error) fail(`Could not set ${key} in ${file}: ${error.message}`)
}

async function askAction(): Promise<string> {
  return answer(
    await p.select({
      message: "What do you want to do?",
      options: [
        { value: "set", label: "Set a value" },
        { value: "del", label: "Remove a key" },
      ],
    }),
  )
}

async function askKey(): Promise<string> {
  return answer(
    await p.text({
      message: "Key",
      placeholder: "SITE_NAME",
      validate: (input) => (KEY_PATTERN.test(input ?? "") ? undefined : "Use upper case letters, digits and _."),
    }),
  )
}

async function askValue(key: string): Promise<string> {
  return answer(await p.password({ message: `Value for ${key} (hidden; empty is allowed)` }))
}
