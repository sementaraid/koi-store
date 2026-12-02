# Mercur Marketplace Project

**This is a Mercur marketplace project — an open-source AI-native multi-vendor marketplace built on MedusaJS v2.**

## Read the docs first

Before any non-trivial change, read the **bundled documentation** — it ships as a dependency, so it is offline and version-matched to this project's packages:

1. Index: `node_modules/@mercurjs/docs/llms.txt`
2. Full pages: `node_modules/@mercurjs/docs/content/**/*.mdx`

It covers the domain model (sellers, products, offers, attributes, commissions, payouts, order groups), the CLI, the typed API client, the dashboard SDK, and module references. Don't guess at an API or data model the docs already describe.

### Project Structure

```
├── packages/api/         # Backend API — modules, workflows, links, subscribers
├── apps/admin/           # Admin dashboard — operator panel
├── apps/vendor/          # Vendor portal — seller dashboard
└── blocks.json           # Block configuration and registry aliases
```

## Documentation

- **Bundled docs (read first)**: `node_modules/@mercurjs/docs/llms.txt` → `content/**/*.mdx`
- **Online docs**: https://docs.mercurjs.com
- **MCP Server**: https://docs.mercurjs.com/mcp — connect your AI agent for documentation search
- **llms.txt (online)**: https://docs.mercurjs.com/llms.txt

## Configuration Files

- `blocks.json` — block configuration and registry path aliases
- `packages/api/medusa-config.ts` — MedusaJS configuration
- `apps/admin/vite.config.ts` — admin dashboard build config
- `apps/vendor/vite.config.ts` — vendor portal build config

## Getting Started

```bash
bun run koi setup   # bun install with NODE_AUTH_TOKEN from .env.local
bun run koi dev     # local Postgres + Mailpit, then every Koi app
```

Env values come from one dotenvx-encrypted file per environment at the repo
root (`.env.local`, `.env.staging`, `.env.production`), never per workspace.
Edit them only through `bun run koi env:edit`; see the root `CLAUDE.md` §5 and
§11. The Mercur panels (`apps/admin`, `apps/vendor`, `apps/storefront`) stay
outside `bun run koi` and keep their own `.env`.

This starts:

- Backend API at `http://localhost:9000`
- Customer storefront `apps/storefront-koi` at `http://localhost:3001`
- Admin app `apps/admin-koi` at `http://localhost:3002`
- Nuxt storefront and mobile build `apps/storefront-nuxt` at `http://localhost:3003`

The Mercur panels mount at `http://localhost:9000/dashboard` (admin) and
`http://localhost:9000/seller` (vendor); they are not part of dev (D-002, D-004).
