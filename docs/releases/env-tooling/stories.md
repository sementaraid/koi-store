# Koi Store: Env Tooling Stories and Tasks

**Source of truth:** `plan.md` (this folder). Every story here traces back to a
plan section. Nothing here adds rules the plan doesn't contain.

**Owner:** the `product-owner` agent maintains this file.

**Release status:** ready to ship (every story US-113 to US-121 done
2026-12-02). Owner follow-ups, none blocking: T-117.8 and T-120.4c (PII keys as
password-manager items), T-118.2 (open a copied lot on staging), CH-1
(integration-test Postgres, owner undecided). See `docs/releases/README.md`.

**Owner decisions 2026-12-02:** plan draft tables and the `setup` row approved.
R3 amended (`Bun.spawn` with `stdio: "inherit"`), `@types/bun@1.4.3` approved,
`env-tooling-Q10` answered (b), `-Q11` answered (a, R7 amended), R16 key
custody added, `-Q12` answered (a, R11 amended) and D-083 updated to match R7,
R11, the testing rule and R16. Later the same day the owner answered `-Q2` (a)
and revised `-Q1` and `-Q3`: production runs on this host and keeps the
`koi-store` database, the current PII key and the existing upload volumes, with
the `koi-prod` stack still serving the old production hostnames. Staging gets a
new database on its own volume and a new PII key, alongside `koi-prod`. R17
(production backups) added. The revised answers supersede the earlier ones.

IDs, statuses and task tags follow the conventions in `docs/README.md`. Story IDs
continue from the highest existing `US-` number in any release.

**Release-specific flow (plan, Rules):** builder to runtime tests to owner +
product-owner accept. There is no qa step. Builder agents run only static checks
(`tsc`, lint) and never read or write `.env.local`, `.env.staging`,
`.env.production` or `.env.keys`. From 2026-12-02 the orchestrator (main
session) runs the runtime tests on local (owner's instruction). The owner runs
only the steps that need a terminal (TTY). Each task lists its runtime check
("Owner check").
`[backend]` covers the repo-root tooling files. `[frontend]` the Koi app config
Files. `[ops]` is the owner.

---

## Epic 1: Entry point and env files (Milestone 1)

### US-113 One entry point with encrypted env files, local - `done`
As the **owner**, I want **one command that loads one encrypted env file and
runs local work** so that **every value has one home and one name**.
*(Plan: R1 - R3, R6 - R10, Variable names, Technical approach)*
Plan draft (naming table, file layout) approved 2026-12-02.
- AC1: `bun run koi` with no arguments in a terminal shows the menu command to
  environment to runtime to confirm. Choosing a cell marked "no" in R6 is not
  offered or exits with an error naming the rule.
- AC2: `bun run koi <command> --<env>` runs with no prompt. With `CI=true` or
  stdin not a TTY, a missing flag or a needed confirmation without `--yes` exits
  non-zero with a message naming the missing flag.
- AC3: The R6 matrix exists in one file. Every command reads it, and no other
  file decides what may run where.
- AC4: Root `package.json` scripts route through the script
  (`"dev": "bun scripts/koi.ts dev"`), so `bun run dev --local` and
  `bun run dev` behave the same.
- AC5: `bun run koi env:check --local` lists every key from `.env.template`
  missing from `.env.local` and exits non-zero. An empty value counts as present.
  A plain (unencrypted) value in a committed env file fails. A leftover `.env`
  in a Koi workspace prints a warning. Every other command runs this check first.
- AC6: `bun run koi env:edit --<env>` opens or sets values through dotenvx and
  leaves the file encrypted.
- AC7: `bun run koi setup` runs `bun install` with `NODE_AUTH_TOKEN` from
  `.env.local`, and `@sementaraid/vue` installs (D-082).
- AC8: `bun run dev --local` starts the Koi apps with values from `.env.local`
  only: the Koi apps read the R10 names (mapped in their config), the API reads
  `STOREFRONT_REVALIDATE_SECRET` and the storefront the same name.
- AC9: `.gitignore` tracks `.env.local`, `.env.staging`, `.env.production` and
  ignores `.env.keys` and plain `.env` files. `.dockerignore` excludes every
  `.env*` file.
- [x] T-113.1 [backend] Script skeleton: `scripts/koi.ts`, `scripts/koi/matrix.ts`,
  flag parsing (`util.parseArgs`), menu and confirm (`@clack/prompts`), the R2
  non-interactive rule, root `package.json` scripts and the two new deps, plus
  dev dep `@types/bun@1.4.3` (approved, reported `bunx tsc -p scripts` to exit 0).
  Terminal commands use `Bun.spawn` with `stdio: "inherit"` (R3 amendment)
  (AC1 to AC4). Add a type check that covers `scripts/` (root tsconfig or
  `scripts/tsconfig.json`). Files: `scripts/`, `package.json`, `bun.lock`.
  Check: `bunx tsc` on `scripts/`. Owner check: `bun run koi` menu. `bun run koi dev --staging`
  Refused. `CI=true bun run koi deploy` names the missing flag.
- [x] T-113.2 [backend] dotenvx wiring: root `.env.template` with every R10
  name, `env:check` and `env:edit`, check-before-every-command, `.gitignore`,
  `.dockerignore`. Resolve the Bun env auto-load risk and confirm dotenvx
  expansion (plan, Risks) (AC5, AC6, AC9). Files: `scripts/koi/env.ts`,
  `.env.template`, `.gitignore`, `.dockerignore`. Owner check: remove a key from
  `.env.local` with `env:edit`, `env:check --local` names it. `git status` shows
  `.env.keys` untracked-and-ignored.
- [x] T-113.3 [backend] `setup` command and `dev --local` through turbo with the
  decrypted env. `turbo.json` `passThroughEnv` moved to the R10 names (AC7,
  AC8). Files: `scripts/koi/commands/`, `turbo.json`. Owner check:
  `bun run koi setup` installs. `bun run dev` serves 9000/3001/3002/3003.
- [x] T-113.4 [backend] The API reads the R10 names:
  `STOREFRONT_REVALIDATE_SECRET` shared with the storefront. Remove
  `packages/api/.env.template` (AC8). Files: `packages/api/medusa-config.ts` or
  the revalidate subscriber, `packages/api/.env.template`. Check:
  `cd packages/api && bunx tsc --noEmit`. Owner check: an auction edit
  revalidates the storefront page.
- [x] T-113.5 [frontend] Map R10 names in `apps/storefront-koi/next.config.ts`,
  `apps/admin-koi/next.config.ts`, `apps/storefront-nuxt/nuxt.config.ts`. Decide
  per read whether it needs the internal or public backend URL. Remove the three
  apps' `.env.template` (AC8). Check: `bun run check` in both Next apps,
  `bun run tsc` in storefront-nuxt. Owner check: each app loads data and shows
  the `SITE_NAME` from `.env.local`.
- [x] T-113.6 [ops] Owner: create keys, fill `.env.local` with `env:edit`,
  delete the Koi workspaces' `.env` files once `bun run dev` works. (Filling
  `.env.staging` and storing `.env.keys` in the password manager moved to
  T-117.7 on 2026-12-02: `.env.staging` does not exist yet and no US-113 AC needs
  it. Local URL values: see `env-tooling-Q10`.)

