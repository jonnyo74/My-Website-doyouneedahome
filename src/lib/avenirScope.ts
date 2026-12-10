// Listing scopes and search links for /communities/avenir. One list of
// provider-valid location names feeds the live widget and every full-search
// link, so they cannot disagree about what "Avenir" means.
//
// HOW THE LOCATIONS WERE BUILT AND CHECKED (2026-12-10)
//  * 53 names: those the Ylopo autocomplete returns for Avenir plus names read
//    off live and sold MLS rows ("Avenir - Regency", "Avenir - La Terre",
//    "Apex At Avenir" and similar). Source: scripts/data/avenir-scope-locations.json.
//  * The union returned 90 active rows. Every one sits on a county-recorded
//    Avenir street except two Regency rows (one hidden address, one abbreviated
//    street). A sweep of 546 active Palm Beach Gardens rows found no Avenir
//    street listing outside the union.
//  * The provider honors: minPrice, maxPrice, soldOnly, propertyTypes and
//    amenities ['sa_is_senior_community'] (returns Regency and Esprit).
//  * The provider has NO new-construction or resale filter. Keys such as
//    newConstruction are ignored. This page therefore offers no such search and
//    says so; do not add one without a provider-confirmed filter.

import type { AbacoaScope, ScopeLocation } from './abacoaScopes.ts'
import locations from '../../scripts/data/avenir-scope-locations.json' with { type: 'json' }

export const AVENIR_SLUG = 'avenir'
export const SCOPE_CHECKED = '2026-12-10'
export const AVENIR_LOCATIONS = locations as ScopeLocation[]

export const AVENIR_HOMES_SCOPE: AbacoaScope = {
  slug: AVENIR_SLUG,
  name: 'Avenir',
  kind: 'hub',
  status: 'verified',
  cities: ['PALM BEACH GARDENS'],
  area: 'Palm Beach Gardens',
  locations: AVENIR_LOCATIONS,
  propertyTypes: ['house'],
  evidence: [
    `${SCOPE_CHECKED}: 90 active rows across ${AVENIR_LOCATIONS.length} provider names; 88 on county Avenir streets, 2 Regency rows with a hidden or abbreviated address. A 546-row Palm Beach Gardens sweep found no Avenir-street listing outside the union.`,
  ],
}

const SEARCH = 'https://search.doyouneedahome.com/search'

export interface AvenirFilter {
  minPrice?: number
  maxPrice?: number
  /** Age-restricted communities only (the provider's sa_is_senior_community flag). */
  seniorOnly?: boolean
  sold?: boolean
}

/** Full search site for Avenir, using only filters the provider was shown to honor. */
export function avenirSearchUrl(f: AvenirFilter = {}, places: ScopeLocation[] = AVENIR_LOCATIONS): string {
  const order = f.sold ? 'soldDate%2Cdesc' : 'sourceCreationDate%2Cdesc'
  let url = `${SEARCH}?area=${encodeURIComponent('Palm Beach Gardens')}&hvl=3&s[orderBy]=${order}&s[page]=1`
  places.forEach((loc, i) => {
    for (const [k, v] of Object.entries(loc)) url += `&s[locations][${i}][${k}]=${encodeURIComponent(String(v))}`
  })
  url += '&s[propertyTypes][0]=house'
  if (f.minPrice) url += `&s[minPrice]=${f.minPrice}`
  if (f.maxPrice) url += `&s[maxPrice]=${f.maxPrice}`
  if (f.seniorOnly) url += '&s[amenities][0]=sa_is_senior_community'
  if (f.sold) url += '&s[includePending]=f&s[soldOnly]=true'
  return url
}

export interface PriceBand { label: string; filter: AvenirFilter }

/** Contiguous, non-overlapping. Each edge belongs to the upper band, as the provider treats min as inclusive. */
export const PRICE_BANDS: PriceBand[] = [
  { label: 'Under $1 million', filter: { maxPrice: 999_999 } },
  { label: '$1 million to $1.5 million', filter: { minPrice: 1_000_000, maxPrice: 1_499_999 } },
  { label: '$1.5 million to $2 million', filter: { minPrice: 1_500_000, maxPrice: 1_999_999 } },
  { label: '$2 million to $3 million', filter: { minPrice: 2_000_000, maxPrice: 2_999_999 } },
  { label: '$3 million and up', filter: { minPrice: 3_000_000 } },
]

export const ACTIVE_ADULT_FILTER: AvenirFilter = { seniorOnly: true }
export const SOLD_FILTER: AvenirFilter = { sold: true }
