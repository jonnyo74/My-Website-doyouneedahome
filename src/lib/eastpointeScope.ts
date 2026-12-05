// Every listing scope and search link for /communities/eastpointe. The widget,
// the "open the full search" links and the sold cards all read from here, so
// they cannot disagree about what "Eastpointe listings" means.
//
// HOW THIS WAS BUILT (2026-12-04, against portal.ylopo.com and county GIS):
//  * Truth set: every active and sold listing in ZIP 33418 was paged through
//    (333 active, 1,500 sold back to May 2025) and matched to the street
//    addresses of county parcels whose plat starts "EASTPOINTE", plus the
//    Briarwood and Pinewood condominiums inside the gates. That found 26 active
//    and 98 sold listings, filed under about forty different names.
//  * The provider matches names exactly, not by prefix, and files the same plat
//    under EITHER "Palm Beach Gardens" or "West Palm Beach" regardless of the
//    address city shown on the listing. Asking one city alone missed 18 of the
//    26 actives. So every plat name is asked for in both cities.
//  * Result on that date: 26 of 26 active and 97 of 98 sold returned. Every
//    name was also queried alone in each city, and no result fell on a street
//    outside the community.
//  * Known miss: one 2026 Briarwood sale (6962 Briarlake Circle 203) is not
//    returned under any name tried.
//  * Excluded on purpose: the "Eastpointe" condominium towers on Singer Island
//    (Riviera Beach), Old Marsh, Marsh Pointe, Trevi Isle and the homes on
//    Donald Ross Road outside the plats.
//
// FILTERS: property type and price were tested and hold, so the page links
// houses, condos/townhomes and three price bands. The feed has no reliable
// golf-frontage or lake-frontage filter; those searches go to an inquiry.

import type { AbacoaScope, ScopeLocation } from './abacoaScopes'

export const VERIFIED_ON = '2026-12-04'
export const EASTPOINTE_SLUG = 'eastpointe'

const CITIES = ['Palm Beach Gardens', 'West Palm Beach'] as const
const both = (key: 'community' | 'subdivision', name: string): ScopeLocation[] =>
  CITIES.map((city) => ({ [key]: name, city, state: 'FL' }) as ScopeLocation)
const one = (key: 'community' | 'subdivision', name: string, city: (typeof CITIES)[number]): ScopeLocation =>
  ({ [key]: name, city, state: 'FL' }) as ScopeLocation

const CLUB_PLATS = ['0', '1', '2', '3', '4', '5', '5A', '6', '7', '7A', '7B', '7C', '8', '8A']
const SUB_PLATS = ['9', '9-A', '10-A', '11-A', '12-A', '12 B', '12 C', '13A', '14', '14-A', '14 B']

/** The Reserve at Eastpointe (DiVosta), filed under its own subdivision name. */
const RESERVE_LOCATIONS: ScopeLocation[] = [
  ...both('subdivision', 'The Reserve at Eastpointe'),
  one('subdivision', 'The Reserve at Easypointe', 'Palm Beach Gardens'), // a real, misspelled MLS entry
]

/** Inside the gates: every property type, any price. */
export const EASTPOINTE_SCOPE: AbacoaScope = {
  slug: EASTPOINTE_SLUG,
  name: 'Eastpointe',
  kind: 'hub',
  status: 'verified',
  cities: ['PALM BEACH GARDENS', 'WEST PALM BEACH'],
  area: 'Palm Beach Gardens',
  prefixes: ['EASTPOINTE'],
  locations: [
    ...both('community', 'Eastpointe'),
    ...both('community', 'Eastpointe Country Club'),
    ...both('subdivision', 'Eastpointe'),
    ...both('subdivision', 'Eastpointe Country Club'),
    ...CLUB_PLATS.flatMap((p) => both('subdivision', `Eastpointe Country Club ${p}`)),
    ...both('subdivision', 'Eastpointe Country Club PL 8'),
    ...SUB_PLATS.flatMap((p) => both('subdivision', `Eastpointe Sub ${p}`)),
    ...RESERVE_LOCATIONS,
    ...both('subdivision', 'Briarwood Condo'),
    ...both('subdivision', 'Pinewood Condos'),
    // One-off spellings seen on real listings, in the city each was filed under.
    one('subdivision', 'Briarwood', 'Palm Beach Gardens'),
    one('subdivision', 'Briarwood Condo - Eastpointe', 'Palm Beach Gardens'),
    one('community', 'Eastpointe / Briarwood Condo', 'Palm Beach Gardens'),
    one('community', 'Eastpointe C C', 'Palm Beach Gardens'),
    one('community', 'Eastpointe Contry Club', 'Palm Beach Gardens'),
    one('community', 'Eastpointe CC', 'West Palm Beach'),
    one('community', 'Eastpointe Country', 'West Palm Beach'),
    ...both('community', 'Eastpointe Pinewood Condos'),
  ],
  evidence: [
    `${VERIFIED_ON}: 26 of 26 active and 97 of 98 sold listings from a ZIP 33418 sweep matched to county parcel addresses; no out-of-community result under any name.`,
    'Open: a listing entered under a new or misspelled name will be missed until the name is added here. One 2026 Briarwood sale is not returned under any name tried.',
  ],
}

