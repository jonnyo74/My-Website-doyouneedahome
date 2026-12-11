// THE one place Avenir ownership-cost figures live. Edit here once a year and
// every Avenir page follows: the hub comparison and cost tables, each
// neighborhood's cost table, quick facts, FAQs and written analysis.
//
// ANNUAL UPDATE (CDD, each October when the district adopts its budget)
//  1. Replace `CDD_YEAR` (label, source URL, publication month, checked date).
//  2. Replace `CDD_OM` and `CDD_CLUBHOUSE` from the budget's per-unit lines.
//  3. Replace the totals in `CDD` (gross, per unit, from the budget's assessment table).
//  4. Run `npm test`. A test fails if any page still prints a figure that is not
//     in this file, or if the fiscal-year label disagrees with the source URL.
//
// HOA figures are NOT official. No association statement has been found for any
// Avenir neighborhood, so every entry below is a listing or broker report, dated,
// and labelled "estimated" on the page. Replace an entry with an association
// budget (and change `basis` to 'confirmed') when one is obtained.
//
// Pure data and string helpers, no imports: loaded by the pages, the unit tests
// and the node:test runner alike.

import { BUILDER_FACTS } from './avenirBuilders.ts'

export const CDD_YEAR = {
  /** Printed wherever a CDD figure appears. */
  fy: 'FY 2026/2027',
  fyShort: 'FY 2026/27',
  /** Official source: the district's adopted final budget. */
  sourceLabel: 'Avenir CDD final FY 2026/27 budget',
  sourceUrl: 'https://avenircdd.org/wp-content/uploads/2026/10/AVR-Final-Budget-2026-2027.pdf',
  published: 'October 2026',
  /** When the totals below were last compared with the source. */
  checked: 'December 10, 2026',
  /** Gross: before the 4% early-payment discount, including two 1% county collection fees. */
  basis: 'gross',
} as const

/** Operations and maintenance per unit. Not debt. */
export const CDD_OM = 1422.69
/** The Avenir Clubhouse lines, charged only on Phase 1 and 2 parcels. */
export const CDD_CLUBHOUSE = { om: 1431.2, debt: 742 }

export interface CddLine {
  label: string
  /** Gross annual total per unit, as the final budget prints it. */
  total: number
}

/**
 * Neighborhoods whose totals include the Avenir Clubhouse lines (Phase 1 and 2 parcels, per the
 * district's budget).
 */
export const CLUBHOUSE_CHARGED: readonly string[] = ['watermark', 'la-terre', 'windgate', 'coral-isles', 'essex', 'avondale', 'solana-bay']

export const CDD: Record<string, CddLine[]> = {
  'panther-national': [{ label: 'Parcel A-12', total: 6524.69 }, { label: 'Parcel A-13/14, 125 ft lots', total: 7681.69 }, { label: 'Parcel A-13/14, 175 ft lots', total: 9333.69 }],
  apex: [{ label: '50 ft lots', total: 3311.69 }, { label: '62 ft lots', total: 3405.69 }],
  'coral-isles': [{ label: 'Parcel A-4', total: 5767.43 }],
  'orchid-isles': [{ label: 'Parcel A-18 (printed “Orcihid Isles” in the budget)', total: 5669.15 }],
  lambiance: [{ label: '55 ft lots', total: 3357.69 }, { label: '65 ft lots', total: 3452.69 }],
  'solana-bay': [{ label: 'Parcel A-9', total: 5293.2 }],
  avondale: [{ label: 'Parcel A-6', total: 5917.89 }, { label: 'Parcels A-7 and A-8', total: 6149.89 }],
  'la-terre': [{ label: 'Parcel A-2', total: 5578.6 }],
  watermark: [{ label: 'Parcel A-1', total: 5673.02 }],
  windgate: [{ label: 'Parcel A-3', total: 5484.19 }],
  regency: [{ label: '50 ft lots', total: 3310.99 }, { label: '60 ft lots', total: 3405.4 }],
  esprit: [{ label: '50 ft lots', total: 4879.69 }, { label: '60 ft lots', total: 5571.69 }, { label: '75 ft lots', total: 6608.69 }],
  longview: [{ label: 'Parcel A-10', total: 7051.69 }],
  'stone-gate': [{ label: 'Parcel A-11 (printed “Stonegate”)', total: 5909.03 }],
  'lake-ridge': [{ label: 'Parcel A-21', total: 5277.47 }],
  essex: [{ label: '“SF Villas” line in the CDD budget', total: 4659.72 }],
  lumiere: [{ label: 'Parcel A-17 (144 units, matches Pod 17; name not printed in the budget)', total: 8795.69 }],
  'le-rivage': [{ label: 'Parcel A-19 (149 units, matches Pod 19; name not printed in the budget)', total: 8795.69 }],
}

