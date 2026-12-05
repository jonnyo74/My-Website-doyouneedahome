// Every listing scope and search link for /communities/jupiter-country-club. The
// widget, the "open the full search" links, the home-type and price searches and
// the sold cards all read from here, so they cannot disagree about what
// "community listings" means.
//
// HOW THIS WAS BUILT (2026-12-04, against portal.ylopo.com):
//  * Agents file these homes under community "Jupiter Country Club" and under
//    the recorded plats below. Every name came off a listing and was run.
//  * Checked: the union returned 14 active listings (13 single-family, 1 condo)
//    and 94 sold rows closed 2024-01-25 to 2026-11-20. A page-through of ZIP
//    33478 found no community home missing from the union.
//  * Every address is on a county "Jupiter Country Club" plat. Sonoma Isles,
//    north of Indiantown Road beside the Grand Clubhouse, is not included.
//
// FILTERS, TESTED THE SAME DAY:
//  * propertyTypes 'house' (13 active) and 'condo' (1 active) are honored.
//  * Price floors and ceilings are honored.

import type { AbacoaScope, ScopeLocation } from './abacoaScopes'

const VERIFIED_ON = '2026-12-04'
const J = { city: 'Jupiter', state: 'FL' }
const sub = (subdivision: string): ScopeLocation => ({ subdivision, ...J })

export const JCC_SLUG = 'jupiter-country-club'

/** Community homes only: every name the provider answers to, any price. */
export const JCC_SCOPE: AbacoaScope = {
  slug: JCC_SLUG,
  name: 'Jupiter Country Club',
  kind: 'hub',
  status: 'verified',
  // Rows are accepted when a community or plat name starts with this.
  prefixes: ['JUPITER COUNTRY CLUB'],
  locations: [
    { community: 'Jupiter Country Club', ...J },
    sub('Jupiter Country Club'),
    sub('Jupiter Country Club Condo'),
    sub('Jupiter Country Club Condo Ii'),
    sub('Jupiter Country Club Condo Iii'),
    sub('Jupiter Country Club Pod D'),
    sub('Jupiter Country Club Pod E'),
  ],
  evidence: [
    `${VERIFIED_ON}: 14 active and 94 sold rows; ZIP 33478 page-through found none missing.`,
    'Open: a listing entered under a new name or misspelling will be missed until the name is added here.',
  ],
}

// ── Search links ─────────────────────────────────────────────────────────

const SEARCH = 'https://search.doyouneedahome.com/search'

export interface SearchFilter {
  minPrice?: number
  maxPrice?: number
  propertyTypes?: ('house' | 'condo')[]
}

/** The full search site for the community, with only filters the provider was shown to honor. */
export function jccSearchUrl(filter: SearchFilter = {}): string {
  let url = `${SEARCH}?area=Jupiter&hvl=3&s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1`
  JCC_SCOPE.locations.forEach((loc, i) => {
    for (const [k, v] of Object.entries(loc)) url += `&s[locations][${i}][${k}]=${encodeURIComponent(String(v))}`
  })
  filter.propertyTypes?.forEach((t, i) => (url += `&s[propertyTypes][${i}]=${t}`))
  if (filter.minPrice) url += `&s[minPrice]=${filter.minPrice}`
  if (filter.maxPrice) url += `&s[maxPrice]=${filter.maxPrice}`
  return url
}

export const HOME_TYPE_SEARCHES: { label: string; filter: SearchFilter }[] = [
  { label: 'Single-family homes', filter: { propertyTypes: ['house'] } },
  { label: 'Carriage homes and condos', filter: { propertyTypes: ['condo'] } },
]

/** Price searches, set from the spread of active listings on the build date (about $985K to $5.5M). */
export const PRICE_BANDS: { label: string; filter: SearchFilter }[] = [
  { label: 'Under $2 million', filter: { maxPrice: 2_000_000 } },
  { label: '$2 million to $3 million', filter: { minPrice: 2_000_000, maxPrice: 3_000_000 } },
  { label: '$3 million and up', filter: { minPrice: 3_000_000 } },
]

export const JCC_LEAD_CTA = 'Receive New Jupiter Country Club Listings'

// ── Recently sold (live) ──────────────────────────────────────────────────
// `soldOnly: true` is the only sold key the provider honors (see
// admiralsCoveScope.ts). Newest closing first.

/** The sold cards' search: the same boundary, sold only. */
export function jccSoldSearch(limit = 12): Record<string, unknown> {
  return { locations: JCC_SCOPE.locations, limit, soldOnly: true }
}

/** Every community sale on the full search site, most recent first. */
export function jccSoldSearchUrl(): string {
  return (
    jccSearchUrl().replace('s[orderBy]=sourceCreationDate%2Cdesc', 's[orderBy]=soldDate%2Cdesc') +
    '&s[includePending]=f&s[soldOnly]=true'
  )
}
