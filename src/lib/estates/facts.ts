// The estates & acreage fact table: one typed, sourced record per community.
// Flagship pages, the hub's comparison table and every comparison read only this.
//
// RULES FOR THIS FILE
//  * Facts come only from docs/estates-acreage-research.md. Nothing on a community's
//    "Not on the page" list enters here. A field with no verified fact is left out,
//    never guessed: the page omits it and the hub shows "Ask us".
//  * Every fact carries a source id from sources.ts and an asOf date (YYYY-MM-DD).
//    County-derived facts are dated by the county layer's last edit, as recorded in
//    the research file; web sources by the date they were checked.
//  * Lifestyle categories are never hand-assigned: deriveLifestyles() applies the
//    rules below to the facts present, and the tests hold every row to it.
//  * Club rows take membership and course from src/lib/countryClubs.ts via clubRow(),
//    never retyped. Only clubs whose median lot is half an acre or more get a row.
//  * Unrecorded plats (Horseshoe Acres, Rustic Lakes) are never cited by book and page.
//  * Bay Hill Estates and The Preserve are separate records and never share a fact.
//  * Lot statistics come from countyStats.ts, not the full county build, so client
//    components that import this file do not ship the build's parcel numbers.
//  * No dollar figures, no hedging wording (banned list in facts.test.ts), no school claims.
//
// Additions to the plan's interface, each to carry a verified fact or to leave an
// unverified part out: `mailingCity`/`zip` optional; `association.type` and
// `golf.requirement` optional; `lots.vacant` optional and `lots.medianAcres` added;
// new `yearBuilt`, `waterUtility` and `cityHallDrive` facts. Task 2b (ruling R8) adds
// `golf.status` and `golf.operator`, `lots.approximate`, and the lifestyle rules.

import { CLUBS, REVIEWED, type MembershipGroup } from '../countryClubs.ts'
import { COUNTY_STATS } from './countyStats.ts'
import { LAND_CUSTOM_MIN_VACANT, type Lifestyle } from './hub.ts'
import { SOURCES, type SourceId } from './sources.ts'

export interface Sourced<T> {
  value: T
  source: SourceId
  asOf: string
}

export interface EstateFacts {
  /** `entrance`: the one gate's address, where the record names a single gated entrance (Task C3, H19). */
  gate?: Sourced<'guard' | 'gate' | 'none'> & { entrance?: string }
  /** `type` is absent where the association of record is known but the governing documents were not read. */
  association?: Sourced<{ type?: 'mandatory' | 'voluntary' | 'none'; legalName?: string }>
  /**
   * `requirement: 'none'` means no golf course lies inside the community's outline
   * (county parcel land use), and then nothing else is set. `requirement` is absent
   * where a course is in the community but residents' membership terms are not
   * published. `status` other than 'open': copy must never imply the course is
   * playable today.
   */
  golf?: Sourced<{
    requirement?: 'required' | 'optional' | 'none'
    course?: string
    operator?: string
    status?: 'open' | 'under-construction' | 'planned'
  }>
  equestrian?: Sourced<'allowed' | 'restricted' | 'not-allowed'>
  customBuild?: Sourced<boolean>
  /**
   * County lot statistics. `typicalAcres` is the middle half (25th to 75th percentile).
   * `vacant` and `minAcres` are absent where the county's parcel set includes non-lot
   * tracts (The Bear's Club cottage tracts): the count and the smallest parcel may be a tract.
   * `approximate` marks a community whose lot set is inferred, not recorded (Rustic
   * Lakes): copy says "about". `uncounted` names homes in the community that are not
   * lots (The Bear's Club condominium villas), so the home count reads as partial (Task C3, H16).
   * `vacantNote` says what the lots with no recorded home are, where most are not
   * ready to build on (Bay Hill Estates' Pod 3); the hub's Vacant lots cell adds it (Task C3, H15).
   */
  lots?: Sourced<{
    typicalAcres: [number, number]
    medianAcres: number
    minAcres?: number
    maxAcres: number
    homes: number
    vacant?: number
    approximate?: true
    uncounted?: string
    vacantNote?: string
  }>
  /** Recorded year built of the oldest and newest home. */
  yearBuilt?: Sourced<{ min: number; max: number }>
  water?: Sourced<'public' | 'well' | 'mixed'>
  /** The utility whose service area covers the community. Not proof that a given lot is connected. */
  waterUtility?: Sourced<string>
  sewer?: Sourced<'public' | 'septic' | 'mixed'>
  amenities?: Sourced<string[]>
  access?: Sourced<string>
  /** Free-flow drive estimate to Palm Beach Gardens City Hall (10500 N Military Trail), no traffic. */
  cityHallDrive?: Sourced<{ miles: number; minutes: number }>
}

