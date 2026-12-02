# Storefront (Nuxt) Guide

Boilerplate for a Nuxt storefront that ships two ways from one codebase:

| Target | Command | Output | Rendering |
|---|---|---|---|
| Web | `bun run build`, then `bun run start` | `.output/server` | SSR (Nitro) |
| iOS / Android | `bun run cap:sync` | `.output/public` copied into `ios/` and `android/` | Static SPA, no server |

Stack: Nuxt 4, Vue 3, Tailwind v4, `@sementaraid/vue` (D-082), Capacitor 8.
Dev server: `bun run koi dev` from the repo root → http://localhost:3003. Caddy
routes `koi-dev.sunar.dev` to it, so `nuxt.config.ts` has
`server.allowedHosts: ['koi-dev.sunar.dev']`. App id: `com.sementaraid.koistore`.

## How the two builds differ

- `nuxt.config.ts` has `$env.mobile = { ssr: false }`. `generate:mobile` runs
  `nuxt generate --envName mobile`, which emits a static SPA for Capacitor.
- Code that runs in the mobile app has no Nitro server: no `server/` routes,
  no server-only data fetching. Anything the app needs must come from the
  backend over HTTP, with an absolute URL.
- The app's origin is `capacitor://localhost` (iOS) or `https://localhost`
  (Android). The backend's `STORE_CORS` must list both before the app can call
  `/store/*`. Not set up yet.

## Native projects

`ios/` and `android/` are generated once with `bunx cap add ios` and
`bunx cap add android` (after a `generate:mobile`), then committed. Building them
needs Xcode (iOS) and Android Studio with a JDK (Android).

## Design system

`@sementaraid/vue` comes from GitHub Packages. The repo root `.npmrc` points the
scope there and reads the token from `NODE_AUTH_TOKEN`, so install with
`bun run koi setup`, which passes that value from the root `.env.local`. The
token needs `read:packages` (plan R9).

To pick up a new design system release, bump the version in `package.json` and
re-run `bun run koi setup`. The ui repo publishes with `pnpm changeset` plus the
Release workflow.

Styles: `app/assets/css/main.css` imports Tailwind, then `@sementaraid/vue/styles.css`.
Components import per entry: `import { Button } from '@sementaraid/vue/button'`.
