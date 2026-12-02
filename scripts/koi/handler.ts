import type { Environment } from "./matrix"

export type HandlerContext = {
  env: Environment
  /** Positional arguments after the command name. */
  args: string[]
  /** The decrypted env file (empty for env:edit, which runs before the check). */
  values: Record<string, string>
  /** `--docker` was given; koi.ts allows it only for commands in DOCKER_RUNTIMES. */
  docker: boolean
  /** `--yes`: answers a confirmation a handler asks itself (backup-then-confirm). */
  yes: boolean
}

/** Runs a command and resolves with the exit code. */
export type Handler = (context: HandlerContext) => Promise<number>