export interface HoaEntry {
  /** Every monthly figure found, ascending. */
  seen: number[]
  /** The one figure used for yearly illustrations; null where sources conflict too much to pick. */
  headline: number | null
  /** What the headline came from, in the registry's words: "closed sale", "resale listing". */
  note?: string
  /** Date and kind of source. */
  asOf: string
  /** estimated = listing or broker report; confirmed = an association statement or budget. */
  basis: 'estimated' | 'confirmed'
  /** A separate monthly clubhouse fee a marketing page lists, where one was found. */
  clubhouseFee?: [number, number]
}

export const HOA: Record<string, HoaEntry> = {
  apex: { seen: [284, 487], headline: 284, note: 'closed sale', asOf: 'October 2025, broker-reported', basis: 'estimated' },
  'coral-isles': { seen: [250, 474], headline: null, asOf: '2026, listing-reported', basis: 'estimated' },
  lambiance: { seen: [239, 409], headline: 409, note: 'closed sale', asOf: 'July 2026, broker-reported', basis: 'estimated', clubhouseFee: [95, 105] },
  'solana-bay': { seen: [258], headline: 258, asOf: '2026, listing-reported', basis: 'estimated' },
  avondale: { seen: [335], headline: 335, asOf: '2026, listing-reported', basis: 'estimated' },
  'la-terre': { seen: [385], headline: 385, note: 'resale listing', asOf: '2026, listing-reported', basis: 'estimated' },
  watermark: { seen: [273], headline: 273, asOf: '2026, listing-reported', basis: 'estimated' },
  windgate: { seen: [220, 250, 303], headline: null, asOf: 'December 2026, listing-reported', basis: 'estimated' },
  regency: { seen: [395, 424], headline: 424, asOf: 'October 2026, listing-reported', basis: 'estimated' },
  esprit: { seen: [515], headline: 515, note: 'two 2026 listings', asOf: '2026, listing-reported', basis: 'estimated' },
}

/** Property tax: the millage the illustration uses. Update when the county publishes the next rate. */
export const MILLAGE = { year: 2025, mills: 17.8608, label: 'Palm Beach Gardens, 2025' } as const

// ── Formatters (the only place a dollar figure is turned into text) ───────

export const usd = (n: number): string => `$${Math.round(n).toLocaleString('en-US')}`
export const usd2 = (n: number): string => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
const nearest = (n: number, step: number) => Math.round(n / step) * step

const lines = (key: string): CddLine[] => {
  const l = CDD[key]
  if (!l) throw new Error(`No CDD data for "${key}"`)
  return l
}
const range = (a: number, b: number, f: (n: number) => string) => (a === b ? f(a) : `${f(a)} to ${f(b)}`)

export const cddTotals = (key: string): number[] => lines(key).map((l) => l.total)
export const cddMin = (key: string) => Math.min(...cddTotals(key))
export const cddMax = (key: string) => Math.max(...cddTotals(key))
export const clubhouseCharged = (key: string) => CLUBHOUSE_CHARGED.includes(key)
export const clubhouseTotal = () => CDD_CLUBHOUSE.om + CDD_CLUBHOUSE.debt
/** Debt service by subtraction: total less operations and, where charged, the clubhouse lines. */
export const cddDebt = (key: string, i: number): number => lines(key)[i].total - CDD_OM - (clubhouseCharged(key) ? clubhouseTotal() : 0)

