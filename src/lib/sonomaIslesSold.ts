// Recently-sold configuration for /communities/sonoma-isles, on the shared standard in
// communitySold.ts. Same provider names as the live feed. Nothing here is sale data: the
// six cards are read from the MLS feed in the visitor's browser each time the page opens.

import { SONOMA_HOMES_SCOPE, SONOMA_LOCATIONS, sonomaSearchUrl } from './sonomaIslesScope.ts'
import type { SoldConfig } from './communitySold.ts'

export const SONOMA_SOLD: SoldConfig = {
  id: 'sonoma-isles',
  name: 'Sonoma Isles',
  locations: SONOMA_LOCATIONS,
  propertyTypes: ['house'],
  nameScope: SONOMA_HOMES_SCOPE,
  pages: 1,
  fullSearchUrl: sonomaSearchUrl({ sold: true }),
}
