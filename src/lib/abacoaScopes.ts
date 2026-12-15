// One verified listing scope per Abacoa route. The widget, the "open the full
// search" link, the empty-state probe and the alert request all read from here,
// so they cannot disagree about what a page means.
//
// Self-contained on purpose (no imports): the client listings component and the
// node:test suite both load it.
//
// HOW THESE WERE BUILT (2026-11-18, against portal.ylopo.com):
//  * Every location below is a `searchValue` the Ylopo autocomplete returned
//    (portal.ylopo.com/api/1.0/autocomplete?q=<name>&partyWebsite=search.doyouneedahome.com),
//    or a name read off a live listing's `listingAttribute.subdivisionInfo`
//    that the autocomplete had not surfaced yet (it caps at ten rows). Nothing
//    is inferred from marketing copy.
//  * Every location is pinned to Jupiter, FL. A name alone is never enough:
//    "Martinique" also exists in Coconut Creek, Homestead and Miramar, and
//    "Windsor Park" in North Palm Beach.
//  * Locations are OR'd by the provider (confirmed: a union query returns the
//    union of its parts and nothing outside it). Each village's set was run
//    with no price floor and every returned listing's MLS subdivision was
//    checked against the village. No listing appeared under two villages.
//  * The bare community or neighborhood name is left out wherever it is common
//    outside Abacoa ("Tuscany", "Valencia"): the "... At Abacoa" subdivision
//    entries carry the same homes without the ambiguity.
//
// The old widget asked for `{community|neighborhood|subdivision: <name>}` per
// name with a $400K floor. That is why Martinique and Windsor Park rendered
// nothing (their homes are filed as "Martinique At Abacoa 1" and "Windsor Park
// At Abacoa Pl"), and why the hub, which only asked for the name "Abacoa",
// missed 9 of the 29 village homes and 16 of the 41 in the master scope.

export type ScopeLocation = { community?: string; neighborhood?: string; subdivision?: string; city: string; state: string }

export type ScopeStatus =
  /** Every entry came from the provider and every returned listing was checked. */
  | 'verified'
  /** Entries are provider-valid, but one plat is shared and needs MLS confirmation. */
  | 'provider-evidence'

export interface AbacoaScope {
  slug: string
  /** Name used in visitor-facing copy: "No active homes for sale in {name} right now". */
  name: string
  kind: 'hub' | 'village' | 'town'
  locations: ScopeLocation[]
  /**
   * Mailing cities a listing in this scope may carry, normalized (see
   * normalizeName). Defaults to Jupiter. Jupiter Inlet Colony sets two: the MLS
   * files the same town under "Jupiter" and "Jupiter Inlet Colony".
   */
  cities?: string[]
  /** `area` label on the full-search URL. Defaults to Jupiter. */
  area?: string
  /**
   * Name prefixes, normalized (see normalizeName), that also put a listing in
   * scope when its community or a subdivision starts with one. For places the
   * provider itself matches by prefix: a "Ballenisles" search returns plats
   * entered as "BALLENISLES POD 8B" or "BallenIsles - Coral Cay".
   */
  prefixes?: string[]
  /**
   * Provider property types, where a page lists homes and vacant lots
   * separately ('house', 'land'). Left unset, the provider returns its default
   * residential results, which do not include land.
   */
  propertyTypes?: string[]
  /**
   * Optional outer ring [lng, lat] from an official boundary. The provider cannot
   * search by a line, so a returned row whose map position falls outside it is
   * hidden on the page. The full-search link cannot apply it.
   */
  within?: [number, number][]
  /**
   * With `within`: a row with no usable map position fails the line instead of
   * passing on its name alone. For scopes whose names cannot place a row by
   * themselves (estates: Bay Hill Estates and The Preserve share their names).
   * Unset, the line behaves as before.
   */
  requirePosition?: boolean
  /**
   * Read the listings in bounded provider pages (readScopePages) and draw the
   * cards on the page, instead of handing one page to Ylopo's results widget.
   * For scopes whose names also return a neighbour's homes, which the line then
   * hides: on a single page the neighbour could fill every card slot and leave
   * the page empty while homes exist. Unset, the page uses the results widget
   * and its one-page probe exactly as before.
   */
  paged?: boolean
  /**
   * When the full search opens more than this scope (names shared with a
   * neighbour; the search site cannot apply `within`), the visitor-facing name of
   * what it does open. Links to it are labelled with this, never with `name` alone.
   */
  fullSearchCovers?: string
  status: ScopeStatus
  /** What was checked, and what is still open. Surfaced in the validation matrix. */
  evidence: string[]
}

