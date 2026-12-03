import type { Environment } from "./matrix"

export type HandlerContext = {
  env: Environment
  args: string[]
  values: Record<string, string>
  docker: boolean
  yes: boolean
}

export type Handler = (context: HandlerContext) => Promise<number>
