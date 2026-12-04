// Every listing scope and search link for /communities/mirasol. The widget, the
// "open the full search" links, the price and type searches and the sold cards
// all read from here, so they cannot disagree about what "Mirasol listings"
// means.
//
// HOW THIS WAS BUILT (2026-12-04, against portal.ylopo.com):
//  * Agents file Mirasol homes under many names: the community "Mirasol", the
//    village ("Mirasol Porto Vecchio", "San Remo At Mirasol"), a county plat
//    ("Mirasol Par 16", "Mirasol Pars H And I") and several misspellings.
//  * The old search (community "Mirasol" plus subdivision "Mirasol") missed 3
//    of 12 active listings and 41 of 123 sales.
//  * Completeness: every active and sold listing in ZIPs 33418 and 33412 was
//    paged through and matched to the streets on the county's Mirasol plats.
//    The union below returned every matched row, active and sold.
//  * Excluded on purpose: Mirabella (inside the same area but outside Mirasol's
//    club and master association, per the club), Portofino at Mirasol and
//    Mirasol Walk. None of their names is in the scope.
//  * Every location is pinned to Palm Beach Gardens, FL.
//
// FILTERS: price floors and ceilings and the 'house' / 'condo' property types
// are honored. The feed's view and membership fields are agent-entered and
// incomplete, so the page offers no view, street or membership filter.

import type { AbacoaScope, ScopeLocation } from './abacoaScopes'

const VERIFIED_ON = '2026-12-04'
const P = { city: 'Palm Beach Gardens', state: 'FL' }
const comm = (community: string): ScopeLocation => ({ community, ...P })
const sub = (subdivision: string): ScopeLocation => ({ subdivision, ...P })

export const MIRASOL_SLUG = 'mirasol'

/** Everything on a Mirasol village plat: every property type, any price. */
export const MIRASOL_SCOPE: AbacoaScope = {
  slug: MIRASOL_SLUG,
  name: 'Mirasol',
  kind: 'hub',
  status: 'verified',
  cities: ['PALM BEACH GARDENS'],
  area: 'Palm Beach Gardens',
  locations: [
    comm('Mirasol'),
    comm('Mirasol Country Club'),
    comm('Mirasol- Andalusia'),
    comm('Mirasol Andalusia'),
    comm('Mirasol Andausia'),
    comm('Mirasol-Playa Rienta'),
    comm('Mirasol Paradisio'),
    comm('Mirasol Bianca'),
    comm('Mirasol - Palacio'),
    comm('Mirasol Villa Visari'),
    comm('San Remo At Mirasol'),
    comm('Mirasol Esperanza'),
    comm('Mirasol Monte Carlo'),
    comm('Mirasol-Riviera'),
    comm('Mirasol Via Capri'),
    comm('Mirasol-Quantera'),
    sub('Mirasol'),
    sub('Mirasol Porto Vecchio'),
    sub('Mirasol Villa Vasari'),
    sub('Villa Vasari At Mirasol Condo'),
    sub('Mirasol Pars H And I'),
    sub('Mirasol Par F'),
    sub('Mirasol Par 1'),
    sub('Mirasol Par 2'),
    sub('Mirasol Par 3'),
    sub('Mirasol Par 4'),
    sub('Mirasol Par 5'),
    sub('Mirasol Par 6'),
    sub('Mirasol Par 7'),
    sub('Mirasol Par 8'),
    sub('Mirasol Par 9'),
    sub('Mirasol Par 10'),
    sub('Mirasol Par 11'),
    sub('Mirasol Par 12'),
    sub('Mirasol Par 13'),
    sub('Mirasol Par 14'),
    sub('Mirasol Par 15'),
    sub('Mirasol Par 16'),
    sub('Mirasol Par 20'),
    sub('Mirasol Par 21'),
    sub('Mirasol Par 22'),
    sub('Mirasol Par 23'),
    sub('Mirasol Par 24'),
    sub('Mirasol Par 25'),
  ],
  evidence: [
    `${VERIFIED_ON}: matched against a full sweep of ZIPs 33418 and 33412 by county plat street. No listing outside a Mirasol village plat came back.`,
    'Open: a listing entered under a new name or spelling will be missed until it is added here. One sale with an undisclosed street is filed as Mirasol and cannot be checked.',
  ],
}

// ── Search links ─────────────────────────────────────────────────────────

const SEARCH = 'https://search.doyouneedahome.com/search'

export interface SearchFilter {
  minPrice?: number
  maxPrice?: number
  propertyTypes?: ('house' | 'condo')[]
}

/** The full search site for Mirasol, with only filters the provider was shown to honor. */
export function mirasolSearchUrl(filter: SearchFilter = {}): string {
  let url = `${SEARCH}?area=${encodeURIComponent('Palm Beach Gardens')}&hvl=3&s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1`
  MIRASOL_SCOPE.locations.forEach((loc, i) => {
    for (const [k, v] of Object.entries(loc)) url += `&s[locations][${i}][${k}]=${encodeURIComponent(String(v))}`
  })
  if (filter.minPrice) url += `&s[minPrice]=${filter.minPrice}`
  if (filter.maxPrice) url += `&s[maxPrice]=${filter.maxPrice}`
  filter.propertyTypes?.forEach((t, i) => (url += `&s[propertyTypes][${i}]=${t}`))
  return url
}

/** Price bands, set from the 12 active listings and the sales the scope returned on the build date (about $1M to $8.8M). */
export const PRICE_BANDS: { label: string; filter: SearchFilter }[] = [
  { label: 'Under $1.5 million', filter: { maxPrice: 1_500_000 } },
  { label: '$1.5 million to $2.5 million', filter: { minPrice: 1_500_000, maxPrice: 2_500_000 } },
  { label: '$2.5 million to $4 million', filter: { minPrice: 2_500_000, maxPrice: 4_000_000 } },
  { label: '$4 million and up', filter: { minPrice: 4_000_000 } },
]

export const MIRASOL_LEAD_CTA = 'Receive New Mirasol Listings'

// ── Recently sold (live, so it never goes stale) ──────────────────────────
// `soldOnly: true` is the only sold key the provider honors (see
// admiralsCoveScope.ts). Newest closing first.

/** The sold cards' search: the full scope, sold only. */
export function mirasolSoldSearch(limit = 12): Record<string, unknown> {
  return { locations: MIRASOL_SCOPE.locations, limit, soldOnly: true }
}

/** Every Mirasol sale on the full search site, most recent first. */
export function mirasolSoldSearchUrl(): string {
  return (
    mirasolSearchUrl().replace('s[orderBy]=sourceCreationDate%2Cdesc', 's[orderBy]=soldDate%2Cdesc') +
    '&s[includePending]=f&s[soldOnly]=true'
  )
}