export interface EstateCommunity {
  slug: string
  name: string
  kind: 'flagship' | 'club'
  batch: 1 | 2
  /** '/communities/<slug>' */
  href: string
  jurisdiction: Sourced<string>
  /** Only where the research records the parcel record's city and ZIP. */
  mailingCity?: string
  zip?: string
  lifestyles: { key: Lifestyle; because: keyof EstateFacts }[]
  facts: EstateFacts
}

// ── Dates ────────────────────────────────────────────────────────────────────
/** Property Appraiser parcel layer, last edited (research file, `pao-parcels`). */
const PARCELS = '2026-12-14'
/** Municipal boundary layer, last edited (`pbc-cities`). */
const CITIES = '2026-08-19'
/** County water service area layer, last edited (`pbc-water-areas`). */
const WATER_AREAS = '2026-02-03'
/** Seacoast service line inventory layer, last edited (`sua-lcrr`). */
const SUA_INVENTORY = '2024-11-12'
/** Date checked, for web sources and layers with no recorded edit date. */
const CHECKED = '2026-12-15'

const DATE = /^\d{4}-\d{2}-\d{2}$/

// ── County-derived helpers ───────────────────────────────────────────────────
function stats(slug: string) {
  const s = COUNTY_STATS[slug]
  if (!s) throw new Error(`estates facts: no county stats for ${slug}`)
  return s
}

/**
 * `hideTracts` drops the vacant count and the minimum, which may be a tract. The
 * maximum stays: for The Bear's Club it was checked to be a single-family lot with
 * a 2013 home (research file). `approximate` marks an inferred lot set.
 */
function countyLots(
  slug: string,
  opts: { hideTracts?: boolean; approximate?: boolean; uncounted?: string; vacantNote?: string } = {},
): NonNullable<EstateFacts['lots']> {
  const s = stats(slug)
  return {
    value: {
      typicalAcres: [s.acres.p25, s.acres.p75],
      medianAcres: s.acres.median,
      maxAcres: s.acres.max,
      homes: s.homes,
      ...(opts.hideTracts ? {} : { minAcres: s.acres.min, vacant: s.vacant }),
      ...(opts.approximate ? { approximate: true as const } : {}),
      ...(opts.uncounted ? { uncounted: opts.uncounted } : {}),
      ...(opts.vacantNote ? { vacantNote: opts.vacantNote } : {}),
    },
    source: 'pao-parcels',
    asOf: PARCELS,
  }
}

const countyYearBuilt = (slug: string): NonNullable<EstateFacts['yearBuilt']> => ({
  value: { ...stats(slug).yearBuilt },
  source: 'pao-parcels',
  asOf: PARCELS,
})

const countyJurisdiction = (slug: string): Sourced<string> => ({ value: stats(slug).jurisdiction, source: 'pbc-cities', asOf: CITIES })

const drive = (miles: number, minutes: number): NonNullable<EstateFacts['cityHallDrive']> => ({ value: { miles, minutes }, source: 'osrm', asOf: CHECKED })

const SEACOAST: NonNullable<EstateFacts['waterUtility']> = { value: 'Seacoast Utility Authority', source: 'sua-area', asOf: CHECKED }
const COUNTY_WATER: NonNullable<EstateFacts['waterUtility']> = { value: 'Palm Beach County Water Utilities', source: 'pbc-water-areas', asOf: WATER_AREAS }

