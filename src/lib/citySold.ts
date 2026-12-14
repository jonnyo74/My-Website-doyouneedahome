// Recently-sold configuration for every city page, on the shared standard in
// communitySold.ts. Nothing here is sale data: the cards are read from the MLS
// feed in the visitor's browser each time the page opens.
//
// SCOPE
//  * The provider's city is the MLS city, which is the mailing city. It can
//    take in unincorporated land outside the municipal limits (Jupiter's
//    mailing city includes Jupiter Farms, for example). The page says so.
//  * Cities with a hand-built search in YLOPO_CITY_SEARCHES (Singer Island,
//    Port Salerno) use that location set, because a plain city search there is
//    wrong or empty.
//  * Every residential type (houses, townhomes, condos), each card labeled by
//    the feed. Land, rentals and commercial rows are dropped in acceptSold.
//  * From $400,000, the site-wide floor for listings.

import type { SoldConfig } from './communitySold.ts'
import type { ScopeLocation } from './abacoaScopes.ts'
import { getYlopoCitySearch, ylopoLocationParams } from './ylopoAliases.ts'

export const CITY_SOLD_MIN_PRICE = 400_000

const SEARCH = 'https://search.doyouneedahome.com/search'

export function citySoldLocations(city: string): ScopeLocation[] {
  const special = getYlopoCitySearch(city)
  if (special) return special.locations as ScopeLocation[]
  return [{ city, state: 'FL' }]
}

export function citySoldConfig(city: string, slug: string): SoldConfig {
  const locations = citySoldLocations(city)
  const fullSearchUrl =
    `${SEARCH}?s[orderBy]=soldDate%2Cdesc&s[page]=1` +
    ylopoLocationParams(locations as Record<string, string>[]) +
    `&s[minPrice]=${CITY_SOLD_MIN_PRICE}&s[includePending]=f&s[soldOnly]=true`
  return {
    id: `city-${slug}`,
    name: city,
    locations,
    propertyTypes: [],
    pages: 1,
    minPrice: CITY_SOLD_MIN_PRICE,
    fullSearchUrl,
  }
}

/** What the list covers, in words, for the line under the heading. */
export function citySoldScope(city: string): string {
  const special = getYlopoCitySearch(city)
  if (city === 'Port Salerno') {
    return 'Port Salerno is unincorporated, so the MLS files its homes under Stuart. This list reads the Port Salerno and Rocky Point subdivisions within that.'
  }
  if (special?.areas) {
    return `Covers homes the MLS files under ${city} plus ${special.areas}.`
  }
  return `Covers homes the MLS files under a ${city} mailing address, which can include unincorporated areas outside the municipal limits.`
}
