// Every listing scope and search link for /communities/ibis. The widget, the
// "open the full search" links, the type and price searches and the sold cards
// all read from here, so they cannot disagree about what "Ibis listings" means.
//
// HOW THIS WAS BUILT (2026-12-04, against portal.ylopo.com):
//  * Completeness first: every active and sold listing in ZIP 33412 was paged
//    through and matched to an Ibis street from the county parcel roll. That
//    gave 47 active and 226 sold Ibis listings to cover.
//  * Agents type the community and subdivision by hand. Those 273 listings
//    carry about 90 different names: plat names ("IBIS GOLF AND COUNTRY CLUB
//    21"), "Ibis - Blue Heron Bay", "Blue Heron Bay-Ibis", "The Club At Ibis",
//    and so on. The provider matches a name exactly, in Title Case; it does not
//    match by prefix, and it has no geographic key for Ibis. The neighborhood
//    "Pineapple Park / Ibis" also returns Bayhill Estates and Rustic Lakes.
//  * So 222 candidate names were each run alone, active and sold. A name was
//    kept only if every row it returned was an Ibis home. The list below is all
//    31 plat names, all 33 "Ibis - <neighborhood>" communities, and the other
//    names in use, most-used first. Together they returned 47 of 47 active and
//    226 of 226 sold, with no listing outside the gates.
//  * Rejected: community "The Preserve" (returns homes elsewhere in West Palm
//    Beach) and anything naming Osprey Isles, Bayhill Estates, Rustic Lakes or
//    Carleton Oaks, which share the ZIP and are not Ibis.
//  * The Orchid Hammock condominium is stored under a garbled name. It is
//    spelled below exactly as the provider's autocomplete returns it.
//  * LIMIT: the provider refuses a request once its address passes about 16,000
//    characters (HTTP 431). This list makes one of about 13,400. Do not add
//    names without re-measuring; the test holds the line.
//
// FILTERS, TESTED THE SAME DAY:
//  * propertyTypes 'house' returned the detached homes only (33 of 47);
//    'condo' returned the condominiums. The feed's 'townhouse' type returned
//    five rows with no subtype, so no townhouse link is offered: Larkspur
//    Landing and Sandpiper Cove are found through the neighborhood directory.
//  * Price floors and ceilings are honored and inclusive.

import type { AbacoaScope, ScopeLocation } from './abacoaScopes'

const VERIFIED_ON = '2026-12-04'
const P = { city: 'West Palm Beach', state: 'FL' }
const comm = (community: string): ScopeLocation => ({ community, ...P })
const sub = (subdivision: string): ScopeLocation => ({ subdivision, ...P })

export const IBIS_SLUG = 'ibis'

/** County plat numbers. Plat 23 (Ibis Reserve) is an apartment parcel and is left out. */
const PLATS = ['2', '3', '4', '5', '6', '7', '9', '10', '11', '12', '12A', '13', '15', '16', '16A', '17', '18', '19', '20', '21', '22', '24', '25', '26', '27', '28', '29', '30', '31', '33', '34']

/** The 33 neighborhoods as the MLS spells them (no apostrophes; "Egret Meadow" singular). */
export const MLS_NEIGHBORHOODS = [
  'Bay Pointe', 'Bent Creek', 'Blue Heron Bay', 'Cascaya', 'Cranes Pointe', 'Eagles Isle', 'Egret Lakes', 'Egret Meadow',
  'Egret Pointe', 'Falcon Green', 'Hawks Landing', 'Heritage Club', 'Herongate', 'Ibis Isle', 'Ibis Lakes', 'Isla Vista',
  'La Strada', 'Larkspur Landing', 'Legend Club', 'Monte Verde', 'Orchid Hammock', 'Orchid Reserve', 'Osprey Creek',
  'Quail Meadow', 'Sand Cay', 'Sandhill Trace', 'Sandpiper Cove', 'Terra Lago', 'The Grande', 'The Preserve',
  'The Woodlands', 'Tradition Cove', 'Villagio',
]

