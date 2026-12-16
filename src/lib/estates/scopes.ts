// Listing scopes for the five Northlake estate pages: active homes, active land
// and recently sold homes. The homes widget, the land widget, their empty-state
// probes, the full-search links and the Recently Sold block all read from here,
// so they cannot disagree about which listings belong to a community.
//
// HOW THESE WERE BUILT (2026-12-15, against portal.ylopo.com; research file
// docs/estates-acreage-research.md, "Listing scopes"):
//  * Ground truth is position, not name. ZIPs 33412 and 33418 were swept (every
//    active row, homes and land, and the newest 500 sold homes and 35 to 55 sold
//    lots each), and every row was placed against the county outlines in
//    ./geometry. That found 9 active homes inside Bay Hill Estates, 4 in The
//    Preserve, 7 in Steeplechase, 2 in Rustic Lakes and none in Horseshoe Acres.
//  * Each candidate name (Ylopo autocomplete, plus names read off those rows)
//    was then run alone, active and sold, homes and land. A name was kept only
//    if every row it returned sat inside one of the five outlines. None returned
//    a row outside them.
//  * The provider's "subdivision" key is not the listing's printed subdivision:
//    "Stonewal Estates" returns nothing, while "Bay Hill Estates" returns homes
//    printed "STONEWAL ESTATES" and "BAYHILL ESTATES". So `prefixes` lists the
//    printed names, which is what the page's own check (inScope) reads.
//  * Bay Hill Estates and The Preserve cannot be told apart by name. Preserve
//    homes are printed "BAYHILL ESTATES" (the Preserve's own plat, Bayhill
//    Estates PUD), "Bay Hill Estates" and community "BAY HILL ESTATES"; a Bay
//    Hill home is printed "Bayhill Estates". The provider's "Bay Hill Estates"
//    subdivision returns both. So both scopes accept the whole name family and
//    the recorded plat line (`within`) decides: a row is shown only on the page
//    whose outline holds it. The outlines share an edge and do not overlap.
//  * "Horseshoe Acres West" is Steeplechase (its plat is Horseshoe Acres West
//    Replat), not Horseshoe Acres. Horseshoe Acres carries no prefix, so the name
//    can never reach it.
//  * A name match alone is not enough, and neither is a position alone. Woodbine
//    lots sit inside Steeplechase's east edge, Hidden Hollow parcels inside
//    Horseshoe Acres and Vintage Oaks townhouses inside the Stonewal Estates
//    plat; the feed's fallback geocode puts a nameless 1.15-acre Acreage lot
//    ("86th N Road") on Rustic Lakes' 86th Road North. A row must match by name
//    and sit inside the line (`inEstateScope`).
//
// Never use Ylopo's neighborhood "Pineapple Park / Ibis": it returns Bay Hill
// Estates and Rustic Lakes along with Ibis (see ../ibisScope.ts). Never use the
// bare community "The Preserve": agents file Ibis's Preserve neighborhood under it.
//
// The full-search links (scopeFullSearchUrl, soldFullSearchUrl) cannot apply a
// line: Bay Hill Estates' and The Preserve's links each open both communities.
// So both carry `fullSearchCovers` (SHARED_SEARCH), and every link to them is
// labelled as a search of the two communities together (Task 4).
//
// Every homes and land scope here is `paged` (Task 4): the page reads provider
// pages until six in-scope cards, the end of the rows or MAX_SCOPE_PAGES, and
// draws the cards itself, so a neighbour's hidden rows can never take the card
// slots or leave the page empty while homes exist (readScopePages).
//
// No scope has a price floor. Homes scopes leave the property type unset (the
// provider's default residential set, which excludes land); land scopes ask for
// land only; Recently Sold is homes only (spec, open question 4).

import {
  inScope,
  insideLine,
  scopeFullSearchUrl,
  type AbacoaScope,
  type ProviderListing,
  type ScopeLocation,
} from '../abacoaScopes.ts'
import type { SoldConfig } from '../communitySold.ts'
import { BAY_HILL_ESTATES_OUTER } from './geometry/bay-hill-estates.ts'
import { HORSESHOE_ACRES_OUTER } from './geometry/horseshoe-acres.ts'
import { PRESERVE_AT_BAY_HILL_ESTATES_OUTER } from './geometry/preserve-at-bay-hill-estates.ts'
import { RUSTIC_LAKES_OUTER } from './geometry/rustic-lakes.ts'
import { STEEPLECHASE_OUTER } from './geometry/steeplechase.ts'

