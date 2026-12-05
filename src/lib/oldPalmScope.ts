// Every listing scope and search link for /communities/old-palm. The widget, the
// collection cards, the live market figures, the sold cards and the "open the
// full search" links all read from here, so they cannot disagree about what
// "Old Palm listings" means.
//
// HOW THE BOUNDARY IS DEFINED (checked 2026-12-04)
//  * Palm Beach County records Old Palm as the plats "OLD PALM PL 2" through
//    "PL 5", their replats, and "OLD PALM EAST", all in Palm Beach Gardens.
//    "OLD PALM GROVE" is a different place in Delray Beach.
//  * The MLS files homes under the community "Old Palm" or "Old Palm Golf Club"
//    and subdivisions "Old Palm", "Old Palm 2" to "5" and "Old Palm Pl".
//  * One active listing (11607 Charisma Way, MLS B26076169) is indexed under the
//    provider's location city "West Palm Beach" although its address is Palm
//    Beach Gardens. One extra location covers it.
//
// WHAT WAS TESTED THE SAME DAY
//  * Active and sold listings in ZIP 33418 were swept in price slices and
//    matched by street. "Grand Palm Way" is in BallenIsles, not Old Palm.
//  * The union returned 7 active and 48 sold rows, all with Old Palm addresses.
//  * A `limit` above 100 silently falls back to 10 rows. Never raise it.
//
// WHAT THE PROVIDER CANNOT DO
//  * It has no street filter, and most listings carry only "Old Palm", so a
//    collection cannot be searched at the provider. The page sorts live rows
//    into collections by street (collectionOfAddress).
//  * Golf frontage is not a filter. It is matched by hand against the lot.

import type { AbacoaScope, ProviderListing, ScopeLocation } from './abacoaScopes'

export const OLDPALM_SLUG = 'old-palm'
export const SCOPE_CHECKED = '2026-12-04'

const P = { city: 'Palm Beach Gardens', state: 'FL' }
const sub = (subdivision: string): ScopeLocation => ({ subdivision, ...P })
const comm = (community: string): ScopeLocation => ({ community, ...P })

export const OLDPALM_LOCATIONS: ScopeLocation[] = [
  comm('Old Palm'),
  comm('Old Palm Golf Club'),
  { community: 'Old Palm Golf Club', city: 'West Palm Beach', state: 'FL' },
  sub('Old Palm'),
  sub('Old Palm Golf Club'),
  sub('Old Palm 2'),
  sub('Old Palm 3'),
  sub('Old Palm 4'),
  sub('Old Palm 5'),
  sub('Old Palm Pl'),
  sub('Old Palm Pl 2'),
  sub('Old Palm Pl 3'),
  sub('Old Palm Pl 4'),
]

export const OLDPALM_SCOPE: AbacoaScope = {
  slug: OLDPALM_SLUG,
  name: 'Old Palm',
  kind: 'hub',
  status: 'verified',
  cities: ['PALM BEACH GARDENS'],
  area: 'Palm Beach Gardens',
  // Rows are accepted when a community or plat name starts with this.
  prefixes: ['OLD PALM'],
  locations: OLDPALM_LOCATIONS,
  propertyTypes: ['house'],
  evidence: [
    `${SCOPE_CHECKED}: 7 active and 48 sold rows, every address on a county Old Palm plat street. ZIP 33418 sweep found no Old Palm address outside the union.`,
    'Open: a listing entered under a new name will be missed until the name is added here.',
  ],
}

// ── Collections by street ────────────────────────────────────────────────

export type CollectionKey = 'golf' | 'isle' | 'grand' | 'custom' | 'cottage'

export const COLLECTION_STREETS: Record<CollectionKey, string[]> = {
  golf: ['Green Bayberry Drive', 'Orange Hibiscus Lane', 'Caladium Lane', 'Pink Oleander Lane'],
  isle: ['Plantation Way'],
  grand: ['San Sovino Court', 'Tulipa Court', 'Cardena Court', 'Valeros Court', 'Belladonna Court', 'Elina Court', 'Calla Lilly Court', 'Calleta Court', 'Cielo Court', 'Kiora Court', 'Leucandra Court', 'Corozo Court'],
  custom: ['Charisma Way', 'Tillinghast Circle', 'Hautree Court'],
  cottage: ['Palma Drive'],
}

const squash = (s: string) => s.toUpperCase().replace(/[^A-Z]/g, '')

/** Which collection a street address falls in, or undefined if the street is not a residential Old Palm street. */
export function collectionOfAddress(address: string | undefined): CollectionKey | undefined {
  // "11745 Bella Donna Court" and "11745 Belladonna Court" are the same street.
  const a = squash(address ?? '')
  if (!a) return undefined
  return (Object.keys(COLLECTION_STREETS) as CollectionKey[]).find((k) => COLLECTION_STREETS[k].some((s) => a.includes(squash(s))))
}

