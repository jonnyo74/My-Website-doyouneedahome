// Artistry on the shared sold standard (communitySold.ts): the six most recent
// closings of single-family homes, read live from the IDX feed. A row passes
// when it sits on one of Artistry's six streets, or when the MLS itself files
// it under an Artistry name. No sale data lives in this file.

import { ARTISTRY_HOMES_SCOPE, ARTISTRY_LOCATIONS, ARTISTRY_SLUG, artistrySoldSearchUrl } from './artistryScope.ts'
import type { SoldConfig } from './communitySold.ts'

/** streetKey() form (suffix removed) of each Artistry street. */
export const ARTISTRY_STREET_INDEX: Record<string, string> = {
  ARTISAN: ARTISTRY_SLUG,
  RENOIR: ARTISTRY_SLUG,
  DELACROIX: ARTISTRY_SLUG,
  FABERGE: ARTISTRY_SLUG,
  GAUGUIN: ARTISTRY_SLUG,
  WARHOL: ARTISTRY_SLUG,
}

export const ARTISTRY_SOLD: SoldConfig = {
  id: ARTISTRY_SLUG,
  name: 'Artistry',
  locations: ARTISTRY_LOCATIONS,
  propertyTypes: ['house'],
  nameScope: ARTISTRY_HOMES_SCOPE,
  streets: { index: ARTISTRY_STREET_INDEX, owner: ARTISTRY_SLUG },
  pages: 1,
  fullSearchUrl: artistrySoldSearchUrl(),
}
