declare global {
  interface Window {
    dataLayer: unknown[]
  }
}

const LIVE_HOST = 'www.multitexter.com'

export default defineNuxtPlugin((nuxtApp) => {
  const id = useRuntimeConfig().public.GA_ID

  window.dataLayer = window.dataLayer || []
  const gtag: (...args: unknown[]) => void = function () {
    // gtag.js only processes queued Arguments objects, not arrays
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments)
  }

  if (id && window.location.hostname === LIVE_HOST) {
    gtag('js', new Date())
    gtag('config', id, { send_page_view: false })

    let lastLocation = ''
    // Unhead writes the new <title> in a setTimeout queued at page:finish,
    // so wait one more task to read the right title.
    const trackPageView = () => {
      setTimeout(() => {
        if (window.location.href === lastLocation) return
        lastLocation = window.location.href
        gtag('event', 'page_view', {
          page_location: window.location.href,
          page_title: document.title,
        })
      })
    }

    onNuxtReady(() => {
      trackPageView()
      nuxtApp.hook('page:finish', trackPageView)

      const script = document.createElement('script')
      script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`
      script.async = true
      document.head.append(script)
    })
  }

  return { provide: { gtag } }
})
