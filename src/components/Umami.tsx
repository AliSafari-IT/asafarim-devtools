import {
  UMAMI_BEFORE_SEND,
  UMAMI_BEFORE_SEND_SCRIPT,
  UMAMI_DOMAINS,
  UMAMI_SCRIPT_URL,
  umamiWebsiteId,
} from '@/lib/umami'

/** Umami page views (analytics.asafarim.site), sent only with analytics consent (lib/umami.ts). Server-rendered into <head>. */
export default function Umami() {
  const websiteId = umamiWebsiteId()
  if (!websiteId) return null
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: UMAMI_BEFORE_SEND_SCRIPT }} />
      <script
        defer
        src={UMAMI_SCRIPT_URL}
        data-website-id={websiteId}
        data-domains={UMAMI_DOMAINS}
        data-do-not-track="true"
        data-before-send={UMAMI_BEFORE_SEND}
      />
    </>
  )
}
