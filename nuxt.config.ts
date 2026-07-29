export default defineNuxtConfig({
  compatibilityDate: '2026-06-16',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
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
  i18n: {
    defaultLocale: 'es',
    strategy: 'no_prefix',
    detectBrowserLanguage: false,
    locales: [
      { code: 'es', name: 'Español', language: 'es-419' },
      { code: 'en', name: 'English', language: 'en' },
    ],
    baseUrl: 'https://ateneanutricion.com',
  },
  vite: {
    css: { transformer: 'lightningcss' },
  },
  typescript: { tsConfig: { compilerOptions: { noUnusedLocals: true } } },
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
