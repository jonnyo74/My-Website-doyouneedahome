// THE one place Avenir ownership-cost facts live. Edit here once a year and
// every Avenir page follows.
//
// HOUSE RULE (docs/editorial-standards.md): no HOA, CDD or clubhouse dollar
// amount is published. Pages say which charges apply and where a buyer reads
// the current figure; the amounts stay in the District budget we link to.
//
// Pure data and string helpers, no imports beyond builder facts.

import { BUILDER_FACTS } from './avenirBuilders.ts'

export const CDD_YEAR = {
  /** Printed wherever a CDD figure appears. */
  fy: 'FY 2026/2027',
  fyShort: 'FY 2026/27',
  /** Official source: the district's adopted final budget. */
  sourceLabel: 'Avenir CDD final FY 2026/27 budget',
  sourceUrl: 'https://avenircdd.org/wp-content/uploads/2026/10/AVR-Final-Budget-2026-2027.pdf',
  published: 'October 2026',
  /** When the parcel list below was last compared with the source. */
  checked: 'December 10, 2026',
} as const

/** Lot types or parcels the District budget bills separately. */
export const CDD: Record<string, string[]> = {
  'panther-national': ['Parcel A-12', 'Parcel A-13/14, 125 ft lots', 'Parcel A-13/14, 175 ft lots'],
  apex: ['50 ft lots', '62 ft lots'],
  'coral-isles': ['Parcel A-4'],
  'orchid-isles': ['Parcel A-18'],
  lambiance: ['55 ft lots', '65 ft lots'],
  'solana-bay': ['Parcel A-9'],
  avondale: ['Parcel A-6', 'Parcels A-7 and A-8'],
  'la-terre': ['Parcel A-2'],
  watermark: ['Parcel A-1'],
  windgate: ['Parcel A-3'],
  regency: ['50 ft lots', '60 ft lots'],
  esprit: ['50 ft lots', '60 ft lots', '75 ft lots'],
  longview: ['Parcel A-10'],
  'stone-gate': ['Parcel A-11'],
  'lake-ridge': ['Parcel A-21'],
  essex: ['Townhome parcel (CDD “SF Villas” line)'],
  lumiere: ['Parcel A-17 (144 homes, Pod 17)'],
  'le-rivage': ['Parcel A-19 (149 homes, Pod 19)'],
}

/**
 * Neighborhoods whose totals include the Avenir Clubhouse lines (Phase 1 and 2 parcels, per the
 * district's budget).
 */
export const CLUBHOUSE_CHARGED: readonly string[] = ['watermark', 'la-terre', 'windgate', 'coral-isles', 'essex', 'avondale', 'solana-bay']

export const clubhouseCharged = (key: string) => CLUBHOUSE_CHARGED.includes(key)

/** Property tax: the millage the illustration uses. Update when the county publishes the next rate. */
export const MILLAGE = { year: 2025, mills: 17.8608, label: 'Palm Beach Gardens, 2025' } as const

// ── Formatters ────────────────────────────────────────────────────────────

export const usd = (n: number): string => `$${Math.round(n).toLocaleString('en-US')}`

// ── Tokens: how prose refers to a shared fact without copying it ──────────
//
//   {{bldg:KEY}}   builder gating        {{bldage:KEY}}  builder age rule
//   {{bldp:KEY}}   builder price         {{fy}}  {{cddurl}}  {{mills}}  {{taxper100k}}
//
// A token that does not resolve throws, so a typo fails the build rather than
// printing "{{...}}".

const TOKEN = /\{\{([a-z0-9]+)(?::([^}]*))?\}\}/g

export function costToken(name: string, args: string[]): string {
  const [key] = args
  switch (name) {
    case 'bldg': return BUILDER_FACTS[key].gated
    case 'bldage': return BUILDER_FACTS[key].age
    case 'bldp': return BUILDER_FACTS[key].price.text
    case 'fy': return CDD_YEAR.fyShort
    case 'cddurl': return CDD_YEAR.sourceUrl
    case 'mills': return String(MILLAGE.mills)
    case 'taxper100k': return usd((100_000 * MILLAGE.mills) / 1000)
    default: throw new Error(`Unknown cost token {{${name}}}`)
  }
}

export function resolveCostString(s: string): string {
  return s.replace(TOKEN, (_m, name: string, rest?: string) => {
    const out = costToken(name, rest ? rest.split(':') : [])
    if (/undefined|NaN/.test(out)) throw new Error(`Cost token {{${name}${rest ? `:${rest}` : ''}}} did not resolve`)
    return out
  })
}

/** Deep copy with every string resolved. Objects under a key in `keep` are passed through untouched. */
export function resolveCostTokens<T>(value: T, keep: readonly string[] = ['scope']): T {
  const walk = (v: unknown, k?: string): unknown => {
    if (typeof v === 'string') return resolveCostString(v)
    if (k && keep.includes(k)) return v
    if (Array.isArray(v)) return v.map((x) => walk(x))
    if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([kk, x]) => [kk, walk(x, kk)]))
    return v
  }
  return walk(value) as T
}
