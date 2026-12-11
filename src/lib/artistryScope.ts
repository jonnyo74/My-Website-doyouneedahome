// Every listing scope and search link for /communities/artistry. The active
// widget, the recent closings, the "open the full search" links and the tests
// all read from here, so they cannot disagree about what "Artistry listings"
// means.
//
// HOW THE SCOPE WAS BUILT (checked 2026-12-11, against portal.ylopo.com)
//  * The provider's autocomplete returns five Artistry names for Palm Beach
//    Gardens: subdivisions "Artistry", "Artistry Palm Beach" and "Artistry
//    Replat", and communities "Artistry" and "Artistry Palm Beach".
//  * The MLS files the same homes under all three subdivision spellings
//    (listingAttribute.subdivisionInfo reads ARTISTRY, Artistry Palm Beach and
//    ARTISTRY REPLAT, in mixed case). Community-name entries reach older
//    closings the subdivision names miss, so all five are used.
//  * Every returned active and closed listing was on one of six streets, all in
//    ZIP 33418: Artisan Circle, Renoir Place, Delacroix Terrace, Faberge Place,
//    Gauguin Terrace and Warhol Terrace. None came back from another community.
//  * Each name is pinned to Palm Beach Gardens, FL.
//  * The provider ignores `limit` values above 100 for sold searches; the sold
//    config reads 50-row pages (see artistrySold.ts).
//  * NOT DONE: a ZIP 33418 sweep for Artistry-street addresses the MLS files
//    under some other name. Re-run it when the page is next reviewed.

import type { AbacoaScope, ScopeLocation } from './abacoaScopes'

export const ARTISTRY_SLUG = 'artistry'
export const SCOPE_CHECKED = '2026-12-11'

const P = { city: 'Palm Beach Gardens', state: 'FL' }
const sub = (subdivision: string): ScopeLocation => ({ subdivision, ...P })
const comm = (community: string): ScopeLocation => ({ community, ...P })

export const ARTISTRY_LOCATIONS: ScopeLocation[] = [
  sub('Artistry'),
  sub('Artistry Palm Beach'),
  sub('Artistry Replat'),
  comm('Artistry'),
  comm('Artistry Palm Beach'),
]

/** Streets on which every Artistry MLS listing sat when the scope was checked. */
export const ARTISTRY_STREETS = [
  'Artisan Circle',
  'Renoir Place',
  'Delacroix Terrace',
  'Faberge Place',
  'Gauguin Terrace',
  'Warhol Terrace',
]

export const ARTISTRY_HOMES_SCOPE: AbacoaScope = {
  kind: 'hub',
  status: 'verified',
  slug: ARTISTRY_SLUG,
  name: 'Artistry',
  cities: ['PALM BEACH GARDENS'],
  area: 'Palm Beach Gardens',
  locations: ARTISTRY_LOCATIONS,
  propertyTypes: ['house'],
  evidence: [
    `${SCOPE_CHECKED}: active and closed results were all on ${ARTISTRY_STREETS.join(', ')} in 33418. Names pinned to Palm Beach Gardens, FL.`,
  ],
}

// ── Search links ─────────────────────────────────────────────────────────

const SEARCH = 'https://search.doyouneedahome.com/search'

function locationParams(): string {
  let url = ''
  ARTISTRY_LOCATIONS.forEach((loc, i) => {
    for (const [k, v] of Object.entries(loc)) url += `&s[locations][${i}][${k}]=${encodeURIComponent(String(v))}`
  })
  return url
}

/** The full search site for Artistry homes, newest listings first. */
export function artistrySearchUrl(opts: { minPrice?: number; maxPrice?: number } = {}): string {
  let url = `${SEARCH}?area=${encodeURIComponent('Palm Beach Gardens')}&hvl=3&s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1`
  url += locationParams()
  url += '&s[propertyTypes][0]=house'
  if (opts.minPrice) url += `&s[minPrice]=${opts.minPrice}`
  if (opts.maxPrice) url += `&s[maxPrice]=${opts.maxPrice}`
  return url
}

/** The same search sorted by closing date, sold only. */
export function artistrySoldSearchUrl(): string {
  return (
    artistrySearchUrl().replace('s[orderBy]=sourceCreationDate%2Cdesc', 's[orderBy]=soldDate%2Cdesc') +
    '&s[includePending]=f&s[soldOnly]=true'
  )
}
