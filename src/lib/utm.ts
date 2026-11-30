// Visit attribution for lead forms.
//
// Two touches are kept in localStorage so they survive closing the tab:
//   - first: how the visitor originally found the site (kept 90 days)
//   - last:  the most recent visit that came from somewhere (a search engine,
//            a campaign link, another site). A plain direct visit or a reload
//            never overwrites it, so returning by bookmark keeps the source.
// Every form sends both with the lead; the server classifies the channel
// (src/lib/leads/attribution.ts) and tags it in Follow Up Boss.

export interface Touch {
  at: string
  /** Path and query of the first page seen on this visit. */
  landingPage: string
  /** Full referring URL, or undefined for a direct visit. */
  referrer?: string
  utmSource?: string
  utmMedium?: string
  utmCampaign?: string
  utmContent?: string
  utmTerm?: string
  gclid?: string
  fbclid?: string
  msclkid?: string
}

export interface VisitAttribution {
  first: Touch
  last: Touch
}

export interface UtmAndReferrer {
  utmSource?: string
  utmMedium?: string
  utmCampaign?: string
  utmContent?: string
  utmTerm?: string
  referrer?: string
  /** First and latest touch, for the server to classify. */
  attribution?: VisitAttribution
}

const STORAGE_KEY = 'dhg-attribution-v1'
const FIRST_TOUCH_TTL_MS = 90 * 24 * 60 * 60 * 1000
const OWN_HOSTS = /(^|\.)doyouneedahome\.com$|^localhost$|^127\.0\.0\.1$/

let memory: VisitAttribution | undefined

function clip(v: string | null | undefined, max = 300): string | undefined {
  const t = (v ?? '').trim()
  return t ? t.slice(0, max) : undefined
}

function currentTouch(): Touch {
  const params = new URLSearchParams(window.location.search)
  return {
    at: new Date().toISOString(),
    landingPage: clip(window.location.pathname + window.location.search, 500) ?? '/',
    referrer: clip(document.referrer, 500),
    utmSource: clip(params.get('utm_source'), 100),
    utmMedium: clip(params.get('utm_medium'), 100),
    utmCampaign: clip(params.get('utm_campaign'), 100),
    utmContent: clip(params.get('utm_content'), 100),
    utmTerm: clip(params.get('utm_term'), 100),
    gclid: clip(params.get('gclid'), 200),
    fbclid: clip(params.get('fbclid'), 200),
    msclkid: clip(params.get('msclkid'), 200),
  }
}

/** True when this page load came from somewhere other than our own pages. */
function isExternalTouch(t: Touch): boolean {
  if (t.utmSource || t.utmMedium || t.utmCampaign || t.gclid || t.fbclid || t.msclkid) return true
  if (!t.referrer) return false
  try {
    const host = new URL(t.referrer).hostname
    // The Ylopo search site is ours too, but a visit from it is still worth
    // recording as a touch. Only the main site itself is internal.
    if (host === 'search.doyouneedahome.com') return true
    return !OWN_HOSTS.test(host)
  } catch {
    return false
  }
}

function read(): VisitAttribution | undefined {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return memory
    const parsed = JSON.parse(raw) as VisitAttribution
    if (!parsed?.first?.at || !parsed?.last?.at) return memory
    return parsed
  } catch {
    return memory
  }
}

function write(a: VisitAttribution) {
  memory = a
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(a))
  } catch {
    // Storage blocked (private mode, cookies off): the in-memory copy still
    // covers a lead submitted on this page view.
  }
}

/**
 * Record this page load as a touch. Called once per full page load by
 * AttributionCapture in the root layout; client-side navigations don't
 * re-run it, which is what we want (document.referrer doesn't change on them).
 */
export function captureAttribution(): void {
  if (typeof window === 'undefined') return
  const touch = currentTouch()
  const stored = read()
  const external = isExternalTouch(touch)
  const firstExpired = stored ? Date.now() - Date.parse(stored.first.at) > FIRST_TOUCH_TTL_MS : true

  if (!stored || firstExpired) {
    write({ first: touch, last: touch })
    return
  }
  // The same landing re-recorded within 30 minutes (a reload, React running
  // the effect twice in development) is one visit, not two.
  const repeat =
    stored.last.landingPage === touch.landingPage &&
    stored.last.referrer === touch.referrer &&
    Date.now() - Date.parse(stored.last.at) < 30 * 60 * 1000
  if (external && !repeat) write({ first: stored.first, last: touch })
}

/** @deprecated kept for existing callers; same as captureAttribution(). */
export const captureFirstTouchUtm = captureAttribution

/**
 * Attribution to send with a lead. The flat utm/referrer fields describe the
 * latest touch, so existing CRM note lines keep working; `attribution` carries
 * both touches for channel tagging.
 */
export function getUtmAndReferrer(): UtmAndReferrer {
  if (typeof window === 'undefined') return {}
  let a = read()
  if (!a) {
    captureAttribution()
    a = read()
  }
  if (!a) return {}
  const t = a.last
  return {
    utmSource: t.utmSource,
    utmMedium: t.utmMedium,
    utmCampaign: t.utmCampaign,
    utmContent: t.utmContent,
    utmTerm: t.utmTerm,
    referrer: t.referrer,
    attribution: a,
  }
}