const CITY = 'Jupiter'
const STATE = 'FL'
const c = (community: string): ScopeLocation => ({ community, city: CITY, state: STATE })
const n = (neighborhood: string): ScopeLocation => ({ neighborhood, city: CITY, state: STATE })
const s = (subdivision: string): ScopeLocation => ({ subdivision, city: CITY, state: STATE })

const VERIFIED_ON = '2026-11-18'

const VILLAGE_SCOPES: AbacoaScope[] = [
  {
    slug: 'antigua',
    name: 'Antigua',
    kind: 'village',
    status: 'verified',
    locations: [
      // Subdivision (MLS plat) entries only. Ylopo's community label "Antigua" is
      // stuck on homes in plat Abacoa Town Center 3, which the MLS says is not Antigua.
      s('Antigua At Abacoa'), s('Antigua At Abacoa Town Center'),
    ],
    evidence: [
      `${VERIFIED_ON}: zero actives, confirmed against the MLS by John Oliver. Ylopo labels three Parkside and Greenway Drive homes "Antigua" in their community field, but the MLS files them under plat "Abacoa Town Center 3", which is not Antigua, so that plat is excluded here. They still count in the hub.`,
      'Live/work (commercial-use) eligibility is not filterable.',
    ],
  },
  {
    slug: 'canterbury-place',
    name: 'Canterbury Place',
    kind: 'village',
    status: 'verified',
    locations: [n('Canterbury Place'), c('Canterbury Place'), c('Canterbury Place At Abacoa'), s('Canterbury Place')],
    evidence: [
      `${VERIFIED_ON}: 143 Killarney Court (community "Canterbury Place At Abacoa") and 599 Dakota Drive (subdivision "Canterbury Place"). Both belong here; 599 Dakota Drive is a street name, not a Dakota subdivision.`,
    ],
  },
  {
    slug: 'charleston-court',
    name: 'Charleston Court',
    kind: 'village',
    status: 'verified',
    locations: [n('Charleston Court'), c('Charleston Court'), s('Charleston Court At Abacoa'), s('Charleston Court At Abaco')],
    evidence: [
      `${VERIFIED_ON}: two actives on Legare Court under "Charleston Court At Abacoa". "Charleston Court At Abaco" is a real, truncated MLS subdivision the autocomplete returns.`,
    ],
  },
  {
    slug: 'mallory-creek',
    name: 'Mallory Creek',
    kind: 'village',
    status: 'verified',
    locations: [
      c('Mallory Creek'), c('Mallory Creek At Abacoa'), c('Mallory Creek At Abacoa 01'),
      s('Mallory Creek'), s('Mallory Creek At Abacoa'), s('Mallory Creek At Abacoa 01'),
      s('Mallory Creek At Abacoa 1'), s('Mallory Creek At Abacoa 2'),
      s('Mallory Creek At Abacoa 2 1'), s('Mallory Creek At Abacoa 2 2'),
    ],
    evidence: [
      `${VERIFIED_ON}: four actives across phases "Mallory Creek At Abacoa 2" and "... 01". The "01" spelling was read off 1421 Windley Key Way; the old widget could not see it.`,
    ],
  },
  {
    slug: 'martinique',
    name: 'Martinique',
    kind: 'village',
    status: 'verified',
    locations: [
      c('Martinique'), c('Martinique At Abacoa'),
      s('Martinique At Abacoa 1'), s('Martinique At Abacoa 2'), s('Martinique At Abacoa Pl 2'),
    ],
    evidence: [
      `${VERIFIED_ON}: one active, 3277 E Community Drive, under "Martinique At Abacoa 1". The old plain-name query found none because no listing carries the bare name.`,
      'Open: BeachesMLS B26088730 (3416 W Community Dr) is not in the Ylopo feed under any Martinique subdivision on this date. Confirm its status and IDX eligibility with the MLS; the filter is not the cause.',
    ],
  },
  {
    slug: 'newhaven',
    name: 'Newhaven',
    kind: 'village',
    status: 'verified',
    locations: [
      c('Newhaven'), c('Newhaven At Abacoa'), n('New Haven'),
      s('Newhaven'), s('Newhaven At Abacoa'), s('Newhaven 7a'), s('Newhaven 7a At Abacoa'),
      s('Newhaven 7b Ph 1'), s('Newhaven 7b Ph 2'), s('Newhaven 07b Ph 01 At Abacoa'), s('Abacoa New Haven'), s('New Haven'),
    ],
    evidence: [
      `${VERIFIED_ON}: five in scope across phases 7A, 7B Ph 1, 7B Ph 2, "07b Ph 01 At Abacoa" and plain "New Haven". The old widget saw two.`,
      '198 Poinciana Drive (B26101402, "Newhaven 07b Ph 01 At Abacoa") is the phase the widget never asked for. Its MLS status is Coming Soon, not Active.',
    ],
  },
  {
    slug: 'osceola-woods',
    name: 'Osceola Woods',
    kind: 'village',
    status: 'verified',
    locations: [c('Osceola Woods'), c('Osceola Woods At Abacoa'), s('Osceola Woods')],
    evidence: [
      `${VERIFIED_ON}: three actives under subdivision "Osceola Woods" (Indian Crossing Circle, Apalachee Lane, University Boulevard).`,
    ],
  },
  {
    slug: 'tuscany',
    name: 'Tuscany',
    kind: 'village',
    status: 'verified',
    locations: [c('Tuscany At Abacoa'), s('Tuscany At Abacoa'), s('Tuscany At Abacoa 2')],
    evidence: [
      `${VERIFIED_ON}: five actives under "Tuscany At Abacoa" and "Tuscany At Abacoa 2". The bare "Tuscany" community and neighborhood are left out: the At Abacoa entries return the same five.`,
    ],
  },
  {
    slug: 'valencia',
    name: 'Valencia',
    kind: 'village',
    status: 'verified',
    locations: [c('Valencia At Abacoa'), s('Valencia At Abacoa'), s('Abacoa - Valencia')],
    evidence: [
      `${VERIFIED_ON}: one listing, 136 Santiago Drive, under "Valencia At Abacoa". Its MLS status is Coming Soon, not Active. Tied to the Abacoa subdivision names only, because "Valencia" is a common name.`,
    ],
  },
  {
    slug: 'windsor-park',
    name: 'Windsor Park',
    kind: 'village',
    status: 'verified',
    locations: [
      c('Windsor Park'), c('Windsor Park Abacoa'),
      s('Windsor Park At Abacoa Pl'), s('Windsor Park At Abacoa Pl No 1'), s('Windsor Park At Abacoa Pl No 3'),
    ],
    evidence: [
      `${VERIFIED_ON}: three actives under "Windsor Park At Abacoa Pl" and "... Pl No 3". The old widget returned none; no listing carries the bare name. Pinned to Jupiter, which keeps out Windsor Park in North Palm Beach.`,
      'Open: a "Pl No 2" subdivision was not found in the provider; add it if the MLS uses it.',
    ],
  },
]

