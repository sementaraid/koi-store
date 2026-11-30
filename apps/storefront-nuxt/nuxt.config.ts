import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  telemetry: false,

  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },

  app: {
    head: {
      title: 'Koi Store',
      htmlAttrs: { lang: 'id' },
      // viewport-fit=cover lets the mobile shell draw under the notch and home bar.
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' }],
    },
  },

  // Web is SSR (the default). The Capacitor apps have no server, so
  // `--envName mobile` turns SSR off and `nuxt generate` emits a static SPA.
  $env: {
    mobile: { ssr: false },
  },
})