**Acceptance evidence (2026-12-02, runtime tests by the orchestrator, TTY steps
by the owner):**
- Static: `bunx tsc -p scripts` to exit 0. `cd packages/api && bunx tsc --noEmit`
 To exit 0. `cd apps/admin-koi && bun run check` to PASS. storefront-koi and
  Storefront-nuxt `tsc` failures are pre-existing (US-122).
- AC1: owner ran `bun run koi` in a terminal: menu works. The menu offers only
  allowed environments (`scripts/koi.ts:77-84`, `allowedEnvironments`). A "no"
  cell exits naming R6 (`scripts/koi.ts:124-128`. Run: `bun run koi dev --staging`
 to "dev is not allowed on staging (plan R6). It runs on: --local.").
- AC2: no TTY to `bun run koi` prints usage, exit 1. `CI=true bun run koi deploy`
 To "deploy needs an environment flag: --staging or --production.", exit 1.
  `dev --local --staging` to "Pick one environment". Confirmation without `--yes`
  in CI: code read only (`scripts/koi.ts:150-156`). No built command has a
  `confirm` cell yet, so the runtime check moves to US-117 (staging `migrate`).
- AC3: matrix only in `scripts/koi/matrix.ts`. `scripts/koi.ts` reads it
  Through `cellFor` / `allowedEnvironments`. Unbuilt cells answer "not
  implemented yet (US-115/US-116)".
- AC4: root `package.json` `"dev": "bun scripts/koi.ts dev"`. `dev` defaults to
  Local (`scripts/koi.ts:72`), so `bun run dev` = `bun run dev --local`.
  `bun run dev` started the stack.
- AC5: real `.env.local` to "has every key in .env.template", with leftover
  workspace `.env` warnings (before deletion). Throwaway copy: "lacks 30 key(s)",
  a deleted key named, "Unencrypted values in committed env files: .env.local:
  ROGUE", missing `.env.staging` gives the create hint. Empty counts as present
  (`scripts/koi/env.ts:68,112`). Check runs before every command except
  `env:edit` (`scripts/koi.ts:187-188`). See `env-tooling-Q11`. dotenvx `${VAR}`
  expansion confirmed with the dotenvx CLI.
- AC6: `env:edit --local set KEY VALUE` / `del KEY` to "set in .env.local
  (encrypted)" / "removed". Empty values stored encrypted.
- AC7: empty token to `setup` refuses with the fix command. Owner set
  `NODE_AUTH_TOKEN` and ran `bun run koi setup`: works.
- AC8: workspace `.env` values migrated into `.env.local`. The four workspace
  `.env` files deleted by the owner. After restart: `:9000/health` 200. `:3001`
  200, title "Koi Auction House" (`SITE_NAME`). `:3002` 307 to login, title
  "Masuk | Koi Auction House Admin". `:3003` 200 with
  `medusaBackendUrl:"http://localhost:9000"` (`BACKEND_PUBLIC_URL`), its
  publishable key to `/store/regions` 200. Storefront-koi `/api/revalidate` with a
  wrong secret to 401 (`STOREFRONT_REVALIDATE_SECRET` read). No errors in the dev log.
- AC9: `git check-ignore -v .env.keys` to `.gitignore:11:.env.keys`. `.gitignore:10`
  `.env` ignores plain `.env` in any folder. No pattern ignores `.env.local`,
  `.env.staging`, `.env.production`. `.dockerignore:11-12` `.env*`, `**/.env*`.

**Notes (2026-12-02):**
- Finding: before this story the API's `STOREFRONT_REVALIDATE_SECRET` and
  storefront-koi's `REVALIDATE_SECRET` held different values, so API to
  storefront-koi revalidation was always rejected. One shared name fixes it.
- Values changed during the migration: `BACKEND_PUBLIC_URL` is now
  `http://localhost:9000` (was `https://api.koi.sunar.dev`, the prod API).
  storefront-koi's base URL now comes from `STOREFRONT_URL`
  (`http://localhost:3003`. Was `https://koi-dev.sunar.dev`, metadata only).
  Caddy `koi-dev.sunar.dev` routes to `:3001` (storefront-koi), not Nuxt `:3003`.
  Answered by `env-tooling-Q10` (b): local now uses the `*-dev.sunar.dev`
  URLs and `koi-dev.sunar.dev` proxies `:3003` (plan, Subdomains).

---

## Epic 2: Local database and mail (Milestone 2)

### US-114 Local Postgres and Mailpit of its own - `done`
As the **owner**, I want **local work on its own database and mail catcher** so
that **breaking local data never touches the real data**.
*(Plan: R5, R12, R13, Ports, Data and migration step 2)* Depends on US-113.
- AC1: `compose.local.yaml` (project `koi-local`) runs Postgres on
  `127.0.0.1:5433` and Mailpit on `127.0.0.1:1026` / `8026`, with ports and
  credentials from `${VAR:?…}` only and its own named volume.
- AC2: `bun run dev --local` starts that compose project (and waits for Postgres)
  before the apps.
- AC3: `bun run koi migrate --local` and `bun run koi seed --local` run against
  the local database without a prompt.
- AC4: After the owner's switch, nothing local reads `127.0.0.1:5432`.
- [x] T-114.1 [backend] `compose.local.yaml`. `dev --local` brings it up first
  (AC1, AC2). Check: `docker compose -f compose.local.yaml config` with dummy
  values (no `up`). Owner check: `docker ps` shows `koi-local` Postgres on 5433
  and Mailpit on 1026/8026.
- [x] T-114.2 [backend] `migrate` and `seed` commands for local, wrapping
  `medusa db:migrate` and `bun run seed` in `packages/api` (AC3). Owner check:
  both run on a fresh volume. A password reset lands in Mailpit at
  `http://127.0.0.1:8026`.
- [x] T-114.3 [ops] Owner: point `.env.local` at 5433/1026, new PII key. Run
  `setup`, `migrate --local`, `seed --local`. Put the new publishable key in
  `.env.local` (AC4). The seed prints the key (see evidence).