// For-sale Abacoa stock that has no village page of its own. Inventory only:
// the hub counts it, no route is created for it.
const OTHER_ABACOA_LOCATIONS: ScopeLocation[] = [
  c('Abacoa'), n('Abacoa'),
  s('Somerset At Abacoa Condo'),
  s('Abacoa Town Center 3'),
  s('Village At Abacoa Condo'),
  s('Cambridge At Abacoa'),
  s('Greenwich'), s('Greenwich Residential , Abacoa'),
  s('The Island At Abacoa'), s('San Palermo'), s('Abacoa Pl 1'),
]

const locKey = (l: ScopeLocation) => JSON.stringify([l.community, l.neighborhood, l.subdivision, l.city, l.state])

function unionLocations(lists: ScopeLocation[][]): ScopeLocation[] {
  const seen = new Set<string>()
  const out: ScopeLocation[] = []
  for (const l of lists.flat()) {
    const k = locKey(l)
    if (!seen.has(k)) {
      seen.add(k)
      out.push(l)
    }
  }
  return out
}

const HUB_SCOPE: AbacoaScope = {
  slug: 'abacoa',
  name: 'Abacoa',
  kind: 'hub',
  status: 'provider-evidence',
  // The master community is the union of every village plus the for-sale
  // stock with no village page. Asking for the name "Abacoa" alone returned 25
  // listings on 2026-11-18 while the union returned 41.
  // Subdivision entries only, plus the two names "Abacoa" itself goes by. Each
  // village's own scope keeps its community and neighborhood entries; the hub
  // drops them because a 68-entry query makes a 7.6 KB search URL, which is too
  // close to the 8 KB limit many servers enforce. Verified on 2026-11-18: the
  // pruned set returns the same 41 listings as the full union.
  locations: unionLocations([
    VILLAGE_SCOPES.flatMap((v) => v.locations.filter((l) => l.subdivision)),
    OTHER_ABACOA_LOCATIONS,
  ]),
  evidence: [
    `${VERIFIED_ON}: union of the subdivision entries of all ten village scopes plus Somerset At Abacoa Condo, Abacoa Town Center 3, The Village At Abacoa Condo, Cambridge At Abacoa and Greenwich. The plain "Abacoa" query returned 25 of the 41; 16 were invisible to it, nine of them village homes.`,
    'Open: The Island At Abacoa, San Palermo and Abacoa Pl 1 are valid provider names with no actives today, so their eligibility (rental, senior or for-sale) is unconfirmed. Greenwich includes live/work townhomes: confirm which are residential. Somerset and Village at Abacoa have no page on this site.',
  ],
}