// ── Lifestyle rules ──────────────────────────────────────────────────────────
/** land-custom: at least this many lots without a recorded home (defined in hub.ts, whose blurb states it). */
export { LAND_CUSTOM_MIN_VACANT }
/** rural-acreage: median lot of at least this many acres, and no guard gate. */
export const RURAL_MIN_MEDIAN_ACRES = 2
/** established-acreage: the oldest recorded home was built in or before this year. */
export const ESTABLISHED_MAX_FIRST_BUILT = 1990
/** newer-large-lot: the oldest recorded home was built in or after this year. */
export const NEWER_MIN_FIRST_BUILT = 2000
/** large-lot-golf, and the floor for any acreage category: median lot of at least this many acres. */
export const LARGE_LOT_MIN_MEDIAN_ACRES = 0.5
/** gated-estate: a guard or gate fact and a median lot of at least this many acres. */
export const GATED_ESTATE_MIN_MEDIAN_ACRES = 1

/**
 * The lifestyle categories the facts support, in the hub's order. Every row's
 * `lifestyles` is this function's output; the tests hold them equal.
 *   rural-acreage        median lot ≥ RURAL_MIN_MEDIAN_ACRES and no guard gate
 *   gated-estate         a gate fact of 'guard' or 'gate' and median ≥ GATED_ESTATE_MIN_MEDIAN_ACRES
 *   equestrian           equestrian allowed or restricted
 *   large-lot-golf       a course in the community (requirement not 'none') and median ≥ LARGE_LOT_MIN_MEDIAN_ACRES;
 *                        a golf fact that names a course qualifies only with its status recorded
 *                        (open, under construction or planned), so copy can say which
 *   established-acreage  oldest home ≤ ESTABLISHED_MAX_FIRST_BUILT and median ≥ LARGE_LOT_MIN_MEDIAN_ACRES
 *   newer-large-lot      oldest home ≥ NEWER_MIN_FIRST_BUILT and median ≥ LARGE_LOT_MIN_MEDIAN_ACRES
 *   land-custom          lots without a recorded home ≥ LAND_CUSTOM_MIN_VACANT, or a custom-build fact
 */
export function deriveLifestyles(f: EstateFacts): EstateCommunity['lifestyles'] {
  const median = f.lots?.value.medianAcres ?? 0
  const out: EstateCommunity['lifestyles'] = []
  if (f.lots && median >= RURAL_MIN_MEDIAN_ACRES && f.gate?.value !== 'guard') out.push({ key: 'rural-acreage', because: 'lots' })
  if ((f.gate?.value === 'guard' || f.gate?.value === 'gate') && median >= GATED_ESTATE_MIN_MEDIAN_ACRES) out.push({ key: 'gated-estate', because: 'gate' })
  if (f.equestrian && f.equestrian.value !== 'not-allowed') out.push({ key: 'equestrian', because: 'equestrian' })
  const golfStated = f.golf && f.golf.value.requirement !== 'none' && (!f.golf.value.course || f.golf.value.status)
  if (golfStated && median >= LARGE_LOT_MIN_MEDIAN_ACRES) out.push({ key: 'large-lot-golf', because: 'golf' })
  if (f.yearBuilt && f.yearBuilt.value.min <= ESTABLISHED_MAX_FIRST_BUILT && median >= LARGE_LOT_MIN_MEDIAN_ACRES) out.push({ key: 'established-acreage', because: 'yearBuilt' })
  if (f.yearBuilt && f.yearBuilt.value.min >= NEWER_MIN_FIRST_BUILT && median >= LARGE_LOT_MIN_MEDIAN_ACRES) out.push({ key: 'newer-large-lot', because: 'yearBuilt' })
  if (f.customBuild?.value === true) out.push({ key: 'land-custom', because: 'customBuild' })
  else if ((f.lots?.value.vacant ?? 0) >= LAND_CUSTOM_MIN_VACANT) out.push({ key: 'land-custom', because: 'lots' })
  return out
}

/** A flagship row: lifestyles derived from its facts. */
function flagship(row: Omit<EstateCommunity, 'kind' | 'batch' | 'href' | 'jurisdiction' | 'lifestyles'>): EstateCommunity {
  return {
    ...row,
    kind: 'flagship',
    batch: 1,
    href: `/communities/${row.slug}`,
    jurisdiction: countyJurisdiction(row.slug),
    lifestyles: deriveLifestyles(row.facts),
  }
}

// ── Club rows ────────────────────────────────────────────────────────────────
const GOLF_REQUIREMENT: Record<MembershipGroup, 'required' | 'optional' | undefined> = {
  required: 'required',
  optional: 'optional',
  // Neither settles an owner's obligation: leave golf out so the hub shows "Ask us".
  invitation: undefined,
  ask: undefined,
}

