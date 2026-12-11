// Listing scopes and search links for /communities/alton. One list of
// provider-valid location names feeds the live widgets, the sold list and every
// full-search link, so they cannot disagree about what "Alton" means.
//
// HOW THE LOCATIONS WERE BUILT AND CHECKED (2026-12-11, against portal.ylopo.com)
//  * The Ylopo autocomplete returns these Palm Beach Gardens names for Alton:
//    community "Alton", community "Alton Neighborhood", subdivision "Alton",
//    "Alton Neighborhood", "Alton Neighborhood 1" and "Alton Neighborhood 4".
//    Every one is pinned to Palm Beach Gardens, FL: "Alton" alone also names
//    Miami Beach places ("Palms Of Alton Road", "Alton Condo").
//  * The provider matches these by prefix and ignores case, so the union also
//    returns rows the MLS files as "ALTON NEIGHBORHOOD 2" and "... 3" and
//    spelling variants such as "AlTON NEIGHBORHOOD 1". No separate entry is needed.
//  * Union with no property filter: 24 active rows and over 200 closed rows
//    since February 2024. Every row carries a Palm Beach Gardens address on an
//    Alton street (Alton Road, Machiavelli Way, Faulkner Terrace, Bernoulli Way,
//    Faraday Way, Beckman Terrace, Sagan Lane, Edison Place, Hobbes Way and the
//    rest); the sweep found no row from Miami Beach or any other community.
//  * The provider honors propertyTypes. 'house' returns the single-family
//    detached homes; 'townhouse' returns the townhomes (three-story, two-car
//    garage). The two together equal the unfiltered union. 'condo' returned a
//    single closed row and 'land' none, so neither has its own search.
//  * This is a count-free file on purpose: no active total, sale or price is
//    stored anywhere in the repository for Alton.

import type { AbacoaScope, ScopeLocation } from './abacoaScopes.ts'

export const ALTON_SLUG = 'alton'
export const SCOPE_CHECKED = '2026-12-11'

export const ALTON_LOCATIONS: ScopeLocation[] = [
  { community: 'Alton', state: 'FL', city: 'Palm Beach Gardens' },
  { community: 'Alton Neighborhood', state: 'FL', city: 'Palm Beach Gardens' },
  { subdivision: 'Alton', state: 'FL', city: 'Palm Beach Gardens' },
  { subdivision: 'Alton Neighborhood', state: 'FL', city: 'Palm Beach Gardens' },
  { subdivision: 'Alton Neighborhood 1', state: 'FL', city: 'Palm Beach Gardens' },
  { subdivision: 'Alton Neighborhood 4', state: 'FL', city: 'Palm Beach Gardens' },
]

const base = (slug: string, name: string, propertyTypes: string[]): AbacoaScope => ({
  slug,
  name,
  kind: 'hub',
  status: 'verified',
  cities: ['PALM BEACH GARDENS'],
  area: 'Palm Beach Gardens',
  // The provider matches by prefix, so "ALTON NEIGHBORHOOD 2" and "... 3" come back; the page's own filter must agree.
  prefixes: ['ALTON'],
  locations: ALTON_LOCATIONS,
  propertyTypes,
  evidence: [
    `${SCOPE_CHECKED}: ${ALTON_LOCATIONS.length} provider names pinned to Palm Beach Gardens; every returned row sat on an Alton street. Provider honors propertyTypes house and townhouse.`,
  ],
})

/** Single-family homes. */
export const ALTON_HOMES_SCOPE = base('alton-homes', 'Alton', ['house'])
/** Townhomes. */
export const ALTON_TOWNHOMES_SCOPE = base('alton-townhomes', 'Alton townhome', ['townhouse'])
/** Every Alton home, both types. */
export const ALTON_ALL_SCOPE = base('alton', 'Alton', ['house', 'townhouse'])

const SEARCH = 'https://search.doyouneedahome.com/search'

export interface AltonFilter {
  propertyTypes?: ('house' | 'townhouse')[]
  minPrice?: number
  maxPrice?: number
  sold?: boolean
}

/** Full search site for Alton, using only filters the provider was shown to honor. */
export function altonSearchUrl(f: AltonFilter = {}): string {
  const order = f.sold ? 'soldDate%2Cdesc' : 'sourceCreationDate%2Cdesc'
  let url = `${SEARCH}?area=${encodeURIComponent('Palm Beach Gardens')}&hvl=3&s[orderBy]=${order}&s[page]=1`
  ALTON_LOCATIONS.forEach((loc, i) => {
    for (const [k, v] of Object.entries(loc)) url += `&s[locations][${i}][${k}]=${encodeURIComponent(String(v))}`
  })
  ;(f.propertyTypes ?? ['house', 'townhouse']).forEach((t, i) => {
    url += `&s[propertyTypes][${i}]=${t}`
  })
  if (f.minPrice) url += `&s[minPrice]=${f.minPrice}`
  if (f.maxPrice) url += `&s[maxPrice]=${f.maxPrice}`
  if (f.sold) url += '&s[includePending]=f&s[soldOnly]=true'
  return url
}
