import * as p from "@clack/prompts"
import { join } from "node:path"

export const ROOT = join(import.meta.dirname, "..", "..")
export const API_DIR = join(ROOT, "packages", "api")

export function isInteractive(): boolean {
  return Boolean(process.stdin.isTTY) && process.env.CI !== "true"
}

export function fail(message: string): never {
  p.log.error(message)
  process.exit(1)
}

export function answer<T>(value: T): Exclude<T, symbol> {
  if (p.isCancel(value)) {
    p.cancel("Cancelled. Nothing ran.")
    process.exit(1)
  }
  return value as Exclude<T, symbol>
}

export async function confirmOrExit(message: string, cancelled: string): Promise<void> {
  if (answer(await p.confirm({ message }))) return
  p.cancel(cancelled)
  process.exit(1)
}

export async function run(cmd: string[], env: Record<string, string | undefined>, cwd = ROOT): Promise<number> {
  const child = Bun.spawn(cmd, { cwd, env, stdio: ["inherit", "inherit", "inherit"] })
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