/**
 * A club community's row. Name and membership come from CLUBS; this file adds only
 * county lot statistics, water and equestrian facts. CLUBS holds a description of
 * the golf (holes, designer, yardage), not a course name, so `course` is left out.
 * Lifestyles are derived from the facts present.
 */
export function clubRow(slug: string, extra: Pick<EstateFacts, 'lots' | 'water' | 'equestrian'>): EstateCommunity {
  const club = CLUBS.find((c) => c.slug === slug)
  if (!club) throw new Error(`estates facts: ${slug} is not in CLUBS`)
  const requirement = GOLF_REQUIREMENT[club.group]
  const facts: EstateFacts = {
    ...(requirement ? { golf: { value: { requirement }, source: `club-${slug}`, asOf: REVIEWED.factsIso } } : {}),
    ...(extra.lots ? { lots: extra.lots } : {}),
    ...(extra.water ? { water: extra.water } : {}),
    ...(extra.equestrian ? { equestrian: extra.equestrian } : {}),
  }
  const lifestyles = deriveLifestyles(facts)
  return {
    slug: club.slug,
    name: club.name,
    kind: 'club',
    batch: 1,
    href: `/communities/${club.slug}`,
    jurisdiction: countyJurisdiction(slug),
    lifestyles,
    facts,
  }
}

/** Club candidates with county lot statistics (ruling R1). A row is made only when the median lot is half an acre or more. */
const CLUB_CANDIDATES: Record<string, Pick<EstateFacts, 'lots' | 'water' | 'equestrian'>> = {
  // Median lot 0.44 acre: below the threshold, so no row.
  'old-palm': { lots: countyLots('old-palm') },
  // The county's parcel set includes cottage tracts, so the vacant count and the
  // minimum acreage (possibly a tract, not a lot) are never exposed. Its condominium
  // units are not lots (research file, lot definition), so the homes are single-family only.
  'bears-club': { lots: countyLots('bears-club', { hideTracts: true, uncounted: 'condominium villas' }) },
}

const CLUB_ROWS = Object.entries(CLUB_CANDIDATES)
  .filter(([slug]) => stats(slug).acres.median >= LARGE_LOT_MIN_MEDIAN_ACRES)
  .map(([slug, extra]) => clubRow(slug, extra))

// ── Flagships ────────────────────────────────────────────────────────────────
/** City annexation town hall presentation (`pbg-annex-2017`), dated October 25, 2017. */
const ANNEX_2017 = '2017-10-25'

/** No golf-course parcel lies inside the community's outline (`pao-parcels` land use). */
const NO_COURSE: NonNullable<EstateFacts['golf']> = { value: { requirement: 'none' }, source: 'pao-parcels', asOf: PARCELS }