// ── Search links ─────────────────────────────────────────────────────────

const SEARCH = 'https://search.doyouneedahome.com/search'

export interface SearchFilter {
  minPrice?: number
  maxPrice?: number
}

/** The full search site for Old Palm, with only filters the provider was shown to honor. */
export function oldPalmSearchUrl(filter: SearchFilter = {}): string {
  let url = `${SEARCH}?area=${encodeURIComponent('Palm Beach Gardens')}&hvl=3&s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1`
  OLDPALM_LOCATIONS.forEach((loc, i) => {
    for (const [k, v] of Object.entries(loc)) url += `&s[locations][${i}][${k}]=${encodeURIComponent(String(v))}`
  })
  url += '&s[propertyTypes][0]=house'
  if (filter.minPrice) url += `&s[minPrice]=${filter.minPrice}`
  if (filter.maxPrice) url += `&s[maxPrice]=${filter.maxPrice}`
  return url
}

/** Price searches, set from the spread of asking prices on the check date (about $3.7M to $29.9M). */
export const PRICE_BANDS: { label: string; filter: SearchFilter }[] = [
  { label: 'Under $5 million', filter: { maxPrice: 5_000_000 } },
  { label: '$5 million to $10 million', filter: { minPrice: 5_000_000, maxPrice: 10_000_000 } },
  { label: '$10 million and up', filter: { minPrice: 10_000_000 } },
]

// ── Live rows ────────────────────────────────────────────────────────────

export function oldPalmSoldSearch(limit = 12): Record<string, unknown> {
  return { locations: OLDPALM_LOCATIONS, limit, soldOnly: true, propertyTypes: ['house'] }
}

export function oldPalmActiveSearch(limit = 50): Record<string, unknown> {
  return { locations: OLDPALM_LOCATIONS, limit, sortBy: 'listdate', propertyTypes: ['house'] }
}

export function oldPalmSoldSearchUrl(): string {
  return (
    oldPalmSearchUrl().replace('s[orderBy]=sourceCreationDate%2Cdesc', 's[orderBy]=soldDate%2Cdesc') +
    '&s[includePending]=f&s[soldOnly]=true'
  )
}

// ── Market figures, computed from the live rows ──────────────────────────

export interface MarketRow extends ProviderListing {
  address?: ProviderListing['address'] & { fullStreetAddress?: string }
  price?: string | null
  soldPrice?: string | null
  soldDate?: string | null
  onMarketDate?: string | null
  livingAreaSqFt?: number | null
}

export interface MarketFigures {
  count: number
  medianPrice?: number
  /** Mean of each sale's price divided by its listed living area. */
  avgPricePerSqFt?: number
  /** Listing date to closing date. Entries created on the closing day are left out. */
  medianDays?: number
}

const median = (v: number[]) => {
  if (!v.length) return undefined
  const s = [...v].sort((a, b) => a - b)
  const m = Math.floor(s.length / 2)
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2
}

/** One row per home and closing: a sale entered in two MLS systems is counted once. */
export function uniqueSales<T extends MarketRow>(rows: T[]): T[] {
  const seen = new Set<string>()
  return rows.filter((r) => {
    const key = `${squash(r.address?.fullStreetAddress ?? '')}|${(r.address?.fullStreetAddress ?? '').split(' ')[0]}|${(r.soldDate ?? '').slice(0, 10)}`
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

/** Sales that closed within the last `months` months of `now`. */
export function salesWithin<T extends MarketRow>(rows: T[], months: number, now: Date): T[] {
  const from = new Date(now)
  from.setUTCMonth(from.getUTCMonth() - months)
  return rows.filter((r) => r.soldDate && new Date(r.soldDate) >= from && new Date(r.soldDate) <= now)
}

export function soldFigures(rows: MarketRow[]): MarketFigures {
  const prices: number[] = []
  const perFoot: number[] = []
  const days: number[] = []
  for (const r of rows) {
    const price = Number(r.soldPrice)
    if (!(price > 0)) continue
    prices.push(price)
    if (r.livingAreaSqFt && r.livingAreaSqFt > 500) perFoot.push(price / r.livingAreaSqFt)
    // The feed's daysOnMarket keeps counting after a sale, so it is not used.
    const span = r.onMarketDate && r.soldDate ? Math.round((Date.parse(r.soldDate) - Date.parse(r.onMarketDate)) / 86_400_000) : 0
    if (span > 0) days.push(span)
  }
  return {
    count: prices.length,
    medianPrice: median(prices),
    avgPricePerSqFt: perFoot.length ? perFoot.reduce((a, b) => a + b, 0) / perFoot.length : undefined,
    medianDays: median(days),
  }
}
