import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  telemetry: false,

  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },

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
      medusaBackendUrl: process.env.MEDUSA_BACKEND_URL || 'http://localhost:9000',
      medusaPublishableKey: process.env.MEDUSA_PUBLISHABLE_KEY || 'test_123',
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
      ],
    },
  },

  // Web is SSR (the default). The Capacitor apps have no server, so
  // `--envName mobile` turns SSR off and `nuxt generate` emits a static SPA.
  $env: {
    mobile: { ssr: false },
  },
})
