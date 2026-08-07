export default defineNuxtConfig({
  compatibilityDate: '2026-06-16',
  devtools: { enabled: true },
  experimental: {
    typedPages: true,
    viteEnvironmentApi: true,
    normalizePageNames: true,
    watcher: 'builder',
  },
  routeRules: {
    '/': { prerender: true },
    '/nutricion': { prerender: true },
  },
  modules: ['@nuxt/ui', '@nuxtjs/i18n', '@vueuse/nuxt', 'motion-v/nuxt'],
  css: ['~/assets/css/main.css'],
  icon: { clientBundle: { scan: true } },
  i18n: {
    defaultLocale: 'es',
    strategy: 'no_prefix',
    baseUrl: 'https://ateneanutricion.com',
    locales: [
      { code: 'es', name: 'Español', language: 'es-MX' },
      { code: 'en', name: 'English', language: 'en' },
    ],
  },
  vite: { css: { transformer: 'lightningcss' } },
  nitro: {
    cloudflare: {
      wrangler: {
        name: 'ateneanutricion',
        observability: {
          logs: { enabled: true, invocation_logs: true },
          // @ts-expect-error - traces is not yet in the types:
          traces: { enabled: true },
        },
      },
    },
  },
})