export const SCOPES_CHECKED = '2026-12-15'

export type EstateScopeSlug = 'steeplechase' | 'horseshoe-acres' | 'bay-hill-estates' | 'preserve-at-bay-hill-estates' | 'rustic-lakes'

export interface EstateScopes {
  /** Active homes: the widget directly under the hero. */
  homes: AbacoaScope
  /** Active vacant land: the "Land & homesites" widget. */
  land: AbacoaScope
  /** Recently sold homes (CommunitySoldSection). */
  sold: SoldConfig
}

const WPB = 'West Palm Beach'
const PBG = 'Palm Beach Gardens'
const comm = (community: string, city: string): ScopeLocation => ({ community, city, state: 'FL' })
const sub = (subdivision: string, city: string): ScopeLocation => ({ subdivision, city, state: 'FL' })

/**
 * Printed names (normalized, see normalizeName) of the Bay Hill Estates / The
 * Preserve family. Both scopes accept all of them; the plat line separates the two.
 */
const BAY_HILL_FAMILY = [
  'BAY HILL',
  'BAYHILL',
  'STONEWAL',
  'STONEWALL',
  'THE PRESERVE AT BAY HILL',
  'THE PRESERVE AT BAYHILL',
  'PRESERVE AT BAY HILL',
  'PRESERVE AT BAYHILL',
  'TGHE PRESERVE AT BAY HILL',
]

/** What Bay Hill Estates' and The Preserve's full searches open: both, by their shared names. */
const SHARED_SEARCH = 'Bay Hill Estates and The Preserve at Bay Hill Estates'

interface Def {
  slug: EstateScopeSlug
  name: string
  locations: ScopeLocation[]
  cities: string[]
  prefixes?: string[]
  within: [number, number][]
  /** Sold pages of 50 to read. Two where a neighbour's sales share the names. */
  soldPages?: number
  /**
   * 'provider-evidence' while an item in the evidence is open. Bay Hill Estates
   * and The Preserve were there until Task 4's bounded paging landed; they were
   * flipped with the pinning test.
   */
  status: AbacoaScope['status']
  /** What the full search opens when it is wider than this community (fullSearchCovers). */
  sharedSearch?: string
  homesEvidence: string[]
  landEvidence: string[]
}

