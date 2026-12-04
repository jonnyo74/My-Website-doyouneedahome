// Every listing scope and search link for /communities/panther-national. The
// two widgets (homes, homesites), the recent closings, the price bands and the
// "open the full search" links all read from here, so they cannot disagree
// about what "Panther National listings" means.
//
// HOW THE BOUNDARY IS DEFINED (checked 2026-12-04)
//  * Palm Beach County's parcel layer records Panther National as three plats
//    inside Avenir: "PANTHER NATIONAL AT AVENIR POD 12" (Bernina Drive and
//    Bernina Court), "PANTHER NATIONAL AT AVENIR POD 14" (Monte Rosa Drive and
//    Monte Rosa Court) and "PANTHER NATIONAL AT AVENIR" (the Panther National
//    Boulevard tracts, no house lots).
//  * The Ylopo autocomplete knows one name, subdivision "Panther National At
//    Avenir Pod". The other names below were read off live and sold listings in
//    `listingAttribute.subdivisionInfo` and `addressStandard.communityName`.
//
// WHAT WAS TESTED THE SAME DAY
//  * The union returned 6 active homes, 1 active homesite, 4 closings filed as
//    homes and 3 filed as land. Every address is on Bernina or Monte Rosa.
//  * Nothing was missed: every active and sold listing in ZIP 33412 was paged
//    through, homes and land separately, and matched by street and name. ZIPs
//    33418 and 33410 were swept for land as well. No Panther National address
//    turned up outside the union.
//  * Other Avenir neighborhoods stay out: a search on the plain name "Avenir"
//    returned 20 active homes, none of them in Panther National, and none of the
//    names below returns an Avenir listing outside the two plats' streets.
//  * Homes and land must be asked for separately. With no property type the
//    provider returns homes only; 'land' returns the homesites; an unknown type
//    is ignored, so only 'house' and 'land' are used. Price floors and ceilings
//    are honored.
//  * `soldOnly: true` is the only sold key the provider honors.
//  * The feed's "home" closings can include a to-be-built contract on a lot the
//    county still shows as vacant (13112 Monte Rosa Court). See SOLD_NOTES.

import type { AbacoaScope, ScopeLocation } from './abacoaScopes'

export const PANTHER_SLUG = 'panther-national'
export const SCOPE_CHECKED = '2026-12-04'

const P = { city: 'Palm Beach Gardens', state: 'FL' }
const sub = (subdivision: string): ScopeLocation => ({ subdivision, ...P })
const comm = (community: string): ScopeLocation => ({ community, ...P })

export const PANTHER_LOCATIONS: ScopeLocation[] = [
  sub('Panther National At Avenir Pod'),
  sub('Panther National At Avenir Pod 12'),
  sub('Panther National At Avenir Pod 14'),
  sub('Panther National At Avenir Pod 14 Lt 54'),
  sub('Panther National At Avenir'),
  sub('Panther National'),
  comm('Panther National'),
  comm('Panther National At Avenir'),
]

/** Streets the county records inside the Panther National plats. */
export const PANTHER_STREETS = ['Bernina Drive', 'Bernina Court', 'Monte Rosa Drive', 'Monte Rosa Court', 'Panther National Boulevard']

const base = {
  kind: 'hub' as const,
  status: 'verified' as const,
  cities: ['PALM BEACH GARDENS'],
  area: 'Palm Beach Gardens',
  locations: PANTHER_LOCATIONS,
}

export const PANTHER_HOMES_SCOPE: AbacoaScope = {
  ...base,
  slug: PANTHER_SLUG,
  name: 'Panther National',
  propertyTypes: ['house'],
  evidence: [`${SCOPE_CHECKED}: 6 active homes, all on Bernina Drive or Monte Rosa Drive. ZIP 33412 sweep found none outside the union.`],
}

export const PANTHER_LAND_SCOPE: AbacoaScope = {
  ...base,
  // Its own slug: the listings wrapper caches its answer by slug.
  slug: `${PANTHER_SLUG}-homesites`,
  name: 'Panther National',
  propertyTypes: ['land'],
  evidence: [`${SCOPE_CHECKED}: 1 active homesite (13101 Monte Rosa Court). ZIP 33412, 33418 and 33410 land sweeps found none outside the union.`],
}

// ── Search links ─────────────────────────────────────────────────────────

const SEARCH = 'https://search.doyouneedahome.com/search'

export interface SearchFilter {
  propertyType: 'house' | 'land'
  minPrice?: number
  maxPrice?: number
}

/** The full search site for Panther National, with only filters the provider was shown to honor. */
export function pantherSearchUrl(filter: SearchFilter): string {
  let url = `${SEARCH}?area=${encodeURIComponent('Palm Beach Gardens')}&hvl=3&s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1`
  PANTHER_LOCATIONS.forEach((loc, i) => {
    for (const [k, v] of Object.entries(loc)) url += `&s[locations][${i}][${k}]=${encodeURIComponent(String(v))}`
  })
  url += `&s[propertyTypes][0]=${filter.propertyType}`
  if (filter.minPrice) url += `&s[minPrice]=${filter.minPrice}`
  if (filter.maxPrice) url += `&s[maxPrice]=${filter.maxPrice}`
  return url
}

/** Price bands for homes, set from the spread of asking prices on the check date (about $6.75M to $12.9M). */
export const HOME_PRICE_BANDS: { label: string; filter: SearchFilter }[] = [
  { label: 'Homes under $8 million', filter: { propertyType: 'house', maxPrice: 8_000_000 } },
  { label: 'Homes $8 million to $10 million', filter: { propertyType: 'house', minPrice: 8_000_000, maxPrice: 10_000_000 } },
  { label: 'Homes $10 million and up', filter: { propertyType: 'house', minPrice: 10_000_000 } },
]

// ── Recently closed ──────────────────────────────────────────────────────

export function pantherSoldSearch(propertyType: 'house' | 'land', limit = 12): Record<string, unknown> {
  return { locations: PANTHER_LOCATIONS, limit, soldOnly: true, propertyTypes: [propertyType] }
}

export function pantherSoldSearchUrl(propertyType: 'house' | 'land'): string {
  return (
    pantherSearchUrl({ propertyType }).replace('s[orderBy]=sourceCreationDate%2Cdesc', 's[orderBy]=soldDate%2Cdesc') +
    '&s[includePending]=f&s[soldOnly]=true'
  )
}

/** Printed on a closing card where the MLS entry and the county record differ. */
export const SOLD_NOTES: Record<string, string> = {
  B26006541:
    'The MLS gives this address as Bernina Court. County records show 10428 Bernina Drive, with a July 7, 2026 sale at the same price.',
  R11090334:
    'The MLS remarks describe a home still to be built on a one-acre lot, and the county roll showed the lot as vacant on December 4, 2026. Do not read this as the price of a finished house.',
}
