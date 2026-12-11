// Listing scopes and search links for /communities/sonoma-isles. One list of
// provider-valid location names feeds the live widget, the sold list and every
// full-search link, so they cannot disagree about what "Sonoma Isles" means.
//
// HOW THE LOCATIONS WERE BUILT AND CHECKED (2026-12-11, against portal.ylopo.com)
//  * The Ylopo autocomplete for "sonoma isles" returns exactly two names: community
//    "Sonoma Isles" and subdivision "Sonoma Isles", both pinned to Jupiter, FL.
//  * The provider matches by prefix and ignores case, so the subdivision name also
//    returns rows the MLS files under the county plat names "SONOMA ISLES PL 2",
//    "PL 3" and "PL 4". scripts/check-sonoma-isles-scope.mjs reads the live feed and
//    fails if any returned row sits on a street that is not a county-recorded
//    Sonoma Isles street (lib/sonomaIslesData.generated.json, streetIndex).
//  * Not to be confused with "Sonoma Bay" (Boca Raton area) or other "Sonoma" names:
//    every entry is pinned to Jupiter and the prefix is the full "SONOMA ISLES".
//  * This file is count-free on purpose: no active total, sale or price is stored
//    anywhere in the repository for Sonoma Isles.

import type { AbacoaScope, ScopeLocation } from './abacoaScopes.ts'

export const SONOMA_SLUG = 'sonoma-isles'
export const SCOPE_CHECKED = '2026-12-11'

export const SONOMA_LOCATIONS: ScopeLocation[] = [
  { community: 'Sonoma Isles', state: 'FL', city: 'Jupiter' },
  { subdivision: 'Sonoma Isles', state: 'FL', city: 'Jupiter' },
]

/** Single-family homes: the only home type in the community (county land-use codes). */
export const SONOMA_HOMES_SCOPE: AbacoaScope = {
  slug: 'sonoma-isles',
  name: 'Sonoma Isles',
  kind: 'hub',
  status: 'verified',
  cities: ['JUPITER'],
  area: 'Jupiter',
  prefixes: ['SONOMA ISLES'],
  locations: SONOMA_LOCATIONS,
  propertyTypes: ['house'],
  evidence: [`${SCOPE_CHECKED}: autocomplete returns community and subdivision "Sonoma Isles", Jupiter FL; every returned row was checked against the county street list.`],
}

const SEARCH = 'https://search.doyouneedahome.com/search'

export interface SonomaFilter {
  minPrice?: number
  maxPrice?: number
  sold?: boolean
}

/** Full search site for Sonoma Isles, using only filters the provider was shown to honor. */
export function sonomaSearchUrl(f: SonomaFilter = {}): string {
  const order = f.sold ? 'soldDate%2Cdesc' : 'sourceCreationDate%2Cdesc'
  let url = `${SEARCH}?area=Jupiter&hvl=3&s[orderBy]=${order}&s[page]=1`
  SONOMA_LOCATIONS.forEach((loc, i) => {
    for (const [k, v] of Object.entries(loc)) url += `&s[locations][${i}][${k}]=${encodeURIComponent(String(v))}`
  })
  url += '&s[propertyTypes][0]=house'
  if (f.minPrice) url += `&s[minPrice]=${f.minPrice}`
  if (f.maxPrice) url += `&s[maxPrice]=${f.maxPrice}`
  if (f.sold) url += '&s[includePending]=f&s[soldOnly]=true'
  return url
}
