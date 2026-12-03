![Koi Store](apps/storefront-nuxt/public/logo.png)

# Koi Store

An Indonesian koi auction platform. Farmers run auctions, customers bid, and the
platform earns fees from a prepaid wallet.

![Bun](https://img.shields.io/badge/Bun-1.4.3-000000?logo=bun&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Mercur](https://img.shields.io/badge/Mercur_2.3.7-1B1B1F)
![Medusa](https://img.shields.io/badge/Medusa_2.21.2-555555?logo=medusa&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL_16-4169E1?logo=postgresql&logoColor=white)
![Redis](https://img.shields.io/badge/Redis_7-DC382D?logo=redis&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js_15-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-61DAFB?logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?logo=tailwindcss&logoColor=white)
![Nuxt](https://img.shields.io/badge/Nuxt_4-00DC82?logo=nuxt&logoColor=black)
![Vue](https://img.shields.io/badge/Vue_3-4FC08D?logo=vuedotjs&logoColor=white)
![Capacitor](https://img.shields.io/badge/Capacitor_8-119EFF?logo=capacitor&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)
![Jest](https://img.shields.io/badge/Jest-C21325?logo=jest&logoColor=white)

## Overview

A **lelang** (auction) belongs to one farmer and consists of **lots**, each
holding one koi. Customers join with a prepaid **saldo** and bid in whole
rupiah. The winner pays the farmer, and the platform collects listing and join
fees.

Mercur 2.3.7 on Medusa 2.21.2 provides the backend only. Every screen is
custom-built on one shared design system (D-001).

The roles are **Customer** (web or WhatsApp), **Farmer**, and **Admin**. A
farmer is an approved customer and uses the same login (D-003). Admins work only
in `apps/admin-koi` (D-002).

Interface copy is in Indonesian. The glossary is in
[docs/product/overview.md](docs/product/overview.md).

## Quick start

You need Bun 1.4.3, Docker, and the gitignored `.env.keys` file from the owner.

```bash
bun run koi setup          # install dependencies
bun run koi migrate --local
bun run koi seed --local   # demo data (every login uses "supersecret")
bun run koi dev            # Postgres, Redis, and Mailpit, then the apps
```

| What | URL |
|---|---|
| API | http://localhost:9000 |
| Admin | http://localhost:3002 |
| Storefront (Nuxt) | http://localhost:3003 |
| Mailpit | http://localhost:8026 |

`bun run dev` is an alias for `bun run koi dev`. It runs the API, `admin-koi`,
and `storefront-nuxt`. `apps/storefront-koi` is not started. The demo logins are
`admin@koi.dev`, `sakura.koi.farm@koi.dev` (farmer), and `budi@koi.dev`
(customer).

The env files (`.env.local`, `.env.staging`, and `.env.production`) are
encrypted with dotenvx. Never edit them by hand. To change a value, run:

```bash
bun run koi env:edit --local set KEY VALUE
```

### After pulling from main

```bash
bun run koi setup             # dependencies may have changed
bun run koi migrate --local   # apply new migrations
bun run koi dev               # compose recreates changed local services
```

A service added to `compose.local.yaml` is created by the next `dev`, `migrate`, or `seed`, because they run `docker compose up --wait`. Run `bun run koi env:check --local` for new variable names. If `REDIS_URL` is empty, the API falls back to in-memory modules instead of Redis.

If you run the apps in Docker with `dev --docker`, the image is not rebuilt automatically. Stop host dev first, because ports 9000, 3002, and 3003 must be free.

```bash
bun run koi build --local --docker   # rebuild koi-store:local from main
bun run koi dev --docker
```

## Commands

| Task | Command |
|---|---|
| Development server | `bun run koi dev` |
| Build the apps | `bun run koi build` |
| Lint | `bun run lint` |
| Migrate (local) | `bun run koi migrate --local` |
| Seed demo data (local) | `bun run koi seed --local` |
| Backend route types | `cd packages/api && bun run codegen` |
| Backend tests | `cd packages/api && bun run test:integration:http` |
| App check (tsc, tests, and lint) | `cd apps/storefront-koi && bun run check` (same in `apps/admin-koi`) |

Staging and production use `--staging` or `--production`. Deploys are
owner-approved, so read [`CLAUDE.md`](CLAUDE.md) first.

## Docs

- [`CLAUDE.md`](CLAUDE.md): engineering rules, workspace map, secrets policy.
- [`docs/README.md`](docs/README.md): what to build and the delivery process.
- [`docs/product/decisions.md`](docs/product/decisions.md): owner decisions.
- [`docs/releases/README.md`](docs/releases/README.md): active plan and stories.
- Mercur and Medusa: `node_modules/@mercurjs/docs/llms.txt` or [docs.mercurjs.com](https://docs.mercurjs.com).

## License

Proprietary. All rights reserved. No part of this repository may be copied,
modified, or distributed without prior written permission from the owner.