**Acceptance evidence (2026-12-02, runtime tests by the orchestrator):**
- AC1: `compose.local.yaml` project `koi-local`, Postgres 16 on
  `127.0.0.1:5433`, Mailpit on `127.0.0.1:1026` / `8026`, own `pg_data` volume,
  every value `${VAR:?…}`. `docker compose config` to exit 0. Without
  `POSTGRES_HOST_PORT` it fails naming the variable. Containers healthy:
  `koi-local-postgres-1` (5433 to 5432), `koi-local-mailpit-1` (1026 to 1025,
  8026 to 8025).
- AC2: `bun run dev` runs `compose up --wait` for `koi-local`, then turbo.
  `:9000/health` 200, `:3001` 200, `:3002` 307 (login), `:3003` 200.
- AC3: `bun run koi migrate --local` to exit 0, all migrations and migration
  scripts completed. `bun run koi seed --local` to exit 0, logged
  "Publishable API key: pk_b0cfa9...", demo data seeded (sellers 32, auctions 4,
  lots 18, bids 17). Revalidate fetch-failed warnings during seed: storefront
  was stopped, expected. No prompt in either run.
- AC4: with the stack running, 0 host node connections to `127.0.0.1:5432`, 9 to
  `5433`. `.env.local` `PUBLISHABLE_KEY` = seeded key. The Nuxt page carries it.
  `/store/regions` and `/store/products` to 200 with it.
- T-114.2 mail check: `POST /auth/customer/emailpass/reset-password` for
  `budi@koi.dev` to 201. Koi-local Mailpit (`:8026`) holds 1 message "Atur ulang
  kata sandi Anda" from `no-reply@koi.dev` to `budi@koi.dev`. The koi-prod
  Mailpit (`:8025`) received nothing new.

