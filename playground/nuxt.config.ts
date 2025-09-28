export default defineNuxtConfig({
  modules: [
    '@pinia/nuxt',
    '../src/module'
  ],
  piniaPluginStorage: {
    namespace: 'playground-app',
    version: '1.0.0',
    debounceDelayMs: 300
  },
  devtools: { enabled: true }
})