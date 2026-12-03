# Koi Store: Env Tooling Plan

2026-12-02 - Owner

Status: approved - Approved by owner: rules R1 - R15 approved in session
2026-12-02 (D-083). The naming, port, file and subdomain tables and the `setup`
row of R6 approved 2026-12-02 (owner raised no objection). Open questions
Q1 - Q12 answered 2026-12-02. R7 and R11 amended and R16 added by the owner
2026-12-02. Later the same day the owner answered Q2 and revised Q1 and Q3:
production runs on this host and keeps the `koi-store` database and the current
`PII_ENCRYPTION_KEY`. Staging gets a new database and a new PII key, alongside
`koi-prod`, which keeps serving the production hostnames. R17 (production
backups) and R18 (`DATABASE_URL` TLS) added. R19 (unique internal alias) and
the production cutover followed. The revised answers supersede the
earlier ones.

## Summary

One entry point, `scripts/koi.ts`, runs every environment task (dev, build,
deploy, migrate, seed, db copy, mobile build, env editing) for three
environments: local, staging and production. Values live in dotenvx-encrypted
env files committed to the repo, one name per value, checked against one
`.env.template`. Docker files hold no values. Local work moves off the database
it shares with the Docker stack today, this host gets a staging stack to
rehearse releases on, as `docs/releases/mvp/plan.md` (Path to beta, upgrade
steps) asks, and production also runs on this host (`env-tooling-Q2`).

## Goals

- One command, one matrix: what may run where is written once, in one table.
- Every value in one place per environment, encrypted, with one name.
- Local, staging and production never share a database or a PII key.
- Docker builds fail on a missing value instead of falling back to a stale
  default.

