declare global {
  interface Window {
    dataLayer: unknown[]
    [key: `ga-disable-${string}`]: boolean
  }
}

const LIVE_HOST = 'www.multitexter.com'

export default defineNuxtPlugin((nuxtApp) => {
  const id = useRuntimeConfig().public.GA_ID
  const router = useRouter()
  const consent = useCookieConsent()
  const tracking =
    Boolean(id) &&
    window.location.hostname === LIVE_HOST &&
    consent.value !== 'declined'

  window.dataLayer = window.dataLayer || []
  const gtag: (...args: unknown[]) => void = function () {
    // gtag.js only processes queued Arguments objects, not arrays
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments)
  }

  // ?payment=successful is a one-time marker for conversion tags. Drop it once
  // the page view has it, so a refresh or bookmark doesn't count the payment again.
  const clearPaymentMarker = () => {
    const { query } = router.currentRoute.value
    if (!('payment' in query)) return
    router.replace({ query: { ...query, payment: undefined } })
  }

  let lastLocation = ''
  // Unhead writes the new <title> in a setTimeout queued at page:finish,
  // so wait one more task to read the right title.
  const trackPageView = () => {
    setTimeout(() => {
      if (tracking && window.location.href !== lastLocation) {
        lastLocation = window.location.href
        gtag('event', 'page_view', {
          page_location: window.location.href,
          page_title: document.title,
        })
      }
      clearPaymentMarker()
    })
  }

  if (tracking) {
    gtag('js', new Date())
    gtag('config', id, { send_page_view: false })

    // Google's opt-out flag; later visits skip loading GA altogether
    watch(consent, (value) => {
      window[`ga-disable-${id}`] = value === 'declined'
    })
  }

  onNuxtReady(() => {
    trackPageView()
    nuxtApp.hook('page:finish', trackPageView)

    if (!tracking) return
    const script = document.createElement('script')
    script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`
    script.async = true
    document.head.append(script)
  })

  return { provide: { gtag } }
})
