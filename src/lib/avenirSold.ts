// Recently-sold configuration for every Avenir page, on the shared standard in
// communitySold.ts. A new neighborhood page adds one line here (or none: the
// satellite template calls `avenirHoodSold(key)`).
//
// Hub: every closed home in Avenir, by the same provider names as the live feed.
// Neighborhood: the neighborhood's own MLS names, plus a sweep of the whole
// community kept only where the county street belongs to that neighborhood. Rows
// on another neighborhood's streets are dropped whatever the MLS calls them.
// Land never appears: these are home searches (propertyTypes ['house']).

import { AVENIR_LOCATIONS, avenirSearchUrl, AVENIR_HOMES_SCOPE } from './avenirScope.ts'
import { hoodScope } from './avenirHoods/scopes.ts'
import streets from './avenirStreets.json' with { type: 'json' }
import type { SoldConfig } from './communitySold.ts'

export const AVENIR_STREETS = streets as Record<string, string>

/** Community-wide. Two provider pages (100 rows) cover the most recent sales with room to spare. */
export const AVENIR_SOLD: SoldConfig = {
  id: 'avenir',
  name: 'Avenir',
  locations: AVENIR_LOCATIONS,
  propertyTypes: ['house'],
  nameScope: AVENIR_HOMES_SCOPE,
  pages: 2,
  fullSearchUrl: avenirSearchUrl({ sold: true }),
}

const cache = new Map<string, SoldConfig | null>()

/** The neighborhood's sold config, or null where the MLS has no name for it (nothing could be searched honestly). */
export function avenirHoodSold(key: string): SoldConfig | null {
  if (cache.has(key)) return cache.get(key)!
  const scope = hoodScope(key)
  const cfg: SoldConfig | null = scope
    ? {
        id: `avenir-${key}`,
        name: scope.name,
        locations: scope.locations,
        propertyTypes: ['house'],
        nameScope: scope,
        streets: { index: AVENIR_STREETS, owner: key },
        sweep: { locations: AVENIR_LOCATIONS, pages: 3 },
        fullSearchUrl: avenirSearchUrl({ sold: true }, scope.locations),
      }
    : null
  cache.set(key, cfg)
  return cfg
}