/** Everything inside the gates: every property type, any price. */
export const IBIS_SCOPE: AbacoaScope = {
  slug: IBIS_SLUG,
  name: 'The Club at Ibis',
  kind: 'hub',
  status: 'verified',
  cities: ['WEST PALM BEACH'],
  area: 'West Palm Beach',
  // The provider returns Orchid Hammock listings for the garbled name below, but each listing still
  // carries the real one ("ORCHID HAMMOCK AT IBIS GOLF AND COUNTRY CLUB CONDO"). The page's own
  // check has to accept it, or one such listing would make the whole block read as unavailable.
  prefixes: ['ORCHID HAMMOCK AT IBIS'],
  locations: [
    ...PLATS.map((p) => sub(`Ibis Golf And Country Club ${p}`)),
    ...MLS_NEIGHBORHOODS.map((n) => comm(`Ibis - ${n}`)),
    sub('Orchid Reserve Condo'),
    sub('Orchid Hammock Atibis Country Clubgolf And Country Club Condo'),
    sub('Ibis Golf & Country Club'),
    sub('Ibis Golf And Country Club'),
    ...['Egret Lakes', 'Hawks Landing', 'La Strada', 'Sandhill Trace', 'The Grande', 'The Woodlands'].map((n) => sub(`Ibis Golf And Country Club - ${n}`)),
    comm('Ibis Golf & Country Club'),
    comm('Ibis Golf And Country Club'),
    comm('Ibis Country Club'),
    comm('The Club At Ibis'),
    comm('Club At Ibis'),
    comm('Club At Ibis - Osprey Creek'),
    comm('Orchid Hammock-Ibis'),
    comm('Orchid Reserve - Ibis'),
    comm('Orchid Reserve-Ibis'),
    comm('Ibis -Orchid Reserve'),
    comm('Ibis Golf And Country Club - Orchid Hammock'),
    comm('Ibis Golf And Country Club - Quail Meadow Way'),
    comm('Ibis Golf And Country Club -Larkspur Landing'),
    comm('Ibis Golf And Country Club-Larkspur Landing'),
    comm('Ibis Golf And Country Club, Monte Verde'),
    comm('Ibis Golf & Country Club - Hawks Landing'),
    comm('Ibis - Blue Heron'),
    comm('Ibis -The Grande'),
    comm('Ibis Isle - Ibis'),
    comm('Hawks Landing-Ibis'),
    comm('Monte Verde-Ibis'),
    comm('Falcon Green-Ibis'),
    comm('Bent Creek-Ibis'),
    comm('Eagles Isle-Ibis'),
    comm('La Strada'),
    comm('Quail Meadow'),
  ],
  evidence: [
    `${VERIFIED_ON}: 47 active and 226 sold rows, every one on an Ibis street, against a ZIP 33412 sweep that found the same 47 and 226. Nothing missed, nothing from outside the gates.`,
    'Open: a listing entered under a name no agent has used before will be missed until that name is tested and added here.',
  ],
}

// ── Search links ─────────────────────────────────────────────────────────

const SEARCH = 'https://search.doyouneedahome.com/search'

export interface SearchFilter {
  minPrice?: number
  maxPrice?: number
  propertyTypes?: ('house' | 'condo')[]
}

/** The full search site for Ibis, with only filters the provider was shown to honor. */
export function ibisSearchUrl(filter: SearchFilter = {}): string {
  let url = `${SEARCH}?area=${encodeURIComponent('West Palm Beach')}&hvl=3&s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1`
  IBIS_SCOPE.locations.forEach((loc, i) => {
    for (const [k, v] of Object.entries(loc)) url += `&s[locations][${i}][${k}]=${encodeURIComponent(String(v))}`
  })
  if (filter.minPrice) url += `&s[minPrice]=${filter.minPrice}`
  if (filter.maxPrice) url += `&s[maxPrice]=${filter.maxPrice}`
  filter.propertyTypes?.forEach((t, i) => (url += `&s[propertyTypes][${i}]=${t}`))
  return url
}

