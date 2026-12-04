// Every listing scope and search link for /communities/loxahatchee-club. The
// widget, the "open the full search" links, the price searches and the sold
// cards all read from here, so they cannot disagree about what "club listings"
// means. (Not to be confused with the town of Loxahatchee, 30 miles away.)
//
// HOW THIS WAS BUILT (2026-12-04, against portal.ylopo.com):
//  * Agents file club homes under several names: community "Loxahatchee Club"
//    or "The Loxahatchee Club" (and one "Loxahtachee" typo), neighborhood
//    "Loxohatchee Club" (the provider's own spelling), plain "Loxahatchee Club"
//    subdivisions, and the recorded plats "Loxahatchee Club At Maplewood …".
//    Every name below came from the provider's autocomplete or off a listing,
//    and was run alone first.
//  * Checked against county records: the union returned 15 active and 35 sold
//    rows (closed 2024-01-08 to 2026-08-03). Every address is a house on a
//    Palm Beach County "Loxahatchee Club at Maplewood" plat.
//  * Completeness: every active (207) and sold (2,385) listing in ZIP 33458 was
//    paged through and matched by county address and street. The aliases added
//    after that pass picked up the sales the first set had missed.
//  * Excluded: Stonebriar, Egret Cove, Hamptons, Colony and Maple Isle at
//    Maplewood, Jupiter River Estates, Pennock Point, Loxahatchee Pointe,
//    Loxahatchee Pines and Pine Gardens. No row from any of them came back.
//    (The provider sometimes labels a club home's neighborhood "Stonebriar";
//    those rows are on club plats and carry a club community or plat name.)
//
// FILTERS, TESTED THE SAME DAY:
//  * Price floors and ceilings are honored.
//  * Every active listing was a single-family house and a 'condo' search came
//    back empty, so the page offers no home-type shortcut.
//  * `sa_is_waterfront` returned lake lots but cannot tell lake from fairway,
//    so there is no frontage shortcut. Frontage is matched by hand.

import type { AbacoaScope, ScopeLocation } from './abacoaScopes'

const VERIFIED_ON = '2026-12-04'
const J = { city: 'Jupiter', state: 'FL' }
const comm = (community: string): ScopeLocation => ({ community, ...J })
const sub = (subdivision: string): ScopeLocation => ({ subdivision, ...J })
const plat = (n: string): ScopeLocation => sub(`Loxahatchee Club At Maplewood ${n}`)

export const LOXCLUB_SLUG = 'loxahatchee-club'

/** Club homes only: every county plat alias the provider answers to, any price. */
export const LOXCLUB_SCOPE: AbacoaScope = {
  slug: LOXCLUB_SLUG,
  name: 'The Loxahatchee Club',
  kind: 'hub',
  status: 'verified',
  // Rows are accepted when a community or plat name starts with one of these.
  prefixes: ['LOXAHATCHEE CLUB', 'THE LOXAHATCHEE CLUB'],
  locations: [
    comm('Loxahatchee Club'),
    comm('The Loxahatchee Club'),
    comm('Loxahtachee Club'),
    { neighborhood: 'Loxohatchee Club', ...J },
    sub('Loxahatchee Club'),
    sub('The Loxahatchee Club'),
    sub('Loxahatchee Club At Maplewood'),
    ...['1 Ph 2', '1b Ph 2', '3 Ph 2', '4 Ph 2', '5 Ph 2', '6 Ph 2', '7 Ph 2', '8 Ph 2', '9 Ph 2', '11 Ph 2'].map(plat),
    ...['Pl 4 Ph 2', 'Pl 5 Ph 2', 'Pl7 Ph2'].map(plat),
  ],
  evidence: [
    `${VERIFIED_ON}: 15 active and 35 sold rows, every address a house on a county "Loxahatchee Club at Maplewood" plat. Sweep of ZIP 33458 found no neighbouring community in the results.`,
    'Open: a listing entered under a new name or misspelling will be missed until the name is added here.',
  ],
}

// ── Search links ─────────────────────────────────────────────────────────

const SEARCH = 'https://search.doyouneedahome.com/search'

export interface SearchFilter {
  minPrice?: number
  maxPrice?: number
}

/** The full search site for the club, with only filters the provider was shown to honor. */
export function loxClubSearchUrl(filter: SearchFilter = {}): string {
  let url = `${SEARCH}?area=Jupiter&hvl=3&s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1`
  LOXCLUB_SCOPE.locations.forEach((loc, i) => {
    for (const [k, v] of Object.entries(loc)) url += `&s[locations][${i}][${k}]=${encodeURIComponent(String(v))}`
  })
  if (filter.minPrice) url += `&s[minPrice]=${filter.minPrice}`
  if (filter.maxPrice) url += `&s[maxPrice]=${filter.maxPrice}`
  return url
}

/** Price searches, set from the spread of active listings on the build date (about $1.3M to $10M). */
export const PRICE_BANDS: { label: string; filter: SearchFilter }[] = [
  { label: 'Under $2 million', filter: { maxPrice: 2_000_000 } },
  { label: '$2 million to $4 million', filter: { minPrice: 2_000_000, maxPrice: 4_000_000 } },
  { label: '$4 million and up', filter: { minPrice: 4_000_000 } },
]

export const LOXCLUB_LEAD_CTA = 'Receive New Loxahatchee Club Listings'

// ── Recently sold (live) ──────────────────────────────────────────────────
// `soldOnly: true` is the only sold key the provider honors (see
// admiralsCoveScope.ts). Newest closing first.

/** The sold cards' search: the same club boundary, sold only. */
export function loxClubSoldSearch(limit = 12): Record<string, unknown> {
  return { locations: LOXCLUB_SCOPE.locations, limit, soldOnly: true }
}

/** Every club sale on the full search site, most recent first. */
export function loxClubSoldSearchUrl(): string {
  return (
    loxClubSearchUrl().replace('s[orderBy]=sourceCreationDate%2Cdesc', 's[orderBy]=soldDate%2Cdesc') +
    '&s[includePending]=f&s[soldOnly]=true'
  )
}
