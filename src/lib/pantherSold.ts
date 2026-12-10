// Panther National on the shared sold standard (communitySold.ts). Homes and
// vacant homesites are separate searches and are never mixed: the provider
// returns them as separate result sets, and a homesite closing says nothing
// about what a finished home sells for. Rows must also sit on a county-recorded
// Panther National street (Bernina, Monte Rosa, Panther National Boulevard).

import { AVENIR_STREETS } from './avenirSold.ts'
import { PANTHER_LOCATIONS, pantherSoldSearchUrl } from './pantherNationalScope'
import type { SoldConfig } from './communitySold.ts'

const base = { name: 'Panther National', locations: PANTHER_LOCATIONS, streets: { index: AVENIR_STREETS, owner: 'panther-national' } }

export const PANTHER_SOLD_HOMES: SoldConfig = { ...base, id: 'panther-homes', propertyTypes: ['house'], fullSearchUrl: pantherSoldSearchUrl('house') }
export const PANTHER_SOLD_LAND: SoldConfig = { ...base, id: 'panther-homesites', propertyTypes: ['land'], fullSearchUrl: pantherSoldSearchUrl('land') }
