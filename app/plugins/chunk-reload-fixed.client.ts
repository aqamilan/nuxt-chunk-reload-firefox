// Nuxt's nuxt:chunk-reload plugin plus the suggested fix: no reload while the page is being left
export default defineNuxtPlugin((nuxtApp) => {
  if (!useRuntimeConfig().public.isFixed) {
    return
  }

  const router = useRouter()
  const chunkErrors = new Set<unknown>()
  let isLeaving = false

  window.addEventListener('beforeunload', () => { isLeaving = true })
  window.addEventListener('pageshow', () => { isLeaving = false })

  router.beforeEach(() => { chunkErrors.clear() })
  nuxtApp.hook('app:chunkError', ({ error }) => { chunkErrors.add(error) })

  router.onError((error, to) => {
    if (chunkErrors.has(error) && !isLeaving) {
      reloadNuxtApp({ path: to.fullPath, persistState: true })
    }
  })
})
