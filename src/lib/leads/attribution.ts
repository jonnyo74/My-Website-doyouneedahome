// Server-side lead attribution: validates what the browser sent (untrusted),
// classifies each touch into a marketing channel, and builds the extra Follow
// Up Boss tags, note lines and structured event fields.
//
// FUB rule (John, 2026-11-30): the event `source` stays exactly as it was, so
// no existing Lead Flow or automation changes. Channel information is ADDED as
// new tags ("Channel: Organic Search") and FUB's structured campaign/page
// fields.

export type Channel =
  | 'Organic Search'
  | 'Paid Search'
  | 'Organic Social'
  | 'Paid Social'
  | 'Email'
  | 'AI Assistant'
  | 'IDX Search Site'
  | 'QR / Print'
  | 'Referral'
  | 'Other Campaign'
  | 'Direct'

export interface CleanTouch {
  at?: string
  landingPage?: string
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

export interface LeadAttribution {
  first: CleanTouch
  last: CleanTouch
}

const TOUCH_FIELDS: Array<[keyof CleanTouch, number]> = [
  ['at', 40],
  ['landingPage', 500],
  ['referrer', 500],
  ['utmSource', 100],
  ['utmMedium', 100],
  ['utmCampaign', 100],
  ['utmContent', 100],
  ['utmTerm', 100],
  ['gclid', 200],
  ['fbclid', 200],
  ['msclkid', 200],
]

function cleanTouch(raw: unknown): CleanTouch | undefined {
  if (!raw || typeof raw !== 'object') return undefined
  const src = raw as Record<string, unknown>
  const out: CleanTouch = {}
  for (const [key, max] of TOUCH_FIELDS) {
    const v = src[key]
    if (typeof v === 'string' && v.trim()) out[key] = v.trim().slice(0, max).replace(/[\r\n]+/g, ' ')
  }
  if (out.at && Number.isNaN(Date.parse(out.at))) delete out.at
  return out
}

/** Accepts the `attribution` object a form posted; anything malformed is dropped. */
export function sanitizeAttribution(raw: unknown): LeadAttribution | undefined {
  if (!raw || typeof raw !== 'object') return undefined
  const r = raw as Record<string, unknown>
  const first = cleanTouch(r.first)
  const last = cleanTouch(r.last) ?? first
  if (!first || !last) return undefined
  return { first, last }
}

function hostOf(url: string | undefined): string | undefined {
  if (!url) return undefined
  try {
    return new URL(url).hostname.toLowerCase().replace(/^www\./, '')
  } catch {
    return undefined
  }
}

const AI_HOSTS = /(^|\.)(chatgpt\.com|chat\.openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com|you\.com|meta\.ai)$/
const SEARCH_HOSTS = /(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com|search\.yahoo\.com|yahoo\.com|ecosia\.org|search\.brave\.com|baidu\.com|yandex\.[a-z.]+|aol\.com)$/
const SOCIAL_HOSTS = /(^|\.)(facebook\.com|fb\.com|instagram\.com|l\.instagram\.com|t\.co|x\.com|twitter\.com|linkedin\.com|lnkd\.in|pinterest\.[a-z.]+|youtube\.com|youtu\.be|tiktok\.com|nextdoor\.com|reddit\.com|threads\.net)$/
const SOCIAL_SOURCES = /^(facebook|fb|instagram|ig|meta|twitter|x|linkedin|pinterest|youtube|tiktok|nextdoor|reddit|threads|social)$/i
const PAID_MEDIUMS = /^(cpc|ppc|paid|paid[-_ ]?search|paid[-_ ]?social|paidsocial|cpm|display|ads?|retargeting|remarketing)$/i
const EMAIL_MEDIUMS = /^(e-?mail|newsletter|drip|fub|followupboss)$/i
const PRINT_MEDIUMS = /^(qr|print|postcard|direct[-_ ]?mail|mailer|flyer|sign|offline)$/i

export function classifyTouch(t: CleanTouch): Channel {
  const medium = (t.utmMedium ?? '').trim()
  const source = (t.utmSource ?? '').trim()
  const host = hostOf(t.referrer)

  if (t.gclid || t.msclkid) return 'Paid Search'
  if (PAID_MEDIUMS.test(medium)) {
    return SOCIAL_SOURCES.test(source) || (host && SOCIAL_HOSTS.test(host)) ? 'Paid Social' : 'Paid Search'
  }
  if (EMAIL_MEDIUMS.test(medium) || /^(email|newsletter|fub|followupboss|mailchimp)$/i.test(source)) return 'Email'
  if (PRINT_MEDIUMS.test(medium)) return 'QR / Print'
  if (/^social$/i.test(medium) || SOCIAL_SOURCES.test(source)) return 'Organic Social'
  if (/^organic$/i.test(medium)) return 'Organic Search'
  if (source || medium || t.utmCampaign) {
    // A tagged link we don't recognise: still a campaign, never "Direct".
    if (host && AI_HOSTS.test(host)) return 'AI Assistant'
    return 'Other Campaign'
  }
  if (t.fbclid) return 'Organic Social'
  if (host) {
    if (AI_HOSTS.test(host)) return 'AI Assistant'
    if (SEARCH_HOSTS.test(host)) return 'Organic Search'
    if (SOCIAL_HOSTS.test(host)) return 'Organic Social'
    if (host === 'search.doyouneedahome.com') return 'IDX Search Site'
    if (/(^|\.)doyouneedahome\.com$/.test(host)) return 'Direct'
    return 'Referral'
  }
  return 'Direct'
}

export interface AttributionTagOptions {
  /** Community or neighborhood the visitor was reading about. */
  community?: string
  intent?: 'Buyer' | 'Seller'
}

/** Tags are additions only. None of them existed before 2026-11-30, so no automation keys on them. */
export function attributionTags(a: LeadAttribution | undefined, opts: AttributionTagOptions = {}): string[] {
  const tags: string[] = []
  if (a) tags.push(`Channel: ${classifyTouch(a.first)}`)
  if (opts.community?.trim()) tags.push(`Community: ${opts.community.trim().slice(0, 60)}`)
  if (opts.intent) tags.push(`Intent: ${opts.intent}`)
  return tags
}

function describeTouch(t: CleanTouch): string {
  const parts = [
    classifyTouch(t),
    t.at ? `on ${t.at.slice(0, 10)}` : null,
    t.landingPage ? `landed on ${t.landingPage}` : null,
    t.referrer ? `from ${t.referrer}` : null,
  ].filter(Boolean)
  const utm = [
    t.utmSource && `source=${t.utmSource}`,
    t.utmMedium && `medium=${t.utmMedium}`,
    t.utmCampaign && `campaign=${t.utmCampaign}`,
    t.utmContent && `content=${t.utmContent}`,
    t.utmTerm && `term=${t.utmTerm}`,
    t.gclid && 'gclid present',
    t.fbclid && 'fbclid present',
    t.msclkid && 'msclkid present',
  ].filter(Boolean)
  return parts.join(', ') + (utm.length ? ` (${utm.join(', ')})` : '')
}

function sameTouch(a: CleanTouch, b: CleanTouch) {
  return (
    a.landingPage === b.landingPage &&
    a.referrer === b.referrer &&
    a.utmCampaign === b.utmCampaign &&
    classifyTouch(a) === classifyTouch(b)
  )
}

/** Note lines appended to the FUB message. */
export function attributionNoteLines(a: LeadAttribution | undefined): string[] {
  if (!a) return []
  const lines = [`First visit: ${describeTouch(a.first)}`]
  if (!sameTouch(a.first, a.last)) lines.push(`Latest visit: ${describeTouch(a.last)}`)
  return lines
}

/**
 * Structured FUB event fields. `campaign` describes the touch that carried UTMs
 * (latest first); FUB keeps it on the event alongside the page fields.
 */
export function fubAttributionFields(a: LeadAttribution | undefined, pageUrl: string | undefined) {
  const out: {
    pageUrl?: string
    pageReferrer?: string
    campaign?: { source?: string; medium?: string; campaign?: string; content?: string; term?: string }
  } = {}
  if (pageUrl && /^https?:\/\//.test(pageUrl)) out.pageUrl = pageUrl.slice(0, 500)
  if (!a) return out
  if (a.first.referrer) out.pageReferrer = a.first.referrer
  const t = [a.last, a.first].find((x) => x.utmSource || x.utmMedium || x.utmCampaign)
  if (t) {
    out.campaign = Object.fromEntries(
      Object.entries({
        source: t.utmSource,
        medium: t.utmMedium,
        campaign: t.utmCampaign,
        content: t.utmContent,
        term: t.utmTerm,
      }).filter(([, v]) => v),
    )
  }
  return out
}
