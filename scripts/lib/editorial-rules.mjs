// Publishing rules that a machine can check. The judgement calls (voice, story,
// buyer value) live in docs/editorial-standards.md.
//
// Used by two callers:
//   scripts/check-editorial.mjs  source scan, runs before every build
//   scripts/audit-editorial.mjs  crawl of the rendered pages

/** Never publishable. A hit stops the build. */
export const BLOCKING = [
  { id: 'editorial-marker', re: /\[\s*(TODO|TBD|FIXME|INSERT|VERIFY|CONFIRM|CHECK|PLACEHOLDER|NEEDS?)\b/i, why: 'bracketed editorial note' },
  { id: 'todo-word', re: /\b(TODO|TBD|FIXME)\b/, why: 'unfinished-work marker' },
  { id: 'placeholder', re: /photo placeholder|placeholder: |to be supplied|lorem ipsum|coming soon photo/i, why: 'placeholder content' },
  { id: 'internal-note', re: /needs confirmation|research pending|note to (self|editor|john|christine)|as an ai (language )?model|here(’|')s (a|the) (revised|rewritten) (version|draft)/i, why: 'internal or AI note' },
  { id: 'unverified-wording', re: /\b(could not (be )?(verify|verified|confirm|confirmed)|unable to (verify|confirm)|unconfirmed)\b/i, why: 'buyer copy must frame open items as questions' },
  { id: 'template-variable', re: /\{\{\s*[\w.]+\s*\}\}|\[object Object\]|\b(undefined|NaN) (homes|townhomes|condos|a month|sq)/, why: 'unresolved template value' },
]

// Home prices are written $700K, $1.5M or "$60 million"; those are not charges.
const MONEY = String.raw`\$\s?\d[\d,]*(?:\.\d+)?(?![\d,.]*\s?(?:K\b|M\b|million|billion))`
// "fee-simple" is an ownership type, not a fee.
const CHARGE = String.raw`\b(?:HOA|POA|fees?(?![- ]simple)|dues|assessments?|initiation|membership|capital contribution|equity contribution|food and beverage minimum|deposit)\b`
// A charge and an amount close together.
const NEAR = new RegExp(`(?:${CHARGE})[^$]{0,80}?${MONEY}|${MONEY}[^$]{0,60}?(?:${CHARGE})`, 'i')
// Not association or club money: tax portability, city utilities and parking,
// and worked examples labeled as assumptions.
const EXEMPT = /Save Our Homes|assessment difference|per hour|metered|water|median (recorded )?sale|\bassumed\b|land lease|\bmeter\b/i

/** House rule: no HOA, club or assessment dollar amounts. Sentence-level. */
export function chargeAmounts(text) {
  return sentences(text).filter((s) => !EXEMPT.test(s) && NEAR.test(s.replace(/\((POA|HOA)\)/g, '')))
}

export function sentences(text) {
  return String(text)
    .split(/\n+|(?<=[.!?])\s+(?=[A-Z“"$])/)
    .map((s) => s.trim())
    .filter(Boolean)
}

/** Generic marketing and AI phrasing the editorial standard rules out. Reported, not blocking. */
export const BANNED_PHRASES = [
  'nestled in the heart of', 'hidden gem', 'boasts', 'unparalleled', 'discover the epitome', 'perfect blend',
  'something for everyone', 'best of both worlds', 'coveted enclave', 'lifestyle like no other', 'where luxury meets',
  'imagine waking up', 'look no further', "whether you're seeking", 'whether you’re seeking', 'more than just a home',
  'truly exceptional', "in today's competitive market", 'in today’s competitive market', "it's important to note",
  'it’s important to note', 'it is important to note', 'it is worth noting', "it's worth noting", 'it’s worth noting',
]

/** Records-office language that belongs in the research section, not the story. */
export const RECORDS_JARGON = /\b(plat book|official records book|parcel control number|PCN|resolution (no\.? )?\d|ordinance (no\.? )?\d|petition (no\.? )?[A-Z0-9-]*\d|fee[- ]simple parcels|PUD)\b/gi

export function bannedPhrases(text) {
  const low = String(text).toLowerCase()
  return BANNED_PHRASES.filter((p) => low.includes(p))
}

export function blocking(text) {
  return BLOCKING.filter((r) => r.re.test(text))
}
