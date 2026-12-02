# Koi Store

Indonesian koi auction platform. The backend is Mercur 2.3.7 (Medusa 2.21.2);
every screen is custom.

## Quick Start

You need bun, Docker (local Postgres and Mailpit run in containers), and the
dotenvx decryption keys for the env files. `.env.keys` is gitignored; ask the
owner for it.

1. Install dependencies with the token from the env file:

   ```bash
   bun run koi setup
   ```

2. Start local Postgres and Mailpit, then the API and apps with hot reload:

   ```bash
   bun run koi dev
   ```

3. Open these:

   | What | URL |
   |---|---|
   | API | http://localhost:9000 |
   | Storefront | http://localhost:3001 |
   | Admin | http://localhost:3002 |
   | Nuxt storefront | http://localhost:3003 |

`bun run dev` is the same as `bun run koi dev`. Other environments: add
`--staging` or `--production`.

## Commands

Run from the repo root unless noted.

| Task | Command |
|---|---|
| Dev | `bun run koi dev` |
| Build | `bun run koi build` |
| Lint | `bun run lint` |
| Backend route types | `cd packages/api && bun run codegen` |
| Backend tests | `cd packages/api && bun run test:unit` (also `test:integration:http`, `test:integration:modules`) |
| Seed koi data | `bun run koi seed --local` |
| Koi app check (tsc + tests + lint) | `cd apps/storefront-koi && bun run check` (same in `apps/admin-koi`) |
| UI kit type check | `cd packages/ui && bun run tsc` |

## Layout

- `packages/api`: Mercur/Medusa backend
- `packages/ui`: shared design system (`@koi/ui`)
- `apps/storefront-koi`: customer site and Farmer area (Next.js)
- `apps/admin-koi`: admin app (Next.js)
- `apps/storefront-nuxt`: Nuxt web and mobile builds
- `apps/admin`, `apps/vendor`: Mercur's stock panels, reference only (see `CLAUDE.md`)

## Docs

`docs/README.md` maps the project docs: the active release, owner decisions,
and the process. `CLAUDE.md` holds the engineering rules. For Mercur and Medusa
APIs, read `node_modules/@mercurjs/docs/llms.txt` (offline, version-matched)
or the online docs at https://docs.mercurjs.com.