export const cddText = (key: string, i: number) => usd2(lines(key)[i].total)
export const cddRangeText = (key: string) => range(cddMin(key), cddMax(key), usd2)
/** Rounded to the nearest $100, for sentences that say "about". */
export const cddAboutText = (key: string) => range(nearest(cddMin(key), 100), nearest(cddMax(key), 100), usd)

export const hoaHeadline = (key: string): number | null => HOA[key]?.headline ?? null
export const hoaText = (key: string) => usd(HOA[key].headline ?? HOA[key].seen[0])
export const hoaYearText = (key: string) => usd((HOA[key].headline ?? HOA[key].seen[0]) * 12)
export const hoaAndText = (key: string) => HOA[key].seen.map(usd).join(' and ')
export const hoaRangeText = (key: string) => range(HOA[key].seen[0], HOA[key].seen.at(-1)!, usd)
export const hoaYearRangeText = (key: string) => range(HOA[key].seen[0] * 12, HOA[key].seen.at(-1)! * 12, usd)
export const hoaClubhouseText = (key: string) => range(HOA[key].clubhouseFee![0], HOA[key].clubhouseFee![1], usd)
/** Lowest and highest headline HOA across neighborhoods that have one. */
export const hoaSpan = () => {
  const h = Object.values(HOA).map((e) => e.headline).filter((n): n is number => n != null)
  return { min: Math.min(...h), max: Math.max(...h) }
}
/** Lowest and highest CDD total across the neighborhoods named (all, by default). */
export const cddSpan = (keys: string[] = Object.keys(CDD)) => {
  const all = keys.flatMap(cddTotals)
  return { min: Math.min(...all), max: Math.max(...all) }
}

// ── Tokens: how prose refers to a figure without copying it ──────────────
//
// Editorial strings in the neighborhood modules say {{cdd:apex:0}} instead of
// "$3,311.69". resolveCostTokens() swaps them for the figure above when the page
// object is built. A token that does not resolve throws, so a typo fails the
// build rather than printing "{{...}}".
//
//   {{cdd:KEY:i}}          exact total for line i            $3,311.69
//   {{cddr:KEY}}           exact range                       $3,311.69 to $3,405.69
//   {{cdda:KEY}}           "about" range, nearest $100       $3,300 to $3,400
//   {{cdddiff:KEY:i:j}}    difference between lines j and i  $94
//   {{debt:KEY:i}}         debt service, nearest $50         $2,300
//   {{hoa:KEY}}            headline monthly                  $284
//   {{hoayr:KEY}}          headline yearly                   $3,408
//   {{hoalo:KEY}}          lowest figure seen                $239
//   {{hoaand:KEY}}         every figure seen, "and"          $250 and $474
//   {{hoar:KEY}}           every figure seen, "to"           $284 to $487
//   {{hoayrr:KEY}}         yearly, "to"                      $4,740 to $5,088
//   {{hoacf:KEY}}          clubhouse fee range               $95 to $105
//   {{om}}  {{fy}}  {{cddurl}}  {{mills}}  {{taxper100k}}

const TOKEN = /\{\{([a-z]+)(?::([^}]*))?\}\}/g

export function costToken(name: string, args: string[]): string {
  const [key, a, b] = args
  switch (name) {
    case 'cdd': return cddText(key, Number(a))
    case 'cddr': return cddRangeText(key)
    case 'cdda': return cddAboutText(key)
    case 'cdddiff': return usd(lines(key)[Number(b)].total - lines(key)[Number(a)].total)
    case 'debt': return usd(nearest(cddDebt(key, Number(a)), 50))
    case 'hoa': return hoaText(key)
    case 'hoayr': return hoaYearText(key)
    case 'hoalo': return usd(HOA[key].seen[0])
    case 'hoaand': return hoaAndText(key)
    case 'hoar': return hoaRangeText(key)
    case 'hoayrr': return hoaYearRangeText(key)
    case 'hoacf': return hoaClubhouseText(key)
    case 'bldg': return BUILDER_FACTS[key].gated
    case 'bldage': return BUILDER_FACTS[key].age
    case 'bldp': return BUILDER_FACTS[key].price.text
    case 'om': return usd2(CDD_OM)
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