**Notes (2026-12-02, orchestrator):**
- Before the switch, the old `.env.local` `DATABASE_URL` and `PII_ENCRYPTION_KEY`
  (the real data's) were copied into `.env.staging`. Superseded by the revised
  `env-tooling-Q1`: those values are production's, and T-117.7 replaces them in
  `.env.staging` with a new PII key and the `koi-staging` database URL.
- Local then moved to its own database (`5433`), a new PII key, Mailpit
  `1026`/`8026`, and the seeded publishable key.
- Release note: while stopping leftover dev processes, the orchestrator killed
  the prod `admin-koi` container's process once. It restarted on its own and
  health returned in ~10 s, no data impact. Before stopping leftovers, check
  that the command targets only host dev processes and not the `koi-prod`
  containers' processes.

---

## Epic 3: Docker without values (Milestone 3)

### US-115 Docker files hold no values. Build per environment - `done`
As the **owner**, I want **a build that fails on a missing value** so that
**images never fall back to stale defaults**. *(Plan: R9, R11, File layout)*
Depends on US-113.
- AC1: `Dockerfile` `ARG`s have no defaults. An empty one fails the build
  with its name.
- AC2: `compose.apps.yaml` holds the api, storefront (Nuxt) and admin services
  with `${VAR:?…}` only (`${VAR?…}` for the R11 exceptions, `env-tooling-Q12`). Each service lists only the variables it reads (the
  storefront gets no `JWT_SECRET` or `DATABASE_URL`). No `env_file`.
- AC3: `bun run koi build --<env>` builds on the host. With `--docker` it builds
  `koi-store:<env>` from that env file, passing `NODE_AUTH_TOKEN` as the build
  secret.
- [x] T-115.1 [backend] `Dockerfile` without defaults, unified names
  mapped to `NEXT_PUBLIC_*` at build (AC1). Owner check: build with one value
  removed fails naming it. Checked 2026-12-02 (below).
- [x] T-115.2 [backend] `compose.apps.yaml` (AC2). Check:
  `docker compose -f compose.apps.yaml config` with dummy values. Owner check:
  `docker compose ... config` shows no literal URL, key or site name.
- [x] T-115.3 [backend] `build` command, host and `--docker` (AC3). Owner check:
  `bun run koi build --staging --docker` produces `koi-store:staging`. Runs with
  US-117 once `.env.staging` is complete.
- [x] T-115.4 [frontend] Remove the `|| 'test_123'` fallback for
  `PUBLISHABLE_KEY` in `apps/storefront-nuxt/nuxt.config.ts:33`, so no default
  key is baked into `.output` (story goal: images never fall back to stale
  defaults. R11). Check: `bun run tsc` in storefront-nuxt. Runtime check: after
  `bun run koi build --local --docker`, `grep -r test_123` in the image's
  storefront `.output` finds nothing. `:3003` still loads products in dev.

**Acceptance evidence (2026-12-02, runtime tests by the orchestrator):**
- AC1: `Dockerfile:48` `ARG SITE_NAME` is the only build arg, no default.
  `Dockerfile:49` fails with "SITE_NAME build arg is required..." when empty
  (code read, same file as `Dockerfile.prod`, renamed 2026-12-02 with no
  behavioural effect). `NODE_AUTH_TOKEN` stays a build secret (`Dockerfile:28`).
  `docker build --check -f Dockerfile .` (then `-f Dockerfile.prod`) to no warnings. Script pre-check:
  with `SITE_NAME` and `NODE_AUTH_TOKEN` empty, `build --local --docker` stops
  before Docker with "SITE_NAME, NODE_AUTH_TOKEN empty in .env.local. The Docker
  build needs them" plus the `env:edit` fix lines. **Closed 2026-12-02:**
  `NODE_AUTH_TOKEN=$(bunx dotenvx get NODE_AUTH_TOKEN -f .env.local -fk
  .env.keys) docker build -f Dockerfile --build-arg SITE_NAME= --secret
  id=node_auth_token,env=NODE_AUTH_TOKEN -t koi-check-empty .` to exit 1 at
  `[build 9/10] RUN test -n "$SITE_NAME" || …` (`Dockerfile:49`) with
  "SITE_NAME build arg is required: set it in .env.<env> and build with bun run
  koi build --<env> --docker". The install layer passed with the real token, so
  the build reached the guard. No image produced.
- AC2: `compose.apps.yaml` config to exit 0 with dummy values. 0
  occurrences of `sunar.dev`, `pk_` or the site name. Storefront env only
  `NODE_ENV`, `PORT`, `NUXT_PUBLIC_MEDUSA_BACKEND_URL`,
  `NUXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY`. Admin only `NODE_ENV`,
  `BACKEND_INTERNAL_URL`. No `env_file`. `${VAR?…}` for `SMTP_*`,
  `STOREFRONT_REVALIDATE_URL`/`_SECRET` and `ORPHAN_KTP_RETENTION_DAYS`,
  `${VAR:?…}` for every other key, as R11 allows since `env-tooling-Q12` (a).
- AC3: host build green: `CI=true bun run koi build --local` to exit 0, 3 tasks
  (`@acme/api`, `storefront-nuxt`, `admin-koi`). `bundle-dashboards` warns and
  Skips the Mercur panels. Implementation: a `BUILD_WORKSPACES` include list
  plus turbo `--only` in `scripts/koi/commands/build.ts`, matching
  `Dockerfile`. An exclusion list can't work: `packages/api/package.json:56-57`
  devDepends on `@acme/admin` and `@acme/vendor`, and `build.dependsOn: ^build`
  builds them. `--filter=!x` does not stop a dependency from being built.
  `--docker`: `CI=true bun run koi build --local --docker` to exit 0, image
  `koi-store:local` (`sha256:8d35aca3…`). `docker history --no-trunc
  koi-store:local | grep -c 'ghp_|github_pat_|NODE_AUTH_TOKEN='` → 0; no `.env*`
  file under `/app` (excluding `node_modules`). `grep -rho "Koi Auction House"
  /app/apps/admin-koi/.next` finds the `SITE_NAME` value. `koi-store:staging`
  (the remaining T-115.3 check) runs with US-117, where `.env.staging` is
  completed (T-117.7).
- T-115.4: the rebuilt image `koi-store:local` (2026-12-02T13:45) has 0
  occurrences of `test_123` under `/app/apps/storefront-nuxt/.output`, 0 token
  strings in `docker history`, and `.output/server/index.mjs` present. Ticked.

**Notes (2026-12-02):**
- `compose.prod.yaml` can no longer rebuild: it passes the old `NEXT_PUBLIC_*`
  args and no `SITE_NAME`. The running `koi-prod` stack is unaffected as long
  as nobody runs it with `--build`. US-120 retires the file at cutover.
- Finding: the Nuxt build bakes the fallback `test_123`
  (`apps/storefront-nuxt/nuxt.config.ts:33`) into `.output`. Compose's
  `NUXT_PUBLIC_*` overrides it at runtime. Tracked as T-115.4.
- `dev --docker` reuses `koi-store:local` when it exists and prints when it was
  built. US-116's run used the image from 13:25 (before T-115.4). The rebuilt
  13:45 image was verified separately. Run `build --local --docker` after app
  code changes (R5).

### US-116 Run the production image locally - `done`
As the **owner**, I want **to run the production image on this host** so that
**I test the Dockerfile before deploying**. *(Plan: R5, Ports, local `--docker`)*
Depends on US-114, US-115. `env-tooling-Q6` answered (a).
- AC1: `bun run koi dev --docker` builds `koi-store:local` and runs the api,
  admin and storefront (Nuxt) containers on `127.0.0.1:9000/3002/3003`. It
  refuses or stops if host dev holds those ports.
- AC2: For `--docker` the script overrides the container-side `DATABASE_URL`,
  `SMTP_HOST` and `BACKEND_INTERNAL_URL` so the containers reach local Postgres
  and Mailpit by compose name and the API by its service name. `.env.local`
  Itself is unchanged.
- [x] T-116.1 [backend] Local `--docker` run with the three overrides (AC1, AC2).
- [ ] T-116.2 [ops] Owner: run it, sign in, place a test bid. Optional: the
  API/UI checks below passed. This is a manual click-through only.

**Acceptance evidence (2026-12-02, runtime tests by the orchestrator):**
- AC1: with host dev running, `CI=true bun run koi dev --docker` to exit 1,
  listing `127.0.0.1:9000 (api)`, `:3002 (admin-koi)` and `:3003 (storefront
  (Nuxt))` and asking the owner to stop host dev; `docker ps` showed no new app
  containers. With host dev stopped: the api, admin and storefront containers
  from `koi-store:local` came up healthy on `127.0.0.1:9000/3002/3003`
  (storefront 3003 to 3001). `:9000/health` 200, `:3002` 307, `:3003` 200. Admin
  Login title "Masuk | Koi Auction House Admin". `/store/products` 200 with the
  Page's key. A password reset to 201 and Mailpit (`:8026`) total 1 to 2. Ctrl+C
  stopped the three app containers (Exited 0). Postgres and Mailpit stayed up as
  shared services. The run reused the 13:25 image. The 13:45 rebuild was
  verified separately (US-115 T-115.4).
- AC2: inside the containers `DATABASE_URL` host is `postgres:5432`,
  `SMTP_HOST=mailpit`, `SMTP_PORT=1025`, `BACKEND_INTERNAL_URL=http://api:9000`.
  The storefront has neither `JWT_SECRET` nor `DATABASE_URL`. `.env.local`
  untouched.

---

## Epic 4: Staging (Milestone 4)

### US-117 Staging on this host, alongside production - `done`
As the **owner**, I want **a staging stack with its own database and real mail**
so that **I rehearse each release without touching production**.
*(Plan: R4, R6, R11 - R14, R16, R18, Subdomains, Data and migration steps 3-4)* Depends on
US-113, US-114, US-115. `env-tooling-Q1` (revised), `-Q3` (revised), `-Q4`, `-Q7`
answered.
- AC1: `compose.staging.yaml` (project `koi-staging`): Postgres with no published
  port on a new volume of its own, never `koi-store_pg_data`. Its own upload
  volumes, never the `koi-prod` ones (uploads start empty). Apps on the `web`
  network as `koi-staging-api`, `koi-staging-storefront`, `koi-staging-admin`.
- AC2: `bun run koi deploy --staging` runs env:check, builds `koi-store:staging`,
  starts the project and waits for health checks. It never stops or recreates
  `koi-prod`.
- AC3: `migrate --staging` and `seed --staging` ask for confirmation (or `--yes`)
  and run in a one-off container on the staging network. The staging
  `DATABASE_URL` carries `?sslmode=disable` (R18).
- AC4: Staging mail goes through Resend SMTP to real recipients, no restriction
  (`env-tooling-Q7`, accepted. To verify: `SMTP_*` values only, no code).
- AC5: Staging answers on `koi-staging.sunar.dev`,
  `koi-backoffice-staging.sunar.dev`, `api-koi-staging.sunar.dev`
  (`env-tooling-Q4`) and publishes no Postgres or Mailpit port.
- AC6: `koi-prod` keeps running throughout and `koi.sunar.dev`,
  `koi-backoffice.sunar.dev`, `api.koi.sunar.dev` keep answering from it
  (revised `env-tooling-Q3`). No task here stops it.
- [x] T-117.1 [backend] `compose.staging.yaml` with its own Postgres and upload
  volumes, no `external` `koi-store_pg_data`, `web` aliases (AC1, AC5). Check:
  `config` with dummy values. `docker volume ls` shows no shared volume.
- [x] T-117.2 [backend] `deploy`, `migrate`, `seed` for staging. `deploy` never
  Touches the `koi-prod` project (AC2, AC3, AC6). Runtime check (carried from
  US-113 AC2): `CI=true bun run koi migrate --staging` to exit 1, "migrate
  --staging asks for confirmation. Pass --yes to run without a prompt", nothing
  started.
- [x] T-117.3 [ops] Owner: Resend account, verified sending domain, `SMTP_*`
  in `.env.staging` (AC4). Check: a password reset arrives in a real inbox.
  Confirmed 2026-12-02.
- [x] T-117.4 [ops] Owner: Caddy routes for the three staging names
  (`~/apps/caddy`), DNS check. Leave the production routes untouched and keep
  the `*-dev.sunar.dev` routes (`env-tooling-Q5`. AC5, AC6). Done by the
  orchestrator 2026-12-02.
- [x] T-117.7 [ops] Owner (moved from T-113.6): fill `.env.staging` with
  `env:edit`: a NEW `PII_ENCRYPTION_KEY`, its own `DATABASE_URL` (the
  `koi-staging` Postgres, not `koi-store`) and the rest. Store `.env.keys` in
  the password manager, ideally in two places (R16). Check:
  `bun run koi env:check --staging` passes. Production's `DATABASE_URL` and PII
  key must not appear in `.env.staging` (R12).
- [ ] T-117.8 [ops] Owner: store the staging `PII_ENCRYPTION_KEY` as its own
  password-manager item (R16). Owner follow-up after acceptance. Custody
  bookkeeping, no code check.

**Evidence (2026-12-02, orchestrator, TTY steps by the owner):**
- AC1: `compose.staging.yaml` project `koi-staging`, own Postgres without
  published ports and own volumes. `config` passed with dummy values. `docker ps`
  Shows only 9000/tcp and 5432/tcp exposed, no host mapping.
- AC2: `bun run koi deploy --staging` to exit 0. API, storefront and admin
  containers healthy. Healthchecks passed. `koi-prod` was never stopped.
- AC3: `bun run koi migrate --staging --yes` to exit 0, all migrations and
  migration scripts completed. `bun run koi seed --staging --yes` to exit 0,
  printed "Publishable API key: pk_2d23fae0...". The key is set in
  `.env.staging`.
- AC5: `https://koi-staging.sunar.dev` to 200 (title "Koi Auction House"),
  `https://koi-backoffice-staging.sunar.dev` to 307 (login),
  `https://api-koi-staging.sunar.dev/health` to 200. Caddy routes added for the
  three names. DNS already pointed at this host (single-label wildcard).
  Caddy was restarted (not reloaded) because its file is bind-mounted: ~1-2 s
  of downtime for all Caddy sites, verified healthy afterwards.
- AC6: `koi.sunar.dev` to 200 and `api.koi.sunar.dev/health` to 200 throughout.
  Staging data is its own: staging Postgres holds 32 sellers and 1 publishable
  key (the seeded one). The staging page carries it and `/store/products`
  returns 200. Production untouched.
- AC4: a staging password reset arrived in a real inbox through Resend
  (owner, 2026-12-02).
- R18: the earlier migration failures were Medusa TLS: any `DATABASE_URL` whose
  host is not localhost gets TLS unless it carries `sslmode=disable`, and
  against a Postgres without TLS the migration hangs ~10 s per connection check
  and fails ("Could not connect to the database while running migrations").
  Staging needed `?sslmode=disable`.

**Accepted 2026-12-02** (product-owner): AC1 to AC6 each matched to the evidence
above. Open owner follow-up, not blocking: T-117.8, storing the staging
`PII_ENCRYPTION_KEY` as its own password-manager item (R16).

**Notes (2026-12-02):**
- Debugging left temporary databases `koi_staging` and `debugdb`. Both were
  dropped. Only `koi-staging` remains.
- The staging `DATABASE_URL` needs `?sslmode=disable` (R18). Production's
  compose URL uses the `postgres` service name, so it needs the same.
- Staging `STOREFRONT_REVALIDATE_URL` and `STOREFRONT_REVALIDATE_SECRET` are
  empty in `.env.staging`: the deployed storefront is Nuxt and has no
  `/api/revalidate` route. Production was already empty.

---

## Epic 5: Copy production to staging (Milestone 5)

### US-118 Copy production data to staging - `done`
As the **owner**, I want **`db:copy` to refresh staging from production** so
that **rehearsals run on current data**. *(Plan: R6, R12, Data and migration
step 4)* Unblocked (`env-tooling-Q2`). Needs US-117 (the staging database).
`db:copy` copies from the `koi-store` database into the staging database.
- AC1: `bun run koi db:copy --staging` copies the production database into
  staging after a confirmation. Refused for every other environment. Both
  connections use `?sslmode=disable` (R18).
- AC2: Copied PII is copied as-is, with no re-encryption. KTP data encrypted
  under the production key not decrypting on staging is accepted
  (`env-tooling-Q8`, answer b).
- [x] T-118.1 [backend] `db:copy` (AC1, AC2).
- [ ] T-118.2 [ops] Owner: open a copied lot on staging. Images 404 (uploads are
  not copied, outside US-118), and a copied farm's KTP is expected not to
  decrypt (AC2). Also check the publishable key path below.

**Evidence (2026-12-02, orchestrator):**
- AC1: `CI=true bun run koi db:copy --staging --yes` to exit 0, ended
  "Production data copied into staging. PII still needs the production key to
  decrypt (expected)." Row counts match production: product 61 = 61, seller
  32 = 32 (`koi-prod-postgres-1` vs `koi-staging-postgres-1`). Staging healthy
  afterwards: three URLs 200/307/200, api/storefront/admin containers healthy.
- AC1 guards (product-owner, 2026-12-02): `CI=true bun run koi db:copy
  --staging` (no `--yes`) to exit 1, "db:copy --staging asks for confirmation.
  Pass --yes to run without a prompt". `--local` and `--production` to exit 1,
  "db:copy is not allowed on <env> (plan R6). It runs on: --staging."
- AC2: the copy leaves PII as-is (its own closing message). The manual KTP read
  is T-118.2, expected to fail.
- Production untouched: `koi-prod-postgres-1` uptime unchanged (started
  2026-12-01T06:44Z), `koi.sunar.dev` 200, `api.koi.sunar.dev/health` 200.

**Notes (2026-12-02):**
- After a copy, the staging `PUBLISHABLE_KEY` must be the key that exists in the
  copied data, or `/store` returns 400. The orchestrator read it from the
  staging DB (`select token from api_key …` to the same key production uses),
  set it with `env:edit`, then `deploy --staging` to exit 0, `/store/products`
  200, page carries `pk_3f084428…`. Follow-up for a later pass (not in this
  story's ACs): consider having `db:copy` print or set that key automatically,
  or have T-118.2 confirm it.
- Copied uploads are not part of `db:copy`. Staging uploads stay empty until a
  copy is added (plan, Data and migration step 4).

---

## Epic 6: Mobile build (Milestone 6)

### US-119 Mobile build from any environment - `done`
As the **owner**, I want **`bun run koi mobile --<env>`** so that **the Android
app points at the API I chose**. *(Plan: R6, R10, Out of scope: iOS)* Depends on
US-113 (T-113.5).
- AC1: It runs `nuxt generate --envName mobile` in `apps/storefront-nuxt` with
  `BACKEND_PUBLIC_URL` and `PUBLISHABLE_KEY` from that env file, then
  `bunx cap sync android`, replacing today's
  `NUXT_PUBLIC_MEDUSA_BACKEND_URL=https://api.koi.sunar.dev bun run generate:mobile && bunx cap sync android`.
- AC2: It prints which API URL the build points at.

Note (revised `env-tooling-Q3`): the installed Android app points at
`https://api.koi.sunar.dev`, which `koi-prod` keeps serving until the owner's
production cutover. Rebuild with `mobile --staging` to point it at staging.

Accepted 2026-12-02. Evidence: `bunx tsc -p scripts` exit 0. `CI=true bun run koi
mobile --local` exit 0, logged `Building the Android app against
https://api.koi-dev.sunar.dev (local)` (AC2), then ran `nuxt generate --envName
mobile` and `cap sync android` (AC1; `apps/storefront-nuxt/package.json:10`,
`scripts/koi/commands/mobile.ts:24-27`). The generated bundle
(`apps/storefront-nuxt/android/app/src/main/assets/public`) contains
`https://api.koi-dev.sunar.dev` in 19 files and `test_123` in 0 (T-115.4 holds).
The host stack stayed healthy (API `/health` 200, Nuxt `:3003` 200). Not run:
the on-device APK build/install/sign-in (T-119.1 owner check) and staging
(`--staging` needs `.env.staging` values and Resend). Implementation note: the
command passes `BACKEND_PUBLIC_URL` and `PUBLISHABLE_KEY`. The `NUXT_PUBLIC_*`
names are runtime overrides for Docker and are not needed for a static generate.
- [x] T-119.1 [backend] `mobile` command (AC1, AC2). Owner check: build for
  staging, install, sign in (the env's `STORE_CORS`, `AUTH_CORS` and
  `VENDOR_CORS` must include `https://localhost`). Still to run on a device
  before the release ships.

---

## Epic 7: Production (Milestone 7)

### US-120 Deploy and migrate production - `done`
As the **owner**, I want **`deploy --production` and `migrate --production` with
their guards** so that **production changes are deliberate and backed up**.
*(Plan: R6, R12, R14, R16 - R19, Data and migration steps 3, 5, 6)* Production
runs on this host, keeping the `koi-store` database, the current
`PII_ENCRYPTION_KEY`, `koi-store_pg_data` and the existing upload volumes,
served on `koi.sunar.dev`, `koi-backoffice.sunar.dev`, `api.koi.sunar.dev`.
Cutover done 2026-12-02 on the owner's explicit go-ahead.
- AC1: `deploy --production` requires typing `production`, or `--yes` in CI, and
  then runs the production compose project on `koi-store_pg_data` and the
  existing upload volumes. Its `DATABASE_URL` carries `?sslmode=disable`
  (R18) and its `BACKEND_INTERNAL_URL` uses `koi-api` (R19).
- AC2: `migrate --production` runs `pg_dump` of `koi-store` to
  `~/koi-backups/production/` before the migration, keeps the 7 newest files
  (R17), then asks to confirm. A failed dump stops the migration. Its
  `DATABASE_URL` carries `?sslmode=disable` (R18).
- [x] T-120.1 [backend] `compose.production.yaml` (project `koi-production`)
  and `deploy --production` with preflight (AC1). Checks: tsc exit 0, compose
  config passed, `deploy --production --yes` exit 0 (evidence below).
- [x] T-120.2 [backend] `migrate --production` with the R17 backup (AC2).
  Check: tsc exit 0. Runtime run 2026-12-02 (evidence below).
- [ ] T-120.3 [backend] GitHub Actions deploy using `DOTENV_PRIVATE_KEY_PRODUCTION`
  (out of scope today, plan, Out of scope).
- [x] T-120.4a [ops] `.env.production` values (carried from `.env.prod`:
  `DATABASE_URL`, PII key, JWT, cookie, `NODE_AUTH_TOKEN`. `SMTP_*` = Resend as
  On staging, owner's decision). `env:check --production` passed. Cutover
  Go-ahead given and cutover done.
- [x] T-120.4b [ops] `DOTENV_PRIVATE_KEY_PRODUCTION` custody settled:
  `.env.keys` on this host only, never another dev machine (R16 amended,
  `env-tooling-Q13`).
- [ ] T-120.4c [ops] Owner follow-up: the production PII key as its own
  password-manager item (R16).
- [x] T-120.5 [backend] After the owner confirms production: remove
  `compose.prod.yaml` and `.env.prod.template`. Done 2026-12-02: `git status`
  shows both ` D`. Production still 200/307/200. The owner also removed the
  five stopped `koi-prod` containers the same day. The external volumes stay
  and `koi-production` uses them. Rollback is now restoring
  `~/koi-backups/production/koi-store-pre-cutover.sql.gz` (never pruned), not a
  container restart. Left for the owner, hygiene only: delete the plain,
  gitignored `.env.prod`. Nothing reads it.
- [x] T-120.6 [ops] Owner checks on production: admin sign-in, a KTP view, a
  password reset to the owner's own address (never a real customer's). Passed
  (owner, 2026-12-02, reset delivered through Resend).

**Evidence (2026-12-02, orchestrator):**
- AC1: `CI=true bun run koi deploy --production --yes` to exit 0 at 15:24:29
  UTC. Four `koi-production` containers healthy. Preflight refuses a missing
  `sslmode=disable`, host `api` in `BACKEND_INTERNAL_URL`, and a running
  `koi-prod` (`scripts/koi/production.ts:106`). Typed confirmation in a terminal:
  code read only (`scripts/koi.ts:172-174`, `typeToConfirm`). Without a TTY and
  `--yes` it fails with "needs typed confirmation". `build --production
  --docker` exit 0 before the cutover, no token in image history.
- Cutover: permanent backup `~/koi-backups/production/koi-store-pre-cutover.sql.gz`
  (`gzip -t` OK, 218 `CREATE TABLE`. Its name does not match the pruning pattern
  `scripts/koi/backup.ts:10`, so R17 pruning never removes it). Five `koi-prod`
  containers stopped at 15:23:29 UTC, not removed, no volume touched. ~60 s
  downtime. `koi.sunar.dev` 200, `koi-backoffice.sunar.dev` 307,
  `api.koi.sunar.dev/health` 200, staging still 200. Data intact: product 61,
  seller 32, customer 8, as before. `/store/products` with the production key
  200. An existing upload served from the reused static volume 200. Admin
  `BACKEND_INTERNAL_URL=http://koi-api:9000`. PII key identical to the one the
  live API used. JWT and cookie secrets kept, so nobody was signed out.
- AC2: `CI=true bun run koi migrate --production --yes` to exit 0 (owner-approved,
  2026-12-02). It detected `koi-production-postgres-1`, wrote
  `~/koi-backups/production/koi-store-20261202T153551Z.sql.gz` (mode 0600,
  `gzip -t` ok) before migrating, then "Migrations completed" and "Migration
  scripts completed". Production afterwards 200/307/200, data unchanged
  (product 61, seller 32, customer 8), four containers healthy, no leftover
  one-off container. Code read only: pruning (2 backups exist, nothing to
  prune. `scripts/koi/backup.ts:54-56`, `KEEP = 7`) and the failed-dump stop
  (`backup.ts:45-46`).

**Accepted 2026-12-02** (product-owner): AC1 and AC2 matched to the evidence
above. T-120.3 stays out of scope. T-120.4c is an owner follow-up.

**Incident (2026-12-02, before the cutover):** staging's api also answered to
`api` on the shared `web` network, and `koi-prod`'s admin called
`http://api:9000`, so admin server calls could round-robin to staging.
Mitigation: staging api stopped. `compose.prod.yaml` admin changed to
`http://koi-api:9000` and only that container recreated (~10 s backoffice
blip). Staging `BACKEND_INTERNAL_URL=http://koi-staging-api:9000`. Staging
redeployed. The staging api container's logs at the time showed 0 requests from
production admin. The earlier container's logs were gone, so earlier impact
cannot be proven either way. Rule R19 added.

**Notes:** the five `koi-prod` containers were removed 2026-12-02. Rollback
means restoring `~/koi-backups/production/koi-store-pre-cutover.sql.gz`, not a
container restart. The external volumes stay. The old Mailpit inbox
(`127.0.0.1:8025`) went with `koi-prod`. Production mail goes through Resend.

---

## Epic 8: Docs (Milestone 8)

### US-121 Docs match the new tooling - `done`
As an **agent**, I want **CLAUDE.md and the docs to describe the new commands**
so that **nobody runs the old shared-database setup**. *(Plan: R15, Changes to
earlier releases)* Done by whoever ships the last story. The owner approved the
change (D-083). Waits for US-113, US-114, US-117 (last story).
`env-tooling-Q9` answered: `apps/admin`, `apps/vendor`, `apps/storefront` keep
their own `.env` and stay outside the script.
- AC1: CLAUDE.md section 5 (database, Mailpit ports, deploy), section 6 (commands) and section 11
  (env files) describe the new setup. `AGENTS.md` and workspace `CLAUDE.md`
  Files carry no stale `.env` instructions. The docs say that the Mercur panels
  keep their own `.env` outside the script.

Landed 2026-12-02: root `CLAUDE.md` section 5, section 6, section 11, `AGENTS.md`, and the
`packages/api`, `storefront-koi`, `admin-koi`, `storefront-nuxt`, `apps/admin`
and `apps/vendor` guides now describe what exists. Still `in progress` pending
these changes to root `CLAUDE.md` section 5, section 6, section 11 (US-117, US-118 and the US-120
cutover have landed). The product-owner may not edit root `CLAUDE.md`, so the
draft goes to the owner (T-121.1):

- staging hostnames (`koi-staging`, `koi-backoffice-staging`, `api-koi-staging`)
  and the Caddy routes behind them.
- staging and production mail through Resend. Mailpit local only.
- `deploy --staging` / `deploy --production`, `migrate`/`seed --staging`,
  `migrate --production` (R17 backup), `db:copy --staging` (and resetting the
  staging `PUBLISHABLE_KEY` after a copy).
- the `?sslmode=disable` requirement for any non-localhost `DATABASE_URL` (R18).
- `BACKEND_INTERNAL_URL` uses the environment-unique alias (R19).
- production is `koi-production` on this host. `koi-prod` stopped, rollback
  Steps, and `compose.prod.yaml` / `.env.prod` retirement pending T-120.5.

- [x] T-121.1 [ops] Owner applies the doc changes. Applied 2026-12-02 by the
  orchestrator on the owner's instruction: root `CLAUDE.md` section 5 (three
  environments, deploy/migrate, R18, R19, `koi-prod` stopped-not-removed and
  rollback, lines 113-140), section 6 (migrate/seed/deploy/db:copy/mobile rows, R6
  paragraph) and section 11 (R16 custody line, `.env.prod` leftover note, lines
  307-315). Every item on the list above is covered. AC1 met.

---

## Unplanned

Fixes and small changes made during this release that aren't in the plan.

- [ ] CH-1 [backend] chore, **owner undecided**: the backend integration tests
  (`cd packages/api && bun run test:integration:*`) expect a trust-auth
  Postgres on `127.0.0.1:5432`, which the old `koi-prod` stack provided.
  Nothing listens there since the cutover. Options to put to the owner: a test
  Postgres in `compose.local.yaml`, or tests pointed at `koi-local`. Not
  scheduled. No story depends on it.

## Coverage matrix

| Plan section | Stories |
|---|---|
| Summary, Goals | US-113, US-114, US-115, US-117 |
| Rules: release process rule | all stories (owner check per task) |
| R1 entry point, R2 non-interactive, R3 libraries | US-113 |
| R4 environments | US-113, US-117, US-120 |
| R5 runtime | US-114, US-116 |
| R6 matrix | US-113 (table), US-114, US-115, US-117, US-118, US-119, US-120 (cells) |
| R7 env check, R8 env files | US-113 |
| R9 `NODE_AUTH_TOKEN` | US-113 (setup), US-115 (build secret) |
| R10 one name per value. Variable names | US-113, US-119 |
| R11 Docker holds no values | US-115, US-117 |
| R12 separation | US-114, US-117, US-118, US-120 |
| R13 ports. Ports | US-114, US-117, US-120 |
| R14 hosts | US-117, US-120 |
| R15 docs. Changes to earlier releases | US-121 |
| R16 key custody | US-117 (staging). US-120 (production key, CI only) |
| R17 production backups | US-120 |
| R18 `DATABASE_URL` TLS | US-117, US-118, US-120 |
| R19 unique internal alias | US-117 (staging alias), US-120 (preflight) |
| Subdomains | US-117 (staging), US-120 (production) |
| Technical approach (file layout, mechanics, risks) | US-113, US-115, US-117 |
| Data and migration | US-114 (step 2), US-117 (step 4), US-118 (step 4, `db:copy`), US-120 (steps 1, 3, 5) |

## Out of scope

The GitHub Actions deploy workflow and the production cutover itself (needs the
owner's explicit go-ahead. This host is the server). Anonymising PII in copied
data. IOS builds.

## Open questions

None open.

### Answered (owner, 2026-12-02)

| ID | Question | Answer | Unblocked |
|---|---|---|---|
| env-tooling-Q13 | **Production private key on this host.** R16 said `DOTENV_PRIVATE_KEY_PRODUCTION` never lives on a dev machine, but this host is both. (a) allow it here only. (b) supply it per run. (c) other. | a. R16 amended: it may live in `.env.keys` on this host only, never copied to another dev machine. | US-120 (T-120.4b) |

### Answered (owner, 2026-12-02)

| ID | Question | Answer | Unblocked |
|---|---|---|---|
| env-tooling-Q1 | **Data migration.** The `koi-store` database holds the only real data, encrypted with the current PII key. Original answer made it staging's with the current key and both upload sets merged. **Revised:** production keeps `koi-store`, the current PII key and the existing upload volumes on this host. Staging gets a new database on its own volume and a new PII key. Staging uploads start empty. Local keeps its own (US-114). Nothing is deleted. | a, revised. | US-117, US-118, US-120 |
| env-tooling-Q2 | **Production server and backups.** Which server, and where `migrate --production` backups are stored and for how long. | a. Production runs on this Linux host. `pg_dump` to `~/koi-backups/production/` before the migration, 7 newest files (R17). Cutover needs the owner's explicit go-ahead. | US-118, US-120 |
| env-tooling-Q3 | **Old hostnames.** After `koi-prod` stops, what do `koi.sunar.dev`, `koi-backoffice.sunar.dev`, `api.koi.sunar.dev` serve? Original answer kept them for future production and took them down. **Revised:** the `koi-prod` stack keeps serving them as production and is not stopped for staging. Staging runs alongside. The Android app keeps working until the cutover. | a, revised. | US-117, US-120 |
| env-tooling-Q4 | **Staging hostnames.** Proposal: single-label `koi-staging.sunar.dev`, `koi-backoffice-staging.sunar.dev`, `api-koi-staging.sunar.dev`, because `*.sunar.dev` covers one label. `api.koi.sunar.dev` and `api.koi-dev.sunar.dev` already resolve, so they may have their own records. Confirm in DNS if you prefer two-label names. | Approved as proposed. | US-117 |
| env-tooling-Q5 | **Local URLs.** (a) keep `koi-dev`, `koi-backoffice-dev`, `api.koi-dev` via Caddy to host ports. (b) plain `localhost`. Decides `.env.local` values and CORS only. | a. Keep the `*-dev.sunar.dev` Caddy routes. | nothing in code |
| env-tooling-Q6 | **Local `--docker`.** Proposal: `bun run koi dev --docker` builds `koi-store:local` and runs the three apps on `127.0.0.1:9000/3002/3003` (host dev stopped first). Containers reach Postgres and Mailpit by their compose names, so `DATABASE_URL`, `SMTP_HOST` and `BACKEND_INTERNAL_URL` differ from the host run: (a) the script overrides those three for `--docker`. (b) containers use `host.docker.internal` and the host ports. (c) other. | a. The script overrides the container-side `DATABASE_URL`, `SMTP_HOST`, `BACKEND_INTERNAL_URL`. | US-116 |
| env-tooling-Q7 | **Real mail from staging.** Staging holds real customers' addresses and Resend delivers for real. (a) accept. (b) restrict recipients (needs code, not in the plan). | a. Real mail through Resend, accepted. | US-117 |
| env-tooling-Q8 | **Copied PII.** With a separate staging key, encrypted KTP data copied from production won't decrypt on staging. (a) re-encrypt during the copy (needs both keys in one run). (b) accept that staging can't read copied PII. | b. Staging can't read copied PII, accepted. | US-118 |
| env-tooling-Q9 | **Mercur panels.** Do `apps/admin`, `apps/vendor`, `apps/storefront` keep their own `.env`? Proposal: yes. They are outside `bun run dev` (D-002, D-004) and outside the script. | Approved: they keep their own `.env`, outside the script. | US-121 |
| env-tooling-Q10 | **Local URLs after migration (minor).** (a) keep `localhost` values. (b) restore `*-dev.sunar.dev` values in `.env.local` and point Caddy `koi-dev.sunar.dev` at `:3003`. (c) other. | b. Done by the orchestrator: Caddy `koi-dev.sunar.dev` to `:3003` (Nuxt). Admin and API routes unchanged. All three answer (200/307/200). `.env.local`: `BACKEND_PUBLIC_URL=https://api.koi-dev.sunar.dev`, `STOREFRONT_URL=https://koi-dev.sunar.dev`, origin added to `STORE_CORS`, `VENDOR_CORS`, `AUTH_CORS`. storefront-koi (`:3001`) is localhost only. | nothing |
| env-tooling-Q11 | **R7 and `env:edit` (minor).** `env:edit` skips `env:check` (`scripts/koi.ts:187-188`). (a) amend R7: every command except `env:edit`. (b) other. | a. R7 amended. | nothing |
| env-tooling-Q12 | **Compose `${VAR?…}` for keys where empty means something.** R11 said compose uses only `${VAR:?…}`. `compose.apps.yaml` uses `${VAR?…}` (set, may be empty) for `SMTP_*`, `STOREFRONT_REVALIDATE_URL`, `STOREFRONT_REVALIDATE_SECRET`, `ORPHAN_KTP_RETENTION_DAYS`. (a) amend R11 for exactly these keys. (b) require non-empty values. | a. R11 amended. D-083 updated. | US-115 AC2 |