export const ABACOA_SCOPES: Record<string, AbacoaScope> = Object.fromEntries(
  [HUB_SCOPE, ...VILLAGE_SCOPES].map((sc) => [sc.slug, sc]),
)

/** Routes under /communities/ that read a scope. Dakota has none on purpose. */
export const ABACOA_SCOPE_SLUGS = Object.keys(ABACOA_SCOPES)

export function getAbacoaScope(slug: string): AbacoaScope | undefined {
  return ABACOA_SCOPES[slug]
}

// ── Provider requests ─────────────────────────────────────────────────────

export const CARD_LIMIT = 6
/**
 * Rows per provider page for paged reads. Re-tested 2026-12-15: the listings API
 * honours `limit` up to 100 (limit 50 returned 13 and 36 rows, limit 100 returned
 * 100) and answers any larger limit with 10 rows (101, 150 and 200 all gave 10).
 * Page n holds rows (n - 1) × limit + 1 onward, and a page past the end is empty.
 */
export const PROVIDER_PAGE_SIZE = 10
/**
 * Most provider pages a paged scope reads, widget and count alike: at most
 * MAX_SCOPE_PAGES × PROVIDER_PAGE_SIZE rows, then the read stops.
 */
export const MAX_SCOPE_PAGES = 5

/**
 * The widget's `data-search` payload. There is deliberately no `minPrice`: the
 * agreed scope is every active residential listing, so a $400K floor would hide
 * Somerset and Village at Abacoa condos and most Antigua and Osceola Woods
 * townhomes. Property type is left unset so houses, townhomes and condos all
 * qualify.
 */
