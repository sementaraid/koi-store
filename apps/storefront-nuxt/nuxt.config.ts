import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  telemetry: false,

  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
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

  $env: {
    mobile: { ssr: false },
  },
})
