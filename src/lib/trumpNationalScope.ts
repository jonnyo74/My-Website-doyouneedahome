// Every listing scope and search link for /communities/trump-national-jupiter.
// The widget, the "open the full search" links and the sold cards all read from
// here, so they cannot disagree about what "Trump National Jupiter and Eagle
// Tree listings" means.
//
// HOW THIS WAS BUILT (2026-12-04, against portal.ylopo.com and county GIS):
//  * Agents file these homes under three community names and four subdivision
//    names. No single one finds them all: the six closed home sales on file
//    were spread across five of the seven.
//  * The name "Trump National Jupiter" also returns the detached residences on
//    Royal Tern Court. Those sit on the condominium parcel and are not among
//    the 82 homes. The name stays in the scope, because one Red Hawk Drive sale
//    is filed under it alone. The sold cards therefore keep only the three home
//    streets, and the page says the active results can include the others.
//
// FILTERS: the feed has no street filter. A collection link searches the plat
// name agents use for it, which misses homes filed under another name, and the
// page says so. There is no golf-frontage filter.

import type { AbacoaScope, ScopeLocation } from './abacoaScopes'

export const VERIFIED_ON = '2026-12-04'
const P = { city: 'Jupiter', state: 'FL' }
const comm = (community: string): ScopeLocation => ({ community, ...P })
const sub = (subdivision: string): ScopeLocation => ({ subdivision, ...P })

export const TNJ_SLUG = 'trump-national-jupiter'

/** The streets of the 82 homes. */
export const TNJ_HOME_STREETS = ['Red Hawk', 'Bald Eagle', 'White Pelican']

export const TNJ_SCOPE: AbacoaScope = {
  slug: TNJ_SLUG,
  name: 'Trump National Jupiter & Eagle Tree',
  kind: 'hub',
  status: 'verified',
  cities: ['JUPITER'],
  area: 'Jupiter',
  propertyTypes: ['house'],
  locations: [
    comm('Eagle Tree At Trump National Jupiter'),
    comm('Trump National Golf Club'),
    comm('Trump National Jupiter'),
    sub('Trump National Jupiter'),
    sub('Ritz Carlton Golf Club & Spa'),
    sub('Ritz Carlton Golf Club & Spa Pod B'),
    sub('Eagle Tree Villas Pud'),
  ],
  evidence: [
    `${VERIFIED_ON}: names from the provider's autocomplete and from live and sold records, each checked against the county's 82 home parcels.`,
    'Open: a listing entered under a new or misspelled community name will be missed until its name is added here.',
  ],
}

// ── Search links ─────────────────────────────────────────────────────────

const SEARCH = 'https://search.doyouneedahome.com/search'

function searchUrl(locations: ScopeLocation[]): string {
  let url = `${SEARCH}?area=Jupiter&hvl=3&s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1`
  locations.forEach((loc, i) => {
    for (const [k, v] of Object.entries(loc)) url += `&s[locations][${i}][${k}]=${encodeURIComponent(String(v))}`
  })
  return url
}

/** Everything filed under any of the community's names, newest listing first. */
export const tnjSearchUrl = (): string => searchUrl(TNJ_SCOPE.locations) + '&s[propertyTypes][0]=house'

export type TnjCollection = 'villas' | 'residences' | 'estates'

const COLLECTION_NAMES: Record<TnjCollection, string> = {
  villas: 'Eagle Tree Villas Pud',
  residences: 'Ritz Carlton Golf Club & Spa',
  estates: 'Ritz Carlton Golf Club & Spa Pod B',
}

/** Homes filed under one collection's plat name. Partial by nature: see the note above. */
export const tnjCollectionUrl = (c: TnjCollection): string => searchUrl([sub(COLLECTION_NAMES[c])])

export const TNJ_LEAD_CTA = 'Receive New Eagle Tree Listings'

/** The sold cards' search: the same scope, sold only. */
export function tnjSoldSearch(limit = 10): Record<string, unknown> {
  return { locations: TNJ_SCOPE.locations, limit, soldOnly: true }
}

const asSold = (url: string) =>
  url.replace('s[orderBy]=sourceCreationDate%2Cdesc', 's[orderBy]=soldDate%2Cdesc') + '&s[includePending]=f&s[soldOnly]=true'

/** Every sale in the same scope on the full search site, most recent first. */
export const tnjSoldSearchUrl = (): string => asSold(tnjSearchUrl())