export function scopeSearch(scope: AbacoaScope, limit: number = CARD_LIMIT): Record<string, unknown> {
  return { locations: scope.locations, limit, sortBy: 'listdate', ...(scope.propertyTypes && { propertyTypes: scope.propertyTypes }) }
}

function locationParams(locations: ScopeLocation[]): string {
  return locations
    .flatMap((loc, i) =>
      Object.entries(loc).map(([k, v]) => `&s[locations][${i}][${k}]=${encodeURIComponent(String(v))}`),
    )
    .join('')
}

/** The full search for the same scope: same locations, no price floor. */
export function scopeFullSearchUrl(scope: AbacoaScope): string {
  return (
    `https://search.doyouneedahome.com/search?area=${encodeURIComponent(scope.area ?? 'Jupiter')}&hvl=3&s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1` +
    locationParams(scope.locations) +
    (scope.propertyTypes ?? []).map((t, i) => `&s[propertyTypes][${i}]=${t}`).join('')
  )
}

/** JSONP url for the same search the widget makes; used to tell empty from broken. */
export function scopeProbeUrl(scope: AbacoaScope, callback: string): string {
  // Byte-for-byte the widget's own search. The provider caches identical
  // queries for a few minutes (a new listing showed under limit 9 while limit
  // 10 still returned the old answer), so the probe must share the widget's
  // cache entry or the two can disagree about the same moment.
  const search = scopeSearch(scope)
  return (
    'https://portal.ylopo.com/api/1.0/listings?partyWebsite=search.doyouneedahome.com' +
    `&s=${encodeURIComponent(JSON.stringify(search))}&callback=${encodeURIComponent(callback)}`
  )
}

/** One page of a paged read: the widget's search plus a page number, ten rows a page. */
export function scopePageSearch(scope: AbacoaScope, page: number): Record<string, unknown> {
  return { ...scopeSearch(scope, PROVIDER_PAGE_SIZE), page }
}

/** JSONP url for one page of a paged read. */
export function scopePageUrl(scope: AbacoaScope, page: number, callback: string): string {
  return (
    'https://portal.ylopo.com/api/1.0/listings?partyWebsite=search.doyouneedahome.com' +
    `&s=${encodeURIComponent(JSON.stringify(scopePageSearch(scope, page)))}&callback=${encodeURIComponent(callback)}`
  )
}

// ── Membership and eligibility (pure; used by the probe and the tests) ───────

export interface ProviderListing {
  /** Ylopo's own listing id: the number in each widget card's /search/detail/<id> link. */
  id?: number | string
  mlsNumber?: string
  address?: {
    city?: string
    stateOrProvince?: string
    mlsLatitude?: string | number | null
    mlsLongitude?: string | number | null
    fullStreetAddress?: string
    postalCode?: string
  }
  addressStandard?: { neighborhoodName?: string; communityName?: string; latitude?: string | number | null; longitude?: string | number | null }
  listingAttribute?: { subdivisionInfo?: string[] }
  listingStatus?: { displayStatus?: string; ylopoStatus?: string; isComingSoonStatus?: boolean }
  listingPropertyType?: { displayPropertyType?: string }
  // Card fields, read only where the page draws its own cards (paged scopes).
  price?: string | number | null
  bedrooms?: number | null
  bathrooms?: number | null
  livingAreaSqFt?: string | number | null
  lotSizeAcres?: string | number | null
  mainPhoto?: string | null
  mainPhotoLarge?: string | null
  listingOfficeName?: string | null
}

export const normalizeName = (v: string | undefined | null): string =>
  (v ?? '').toUpperCase().replace(/[^A-Z0-9]+/g, ' ').trim()

