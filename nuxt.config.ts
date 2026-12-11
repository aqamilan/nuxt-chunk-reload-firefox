const isFixed = !!process.env.FIX

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  // FIX=1: Nuxt's chunk-reload plugin off, app/plugins/chunk-reload-fixed.client.ts instead
  experimental: isFixed ? { emitRouteChunkError: 'manual' } : {},
  runtimeConfig: { public: { isFixed } },
})