const FLAGSHIPS: EstateCommunity[] = [
  flagship({
    slug: 'steeplechase',
    name: 'Steeplechase',
    facts: {
      // The district privatized the roads so the association could gate them; the
      // association owns the guard booths and pays for security (OPPAGA review).
      gate: { value: 'guard', source: 'oppaga-snid', asOf: CHECKED },
      association: { value: { legalName: 'Steeplechase Property Owners Association, Inc.' }, source: 'pbg-snid', asOf: CHECKED },
      // City zoning map: all 324 lots RE, no PUD (plat Horseshoe Acres West Replat). Table 21
      // lists no stable in RE, and Sec. 78-159(d) prohibits unlisted uses.
      equestrian: { value: 'not-allowed', source: 'pbg-code-78-159', asOf: CHECKED },
      golf: NO_COURSE,
      lots: countyLots('steeplechase'),
      yearBuilt: countyYearBuilt('steeplechase'),
      waterUtility: SEACOAST,
      // Seacoast's service line inventory lists a line for 312 of 314 homes; the two
      // without are 2021 and 2024 builds, newer than the inventory.
      water: { value: 'public', source: 'sua-lcrr', asOf: SUA_INVENTORY },
      access: { value: 'Bounded by Northlake Boulevard, Bee Line Highway and North Haverhill Road', source: 'pbc-roads', asOf: CHECKED },
      cityHallDrive: drive(3.8, 11),
    },
  }),
  flagship({
    slug: 'horseshoe-acres',
    name: 'Horseshoe Acres',
    facts: {
      association: { value: { legalName: 'Horseshoe Acres Club, Inc.' }, source: 'pbg-hoa-list', asOf: CHECKED },
      // City zoning map: all 152 lots RE, no PUD. No stable in RE (Table 21; Sec. 78-159(d)).
      equestrian: { value: 'not-allowed', source: 'pbg-code-78-159', asOf: CHECKED },
      golf: NO_COURSE,
      lots: countyLots('horseshoe-acres'),
      yearBuilt: countyYearBuilt('horseshoe-acres'),
      waterUtility: SEACOAST,
      // A Seacoast service line for every one of the 150 homes.
      water: { value: 'public', source: 'sua-lcrr', asOf: SUA_INVENTORY },
      access: { value: 'Northlake Boulevard runs along its north edge', source: 'pbc-roads', asOf: CHECKED },
      cityHallDrive: drive(3.0, 7),
    },
  }),
  flagship({
    slug: 'bay-hill-estates',
    name: 'Bay Hill Estates',
    mailingCity: 'West Palm Beach',
    zip: '33412',
    facts: {
      // City list: guard gate at 9100 Bay Hill Drive, staffed 24/7. One gate on record;
      // the emergency gate on 120th Avenue North is only required for Pod 3 (Resolution 46, 2025).
      gate: { value: 'guard', source: 'pbg-hoa-list', asOf: CHECKED, entrance: '9100 Bay Hill Drive' },
      // Amended and restated articles, filed with the state February 22, 2002 (Sunbiz
      // N00511), Art. IV: every record owner of a lot subject to the declaration is a
      // member, and membership cannot be separated from the lot. Art. I names the former
      // names, Stonewal Property Owners Association and The Estates Property Owners
      // Association; the gate tract is still recorded to "Estates Prop Owners Assn Inc".
      // Ruling R27: the type shows in Bay Hill's own quick facts and hub cell; the hub
      // offers no association toggle until every association row has a sourced type.
      association: { value: { legalName: 'Bay Hill Estates Property Owners Association, Inc.', type: 'mandatory' }, source: 'sunbiz-bhe-poa', asOf: CHECKED },
      // The operator, PGA National Members Club, presents the course as set within the
      // community and opening late fall 2026 on the routing of the former Estates Course:
      // not open on the date checked. The course land's owner of record is HP Palm Beach
      // Investment LP (deed recorded 2025-01-27). Neither the operator nor the resort's
      // release says anything of homeowners, so no requirement.
      golf: {
        value: { course: 'Triple Stick Golf Club', operator: 'PGA National Members Club', status: 'under-construction' },
        source: 'triple-stick',
        asOf: CHECKED,
      },
      // No equestrian fact: the lots are RL-3 under the Bay Hill Estates PUD overlay
      // (Ordinances 14 and 15, 2019), whose approval governs uses, not Table 21 alone.
      // Table 21 lists a private stable only in AR and AE; no PUD approval read adds
      // stables, and Resolution 59, 2024 aligned the PUD's setbacks and fences to RL-3.
      // The pages put it as a question for the City and the declaration (ruling R11).
      // Lots: 297 homesites. Tract R of Plat 2 (10.42 acres) is a tract in the Pod 3
      // site plan, not a homesite (NOT_HOMESITES in scripts/build-estates-data.mjs).
      // 34 of the 43 lots with no recorded home are Pod 3 (PUD Plat 3A), held by one developer
      // and its principals since 2023; Resolution 46, 2025 re-laid them out as 34 homesites and
      // requires a new plat before any vertical building permit.
      lots: countyLots('bay-hill-estates', {
        vacantNote: '34 of them in a developer-held section approved in 2025 for 34 homesites, where a new plat is needed before any building permit',
      }),
      yearBuilt: countyYearBuilt('bay-hill-estates'),
      waterUtility: COUNTY_WATER,
      // County service lines end within 3 m of 248 of 254 homes (252 within 10 m); the
      // utility's own records, via the FDOH inventory, list all 254 on county water.
      water: { value: 'public', source: 'wud-laterals', asOf: CHECKED },
      // City Engineer's 2017 slide: 'Water and Fire Flow Only with Septic'. The 34 unbuilt
      // Pod 3 lots have a planned lift station and force main (Resolution 46, 2025): for
      // Pod 3 only, planned, not built; nothing in it serves the existing homes.
      sewer: { value: 'septic', source: 'pbg-annex-2017', asOf: ANNEX_2017 },
      access: { value: 'Touches Northlake Boulevard at its north end', source: 'pbc-roads', asOf: CHECKED },
      cityHallDrive: drive(10.6, 24),
    },
  }),
  flagship({
    slug: 'preserve-at-bay-hill-estates',
    name: 'The Preserve at Bay Hill Estates',
    mailingCity: 'West Palm Beach',
    zip: '33412',
    // No gate fact, no course tied to it by a primary source and no vacant lots. Homes
    // from 2008 on, on a median lot of 0.54 acre: newer-large-lot. No equestrian fact: the City and the County treat
    // it as Phase II of the Bay Hill Estates PUD (own plat, PB 110/16; own association),
    // whose approval governs uses.
    facts: {
      // Sunbiz N05000010242, filed 2005 as The Estates at Bayhill Homeowners Association,
      // Inc.; renamed January 18, 2008. Its common areas are recorded to it (2013-11-25).
      association: { value: { legalName: 'The Preserve at Bay Hill Estates Homeowners Association, Inc.' }, source: 'sunbiz-preserve-hoa', asOf: CHECKED },
      lots: countyLots('preserve-at-bay-hill-estates'),
      yearBuilt: countyYearBuilt('preserve-at-bay-hill-estates'),
      waterUtility: COUNTY_WATER,
      // The county utility's own service records (via the FDOH inventory) list all 194
      // homes on county water; 108 of them on county sewer too.
      water: { value: 'public', source: 'flwmi', asOf: CHECKED },
      // Aerial photos only: they show courts, not who owns them or who may use them
      // (findings P10 / H17), so the row says where it comes from and asks.
      amenities: { value: ['Tennis courts seen in 2026 aerial photos; ask who may use them'], source: 'pbc-aerial-2026', asOf: CHECKED },
      access: { value: 'Orange Boulevard is the nearest major road', source: 'pbc-roads', asOf: CHECKED },
      cityHallDrive: drive(10.7, 24),
    },
  }),
  flagship({
    slug: 'rustic-lakes',
    name: 'Rustic Lakes',
    mailingCity: 'West Palm Beach',
    zip: '33412',
    // No association fact: the association's legal name and status are unsettled.
    facts: {
      // City zoning map: AR (63 lots) and AE (5 on 81st Court North). Code Table 21 permits
      // a private stable in both (note 75: accessory to a home, 12 stalls or fewer).
      equestrian: { value: 'allowed', source: 'pbg-code-78-159', asOf: CHECKED },
      golf: NO_COURSE,
      // The lot set is inferred from legal descriptions (no recorded plat): "about".
      lots: countyLots('rustic-lakes', { approximate: true }),
      yearBuilt: countyYearBuilt('rustic-lakes'),
      waterUtility: COUNTY_WATER,
      // Health Department records show both private wells and county water (Known grades
      // only); the City's 2017 slide labels the area 'Water Wells with Septic'.
      water: { value: 'mixed', source: 'flwmi', asOf: CHECKED },
      sewer: { value: 'septic', source: 'pbg-annex-2017', asOf: ANNEX_2017 },
      access: { value: 'About 600 feet south of Northlake Boulevard', source: 'pbc-roads', asOf: CHECKED },
      cityHallDrive: drive(9.4, 19),
    },
  }),
]

export const ESTATES: EstateCommunity[] = [...FLAGSHIPS, ...CLUB_ROWS]

export function getEstate(slug: string): EstateCommunity | undefined {
  return ESTATES.find((c) => c.slug === slug)
}

/** The fact, if it may render: present, with a known source and a valid date. Otherwise undefined ("Ask us"). */
export function renderable<K extends keyof EstateFacts>(c: EstateCommunity, k: K): NonNullable<EstateFacts[K]> | undefined {
  const f = c.facts[k]
  if (!f) return undefined
  if (!Object.prototype.hasOwnProperty.call(SOURCES, f.source)) return undefined
  if (!DATE.test(f.asOf)) return undefined
  return f as NonNullable<EstateFacts[K]>
}