export const TYPE_SEARCHES: { label: string; note: string; filter: SearchFilter }[] = [
  { label: 'Single-family homes', note: 'Detached homes in 29 of the 33 neighborhoods, from Quail Meadow to The Preserve.', filter: { propertyTypes: ['house'] } },
  { label: 'Condominiums', note: 'Orchid Reserve and Orchid Hammock, the two condominium neighborhoods.', filter: { propertyTypes: ['condo'] } },
]

/** Price bands, set from the spread of the 226 sales the scope returned on the build date (quartiles near $550,000, $940,000 and $1.4 million). */
export const PRICE_BANDS: { label: string; filter: SearchFilter }[] = [
  { label: 'Under $600,000', filter: { maxPrice: 600_000 } },
  { label: '$600,000 to $1 million', filter: { minPrice: 600_000, maxPrice: 1_000_000 } },
  { label: '$1 million to $2 million', filter: { minPrice: 1_000_000, maxPrice: 2_000_000 } },
  { label: '$2 million and up', filter: { minPrice: 2_000_000 } },
]

export const IBIS_LEAD_CTA = 'Receive New Ibis Listings'

// ── Recently sold (live, so it never goes stale) ──────────────────────────

/** The sold cards' search: the full scope, sold only. */
export function ibisSoldSearch(limit = 12): Record<string, unknown> {
  return { locations: IBIS_SCOPE.locations, limit, soldOnly: true }
}

/** Every Ibis sale on the full search site, most recent first. */
export function ibisSoldSearchUrl(): string {
  return ibisSearchUrl().replace('s[orderBy]=sourceCreationDate%2Cdesc', 's[orderBy]=soldDate%2Cdesc') + '&s[includePending]=f&s[soldOnly]=true'
}

// ── One neighborhood at a time ───────────────────────────────────────────
// A neighborhood's link uses its county plat name and its "Ibis - <name>"
// community, both of which were run alone and returned only Ibis homes. It
// will miss a listing an agent filed under the bare club name, so every link
// is labelled as a starting point and sits beside the full Ibis search.

