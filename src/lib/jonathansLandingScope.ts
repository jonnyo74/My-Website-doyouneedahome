// Every listing scope and search link for /communities/jonathans-landing. The
// widget, the village cards, the search links and the build script all read from
// here, so they cannot disagree about what a Jonathan's Landing listing is.
//
// HOW THIS WAS BUILT (2026-12-04, against portal.ylopo.com):
//  * Every name below is one the Ylopo autocomplete returned, or one read off a
//    live or sold listing (`listingAttribute.subdivisionInfo`) on a street the
//    county files under a Jonathan's Landing plat. Found by paging every active
//    and about three years of sold listings in ZIP 33477.
//  * The community name alone is NOT enough: a search for the community
//    "Jonathans Landing" missed 7 of 31 active homes, filed only under their
//    village plat (Passage Islands, The Anchorage, Riverwind, Southporte,
//    West Bay, Greens Cay).
//  * "Ridge at the Bluffs" also has a Cape Pointe Circle. It is not here.
//  * Bare "Anchorage" and "Southern Cay" are left out: other places use them.
//  * Bay Head and Jonathan's Island appeared on no listing in the sweep. Their
//    county plat names are carried so a future listing is caught, but they get
//    no village search link until the provider is seen to use a name.
//
// FILTERS, TESTED THE SAME DAY (31 active rows):
//  * propertyTypes 'house' (SF), 'condo' and 'townhouse' are honored.
//  * `sa_has_private_dock` (3 rows), `sa_has_waterfront_ocean_access` (3) and
//    `sa_has_golf_course_view` (12) are honored: every returned row carried the
//    key. They are what the listing agent ticked, so they undercount and are
//    labelled that way.
//  * `sa_is_waterfront` (18) is honored but means any water, lakes included.

import type { AbacoaScope, ScopeLocation } from './abacoaScopes'

const VERIFIED_ON = '2026-12-04'
const J = { city: 'Jupiter', state: 'FL' }
const sub = (subdivision: string): ScopeLocation => ({ subdivision, ...J })
const comm = (community: string): ScopeLocation => ({ community, ...J })

export const JL_SLUG = 'jonathans-landing'

/** Provider names per village. `seen: false` = only the county plat name is carried. */
export const VILLAGE_ALIASES: Record<string, { names: string[]; seen: boolean }> = {
  'barrow-island': { seen: true, names: ['Barrow Island At Jonathans Landing'] },
  'bay-head': { seen: false, names: ['Bay Head At Jonathans Landing'] },
  baytowne: { seen: true, names: ['Baytowne At Jonathans Landing', 'Baytowne Of Jonathans Landing', 'Baytowne Of Jonathans Lan', 'Baytowne Of Jonathans Landings'] },
  bridgegate: { seen: true, names: ['Bridgegate South At Jonathans Landing', 'Bridgegate North At Jonathans Landing'] },
  'cape-pointe': { seen: true, names: ['Cape Pointe Of Jonathans Landing', 'Cape Pointe At Jonathans Landing'] },
  'casseekey-island': { seen: true, names: ['Casseekey Island At Jonathans Landing'] },
  'cresson-island': { seen: true, names: ['Cresson Island At Jonathans Landing'] },
  crosswinds: { seen: true, names: ['Crosswinds At Jonathans Landing'] },
  'greens-cay': { seen: true, names: ['Greens Cay Of Jonathans Landing', 'Greens Cay Of Jonathans L'] },
  'hidden-cove': { seen: true, names: ['Hidden Cove At Jonathans Landing'] },
  'jonathans-island': { seen: false, names: ['Jonathans Island At Jonathans Landing'] },
  'lantern-bay': { seen: true, names: ['Lantern Bay At Jonathans Landing', 'Lantern Bay At Jonathans'] },
  longshore: { seen: true, names: ['Longshore At Jonathans Landing'] },
  'passage-island': { seen: true, names: ['Jonathans Landing-Passage Islands', 'Jonathans Landing-Passage Islands 5'] },
  'port-dickinson': { seen: true, names: ['Port Dickinson At Jonathans Landing'] },
  riverwind: { seen: true, names: ['Riverwind At Jonathans Landing'] },
  shearwater: { seen: true, names: ['Shearwater At Jonathans Landing', 'Shearwater At Jonathans L', 'Shearwater - Jonathans Landing'] },
  'southern-cay': { seen: true, names: ['Southern Cay At Jonathans Landing', 'Southern Cay At Jonathans'] },
  southporte: { seen: true, names: ['Southporte One At Jonathans Landing Condo', 'Southporte At Jonathans Landing'] },
  'the-anchorage': { seen: true, names: ['Anchorage North At Jonathans Landing Condo', 'Anchorage East At Jonathans Landing Condo', 'Anchorage North At Jonathans Landing'] },
  'the-harbour': { seen: true, names: ['Harbour At Jonathans Landing'] },
  'the-narrows': { seen: true, names: ['Narrows At Jonathans Landing'] },
  'traders-crossing': { seen: true, names: ['Traders Crossing At Jonathans Landing', 'Traders Crossing At Jonat', 'Jonathans Landing - Traders Crossing', 'Traders Crossing At JL'] },
  waterbend: { seen: true, names: ['Waterbend At Jonathans Landing Condo', 'Waterbend At Jonathans Landing', 'Waterbend - Jonathans Landing'] },
  'west-bay': { seen: true, names: ['West Bay At Jonathans Landing Condo', 'West Bay At Jonathans Landing Cond', 'West Bay At Jonathans Landing', 'West Bay At Jonathans La'] },
  windrift: { seen: true, names: ['Windrift At Jonathans Landing', 'Windrift At Jonathans Lan'] },
  'windward-village': { seen: true, names: ['Windward At Jonathans Landing', 'Windward At Jonathans Landing Repl', 'Windward - Jonathans Landing'] },
}

