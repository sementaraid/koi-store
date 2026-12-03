import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  telemetry: false,

  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
    // Dev only: the browser reaches the dev server through Caddy (CLAUDE.md §5).
    server: { allowedHosts: ['koi-dev.sunar.dev'] },
  },

  alias: {
    '@acme/api/_generated': fileURLToPath(
      new URL('../../packages/api/.mercur/routes.d.ts', import.meta.url),
    ),
  },

  typescript: {
    tsConfig: {
      compilerOptions: {
        noUncheckedIndexedAccess: false,
        verbatimModuleSyntax: false,
      },
    },
  },

  runtimeConfig: {
    public: {
      // No literal fallbacks (R11): an unset value is '' and use-sdk.ts throws.
      // Web: Docker overrides these at runtime with NUXT_PUBLIC_MEDUSA_BACKEND_URL
      // and NUXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY. Mobile (`generate:mobile`) has no
      // runtime override, so the build env must carry BACKEND_PUBLIC_URL and
      // PUBLISHABLE_KEY (the `mobile` command injects them).
      medusaBackendUrl: process.env.BACKEND_PUBLIC_URL ?? '',
      medusaPublishableKey: process.env.PUBLISHABLE_KEY ?? '',
    },
  },

  app: {
    head: {
      title: 'Koi Store',
      htmlAttrs: { lang: 'id' },
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        {
          rel: 'preload',
          as: 'font',
          type: 'font/woff2',
          href: '/fonts/instrument-sans-latin.woff2',
          crossorigin: 'anonymous',
        },
      ],
    },
  },

  // Web is SSR (the default). The Capacitor apps have no server, so
  // `--envName mobile` turns SSR off and `nuxt generate` emits a static SPA.
  $env: {
    mobile: { ssr: false },
  },
})
