declare global {
  interface Window {
    dataLayer: unknown[]
  }
}

export default defineNuxtPlugin(() => {
  const id = useRuntimeConfig().public.GA_ID
  if (!id) return

  window.dataLayer = window.dataLayer || []
  const gtag: (...args: unknown[]) => void = function () {
    // gtag.js only processes queued Arguments objects, not arrays
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments)
  }

  gtag('js', new Date())
  gtag('config', id)

  useRouter().afterEach((to, from, failure) => {
    if (failure || to.fullPath === from.fullPath) return
    gtag('event', 'page_view', {
      page_path: to.fullPath,
      page_location: window.location.href,
    })
  })

  onNuxtReady(() => {
    const script = document.createElement('script')
    script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`
    script.async = true
    document.head.append(script)
  })
})
