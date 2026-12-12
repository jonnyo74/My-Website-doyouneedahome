// "Search" and "View all" links for neighborhood pages on the generic community
// template. A link carries the same locations as the listings widget on the
// page, with no price floor, so it cannot quietly widen to the whole city.

import type { ScopeLocation } from './abacoaScopes.ts'
import { guideSearchUrl, type SearchFilter } from './localGuides/search.ts'
import { neighborhoodLocations } from './ylopoAliases.ts'

/**
 * Neighborhoods whose widget locations returned no homes at any price when each
 * was asked of the Ylopo feed once on 2026-12-12. Their links go to the parent
 * city and say so. Take a slug out once its search returns homes.
 */
export const CITYWIDE_ONLY = new Set([
  'east-palm-bay',
  'harbour-islands',
  'wellington-estates',
  'lake-club',
  'ocean-side',
  'delray-beach-harbor',
  'shelborne',
  'hammock-park',
  'water-crest',
  'boynton-beach-gardens',
])

export function neighborhoodSearch({ slug, name, city, neighborhood }: {
  slug: string
  name: string
  city: string
  neighborhood: string
}) {
  const citywide = CITYWIDE_ONLY.has(slug)
  const locations = citywide ? [{ city, state: 'FL' }] : neighborhoodLocations(city, neighborhood)
  return {
    citywide,
    url: (filter: SearchFilter & { amenities?: readonly string[] } = {}) =>
      guideSearchUrl(citywide ? city : name, locations as ScopeLocation[], filter) +
      (filter.amenities ?? []).map((a, i) => `&s[amenities][${i}]=${encodeURIComponent(a)}`).join(''),
  }
}
