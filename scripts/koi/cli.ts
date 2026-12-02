import * as p from "@clack/prompts"
import { join } from "node:path"

export const ROOT = join(import.meta.dirname, "..", "..")
/** medusa-config.ts resolves paths from its working directory, so API commands run here. */
export const API_DIR = join(ROOT, "packages", "api")

/** Plan R2: never prompt without a terminal or in CI. */
export function isInteractive(): boolean {
  return Boolean(process.stdin.isTTY) && process.env.CI !== "true"
}

export function fail(message: string): never {
  p.log.error(message)
  process.exit(1)
}

/** Unwraps a prompt answer; Ctrl+C or Escape ends the run. */
export function answer<T>(value: T): Exclude<T, symbol> {
  if (p.isCancel(value)) {
    p.cancel("Cancelled. Nothing ran.")
    process.exit(1)
  }
  return value as Exclude<T, symbol>
}

/** Yes/no prompt; "no" ends the run with `cancelled`. Callers decide when --yes skips it. */
export async function confirmOrExit(message: string, cancelled: string): Promise<void> {
  if (answer(await p.confirm({ message }))) return
  p.cancel(cancelled)
  process.exit(1)
}

/**
 * Runs a command attached to this terminal, so dev servers keep their colours
 * and turbo keeps its UI. `Bun.$` pipes stdout, so it is not used here.
 * Resolves with the child's exit code.
 */
export async function run(cmd: string[], env: Record<string, string | undefined>, cwd = ROOT): Promise<number> {
  const child = Bun.spawn(cmd, { cwd, env, stdio: ["inherit", "inherit", "inherit"] })
  // Ctrl+C reaches the child too; wait for it to shut down instead of exiting first.
  const ignoreInterrupt = () => {}
  process.on("SIGINT", ignoreInterrupt)
  try {
    return await child.exited
  } finally {
    process.off("SIGINT", ignoreInterrupt)
  }
}

export function bin(name: string, dir = ROOT): string {
  return join(dir, "node_modules", ".bin", name)
}