/** True when the listing sits in one of the scope's named places, in one of its cities. */
export function inScope(listing: ProviderListing, scope: AbacoaScope): boolean {
  const city = normalizeName(listing.address?.city)
  if (city && !(scope.cities ?? ['JUPITER']).includes(city)) return false
  const subs = (listing.listingAttribute?.subdivisionInfo ?? []).map(normalizeName)
  const nb = normalizeName(listing.addressStandard?.neighborhoodName)
  const comm = normalizeName(listing.addressStandard?.communityName)
  if (scope.prefixes?.some((pre) => [comm, ...subs].some((v) => v === pre || v.startsWith(`${pre} `)))) return true
  return scope.locations.some((l) => {
    if (l.subdivision) return subs.includes(normalizeName(l.subdivision))
    if (l.community) return comm === normalizeName(l.community)
    if (l.neighborhood) return nb === normalizeName(l.neighborhood)
    // A bare { city } entry is a municipality: the mailing city must name it.
    return city === normalizeName(l.city)
  })
}

/** Ray casting against one ring of [lng, lat] points. */
export function inRing(point: [number, number], ring: [number, number][]): boolean {
  const [x, y] = point
  let inside = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i]
    const [xj, yj] = ring[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside
  }
  return inside
}

/**
 * False when the scope has a line and the row's position is known to be outside
 * it, or (only with `requirePosition`) when the row has no usable position.
 */
export function insideLine(listing: ProviderListing, scope: AbacoaScope): boolean {
  if (!scope.within) return true
  const lng = Number(listing.addressStandard?.longitude || listing.address?.mlsLongitude)
  const lat = Number(listing.addressStandard?.latitude || listing.address?.mlsLatitude)
  if (!lng || !lat) return !scope.requirePosition
  return inRing([lng, lat], scope.within)
}

const INELIGIBLE_TYPE = /rental|lease|land|vacant|commercial|business/i

/** Strictly "Active": Coming Soon, pending, contingent and sold do not qualify. */
export function isStrictActive(listing: ProviderListing): boolean {
  return listing.listingStatus?.displayStatus === 'Active'
}

export function isEligibleType(listing: ProviderListing): boolean {
  return !INELIGIBLE_TYPE.test(listing.listingPropertyType?.displayPropertyType ?? '')
}

/** A card field the feed sent empty: null, blank or zero. Absent (undefined) is not empty. */
const sentEmpty = (v: string | number | null | undefined): boolean => v !== undefined && (v === null || v === '' || Number(v) === 0)

/**
 * A vacant lot the feed files under a home type. The feed sends bedrooms and
 * living area on card rows, and a house has a living area; when both are sent
 * and both are empty, the row is a lot. (8288 Man O War Road, Steeplechase,
 * 2026-12-15: B26067768 "Residential", 0 bedrooms, no living area, the same lot
 * listed again as Land.) A row without those fields (a trimmed fixture row) is
 * judged by its type alone, as before; one empty field alone (a studio's 0
 * bedrooms) is not enough.
 */
export function isLotFiledAsHome(listing: ProviderListing): boolean {
  return sentEmpty(listing.bedrooms) && sentEmpty(listing.livingAreaSqFt)
}

const LAND_TYPE = /land|vacant/i
const NOT_RESIDENTIAL_LAND = /rental|lease|commercial|business/i

/** A scope that asks the provider for land and nothing else (a "Land & homesites" widget). */
export const isLandScope = (scope: AbacoaScope): boolean =>
  Boolean(scope.propertyTypes?.length) && scope.propertyTypes!.every((t) => t === 'land')

/**
 * The type rule for a scope's cards. A land scope takes residential land rows
 * ("Land", "Land & Docks") and nothing else; every other scope takes
 * isEligibleType, which never admits land, and drops a lot filed under a home
 * type (isLotFiledAsHome). So a lot can never be a card in a homes section, and a
 * home never a card in a land section.
 */
