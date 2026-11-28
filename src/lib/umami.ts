import { CONSENT_STORAGE_KEY, CONSENT_VERSION } from './cookieConsent'

/**
 * Umami Cloud page views (the shared "ASafariM" website). Cookie-less, but the cookie policy promises
 * analytics only with consent, so a page view is sent only after "Accept all" in the cookie banner:
 * the tracker's data-before-send hook reads the stored choice before every send. Do Not Track is honoured
 * too. Production builds only, and only on asafarim.be (data-domains).
 *
 * UMAMI_WEBSITE_ID overrides the website id; an empty value turns it off.
 */
export const UMAMI_SCRIPT_URL = 'https://cloud.umami.is/script.js'
export const DEFAULT_UMAMI_WEBSITE_ID = 'e7efaf01-0f6e-466a-98d5-05cd9bf580e5'
export const UMAMI_DOMAINS = 'asafarim.be,www.asafarim.be'
export const UMAMI_BEFORE_SEND = 'devtoolsUmamiBeforeSend'

export function umamiWebsiteId(env: Record<string, string | undefined> = process.env): string | null {
  if (env.NODE_ENV !== 'production') return null
  const id = (env.UMAMI_WEBSITE_ID ?? DEFAULT_UMAMI_WEBSITE_ID).trim()
  return id || null
}

/**
 * Defines the hook in the browser: the payload when the visitor chose "Accept all", otherwise null (no send).
 * A plain literal (no values spliced into code); the key and version must match lib/cookieConsent.ts, which the
 * check below enforces in development.
 */
export const UMAMI_BEFORE_SEND_SCRIPT =
  "window.devtoolsUmamiBeforeSend=function(t,p){try{var c=JSON.parse(localStorage.getItem('asafarim-devtools-cookie-consent')||'null');return c&&c.version===2&&c.choice==='accepted'?p:null}catch(e){return null}};"

if (
  process.env.NODE_ENV !== 'production' &&
  !(
    UMAMI_BEFORE_SEND_SCRIPT.startsWith(`window.${UMAMI_BEFORE_SEND}=`) &&
    UMAMI_BEFORE_SEND_SCRIPT.includes(`'${CONSENT_STORAGE_KEY}'`) &&
    UMAMI_BEFORE_SEND_SCRIPT.includes(`c.version===${CONSENT_VERSION}&&`)
  )
) {
  throw new Error('lib/umami.ts: UMAMI_BEFORE_SEND_SCRIPT is out of step with lib/cookieConsent.ts')
}
