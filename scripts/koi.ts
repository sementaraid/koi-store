/**
 * Koi Store's one entry point for environment work (plan R1, D-083).
 *
 *   bun run koi                         menu: command, environment, runtime, confirm
 *   bun run koi <command> [--local|--staging|--production] [--docker] [--yes]
 *
 * What may run where lives in scripts/koi/matrix.ts only.
 */
import * as p from "@clack/prompts"
import { parseArgs } from "node:util"
import { build } from "./koi/commands/build"
import { dbCopy } from "./koi/commands/db-copy"
import { deploy } from "./koi/commands/deploy"
import { dev } from "./koi/commands/dev"
import { migrate } from "./koi/commands/migrate"
import { mobile } from "./koi/commands/mobile"
import { seed } from "./koi/commands/seed"
import { setup } from "./koi/commands/setup"
import { answer, confirmOrExit, fail, isInteractive } from "./koi/cli"
import { checkEnv, editEnv, envFileName } from "./koi/env"
import type { Handler } from "./koi/handler"
import {
  COMMANDS,
  ENVIRONMENTS,
  allowedEnvironments,
  cellFor,
  isCommand,
  specOf,
  type Command,
  type Environment,
} from "./koi/matrix"

const USAGE =
  "Usage: bun run koi <command> [--local|--staging|--production] [--docker] [--yes]\n" +
  `Commands: ${COMMANDS.join(", ")}`

const HANDLERS: Partial<Record<Command, Handler>> = {
  build,
  "db:copy": dbCopy,
  deploy,
  dev,
  migrate,
  mobile,
  seed,
  setup,
  "env:check": async ({ env }) => {
    p.log.success(`${envFileName(env)} has every key in .env.template.`)
    return 0
  },
  "env:edit": ({ env, args }) => editEnv(env, args),
}

/** Commands whose handler implements `--docker` (the matrix names the story for the rest). */
const DOCKER_RUNTIMES: ReadonlySet<Command> = new Set(["build", "dev"])

type Flags = Partial<Record<Environment | "docker" | "yes", boolean>>
type Request = { command: Command; env: Environment; docker: boolean }

function parseCli(argv: string[]): { flags: Flags; positionals: string[] } {
  try {
    const { values, positionals } = parseArgs({
      args: argv,
      allowPositionals: true,
      options: {
        local: { type: "boolean" },
        staging: { type: "boolean" },
        production: { type: "boolean" },
        docker: { type: "boolean" },
        yes: { type: "boolean" },
      },
    })
    return { flags: values, positionals }
  } catch (error) {
    fail(`${error instanceof Error ? error.message : String(error)}\n${USAGE}`)
  }
}

const flagFor = (env: Environment) => `--${env}`

/** Plan R4: exactly one environment; local unless the command can't run there. */
async function resolveEnvironment(command: Command, flags: Flags, interactive: boolean): Promise<Environment> {
  const chosen = ENVIRONMENTS.filter((env) => flags[env])
  if (chosen.length > 1) fail(`Pick one environment, not ${chosen.map(flagFor).join(" and ")}.`)
  if (chosen[0]) return chosen[0]

  const allowed = allowedEnvironments(command)
  if (allowed.includes("local")) return "local"
  if (interactive) return askEnvironment(command)
  fail(`${command} needs an environment flag: ${allowed.map(flagFor).join(" or ")}.`)
}

async function askEnvironment(command: Command): Promise<Environment> {
  return answer(
    await p.select({
      message: "Environment",
      options: allowedEnvironments(command).map((env) => ({ value: env, label: env })),
    }),
  )
}

async function askRuntime(command: Command): Promise<boolean> {
  const { dockerStory } = specOf(command)
  if (!dockerStory) return false
  const built = DOCKER_RUNTIMES.has(command)
  return answer(
    await p.select({
      message: "Runtime",
      options: [
        { value: false, label: "bun on this host" },
        {
          value: true,
          label: "docker (production image)",
          hint: built ? undefined : `not implemented yet (${dockerStory})`,
          disabled: !built,
        },
      ],
    }),
  )
}

