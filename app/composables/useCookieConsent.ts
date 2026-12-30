export type CookieConsent = 'accepted' | 'declined'

export default function useCookieConsent() {
  return useLocalStorage<CookieConsent | null>('cookie-consent', null, {
    writeDefaults: false,
  })
}
