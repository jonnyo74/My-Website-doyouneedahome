// Recently-sold configuration for /communities/alton, on the shared standard in
// communitySold.ts. Both single-family homes and townhomes, by the same provider
// names as the live feed. Nothing here is sale data: the six cards are read from
// the MLS feed in the visitor's browser each time the page opens.

import { ALTON_ALL_SCOPE, ALTON_LOCATIONS, altonSearchUrl } from './altonScope.ts'
import type { SoldConfig } from './communitySold.ts'

export const ALTON_SOLD: SoldConfig = {
  id: 'alton',
  name: 'Alton',
  locations: ALTON_LOCATIONS,
  propertyTypes: ['house', 'townhouse'],
  nameScope: ALTON_ALL_SCOPE,
  pages: 1,
  fullSearchUrl: altonSearchUrl({ sold: true }),
}
