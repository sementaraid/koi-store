/**
 * The command x environment matrix (plan R6, D-083). This is the only place
 * that decides what may run where; scripts/koi.ts enforces it before anything
 * runs.
 */

export const ENVIRONMENTS = ["local", "staging", "production"] as const
export type Environment = (typeof ENVIRONMENTS)[number]

/**
 * - `no`: refused before anything runs.
 * - `yes`: runs without asking.
 * - `confirm`: asks yes/no first; `--yes` answers it.
 * - `type-to-confirm`: the user types the environment name. `--yes` answers it
 *   only when no terminal is attached (CI).
 * - `backup-then-confirm`: the command backs up first, then asks like `confirm`.
 */
export type Cell = "no" | "yes" | "confirm" | "type-to-confirm" | "backup-then-confirm"

export type CommandSpec = {
  summary: string
  /** The story that builds the command, named while it is not built yet. */
  story: string
  /** The story that builds the `--docker` runtime. Absent: no `--docker`. */
  dockerStory?: string
  cells: Record<Environment, Cell>
}

export const MATRIX = {
  dev: {
    summary: "Run the Koi apps with hot reload",
    story: "US-113",
    dockerStory: "US-116",
    cells: { local: "yes", staging: "no", production: "no" },
  },
  build: {
    summary: "Build the apps",
    story: "US-115",
    dockerStory: "US-115",
    cells: { local: "yes", staging: "yes", production: "yes" },
  },
  deploy: {
    summary: "Deploy the production image",
    story: "US-117 (staging), US-120 (production)",
    cells: { local: "no", staging: "yes", production: "type-to-confirm" },
  },
  migrate: {
    summary: "Run database migrations",
    story: "US-114",
    cells: { local: "yes", staging: "confirm", production: "backup-then-confirm" },
  },
  seed: {
    summary: "Seed koi data",
    story: "US-114",
    cells: { local: "yes", staging: "confirm", production: "no" },
  },
  "db:copy": {
    summary: "Copy production data to staging",
    story: "US-118",
    // Overwrites staging's database, so it asks first (US-118 AC1, plan R6).
    cells: { local: "no", staging: "confirm", production: "no" },
  },
  mobile: {
    summary: "Build the Android app",
    story: "US-119",
    cells: { local: "yes", staging: "yes", production: "yes" },
  },
  "env:edit": {
    summary: "Set or remove a value in the encrypted env file",
    story: "US-113",
    cells: { local: "yes", staging: "yes", production: "yes" },
  },
  "env:check": {
    summary: "Check the env file against .env.template",
    story: "US-113",
    cells: { local: "yes", staging: "yes", production: "yes" },
  },
  setup: {
    summary: "Install dependencies (bun install)",
    story: "US-113",
    cells: { local: "yes", staging: "no", production: "no" },
  },
} as const satisfies Record<string, CommandSpec>

export type Command = keyof typeof MATRIX

export const COMMANDS = Object.keys(MATRIX) as Command[]

export function isCommand(name: string): name is Command {
  return Object.hasOwn(MATRIX, name)
}

export function specOf(command: Command): CommandSpec {
  return MATRIX[command]
}

export function cellFor(command: Command, env: Environment): Cell {
  return specOf(command).cells[env]
}

export function allowedEnvironments(command: Command): Environment[] {
  return ENVIRONMENTS.filter((env) => cellFor(command, env) !== "no")
}