const DEFS: Def[] = [
  {
    slug: 'steeplechase',
    status: 'verified',
    name: 'Steeplechase',
    locations: [
      comm('Steeplechase', PBG),
      sub('Steeplechase', PBG),
      sub('Horseshoe Acres West', PBG),
      sub('Horseshoe Acres West Repl (Steeplechase)', PBG),
      sub('Steeplechase Horseshoe Acres West', PBG),
    ],
    cities: ['PALM BEACH GARDENS'],
    prefixes: ['STEEPLECHASE', 'HORSESHOE ACRES WEST'],
    within: STEEPLECHASE_OUTER,
    homesEvidence: [
      `${SCOPES_CHECKED}: 7 active homes, all inside the plat line (Man O War, Whirlaway, High Flyer and Steeplechase Drive); the widget's six-card probe returned 6, none hidden. 47 sold homes, all inside. The ZIP 33418 sweep found no Steeplechase listing outside these names.`,
      '8119 Man O War Road is filed only as "HORSESHOE ACRES WEST REPL (STEEPLECHASE)" and 5564 Whirlaway Road only as "STEEPLECHASE HORSESHOE ACRES WEST": both names are listed so neither is missed.',
    ],
    landEvidence: [
      `${SCOPES_CHECKED}: 2 active lots (8288 Man O War Road, 7807 Steeplechase Drive), both inside the plat line.`,
    ],
  },
  {
    slug: 'horseshoe-acres',
    status: 'verified',
    name: 'Horseshoe Acres',
    locations: [comm('Horseshoe Acres', PBG), comm('Horseshoe Acres Club', PBG), sub('Horseshoe Acres', PBG)],
    cities: ['PALM BEACH GARDENS'],
    within: HORSESHOE_ACRES_OUTER,
    homesEvidence: [
      `${SCOPES_CHECKED}: 0 active homes (verified empty; the ZIP 33418 sweep found none inside the outline either). 15 sold homes, all inside the outline.`,
      '"Horseshoe Acres West" is Steeplechase and is deliberately not a Horseshoe Acres name. The provider also has a "Horseshoe Acres" community in Boca Raton; every entry here is pinned to Palm Beach Gardens.',
    ],
    landEvidence: [
      `${SCOPES_CHECKED}: 1 active lot (8267 Nashua Drive), inside the outline.`,
    ],
  },
  {
    slug: 'bay-hill-estates',
    status: 'verified',
    sharedSearch: SHARED_SEARCH,
    name: 'Bay Hill Estates',
    locations: [
      comm('Bay Hill Estates', WPB),
      comm('Bay Hill Estates - Stonewall Estates', WPB),
      sub('Bay Hill Estates', WPB),
      sub('Bay Hill Estates', PBG),
    ],
    cities: ['WEST PALM BEACH', 'PALM BEACH GARDENS'],
    prefixes: BAY_HILL_FAMILY,
    within: BAY_HILL_ESTATES_OUTER,
    soldPages: 2,
    homesEvidence: [
      `${SCOPES_CHECKED}: 9 active homes inside the Stonewal Estates plats, all returned. The same names also return the 4 Preserve homes; the plat line hides them (the widget's six-card probe returned 4 Bay Hill and 2 Preserve rows, the 2 hidden).`,
      `${SCOPES_CHECKED}: 64 sold homes across the shared names split 33 Bay Hill Estates and 31 Preserve by the plat lines, none in both and none outside both.`,
      `${SCOPES_CHECKED} (paged read): the shared names return both communities' homes, so the page reads provider pages of ten until six Bay Hill cards, the end of the rows or five pages (readScopePages). Live: page 1 held 10 rows, 7 inside the Stonewal Estates plats, so 6 cards were drawn from one page (the old one-page widget showed 4). The same read serves the cards and the count.`,
    ],
    landEvidence: [
      `${SCOPES_CHECKED}: 0 active lots (verified empty; no land row in the ZIP 33412 sweep sat inside the plats).`,
      `${SCOPES_CHECKED} (paged read): the land section reads the same bounded pages (readScopePages), so a neighbour's lots can never fill it. Live: page 1 empty, so the listing-alert empty state.`,
    ],
  },
  {
    slug: 'preserve-at-bay-hill-estates',
    status: 'verified',
    sharedSearch: SHARED_SEARCH,
    name: 'The Preserve at Bay Hill Estates',
    locations: [
      comm('The Preserve At Bay Hill Estates', WPB),
      comm('Tghe Preserve At Bay Hill Estates', WPB),
      sub('The Preserve At Bay Hill Estates', WPB),
      sub('The Preserve At Bayhill', WPB),
      sub('Bay Hill Estates', WPB),
      sub('Bay Hill Estates', PBG),
    ],
    cities: ['WEST PALM BEACH', 'PALM BEACH GARDENS'],
    prefixes: BAY_HILL_FAMILY,
    within: PRESERVE_AT_BAY_HILL_ESTATES_OUTER,
    soldPages: 2,
    homesEvidence: [
      `${SCOPES_CHECKED}: 4 active homes inside the Bayhill Estates PUD plat, all returned. Their only provider names are shared with Bay Hill Estates, whose 7 active homes come back with them and are hidden by the plat line (the widget's six-card probe returned 2 Preserve and 4 Bay Hill rows).`,
      `${SCOPES_CHECKED}: 31 sold homes inside the plat. 7708 Maywood Crest Drive is filed only as "The Preserve at Bayhill", which is listed for it.`,
      `${SCOPES_CHECKED} (paged read): the shared names return both communities' homes, so the page reads provider pages of ten until six Preserve cards, the end of the rows or five pages (readScopePages). Live: page 1 held 10 rows (4 inside the plat), page 2 held 1 (Bay Hill), so all 4 Preserve homes were drawn (the old one-page widget showed 2). The same read serves the cards and the count.`,
    ],
    landEvidence: [
      `${SCOPES_CHECKED}: 0 active lots (verified empty; every lot in the plat has a home).`,
      `${SCOPES_CHECKED} (paged read): the land section reads the same bounded pages (readScopePages), so a neighbour's lots can never fill it. Live: page 1 empty, so the listing-alert empty state.`,
    ],
  },
  {
    slug: 'rustic-lakes',
    status: 'verified',
    name: 'Rustic Lakes',
    locations: [comm('Rustic Lakes', WPB), sub('Rustic Lakes', WPB), comm('Rustic Lakes', PBG), sub('Rustic Lakes', PBG)],
    cities: ['WEST PALM BEACH', 'PALM BEACH GARDENS'],
    within: RUSTIC_LAKES_OUTER,
    homesEvidence: [
      `${SCOPES_CHECKED}: 2 active homes (11403 88th N Road, 11085 86th N Street), both inside the outline. 3 sold homes returned, all inside.`,
      'The outline is inferred from the county legal descriptions (no recorded plat). "Rustic Lakes" also exists in Miami; every entry is pinned to West Palm Beach or Palm Beach Gardens.',
    ],
    landEvidence: [
      `${SCOPES_CHECKED}: 2 active lots (8935 112th N Terrace, 11030 89th N Street), both inside. A third "Land" row on 86th N Road has no name and an Acreage MLS position; only the feed's fallback geocode is in Rustic Lakes, and the name check keeps it out.`,
    ],
  },
]