const COMMUNITY_NAMES = ['Jonathans Landing', 'Jonathans Landings', 'Jonathans Lnding']

export const JL_SCOPE: AbacoaScope = {
  slug: JL_SLUG,
  name: "Jonathan's Landing",
  kind: 'hub',
  status: 'verified',
  locations: [...COMMUNITY_NAMES.map(comm), ...Object.values(VILLAGE_ALIASES).flatMap((v) => v.names).map(sub)],
  evidence: [
    `${VERIFIED_ON}: 31 active rows on 31 addresses, each on a county-platted Jonathan's Landing street. Every ZIP 33477 listing was paged to find names the community search misses.`,
    'Open: a home filed only under an unlisted spelling would be missed until the next sweep; the same unit has appeared under two MLS entries with different street spellings.',
  ],
}

/** The scope for one village, or undefined while the provider has not been seen to use a name for it. */
export function villageScope(slug: string, name: string): AbacoaScope | undefined {
  const v = VILLAGE_ALIASES[slug]
  if (!v?.seen) return undefined
  return {
    slug: `jl-${slug}`,
    name: `${name} at Jonathan's Landing`,
    kind: 'village',
    status: 'provider-evidence',
    locations: v.names.map(sub),
    evidence: [`${VERIFIED_ON}: names read from listings or the provider's autocomplete.`],
  }
}

// ── Search links ─────────────────────────────────────────────────────────

const SEARCH = 'https://search.doyouneedahome.com/search'

export interface SearchFilter {
  propertyTypes?: ('house' | 'condo' | 'townhouse')[]
  amenities?: ('sa_has_private_dock' | 'sa_has_waterfront_ocean_access' | 'sa_has_golf_course_view' | 'sa_is_waterfront')[]
}

export function jlSearchUrl(scope: AbacoaScope = JL_SCOPE, filter: SearchFilter = {}): string {
  let url = `${SEARCH}?area=Jupiter&hvl=3&s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1`
  scope.locations.forEach((loc, i) => {
    for (const [k, v] of Object.entries(loc)) url += `&s[locations][${i}][${k}]=${encodeURIComponent(String(v))}`
  })
  filter.propertyTypes?.forEach((t, i) => (url += `&s[propertyTypes][${i}]=${t}`))
  filter.amenities?.forEach((a, i) => (url += `&s[amenities][${i}]=${a}`))
  return url
}

export function jlSoldSearchUrl(scope: AbacoaScope = JL_SCOPE): string {
  return (
    jlSearchUrl(scope).replace('s[orderBy]=sourceCreationDate%2Cdesc', 's[orderBy]=soldDate%2Cdesc') +
    '&s[includePending]=f&s[soldOnly]=true'
  )
}

export const SEARCHES: { id: string; label: string; filter: SearchFilter; note: string }[] = [
  { id: 'all', label: "All Jonathan's Landing homes", filter: {}, note: 'Every village, every home type, any price. Newest listings first.' },
  { id: 'house', label: 'Single-family homes', filter: { propertyTypes: ['house'] }, note: 'Detached homes.' },
  { id: 'condo', label: 'Condominiums', filter: { propertyTypes: ['condo'] }, note: 'Includes the five condominium villages.' },
  { id: 'townhouse', label: 'Villas and townhomes', filter: { propertyTypes: ['townhouse'] }, note: 'As the listing agent classed them. Some villas are entered as condos or houses.' },
  { id: 'waterfront', label: 'Homes on any water', filter: { amenities: ['sa_is_waterfront'] }, note: 'Includes freshwater lakes. Waterfront does not mean boat access.' },
  { id: 'dock', label: 'Listed with a private dock', filter: { amenities: ['sa_has_private_dock'] }, note: 'Only where the listing agent marked a private dock. Verify the dock, the right to use it and the depth.' },
  { id: 'ocean', label: 'Listed with ocean access', filter: { amenities: ['sa_has_waterfront_ocean_access'] }, note: 'The listing agent’s entry, not a survey. Verify the route for your own boat.' },
  { id: 'golf', label: 'Listed with a golf course view', filter: { amenities: ['sa_has_golf_course_view'] }, note: 'The listing agent’s entry. A view is not frontage.' },
]

export const JL_LEAD_CTA = "Receive New Jonathan's Landing Listings"

/** The sold widget's `data-search`. Ask for more than are shown: duplicates are merged. */
export function jlSoldSearch(limit = 10): Record<string, unknown> {
  return { locations: JL_SCOPE.locations, limit, soldOnly: true }
}