**Out of scope:** the GitHub Actions deploy workflow and the production cutover
itself, which needs the owner's explicit go-ahead (US-120, this host is the
server, `env-tooling-Q2`). Anonymising PII in copied data. IOS builds (the
`mobile` command does what today's Android command does).

## Users and roles

Owner and agents only. No customer, farmer or admin behaviour changes. Mail on
staging reaches real inboxes through Resend. The owner accepted this
(`env-tooling-Q7`).

## Rules

**Release-specific process rule (replaces the qa step for this release):** the
orchestrator (main session) runs the runtime tests on local and sends errors
back. The owner runs only the steps that need a terminal (TTY) (owner,
2026-12-02. Until then the owner tested by hand). Builder agents write the code
and run only static checks that touch nothing live (`tsc`, lint). They do not
start the stack, run migrations or seeds, run end-to-end tests, or read or write
`.env.local`, `.env.staging`, `.env.production` or `.env.keys` (CLAUDE.md section 11).
A story is `done` when the runtime tests passed and the owner and the
product-owner have accepted it, the product-owner having matched the evidence
to every acceptance criterion. Code bar: readable
and maintainable, small focused functions, one place for the matrix, error
messages that say what is missing and how to fix it.

**Task tags in this release:** `[backend]` also covers the repo-root tooling
files (`scripts/`, root `package.json`, `turbo.json`, `.gitignore`,
`.dockerignore`, `Dockerfile`, compose files). `[frontend]` covers the Koi
apps' config files (`next.config.ts`, `nuxt.config.ts`). `[ops]` is the owner's
hands-on work (keys, env values, Caddy, Resend, Docker cutover).

- **R1 One entry point.** `scripts/koi.ts`, run by bun. Root scripts route
  through it (`"dev": "bun scripts/koi.ts dev"`), so `bun run dev --staging`
  passes flags through. `bun run koi` with no arguments opens a menu: command to
  environment to runtime to confirm. With flags, no prompts.
- **R2 Non-interactive.** When stdin is not a TTY or `CI=true`, the script never
  prompts. A missing flag or a needed confirmation without `--yes` is an error
  that names the flag.
- **R3 Libraries.** `@clack/prompts` (menus, confirm, spinner, colours) and
  `@dotenvx/dotenvx` (encrypted env). Flags with `util.parseArgs`, shell with
  `Bun.$`. No inquirer, chalk or prompts. *Amended (owner, 2026-12-02):*
  commands that need the terminal (turbo TUI, dev server colours,
  `bun install`) use `Bun.spawn` with `stdio: "inherit"` instead of `Bun.$`,
  because `Bun.$` pipes stdout. `@types/bun@1.4.3` is approved as a root
  devDependency for the `scripts/` type check.
- **R4 Environments.** `--local` (default), `--staging`, `--production`, as in
  D-083. Exactly one applies.
- **R5 Runtime.** Default: bun on the host with hot reload. `--docker`: build the
  production image and run it locally (not a dev container). Local Postgres and
  Mailpit always run in Docker. *(Observed 2026-12-02: `dev --docker` reuses
  `koi-store:local` when it exists and prints when it was built. Run
  `build --local --docker` after app code changes.)*
- **R6 Matrix.** A cell marked "no" exits with an error before anything runs.

  | command | local | staging | production |
  |---|---|---|---|
  | `dev` | yes | no | no |
  | `build` | yes | yes | yes |
  | `deploy` | no | yes | yes. Type `production` to confirm, or `--yes` in CI |
  | `migrate` | yes | yes, with confirm | yes. R17 backup first, then confirm |
  | `seed` | yes | yes, with confirm | no |
  | `db:copy` (production to staging) | no | yes | no |
  | `mobile` | yes | yes | yes |
  | `env:edit` / `env:check` | yes | yes | yes |
  | `setup` (`bun install`) | yes | no | no |

  `setup` is local only because it installs on this host. Docker builds install
  inside the image (R9).
- **R7 Env check.** `env:check` decrypts the chosen env file and fails, listing
  every key in `.env.template` that the file lacks. An empty value counts as
  present, so a key that doesn't apply to an environment is kept with an empty
  value. It also fails if a committed env file holds a value that is not
  encrypted. Every command except `env:edit` runs it first, because `env:edit`
  is how a failing check is fixed (amended, owner 2026-12-02, `env-tooling-Q11`).
- **R8 Env files.** `.env.template` (names only, committed), `.env.local`,
  `.env.staging`, `.env.production` (encrypted, committed), `.env.keys`
  (gitignored, also in the owner's password manager). CI later reads
  `DOTENV_PRIVATE_KEY_STAGING` / `DOTENV_PRIVATE_KEY_PRODUCTION`. The per-workspace
  `.env` files of the Koi workspaces (`packages/api`, `apps/storefront-koi`,
  `apps/admin-koi`, `apps/storefront-nuxt`) are retired. `env:check` warns
  While one still exists.
- **R9 `NODE_AUTH_TOKEN`.** Comes from the env file. `setup` injects it into
  `bun install`. Docker gets it as the existing build secret
  (`--mount=type=secret,id=node_auth_token`).
- **R10 One name per value** (table below). Framework-prefixed names appear only
  in app config files, or as a compose mapping `NAME: ${UNIFIED:?…}`, never in
  an env file.
- **R11 Docker holds no values.** `Dockerfile` `ARG`s have no defaults and
  the build fails when one is empty. Compose uses only `${VAR:?…}`, except
  `${VAR?…}` (must be set, may be empty) for `SMTP_*`,
  `STOREFRONT_REVALIDATE_URL`, `STOREFRONT_REVALIDATE_SECRET` and
  `ORPHAN_KTP_RETENTION_DAYS`, where an empty value has a meaning (amended,
  owner 2026-12-02, `env-tooling-Q12`). Each service
  lists only the variables it needs. No `env_file`. `NEXT_PUBLIC_*` values are
  present at build time, so the image is built per environment
  (`koi-store:local`, `koi-store:staging`, `koi-store:production`).
- **R12 Separation.** Each environment has its own database and its own
  `PII_ENCRYPTION_KEY`. Which holds what (owner, 2026-12-02, revised): the
  `koi-store` database and the current PII key stay production's, on the
  existing `koi-store_pg_data` volume. Staging gets a new database on its own
  volume (project `koi-staging`) and a new PII key. It never mounts
  `koi-store_pg_data` or the production upload volumes. Local already has its
  own (US-114). `db:copy` fills staging from `koi-store`.
- **R13 Ports.** Staging and production publish no Postgres or Mailpit port.
  Local uses the host ports below. Mailpit is local only. Staging mail goes
  through Resend.
- **R14 Hosts.** This host runs local, staging and production. Since the
  cutover (2026-12-02, owner's go-ahead) production is the `koi-production`
  compose project. The old `koi-prod` containers were removed the same day. Its
  external volumes (`koi-store_pg_data`, `koi-prod_api_static`,
  `koi-prod_api_private`) stay and are used by `koi-production`. Staging runs
  alongside.
- **R15 Docs.** CLAUDE.md section 5, section 6 and section 11 are updated when the release ships
  (D-083).
- **R16 Key custody** (owner, 2026-12-02).
  - `.env.keys` is kept in the owner's password manager, ideally in two places.
    GitHub Secrets is not a backup: a stored secret can't be read back.
  - `PII_ENCRYPTION_KEY` for staging and production is also its own item in the
    password manager. Losing it makes encrypted KTP data unreadable for good.
    Every other value can be rebuilt or rotated.
  - `DOTENV_PRIVATE_KEY_PRODUCTION` lives only in the password manager, in CI
    secrets and in `.env.keys` on this host, which is also production (amended,
    owner 2026-12-02, `env-tooling-Q13`). It is never copied to another dev
    machine.
  - Lost key: re-create that env file with a new key. No rotation needed.
    Leaked key: rotate every secret in that environment, because the
    ciphertext stays in git history forever.
- **R17 Production backups** (owner, 2026-12-02, `env-tooling-Q2`).
  `migrate --production` runs `pg_dump` of `koi-store` to
  `~/koi-backups/production/` before the migration and keeps the 7 newest files.
  A failed dump stops the migration.
- **R18 `DATABASE_URL` TLS** (owner, 2026-12-02). Medusa enables TLS for any
  `DATABASE_URL` whose host is not `localhost`/`127.0.0.1` unless the URL
  carries `sslmode=disable` (`@medusajs/utils`,
  `load-module-database-config` `getDefaultDriverOptions`). Against a Postgres
  without TLS the migration hangs about 10 s per connection check and fails
  ("Could not connect to the database while running migrations"). Staging and
  production both use `?sslmode=disable`. `.env.template` says so.
- **R19 Unique internal alias** (owner, 2026-12-02, after the incident under
  Data and migration). Every stack shares the external `web` network, so a bare
  service name such as `api` can resolve to another environment's container.
  `BACKEND_INTERNAL_URL` always uses the environment-unique alias
  (`http://koi-api:9000` production, `http://koi-staging-api:9000` staging),
  never a bare service name. `deploy --production` refuses host `api`.

### Variable names

Names that have one name today keep it. Only values with several names get a
new one. The builder confirms each consumer in code before mapping it.

| Name in env files | Read by | Replaces |
|---|---|---|
| `BACKEND_INTERNAL_URL` | admin-koi, storefront-koi server code | `MEDUSA_BACKEND_URL` (server-side reads) |
| `BACKEND_PUBLIC_URL` | storefront-nuxt (browser, mobile), browser-facing reads in storefront-koi | `MEDUSA_BACKEND_URL` (`nuxt.config.ts:28`), `NUXT_PUBLIC_MEDUSA_BACKEND_URL` |
| `PUBLISHABLE_KEY` | storefront-koi, storefront-nuxt | `NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY`, `NUXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY`, `MEDUSA_PUBLISHABLE_KEY` (`nuxt.config.ts:29`) |
| `STOREFRONT_URL` | api, storefront-koi | `STOREFRONT_URL` (api), `NEXT_PUBLIC_BASE_URL` |
| `STOREFRONT_REVALIDATE_SECRET` | api, storefront-koi | `REVALIDATE_SECRET` (storefront-koi) |
| `SITE_NAME` | storefront-koi, admin-koi | `NEXT_PUBLIC_SITE_NAME` (drifted: "Koi Store" in the old `Dockerfile.prod`, "Koi Auction House" in `compose.prod.yaml`) |
| `SITE_DESCRIPTION` | storefront-koi | `NEXT_PUBLIC_SITE_DESCRIPTION` |
| `DEFAULT_REGION` | storefront-koi | `NEXT_PUBLIC_DEFAULT_REGION` |
| `NODE_AUTH_TOKEN` | `setup`, Docker build secret | same |
| `POSTGRES_HOST_PORT`, `MAILPIT_SMTP_HOST_PORT`, `MAILPIT_UI_HOST_PORT` | `compose.local.yaml` | literals in `compose.prod.yaml` |
| API names unchanged | api | `DATABASE_URL`, `STORE_CORS`, `ADMIN_CORS`, `VENDOR_CORS`, `AUTH_CORS`, `REDIS_URL`, `JWT_SECRET`, `COOKIE_SECRET`, `MERCUR_VENDOR_URL`, `STOREFRONT_REVALIDATE_URL`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `PII_ENCRYPTION_KEY`, `ORPHAN_KTP_RETENTION_DAYS`, `FILE_BACKEND_URL` |

Dropped: `NEXT_PUBLIC_STRIPE_KEY` (in the storefront-koi template, read by no
Koi app). CORS lists and `FILE_BACKEND_URL` repeat the URLs above. dotenvx
variable expansion (`${STOREFRONT_URL}`) can keep one value (to verify in
T-113.2).

### Ports

| Service | local (bun on host) | staging | production |
|---|---|---|---|
| Postgres | `127.0.0.1:5433` (Docker) | not published | not published |
| Mailpit SMTP / UI | `127.0.0.1:1026` / `127.0.0.1:8026` | none (Resend) | none (Resend) |
| API | `localhost:9000` | `web` only, alias `koi-staging-api:9000` | `web` only, alias `koi-api:9000` |
| storefront-koi | `localhost:3001` | not deployed | not deployed |
| admin-koi | `localhost:3002` | `web` only, alias `koi-staging-admin:3002` | `web` only, alias `koi-admin:3002` |
| storefront-nuxt | `localhost:3003` | `web` only, alias `koi-staging-storefront:3001` | `web` only, alias `koi-storefront:3001` |

Taken on this host: `127.0.0.1:5434` (`direct-share-dev-db`). The `koi-prod`
containers that held `127.0.0.1:5432`, `1025`, `8025` were removed 2026-12-02,
so those ports are free.

Local `--docker` (`env-tooling-Q6`, answer a): `bun run koi dev --docker` builds
`koi-store:local` and runs the three apps on `127.0.0.1:9000/3002/3003`, with
host dev stopped first. Containers reach Postgres and Mailpit by their compose
names, so the script overrides the container-side `DATABASE_URL`, `SMTP_HOST`
and `BACKEND_INTERNAL_URL` for `--docker`.

### Subdomains

Caddy lives at `~/apps/caddy`, outside this repo. A DNS wildcard `*.sunar.dev`
covers one label only, so staging uses single-label names (approved,
`env-tooling-Q4`).

| Env | Storefront | Admin | API | Upstream |
|---|---|---|---|---|
| local | `koi-dev.sunar.dev` | `koi-backoffice-dev.sunar.dev` | `api.koi-dev.sunar.dev` | `host.docker.internal:3003/3002/9000` (storefront is Nuxt. `env-tooling-Q5`, `-Q10`). storefront-koi (`:3001`) has no public route, localhost only |
| staging | `koi-staging.sunar.dev` | `koi-backoffice-staging.sunar.dev` | `api-koi-staging.sunar.dev` | aliases `koi-staging-storefront:3001`, `koi-staging-admin:3002`, `koi-staging-api:9000` on `web` |
| production | `koi.sunar.dev` | `koi-backoffice.sunar.dev` | `api.koi.sunar.dev` | project `koi-production` since the 2026-12-02 cutover: aliases `koi-storefront:3001`, `koi-admin:3002`, `koi-api:9000` on `web` (the same aliases `koi-prod` had, so Caddy did not change) |

## Changes to earlier releases

- `mvp`, and CLAUDE.md section 5: "Dev and prod share one Postgres (`koi-store`,
  `127.0.0.1:5432`)". New: each environment has its own database (D-083).
- CLAUDE.md section 5: Mailpit on `1025`/`8025` for everything. New: Mailpit is local
  only, on `1026`/`8026`. Staging mail goes through Resend (D-083, extends
  D-013).
- CLAUDE.md section 5: deploy with
  `docker compose --env-file .env.prod -f compose.prod.yaml up -d --build`. New:
  `bun run koi deploy --staging` (D-083).
- CLAUDE.md section 11: per-workspace `.env` files, `.env.template` per workspace. New:
  one root `.env.template`, encrypted `.env.<env>` files (D-083).
- `mvp` code: `compose.prod.yaml` publishes Postgres for host dev and holds
  literal values. The old `Dockerfile.prod` `ARG`s had defaults. Both change
  (R11, R13). `Dockerfile.prod` was renamed to `Dockerfile` on 2026-12-02 with
  no behavioural effect. Image tags are unchanged.

## Technical approach

**File layout** (the builder may merge files where that is smaller):

```
scripts/koi.ts              entry: flags or menu, then dispatch
scripts/koi/matrix.ts       the R6 table, the only place it exists
scripts/koi/env.ts          dotenvx load, env:check, env:edit
scripts/koi/commands/*.ts   one file per command
.env.template               every name (R10), no values
.env.local .env.staging .env.production   encrypted, committed
.env.keys                   gitignored
compose.apps.yaml           api, storefront (Nuxt), admin; no values
compose.local.yaml          Postgres + Mailpit for local (project koi-local)
compose.staging.yaml        staging Postgres and upload volumes of its own, `web` aliases (project koi-staging)
compose.production.yaml     production Postgres on external koi-store_pg_data, external koi-prod_api_* volumes, `web` aliases (project koi-production)
Dockerfile                  ARGs without defaults
```

Removed: `compose.prod.yaml` and `.env.prod.template` (T-120.5, 2026-12-02),
the Koi workspaces' `.env.template` files. The owner deletes `.env.prod` and the
per-workspace `.env` files (agents never touch `.env` files).

**Known mechanics:**
- Turbo strips env vars not listed in `turbo.json` `passThroughEnv`
  (CLAUDE.md section 5). The list moves to the R10 names.
- Staging Postgres is not published, so `migrate` and `seed` on staging run in a
  one-off container from the staging image on the staging network.
- Staging mail: the backend registers its SMTP provider only when `SMTP_HOST` is
  set (`packages/api/medusa-config.ts:97-112`, `src/modules/smtp-notification`),
  and Resend offers SMTP at `smtp.resend.com`. So staging likely needs only
  `SMTP_*` values and no code. **To verify** on the first staging send (port,
  `SMTP_SECURE`, auth).
- `.dockerignore` excludes `.env`, `**/.env`, `.env.prod` today. It must also
  exclude `.env.*` and `.env.keys`.
- `.gitignore` ignores `.env.local` and `.env.production.local` today. It must
  stop ignoring `.env.local`, keep ignoring plain `.env` files, and ignore
  `.env.keys`.

**Risks to verify (builder, before relying on them):**
- Bun auto-loads `.env`, `.env.local` and `.env.<NODE_ENV>` from the working
  directory. Run from the root, it could load encrypted strings from
  `.env.local` or `.env.production` into `process.env` before dotenvx decrypts.
  The script must make sure only decrypted values reach child processes.
- Medusa's `loadEnv` in `medusa-config.ts` reads `packages/api/.env` from its
  working directory. A stale per-workspace file must not override the root
  values (R8 warning).

## Data and migration

No schema change. The upgrade moves data and files, never deletes them.

1. **Owner backs up** the `koi-store` database (`pg_dump`) and the upload
   folders before any step below.
2. **Local:** project `koi-local`, new volume, Postgres on `5433`. Fresh
   `migrate --local` and `seed --local` with a new PII key. The seed creates a new
   publishable key, which goes into `.env.local`.
3. **Production** (owner, 2026-12-02, revised `env-tooling-Q1`, `-Q3`): runs on
   this host and keeps the `koi-store` database on the existing
   `koi-store_pg_data` volume, the current `PII_ENCRYPTION_KEY` and the
   existing upload volumes. No data moves. The `koi-prod` stack keeps serving
   `koi.sunar.dev`, `koi-backoffice.sunar.dev` and `api.koi.sunar.dev` until
   the owner's cutover (step 5). `migrate --production` backs up per R17.
4. **Staging** (revised `env-tooling-Q1`): a new database on its own
   `koi-staging` volume and a new PII key. It never mounts `koi-store_pg_data`
   or the production upload volumes. Staging uploads start empty. `db:copy`
   fills the database from `koi-store` (US-118). Copied PII stays encrypted
   under the production key and cannot be read on staging, accepted (`-Q8`).
   `koi-prod` keeps running. Staging runs alongside it.
5. **Cutover** (US-120, done 2026-12-02 on the owner's explicit go-ahead):
   permanent backup `~/koi-backups/production/koi-store-pre-cutover.sql.gz`.
   The five `koi-prod` containers stopped, not removed, no volume touched.
   `deploy --production` started `koi-production` on `koi-store_pg_data` and
   `koi-prod_api_static` / `koi-prod_api_private`, with the same PII key, JWT
   and cookie secrets (nobody signed out). About 60 s downtime. Rollback is no
   longer a container restart: the five `koi-prod` containers were removed the
   same day (the external volumes stay). Rollback means restoring
   `~/koi-backups/production/koi-store-pre-cutover.sql.gz`. That backup is
   never pruned. The owner confirmed production the same day.
   `compose.prod.yaml` and `.env.prod.template` are removed (T-120.5). The
   plain, gitignored `.env.prod` is only a lingering local copy. Deleting it is
   owner hygiene and nothing reads it. Production mail now goes through Resend.
   The old Mailpit inbox on `8025` is gone.
6. **Incident (2026-12-02, before the cutover):** staging's api also answered to
   `api` on `web`, and `koi-prod`'s admin called `http://api:9000`, so admin
   server calls could reach staging. Fixed by pointing the admin at
   `http://koi-api:9000` and staging at `http://koi-staging-api:9000`. The
   staging api logs at hand showed 0 requests from production admin. Earlier
   logs were gone, so earlier impact can't be proven either way. Led to R19.

## Milestones

1. Entry point and env files, local (US-113)
2. Local database and mail of its own (US-114)
3. Docker files without values. Production image locally (US-115, US-116)
4. Staging on this host, alongside `koi-prod` (US-117)
5. Copy production to staging (US-118)
6. Mobile build (US-119)
7. Production deploy on this host, cutover on the owner's go-ahead (US-120)
8. Docs (US-121)

## Open questions

None open.

### Answered (owner, 2026-12-02)

- [x] env-tooling-Q13 **a.** R16 amended: `DOTENV_PRIVATE_KEY_PRODUCTION` may
  live in `.env.keys` on this host only, never copied to another dev machine.
  (US-120)
- [x] env-tooling-Q1 **a, revised.** Original answer made `koi-store` and the
  current PII key staging's. Superseded: production keeps the `koi-store`
  database, the current PII key and the existing upload volumes. Staging gets a
  new database on its own volume and a new PII key. Staging uploads start
  empty. Local starts fresh with a new key. Nothing is deleted. (US-117,
  US-118)
- [x] env-tooling-Q2 **a.** Production runs on this Linux host. `migrate
  --production` keeps backups at `~/koi-backups/production/`, 7 newest files
  (R17). Cutover needs the owner's explicit go-ahead. (US-118, US-120)
- [x] env-tooling-Q3 **a, revised.** `koi.sunar.dev`, `koi-backoffice.sunar.dev`
  and `api.koi.sunar.dev` keep serving production: the `koi-prod` stack stays
  up until the cutover and is not stopped for staging. Staging runs alongside
  on the new names. The Android app keeps working until the cutover. (US-117,
  US-120)
- [x] env-tooling-Q4 **Approved:** `koi-staging.sunar.dev`,
  `koi-backoffice-staging.sunar.dev`, `api-koi-staging.sunar.dev`. (US-117)
- [x] env-tooling-Q5 **a.** Local keeps the `*-dev.sunar.dev` Caddy routes.
- [x] env-tooling-Q6 **a.** For `--docker` local, the script overrides the
  container-side `DATABASE_URL`, `SMTP_HOST`, `BACKEND_INTERNAL_URL` (Ports).
  (US-116)
- [x] env-tooling-Q7 **a.** Staging sends real mail through Resend. Accepted.
  (US-117)
- [x] env-tooling-Q8 **b.** Staging accepts that copied PII encrypted under the
  production key can't be read there. (US-118)
- [x] env-tooling-Q9 **Approved.** `apps/admin`, `apps/vendor`, `apps/storefront`
  keep their own `.env` and stay outside the script. (US-121)
- [x] env-tooling-Q10 **b.** Local is browsed through the `*-dev.sunar.dev`
  routes. Done by the orchestrator: Caddy `koi-dev.sunar.dev` now proxies
  `:3003` (Nuxt). Admin `:3002` and API `:9000` unchanged. All three answered
  (200/307/200). `.env.local` has `BACKEND_PUBLIC_URL=https://api.koi-dev.sunar.dev`,
  `STOREFRONT_URL=https://koi-dev.sunar.dev`, and that origin in `STORE_CORS`,
  `VENDOR_CORS`, `AUTH_CORS` (the preflight rejected it before). (Subdomains)
- [x] env-tooling-Q11 **a.** R7 amended: every command except `env:edit` runs
  `env:check` first.
- [x] env-tooling-Q12 **a.** R11 amended: `${VAR?…}` (must be set, may be empty)
  for `SMTP_*`, `STOREFRONT_REVALIDATE_URL`, `STOREFRONT_REVALIDATE_SECRET`,
  `ORPHAN_KTP_RETENTION_DAYS`. Every other compose key keeps `${VAR:?…}`.

Full options per question: `stories.md`, Open questions.