/** Directory id → the MLS spelling and the plats that belong to that neighborhood alone. Plat 2 holds all three Egrets, so it is left out. */
const HOOD_SEARCH: Record<string, { mls: string; plats?: string[]; extra?: ScopeLocation[] }> = {
  'bay-pointe': { mls: 'Bay Pointe', plats: ['31'] },
  'bent-creek': { mls: 'Bent Creek', plats: ['30'], extra: [comm('Bent Creek-Ibis')] },
  'blue-heron-bay': { mls: 'Blue Heron Bay', plats: ['21'], extra: [comm('Ibis - Blue Heron')] },
  cascaya: { mls: 'Cascaya', plats: ['17'] },
  'cranes-pointe': { mls: 'Cranes Pointe', plats: ['26'] },
  'eagles-isle': { mls: 'Eagles Isle', plats: ['13'], extra: [comm('Eagles Isle-Ibis')] },
  'egret-lakes': { mls: 'Egret Lakes', extra: [sub('Ibis Golf And Country Club - Egret Lakes')] },
  'egret-meadows': { mls: 'Egret Meadow' },
  'egret-pointe': { mls: 'Egret Pointe' },
  'falcon-green': { mls: 'Falcon Green', plats: ['15'], extra: [comm('Falcon Green-Ibis')] },
  'hawks-landing': { mls: 'Hawks Landing', plats: ['19'], extra: [comm('Hawks Landing-Ibis'), sub('Ibis Golf And Country Club - Hawks Landing')] },
  'heritage-club': { mls: 'Heritage Club', plats: ['10'] },
  herongate: { mls: 'Herongate', plats: ['4'] },
  'ibis-isle': { mls: 'Ibis Isle', plats: ['9'], extra: [comm('Ibis Isle - Ibis')] },
  'ibis-lakes': { mls: 'Ibis Lakes', plats: ['6'] },
  'isla-vista': { mls: 'Isla Vista', plats: ['29'] },
  'la-strada': { mls: 'La Strada', plats: ['34'], extra: [comm('La Strada'), sub('Ibis Golf And Country Club - La Strada')] },
  'larkspur-landing': { mls: 'Larkspur Landing', plats: ['22'], extra: [comm('Ibis Golf And Country Club -Larkspur Landing'), comm('Ibis Golf And Country Club-Larkspur Landing')] },
  'legend-club': { mls: 'Legend Club', plats: ['11'] },
  'monte-verde': { mls: 'Monte Verde', plats: ['20'], extra: [comm('Monte Verde-Ibis'), comm('Ibis Golf And Country Club, Monte Verde')] },
  'orchid-hammock': { mls: 'Orchid Hammock', extra: [sub('Orchid Hammock Atibis Country Clubgolf And Country Club Condo'), comm('Orchid Hammock-Ibis'), comm('Ibis Golf And Country Club - Orchid Hammock')] },
  'orchid-reserve': { mls: 'Orchid Reserve', extra: [sub('Orchid Reserve Condo'), comm('Orchid Reserve - Ibis'), comm('Orchid Reserve-Ibis'), comm('Ibis -Orchid Reserve')] },
  'osprey-creek': { mls: 'Osprey Creek', plats: ['5'], extra: [comm('Club At Ibis - Osprey Creek')] },
  'quail-meadow': { mls: 'Quail Meadow', plats: ['3'], extra: [comm('Quail Meadow'), comm('Ibis Golf And Country Club - Quail Meadow Way')] },
  'sand-cay': { mls: 'Sand Cay', plats: ['25'] },
  'sandhill-trace': { mls: 'Sandhill Trace', plats: ['16', '16A'], extra: [sub('Ibis Golf And Country Club - Sandhill Trace')] },
  'sandpiper-cove': { mls: 'Sandpiper Cove', plats: ['12', '12A'] },
  'terra-lago': { mls: 'Terra Lago', plats: ['28'] },
  'the-grande': { mls: 'The Grande', plats: ['18'], extra: [comm('Ibis -The Grande'), sub('Ibis Golf And Country Club - The Grande')] },
  'the-preserve': { mls: 'The Preserve', plats: ['7'] },
  'the-woodlands': { mls: 'The Woodlands', plats: ['33'], extra: [sub('Ibis Golf And Country Club - The Woodlands')] },
  'tradition-cove': { mls: 'Tradition Cove', plats: ['27'] },
  villagio: { mls: 'Villagio', plats: ['24'] },
}

export const NEIGHBORHOOD_IDS = Object.keys(HOOD_SEARCH)

/** The locations one neighborhood's search uses. */
export function ibisNeighborhoodLocations(id: string): ScopeLocation[] {
  const h = HOOD_SEARCH[id]
  if (!h) throw new Error(`No Ibis neighborhood "${id}"`)
  return [comm(`Ibis - ${h.mls}`), ...(h.plats ?? []).map((p) => sub(`Ibis Golf And Country Club ${p}`)), ...(h.extra ?? [])]
}

/** Homes for sale in one neighborhood, on the full search site. */
export function ibisNeighborhoodSearchUrl(id: string): string {
  let url = `${SEARCH}?area=${encodeURIComponent('West Palm Beach')}&hvl=3&s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1`
  ibisNeighborhoodLocations(id).forEach((loc, i) => {
    for (const [k, v] of Object.entries(loc)) url += `&s[locations][${i}][${k}]=${encodeURIComponent(String(v))}`
  })
  return url
}