async function menu(): Promise<Request> {
  p.intro("koi")
  const command = answer(
    await p.select({
      message: "Command",
      options: COMMANDS.map((name) => {
        const { summary, story } = specOf(name)
        const built = HANDLERS[name] !== undefined
        return { value: name, label: name, hint: built ? summary : `not implemented yet (${story})`, disabled: !built }
      }),
    }),
  )
  const env = await askEnvironment(command)
  const docker = await askRuntime(command)
  return { command, env, docker }
}

async function requestFromArgs(name: string, flags: Flags, interactive: boolean): Promise<Request> {
  if (!isCommand(name)) fail(`Unknown command "${name}".\n${USAGE}`)
  const env = await resolveEnvironment(name, flags, interactive)
  return { command: name, env, docker: flags.docker ?? false }
}

/** Plan R6: a "no" cell exits before anything runs. */
function assertAllowed({ command, env }: Request): void {
  if (cellFor(command, env) !== "no") return
  const allowed = allowedEnvironments(command).map(flagFor).join(", ")
  fail(`${command} is not allowed on ${env} (plan R6). It runs on: ${allowed}.`)
}

function assertRuntime({ command, docker }: Request): void {
  if (!docker) return
  const { dockerStory } = specOf(command)
  if (!dockerStory) fail(`${command} has no --docker runtime. Drop --docker.`)
  if (DOCKER_RUNTIMES.has(command)) return
  fail(`${command} --docker is not implemented yet (${dockerStory}).`)
}

function handlerFor(command: Command): Handler {
  return HANDLERS[command] ?? fail(`${command} is not implemented yet (${specOf(command).story}).`)
}

/**
 * Applies the matrix cell's confirmation (plan R2, R6). The menu always ends
 * with a confirm step; with flags, only the cells that ask for one prompt.
 */
async function confirmRun(
  { command, env }: Request,
  { yes, interactive, fromMenu }: { yes: boolean; interactive: boolean; fromMenu: boolean },
): Promise<void> {
  const cell = cellFor(command, env)
  if (cell === "type-to-confirm") {
    if (interactive) return typeToConfirm(env)
    if (yes) return
    fail(`${command} ${flagFor(env)} needs typed confirmation. Without a terminal (CI), pass --yes.`)
  }
  if ((cell === "yes" && !fromMenu) || yes) return
  if (!interactive) fail(`${command} ${flagFor(env)} asks for confirmation. Pass --yes to run without a prompt.`)
  // The handler backs up first and asks after the backup (plan R17).
  if (cell === "backup-then-confirm") return

  await confirmOrExit(`Run ${command} on ${env}?`, "Nothing ran.")
}

async function typeToConfirm(env: Environment): Promise<void> {
  answer(
    await p.text({
      message: `Type ${env} to confirm`,
      validate: (input) => (input === env ? undefined : `Type exactly: ${env}`),
    }),
  )
}

async function main(): Promise<never> {
  const { flags, positionals } = parseCli(process.argv.slice(2))
  const [name, ...args] = positionals
  const interactive = isInteractive()
  const fromMenu = name === undefined
  if (fromMenu && !interactive) fail(`No command given, and no terminal for the menu.\n${USAGE}`)

  const request = fromMenu ? await menu() : await requestFromArgs(name, flags, interactive)
  assertAllowed(request)
  assertRuntime(request)
  const handler = handlerFor(request.command)
  await confirmRun(request, { yes: flags.yes ?? false, interactive, fromMenu })

  // env:edit is how a failing check gets fixed, so it is the one command that skips it.
  const values = request.command === "env:edit" ? {} : checkEnv(request.env)
  process.exit(await handler({ env: request.env, args, values, docker: request.docker, yes: flags.yes ?? false }))
}

await main()