/** The same scope's full search, sorted by closing date, sold only. */
export function soldFullSearchUrl(scope: AbacoaScope): string {
  return scopeFullSearchUrl(scope).replace('s[orderBy]=sourceCreationDate%2Cdesc', 's[orderBy]=soldDate%2Cdesc') + '&s[includePending]=f&s[soldOnly]=true'
}

function build(d: Def): EstateScopes {
  const base = {
    name: d.name,
    kind: 'hub' as const,
    status: d.status,
    locations: d.locations,
    cities: d.cities,
    area: PBG,
    ...(d.prefixes && { prefixes: d.prefixes }),
    within: d.within,
    // Fail closed: the family names cannot place a row without its position.
    requirePosition: true,
    // Bounded paging and our own cards (Task 4): see the header.
    paged: true,
    ...(d.sharedSearch && { fullSearchCovers: d.sharedSearch }),
  }
  const homes: AbacoaScope = { ...base, slug: d.slug, evidence: d.homesEvidence }
  // Its own slug: the listings wrapper caches its answer by slug.
  const land: AbacoaScope = { ...base, slug: `${d.slug}-land`, propertyTypes: ['land'], evidence: d.landEvidence }
  const sold: SoldConfig = {
    id: d.slug,
    name: d.name,
    locations: d.locations,
    propertyTypes: [],
    nameScope: homes,
    within: d.within,
    requirePosition: true,
    ...(d.soldPages && { pages: d.soldPages }),
    fullSearchUrl: soldFullSearchUrl(homes),
    ...(d.sharedSearch && { fullSearchCovers: d.sharedSearch }),
  }
  return { homes, land, sold }
}

export const ESTATE_SCOPES = Object.fromEntries(DEFS.map((d) => [d.slug, build(d)])) as Record<EstateScopeSlug, EstateScopes>

export const ESTATE_SCOPE_SLUGS = DEFS.map((d) => d.slug)

/** [lng, lat] as insideLine reads it, or null when the feed gives no usable position. */
function rowPosition(listing: ProviderListing): [number, number] | null {
  const lng = Number(listing.addressStandard?.longitude || listing.address?.mlsLongitude)
  const lat = Number(listing.addressStandard?.latitude || listing.address?.mlsLatitude)
  return lng && lat ? [lng, lat] : null
}

/**
 * Whether a provider row may be shown for this scope: filed under one of its
 * names, in one of its cities, and placed inside its recorded line. Fails closed:
 * a row with no usable position is never shown on an estate page, because Bay
 * Hill Estates and The Preserve accept the same names and only the position can
 * say which page a row belongs to. (The widget probe and the sold block get the
 * same rule from `requirePosition` on every estate scope and sold config.)
 */
export function inEstateScope(listing: ProviderListing, scope: AbacoaScope): boolean {
  if (scope.within && !rowPosition(listing)) return false
  return inScope(listing, scope) && insideLine(listing, scope)
}