export function isEligibleFor(listing: ProviderListing, scope: AbacoaScope): boolean {
  if (!isLandScope(scope)) return isEligibleType(listing) && !isLotFiledAsHome(listing)
  const type = listing.listingPropertyType?.displayPropertyType ?? ''
  return LAND_TYPE.test(type) && !NOT_RESIDENTIAL_LAND.test(type)
}

/**
 * What the cards should be: in scope, strictly Active, an eligible type for the
 * scope (land for a land scope, never land otherwise: isEligibleFor), one
 * row per MLS number (aliases overlap), and only then cut to the card limit, so
 * a filtered-out row can never use up a slot.
 */
export function selectCards(listings: ProviderListing[], scope: AbacoaScope, limit: number = CARD_LIMIT): ProviderListing[] {
  const seen = new Set<string>()
  const out: ProviderListing[] = []
  for (const l of listings) {
    if (!inScope(l, scope) || !insideLine(l, scope) || !isStrictActive(l) || !isEligibleFor(l, scope)) continue
    const id = l.mlsNumber ?? ''
    if (id && seen.has(id)) continue
    seen.add(id)
    out.push(l)
    if (out.length >= limit) break
  }
  return out
}

export type ProbeOutcome =
  /** Provider answered and the scope has rows. */
  | { state: 'results'; total: number; active: number; comingSoon: number; hiddenIds: string[] }
  /** Provider answered, rows are zero: a verified empty. */
  | { state: 'empty' }
  /** Provider failed, or returned rows outside the scope, so nothing can be claimed. */
  | { state: 'unavailable'; reason: 'error' | 'timeout' | 'out-of-scope' | 'malformed' }

/**
 * Turns a raw provider answer into a state. `raw` is the parsed JSONP body, or
 * null when the request failed or timed out. A provider that falls back to
 * "nearby" results would put out-of-scope rows in the answer; that is treated
 * as unverifiable rather than shown.
 */
export function classifyProbe(
  raw: unknown,
  scope: AbacoaScope,
  failure?: 'error' | 'timeout',
): ProbeOutcome {
  if (failure) return { state: 'unavailable', reason: failure }
  if (!Array.isArray(raw)) return { state: 'unavailable', reason: 'malformed' }
  if (raw.length === 0) return { state: 'empty' }
  const rows = raw as ProviderListing[]
  if (rows.some((r) => !inScope(r, scope))) return { state: 'unavailable', reason: 'out-of-scope' }
  const inside = rows.filter((r) => insideLine(r, scope))
  const active = inside.filter(isStrictActive).length
  const comingSoon = inside.filter((r) => r.listingStatus?.displayStatus === 'Coming Soon').length
  // Ylopo's widget cannot filter by status, so the page hides these cards itself.
  const hiddenIds = rows.filter((r) => (!isStrictActive(r) || !insideLine(r, scope)) && r.id != null).map((r) => String(r.id))
  return { state: 'results', total: inside.length, active, comingSoon, hiddenIds }
}

// ── Bounded paging (opt-in: AbacoaScope.paged) ─────────────────────────────

/**
 * Visitor copy for a paged scope whose feed did not load (AbacoaListings'
 * NoListings). It says what happened and what to do, with none of the
 * "could not confirm" wording the site's copy rules ban, and a land section
 * speaks of land and its own noun ("lots"), never of homes. Widget (unpaged)
 * pages keep their original wording; this is not used for them.
 */
