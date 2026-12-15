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
//  * A lifestyle category is assigned only when the fact named in `because` is present.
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
// new `yearBuilt`, `waterUtility` and `cityHallDrive` facts.

import { CLUBS, REVIEWED, type MembershipGroup } from '../countryClubs.ts'
import { COUNTY_STATS } from './countyStats.ts'
import type { Lifestyle } from './hub.ts'
import { SOURCES, type SourceId } from './sources.ts'

export interface Sourced<T> {
  value: T
  source: SourceId
  asOf: string
}

export interface EstateFacts {
  gate?: Sourced<'guard' | 'gate' | 'none'>
  /** `type` is absent where the association of record is known but the governing documents were not read. */
  association?: Sourced<{ type?: 'mandatory' | 'voluntary' | 'none'; legalName?: string }>
  /** `requirement` is absent where a course is in the community but residents' membership terms are not published. */
  golf?: Sourced<{ requirement?: 'required' | 'optional' | 'none'; course?: string }>
  equestrian?: Sourced<'allowed' | 'restricted' | 'not-allowed'>
  customBuild?: Sourced<boolean>
  /**
   * County lot statistics. `typicalAcres` is the middle half (25th to 75th percentile).
   * `vacant` and `minAcres` are absent where the county's parcel set includes non-lot
   * tracts (The Bear's Club cottage tracts): the count and the smallest parcel may be a tract.
   */
  lots?: Sourced<{ typicalAcres: [number, number]; medianAcres: number; minAcres?: number; maxAcres: number; homes: number; vacant?: number }>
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
/** Date checked, for web sources and layers with no recorded edit date. */
const CHECKED = '2026-12-15'

const DATE = /^\d{4}-\d{2}-\d{2}$/

// ── County-derived helpers ───────────────────────────────────────────────────
function stats(slug: string) {
  const s = COUNTY_STATS[slug]
  if (!s) throw new Error(`estates facts: no county stats for ${slug}`)
  return s
}

function countyLots(slug: string, opts: { hideTracts?: boolean } = {}): NonNullable<EstateFacts['lots']> {
  const s = stats(slug)
  return {
    value: {
      typicalAcres: [s.acres.p25, s.acres.p75],
      medianAcres: s.acres.median,
      maxAcres: s.acres.max,
      homes: s.homes,
      ...(opts.hideTracts ? {} : { minAcres: s.acres.min, vacant: s.vacant }),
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

// ── Club rows ────────────────────────────────────────────────────────────────
const GOLF_REQUIREMENT: Record<MembershipGroup, 'required' | 'optional' | undefined> = {
  required: 'required',
  optional: 'optional',
  // Neither settles an owner's obligation: leave golf out so the hub shows "Ask us".
  invitation: undefined,
  ask: undefined,
}

/**
 * A club community's row. Name, membership and course come from CLUBS; this file
 * adds only county lot statistics, water and equestrian facts. Lifestyles are
 * derived from the facts present.
 */
export function clubRow(slug: string, extra: Pick<EstateFacts, 'lots' | 'water' | 'equestrian'>): EstateCommunity {
  const club = CLUBS.find((c) => c.slug === slug)
  if (!club) throw new Error(`estates facts: ${slug} is not in CLUBS`)
  const requirement = GOLF_REQUIREMENT[club.group]
  const facts: EstateFacts = {
    ...(requirement ? { golf: { value: { requirement, course: club.golf }, source: `club-${slug}`, asOf: REVIEWED.factsIso } } : {}),
    ...(extra.lots ? { lots: extra.lots } : {}),
    ...(extra.water ? { water: extra.water } : {}),
    ...(extra.equestrian ? { equestrian: extra.equestrian } : {}),
  }
  const lifestyles: EstateCommunity['lifestyles'] = []
  if (facts.golf && facts.lots && facts.lots.value.medianAcres >= 0.5) lifestyles.push({ key: 'large-lot-golf', because: 'golf' })
  if (facts.equestrian && facts.equestrian.value !== 'not-allowed') lifestyles.push({ key: 'equestrian', because: 'equestrian' })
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
  // minimum acreage (possibly a tract, not a lot) are never exposed.
  'bears-club': { lots: countyLots('bears-club', { hideTracts: true }) },
}

const CLUB_ROWS = Object.entries(CLUB_CANDIDATES)
  .filter(([slug]) => stats(slug).acres.median >= 0.5)
  .map(([slug, extra]) => clubRow(slug, extra))

// ── Flagships ────────────────────────────────────────────────────────────────
const FLAGSHIPS: EstateCommunity[] = [
  {
    slug: 'steeplechase',
    name: 'Steeplechase',
    kind: 'flagship',
    batch: 1,
    href: '/communities/steeplechase',
    jurisdiction: countyJurisdiction('steeplechase'),
    lifestyles: [
      { key: 'gated-estate', because: 'gate' },
      { key: 'established-acreage', because: 'yearBuilt' },
      { key: 'land-custom', because: 'lots' },
    ],
    facts: {
      // The district privatized the roads so the association could gate them; the
      // association owns the guard booths and pays for security (OPPAGA review).
      gate: { value: 'guard', source: 'oppaga-snid', asOf: CHECKED },
      association: { value: { legalName: 'Steeplechase Property Owners Association, Inc.' }, source: 'pbg-snid', asOf: CHECKED },
      lots: countyLots('steeplechase'),
      yearBuilt: countyYearBuilt('steeplechase'),
      waterUtility: SEACOAST,
      access: { value: 'Bounded by Northlake Boulevard, Bee Line Highway and North Haverhill Road', source: 'pbc-roads', asOf: CHECKED },
      cityHallDrive: drive(3.8, 11),
    },
  },
  {
    slug: 'horseshoe-acres',
    name: 'Horseshoe Acres',
    kind: 'flagship',
    batch: 1,
    href: '/communities/horseshoe-acres',
    jurisdiction: countyJurisdiction('horseshoe-acres'),
    lifestyles: [{ key: 'established-acreage', because: 'yearBuilt' }],
    facts: {
      association: { value: { legalName: 'Horseshoe Acres Club, Inc.' }, source: 'pbg-hoa-list', asOf: CHECKED },
      lots: countyLots('horseshoe-acres'),
      yearBuilt: countyYearBuilt('horseshoe-acres'),
      waterUtility: SEACOAST,
      access: { value: 'Northlake Boulevard runs along its north edge', source: 'pbc-roads', asOf: CHECKED },
      cityHallDrive: drive(3.0, 7),
    },
  },
  {
    slug: 'bay-hill-estates',
    name: 'Bay Hill Estates',
    kind: 'flagship',
    batch: 1,
    href: '/communities/bay-hill-estates',
    jurisdiction: countyJurisdiction('bay-hill-estates'),
    mailingCity: 'West Palm Beach',
    zip: '33412',
    lifestyles: [
      { key: 'gated-estate', because: 'gate' },
      { key: 'large-lot-golf', because: 'golf' },
      { key: 'land-custom', because: 'lots' },
    ],
    facts: {
      // City list: guard gate at 9100 Bay Hill Drive, staffed 24/7.
      gate: { value: 'guard', source: 'pbg-hoa-list', asOf: CHECKED },
      association: { value: { legalName: 'Bay Hill Estates Property Owners Association, Inc.' }, source: 'pao-parcels', asOf: PARCELS },
      // The operator presents the course as set within the community. Residents'
      // membership rights or obligations are not published, so no requirement.
      golf: { value: { course: 'Triple Stick Golf Club' }, source: 'triple-stick', asOf: CHECKED },
      lots: countyLots('bay-hill-estates'),
      yearBuilt: countyYearBuilt('bay-hill-estates'),
      waterUtility: COUNTY_WATER,
      access: { value: 'Touches Northlake Boulevard at its north end', source: 'pbc-roads', asOf: CHECKED },
      cityHallDrive: drive(10.6, 24),
    },
  },
  {
    slug: 'preserve-at-bay-hill-estates',
    name: 'The Preserve at Bay Hill Estates',
    kind: 'flagship',
    batch: 1,
    href: '/communities/preserve-at-bay-hill-estates',
    jurisdiction: countyJurisdiction('preserve-at-bay-hill-estates'),
    mailingCity: 'West Palm Beach',
    zip: '33412',
    // No gate, golf or vacant-lot fact, and homes from 2008 on: no category applies yet.
    lifestyles: [],
    facts: {
      association: { value: { legalName: 'Preserve at Bay Hill Estates HOA, Inc.' }, source: 'pao-parcels', asOf: PARCELS },
      lots: countyLots('preserve-at-bay-hill-estates'),
      yearBuilt: countyYearBuilt('preserve-at-bay-hill-estates'),
      waterUtility: COUNTY_WATER,
      amenities: { value: ['Tennis courts'], source: 'pbc-aerial-2026', asOf: CHECKED },
      access: { value: 'Orange Boulevard is the nearest major road', source: 'pbc-roads', asOf: CHECKED },
      cityHallDrive: drive(10.7, 24),
    },
  },
  {
    slug: 'rustic-lakes',
    name: 'Rustic Lakes',
    kind: 'flagship',
    batch: 1,
    href: '/communities/rustic-lakes',
    jurisdiction: countyJurisdiction('rustic-lakes'),
    mailingCity: 'West Palm Beach',
    zip: '33412',
    lifestyles: [
      { key: 'rural-acreage', because: 'lots' },
      { key: 'land-custom', because: 'lots' },
    ],
    // No association fact: the association's legal name and status are unsettled.
    facts: {
      lots: countyLots('rustic-lakes'),
      yearBuilt: countyYearBuilt('rustic-lakes'),
      waterUtility: COUNTY_WATER,
      access: { value: 'About 600 feet south of Northlake Boulevard', source: 'pbc-roads', asOf: CHECKED },
      cityHallDrive: drive(9.4, 19),
    },
  },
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