/** The same place, limited to one property group. 'house' and 'condo' are the only type keys the feed honors. */
const typed = (propertyTypes: string[]): AbacoaScope => ({ ...EASTPOINTE_SCOPE, propertyTypes })
export const EASTPOINTE_HOUSES = typed(['house'])
export const EASTPOINTE_ATTACHED = typed(['condo', 'townhouse'])
export const EASTPOINTE_RESERVE: AbacoaScope = { ...EASTPOINTE_SCOPE, name: 'Reserve at Eastpointe', locations: RESERVE_LOCATIONS }

// ── Search links ─────────────────────────────────────────────────────────

const SEARCH = 'https://search.doyouneedahome.com/search'

export interface SearchOptions {
  propertyTypes?: string[]
  minPrice?: number
  maxPrice?: number
  locations?: ScopeLocation[]
}

export function eastpointeSearchUrl(o: SearchOptions = {}): string {
  let url = `${SEARCH}?area=${encodeURIComponent('Palm Beach Gardens')}&hvl=3&s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1`
  ;(o.locations ?? EASTPOINTE_SCOPE.locations).forEach((loc, i) => {
    for (const [k, v] of Object.entries(loc)) url += `&s[locations][${i}][${k}]=${encodeURIComponent(String(v))}`
  })
  ;(o.propertyTypes ?? []).forEach((t, i) => (url += `&s[propertyTypes][${i}]=${t}`))
  if (o.minPrice) url += `&s[minPrice]=${o.minPrice}`
  if (o.maxPrice) url += `&s[maxPrice]=${o.maxPrice}`
  return url
}

/** The searches the page links. Each was run against the live feed on VERIFIED_ON. */
export const EASTPOINTE_SEARCHES: { key: string; label: string; note: string; options: SearchOptions }[] = [
  { key: 'houses', label: 'Single-family homes', note: 'Detached houses on every street, the Reserve included', options: { propertyTypes: ['house'] } },
  { key: 'attached', label: 'Condos, villas and townhomes', note: 'Briarwood, Pinewood and the attached golf villas', options: { propertyTypes: ['condo', 'townhouse'] } },
  { key: 'reserve', label: 'Reserve at Eastpointe', note: 'The DiVosta homes built from 2025', options: { locations: RESERVE_LOCATIONS } },
  { key: 'under-600', label: 'Under $600,000', note: 'Mostly condominiums and attached homes', options: { maxPrice: 600000 } },
  { key: '600-1m', label: '$600,000 to $1 million', note: 'Mostly established single-family homes', options: { minPrice: 600000, maxPrice: 1000000 } },
  { key: 'over-1m', label: 'Over $1 million', note: 'Renovated homes and newer construction', options: { minPrice: 1000000 } },
]

export const EASTPOINTE_LEAD_CTA = 'Receive New Eastpointe Listings'

/** The sold cards' search: the same scope, sold only. */
export function eastpointeSoldSearch(limit = 12): Record<string, unknown> {
  return { locations: EASTPOINTE_SCOPE.locations, limit, soldOnly: true }
}

/** Every sale in the same scope on the full search site, most recent first. */
export function eastpointeSoldSearchUrl(): string {
  return (
    eastpointeSearchUrl().replace('s[orderBy]=sourceCreationDate%2Cdesc', 's[orderBy]=soldDate%2Cdesc') +
    '&s[includePending]=f&s[soldOnly]=true'
  )
}