export function pagedUnavailableCopy(scope: AbacoaScope, noun: string): { heading: string; body: string; button: string } {
  const what = isLandScope(scope) ? `${scope.name} land listings` : `${scope.name} listings`
  const search = scope.fullSearchCovers
    ? `The search below opens ${scope.fullSearchCovers} together, because they share listing names.`
    : `The ${scope.name} search below uses the same area.`
  return {
    heading: `${what} are temporarily unavailable`,
    body:
      `The current ${what} did not load just now, so we are not showing a count. This can happen with a content blocker or a slow connection. ` +
      `${search} Try again shortly, or ask us and we will send you the ${noun} for sale today.`,
    button: scope.fullSearchCovers ? `Search ${scope.fullSearchCovers} together →` : `Open the ${scope.name} search →`,
  }
}

/** One provider page: the parsed JSONP body, or the reason there is none. */
export type PageAnswer = { raw: unknown; failure?: undefined } | { raw?: undefined; failure: 'error' | 'timeout' }

export type PagedOutcome =
  /**
   * Cards to draw, newest listed first, at most CARD_LIMIT. `count` is what the
   * page may say it found: always `cards.length`, so the count and the cards
   * cannot disagree. `partial`: a later page failed after these were found.
   */
  | { state: 'results'; cards: ProviderListing[]; count: number; comingSoon: number; pagesRead: number; partial: boolean }
  /** Every page read answered and none held an active row for the scope. */
  | { state: 'empty'; comingSoon: number; pagesRead: number }
  /** A page failed, or carried rows outside the scope's names, before any card was found. */
  | { state: 'unavailable'; reason: 'error' | 'timeout' | 'out-of-scope' | 'malformed'; pagesRead: number }

/**
 * The paged read behind a paged scope's cards and its count (one computation,
 * so the two cannot disagree). Asks the provider for page 1, 2, ... and stops at
 * the first of: CARD_LIMIT cards found; a short page (the provider has no more
 * rows); a page with nothing new (the provider repeating itself); MAX_SCOPE_PAGES
 * pages. A row is a card when it is under one of the scope's names, inside its
 * line, an eligible type for the scope (isEligibleFor) and strictly Active, once
 * per MLS number. The empty state is claimed only after a clean read; a failed
 * or out-of-scope page with no cards yet is 'unavailable'.
 */
export async function readScopePages(
  scope: AbacoaScope,
  fetchPage: (page: number) => Promise<PageAnswer>,
): Promise<PagedOutcome> {
  const cards: ProviderListing[] = []
  const seen = new Set<string>()
  let comingSoon = 0
  let pagesRead = 0
  const stop = (reason: 'error' | 'timeout' | 'out-of-scope' | 'malformed'): PagedOutcome =>
    cards.length
      ? { state: 'results', cards, count: cards.length, comingSoon, pagesRead, partial: true }
      : { state: 'unavailable', reason, pagesRead }

  for (let page = 1; page <= MAX_SCOPE_PAGES; page++) {
    const answer = await fetchPage(page)
    if (answer.failure) return stop(answer.failure)
    if (!Array.isArray(answer.raw)) return stop('malformed')
    pagesRead++
    const rows = answer.raw as ProviderListing[]
    // A provider that falls back to "nearby" results: nothing on this page is used.
    if (rows.some((r) => !inScope(r, scope))) return stop('out-of-scope')
    let fresh = 0
    for (const r of rows) {
      const key = String(r.mlsNumber ?? r.id ?? '')
      if (key && seen.has(key)) continue
      if (key) seen.add(key)
      fresh++
      if (!insideLine(r, scope) || !isEligibleFor(r, scope)) continue
      // Some feeds file Coming Soon as Active with a flag: counted, never a card.
      if (r.listingStatus?.displayStatus === 'Coming Soon' || r.listingStatus?.isComingSoonStatus) comingSoon++
      else if (isStrictActive(r) && cards.length < CARD_LIMIT) cards.push(r)
    }
    if (cards.length >= CARD_LIMIT || rows.length < PROVIDER_PAGE_SIZE || fresh === 0) break
  }
  return cards.length
    ? { state: 'results', cards, count: cards.length, comingSoon, pagesRead, partial: false }
    : { state: 'empty', comingSoon, pagesRead }
}
