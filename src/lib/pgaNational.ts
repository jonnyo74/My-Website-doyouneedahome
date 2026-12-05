// PGA National: the hub guide and the neighborhood guides.
//
// HOW THIS IS BUILT
//  * Counts, streets, lot and home sizes, years built, golf and lake adjacency
//    and 24-month sale figures are never typed here. They are read from
//    lib/pgaNationalMap (county parcels and Property Appraiser records, built by
//    scripts/build-pga-national-data.py) and formatted into sentences below.
//  * Everything else (gates, associations, the club, the courses, history) is
//    hand-written from the sources in SOURCES, recorded in
//    docs/pga-national-research-2026-12-05.md.
//  * No fee, dues or assessment amount appears anywhere in this file. The club
//    does not publish its prices and association budgets change every year, so
//    the pages explain the structure and send the reader to the inquiry form.
//  * To add a neighborhood page: set `guide` to True for it in
//    scripts/build-pga-national-data.py (and give it a "-pga-national" key),
//    rebuild the data, add a GUIDE_COPY entry here and a community entry in
//    lib/communities.ts. The map, directory, comparison table, listings feed,
//    related links and sitemap follow from those.

import {
  BOUNDARY_ACRES,
  DATA_DATE,
  GUIDES,
  NEIGHBORHOODS,
  SALES_WINDOW,
  TOTAL_HOMES,
  getNeighborhood,
  type PgaNeighborhood,
} from './pgaNationalMap.ts'
import { bandsFrom, searchUrl, type PriceBand, type SearchLocation } from './pgaNationalListings.ts'

export const HUB_SLUG = 'pga-national'
export const HUB_PATH = `/communities/${HUB_SLUG}`
export const HUB_NAME = 'PGA National'

const longDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

export const REVIEWED = {
  /** When the club, association and government sources were last read. */
  facts: 'December 5, 2026',
  factsIso: '2026-12-05',
  /** When the county parcel and Property Appraiser records were read. */
  records: longDate(DATA_DATE),
  recordsIso: DATA_DATE,
  salesFrom: longDate(SALES_WINDOW.from),
  salesTo: longDate(SALES_WINDOW.to),
}

// ── Photography ─────────────────────────────────────────────────────────────
// One registry, so replacing a hero is a one-line change. `authentic` photos
// were taken at PGA National. The rest are licensed stock golf photos and are
// captioned as illustrative wherever they appear; none of them shows PGA
// National, its courses or any home in it.

export interface Hero {
  src: string
  /** 1200x630 crop for link previews. */
  og: string
  alt: string
  /** Printed on the hero. */
  caption: string
  authentic: boolean
}

export const HEROES = {
  bearTrap: {
    src: '/images/pga-national/pga-national-001.jpg',
    og: '/images/pga-national/pga-national-bear-trap-og.jpg',
    alt: 'The bronze bear and marker stone at the start of the Bear Trap on The Champion course at PGA National',
    caption: 'The Bear Trap marker on The Champion course, PGA National. Photo by John Oliver.',
    authentic: true,
  },
  fairwaySunset: {
    src: '/images/ballen-isles/golf-fairway-sunset-stock.jpg',
    og: '/images/ballen-isles/golf-fairway-sunset-stock-og.jpg',
    alt: 'A golf fairway at sunset. Illustrative stock photo, not PGA National',
    caption: 'Illustrative stock photo of a golf fairway. Not PGA National. Photo: Derick McKinney / Unsplash.',
    authentic: false,
  },
  flagPond: {
    src: '/images/frenchmans-creek/golf-flag-pond-stock.jpg',
    og: '/images/frenchmans-creek/golf-flag-pond-stock-og.jpg',
    alt: 'A flag on a golf green beside a pond in Florida. Illustrative stock photo, not PGA National',
    caption: 'Illustrative stock photo of a Florida golf green. Not PGA National. Photo: Brandon Williams / Unsplash.',
    authentic: false,
  },
  oaks: {
    src: '/images/loxahatchee-club/golf-course-oaks-stock.jpg',
    og: '/images/loxahatchee-club/golf-course-oaks-stock-og.jpg',
    alt: 'A golf green framed by trees in South Florida. Illustrative stock photo, not PGA National',
    caption: 'Illustrative stock photo of a South Florida golf course. Not PGA National. Photo: Tom Schaeffer / Unsplash.',
    authentic: false,
  },
} satisfies Record<string, Hero>

export type HeroKey = keyof typeof HEROES

// ── Sources ─────────────────────────────────────────────────────────────────

export const SOURCES = {
  poa: 'https://pga-poa.com/',
  poaCommunities: 'https://pga-poa.com/communities/',
  poaParks: 'https://pga-poa.com/pga-parks/',
  poaManagers: 'https://www.pga-poa.com/documents/management-compamies-11-27-2025.pdf',
  poaBudget: 'http://pga-poa.com/documents/BUDGET%202025-26%20FINAL.pdf',
  poaLease: 'https://pga-poa.com/documents/2026-lease-application-fillable.pdf',
  poaGates: 'http://pga-poa.com/documents/gate_access.pdf',
  cityHoaList: 'https://pbgfl.gov/DocumentCenter/View/12573/Homeowners-and-Property-Owners-Associations',
  resortCourses: 'https://pgaresort.com/golf/courses',
  resortMembership: 'https://pgaresort.com/membership/overview',
  resortSpa: 'https://pgaresort.com/spa',
  resortRacquets: 'https://pgaresort.com/activities/racquet-sports',
  resortPool: 'https://pgaresort.com/activities/resort-pool',
  resortDining: 'https://pgaresort.com/dining',
  resortTournament: 'https://pgaresort.com/golf/honda-classic',
  hendersonPark: 'https://hendersonpark.com/?p=2621',
  tripleStick: 'https://www.firstcallgolf.com/industry-news/release/2026-09-16/pga-national-resort-announces-transformative-members-only-golf-experience',
  nicklaus: 'https://nicklausdesign.com/course/pgachampion/',
  schools: 'https://www.palmbeachschools.org/studentsparents/student-registration/student-enrollment-and-demographics',
  countyParcels: 'https://gis.pbcgov.org/arcgis/rest/services/Parcels/PARCEL_INFO/MapServer/4',
  propertyAppraiser: 'https://pbcpao.gov/',
}

// ── Formatting helpers (shared with the page components) ────────────────────

export const money = (n: number | null | undefined): string => (n == null ? 'not available' : `$${Math.round(n).toLocaleString('en-US')}`)
export const moneyShort = (n: number | null | undefined): string => {
  if (n == null) return 'n/a'
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2).replace(/0$/, '').replace(/\.0$/, '')}M`
  return `$${Math.round(n / 1000)}K`
}
const num = (n: number) => n.toLocaleString('en-US')
const list = (items: string[]): string =>
  items.length <= 1 ? items.join('') : items.length === 2 ? items.join(' and ') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`

export const yearsBuilt = (n: PgaNeighborhood): string => {
  const y = n.yearBuilt
  if (!y) return 'not available'
  return y.p10 === y.p90 ? `${y.p10}` : `${y.p10} to ${y.p90}`
}
export const homeSize = (n: PgaNeighborhood): string =>
  n.livingArea ? `${num(n.livingArea.p10)} to ${num(n.livingArea.p90)} sq ft (median ${num(n.livingArea.median)})` : 'not available'
export const lotSize = (n: PgaNeighborhood): string =>
  n.lotAcres ? `${n.lotAcres.p10.toFixed(2)} to ${n.lotAcres.p90.toFixed(2)} acre (median ${n.lotAcres.median.toFixed(2)})` : 'Condominium: no individual lot'
export const saleRange = (n: PgaNeighborhood): string =>
  n.sales.n === 0 ? 'No recorded sales in the period' : n.sales.n === 1 ? `${moneyShort(n.sales.median)} (one sale)` : `${moneyShort(n.sales.min)} to ${moneyShort(n.sales.max)}`
const share = (part: number | null, whole: number): string => {
  if (part == null) return 'not measured'
  if (part === 0) return 'none'
  if (part === whole) return `all ${whole}`
  return `${part} of ${whole}`
}
export const golfExposure = (n: PgaNeighborhood): string => `${share(n.onGolf, n.homes)} lots touch a golf course`
export const waterExposure = (n: PgaNeighborhood): string => `${share(n.onWater, n.homes)} touch a lake or canal`

/** Fewer than this many sales and the page says the figures describe those homes, not the neighborhood. */
export const SMALL_SAMPLE = 8

// ── Neighborhood guides ─────────────────────────────────────────────────────

export interface GuideCopy {
  /** H1. */
  heading: string
  tagline: string
  metaTitle: string
  metaDescription: string
  /** How the PGA Property Owners Association and the City list name it. */
  association: string
  /** Management company on the POA's list dated November 25, 2025. */
  manager: string
  hero: HeroKey
  /** CSS object-position for the hero, so two pages sharing a photo crop it differently. */
  heroPosition: string
  /** One line for the comparison table and cards. */
  distinguishing: string
  /** Gate and access, as far as a primary source goes. */
  gate: string
  /** Short form of `gate` for tables. */
  gateShort: string
  /** Two or three paragraphs of hand-written overview. County figures are added by the page. */
  story: string[]
  /** What the POA or another primary source says about golf here. */
  golfNote: string
  /** Where it sits. */
  location: string[]
  /** Neighborhood-specific questions, added to the ones built from county data. */
  faqs: { q: string; a: string }[]
  /** Keys of the neighborhoods a buyer here usually also looks at. Guides only. */
  related: string[]
  /** Price cut points for the filters, set from this neighborhood's recorded sales. */
  priceCuts: number[]
  /**
   * MLS names seen on this neighborhood's own listings (matched by address,
   * December 2026), used only for the "open in the full search" link. The
   * on-page feed does not depend on them.
   */
  mlsNames: { community?: string; subdivision?: string }[]
  /** What we looked for and could not confirm from a primary source. */
  notVerified: string[]
}

const PBG = { city: 'Palm Beach Gardens', state: 'FL' }
const POA_GATES =
  'It has no gate of its own. It sits behind the PGA Property Owners Association guardhouses, where the POA says guests are registered between 9 pm and 6 am.'
const EAGLETON_GATE =
  'It is inside the Eagleton gate, which the POA lists among the gates where guests are registered 24 hours a day. The Championship Property Owners Association looks after the gatehouse, roads, landscaping and lighting shared by the Eagleton neighborhoods.'
const NO_DUES = 'Association dues, any capital contribution and the HOA’s own rental and pet rules: we do not publish these because we could not confirm current figures from the association itself.'
const NO_BUILDER = 'The original builder or builders.'

export const GUIDE_COPY: Record<string, GuideCopy> = {
  'preston-estates-pga-national': {
    heading: 'Preston Estates at PGA National Homes for Sale',
    tagline: 'Custom homes on some of the largest lots in PGA National, behind their own 24-hour gate.',
    metaTitle: 'Preston Estates at PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Preston at PGA National: live listings matched by address, lot and home sizes from county records, 24-month sales, the Preston gate and a neighborhood map.',
    association: 'Preston Homeowners Association, Inc.',
    manager: 'Lang Management',
    hero: 'oaks',
    heroPosition: '50% 55%',
    distinguishing: 'Largest lots of the ten, own 24-hour gate',
    gate: 'Preston has its own gatehouse. The POA lists the Preston gate among those where guests are registered 24 hours a day.',
    gateShort: 'Own gate, guests registered 24 hours (POA)',
    story: [
      'Preston sits at the southern end of PGA National, reached from Ryder Cup Boulevard. The association’s legal name is Preston Homeowners Association; the PGA Property Owners Association also calls the neighborhood Preston Estate Homes and Preston Estates, which is the name most buyers search for. All three mean the same streets.',
      'The POA describes it as gated custom estate homes on oversized lots with fairway and lake views. County records agree on the lots: the median here is the largest of the ten neighborhoods in this guide. Preston Courts, a separate association of 25 zero-lot-line homes, sits inside the same gate and is not counted in the figures on this page.',
    ],
    golfNote: 'The POA describes fairway and lake views. It does not say which course, and we have not confirmed that from a primary source.',
    location: [
      'Southern end of PGA National, off Ryder Cup Boulevard',
      'The Northlake Boulevard entrance at Ryder Cup Boulevard is the nearest way in and out',
      'Preston Courts shares the gate',
    ],
    faqs: [
      {
        q: 'Is it Preston or Preston Estates?',
        a: 'Both are in use. The homeowners association is registered as Preston Homeowners Association, Inc., and MLS listings usually say “Preston at PGA National” or “PGA Resort Community of Preston”. The PGA Property Owners Association also writes Preston Estate Homes and Preston Estates. They all describe the same gated neighborhood. Preston Courts is a different association inside the same gate.',
      },
    ],
    related: ['marlwood-estates-pga-national', 'grand-cay-pga-national', 'the-island-pga-national', 'burwick-pga-national'],
    priceCuts: [1_250_000, 1_750_000, 2_250_000],
    mlsNames: [{ subdivision: 'Preston At Pga National' }, { subdivision: 'Pga Resort Community Of Preston' }, { subdivision: 'Pga Resort Community Of Preston Golfview' }, { subdivision: 'Pga Resort Community Of Preston Lakes 2' }],
    notVerified: [NO_DUES, NO_BUILDER, 'Which golf course the Preston fairway lots face.'],
  },
  'grand-cay-pga-national': {
    heading: 'Grand Cay at PGA National Homes for Sale',
    tagline: 'A single street of 1990s estate homes on the lakes beside The Champion course.',
    metaTitle: 'Grand Cay at PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Grand Cay at PGA National: one gated street of estate homes by The Champion course. Live listings by address, county lot and home sizes and 24-month sales.',
    association: 'Grand Cay Homeowners Association, Inc.',
    manager: 'Reef Property Management',
    hero: 'flagPond',
    heroPosition: '60% 60%',
    distinguishing: 'One street; lake or Champion course views (POA)',
    gate: `The POA describes Grand Cay as gated estate homes in Eagleton. ${EAGLETON_GATE} Whether Grand Cay has a second gate of its own is something we have not confirmed.`,
    gateShort: 'Inside the Eagleton gate, guests registered 24 hours (POA)',
    story: [
      'Grand Cay is one street, Grand Cay Drive, inside the Eagleton section of PGA National. The POA counts 42 homes and describes them as gated estate homes of roughly 2,800 to 5,000 square feet with lake or Champion course views. The county record shows 41 residential parcels, all built in the second half of the 1990s, which makes Grand Cay one of the newest single-family neighborhoods in the community.',
      'The lots are smaller than in Preston or Marlwood Estates, and the homes are larger than the lots suggest: the median home here has more living area than in any other neighborhood in this guide. With so few homes, very few sell in a year, so any price figure for Grand Cay rests on a handful of sales.',
    ],
    golfNote: 'The POA says homes have lake or Champion course views. The Champion is the course that hosts the Cognizant Classic in The Palm Beaches.',
    location: [
      'Inside the Eagleton gate, in the middle of PGA National',
      'One street: Grand Cay Drive',
      'Beside Eagleton Cove; the resort and clubhouse are to the northeast',
    ],
    faqs: [
      {
        q: 'How often does a Grand Cay home come up for sale?',
        a: 'Rarely. There are 41 homes on one street, and the county recorded only a few sales in the last 24 months. If you want Grand Cay specifically, ask us to watch it for you: we match new listings to the street by address, so a home entered under a generic “PGA National” name is not missed.',
      },
    ],
    related: ['eagleton-cove-pga-national', 'preston-estates-pga-national', 'the-island-pga-national', 'eagleton-estates-pga-national'],
    priceCuts: [1_500_000, 2_000_000],
    mlsNames: [{ subdivision: 'Grand Cay' }],
    notVerified: [NO_DUES, NO_BUILDER, 'Whether Grand Cay has its own gate in addition to the Eagleton gate.', 'The POA counts 42 homes; the county record shows 41 residential parcels.'],
  },
  'marlwood-estates-pga-national': {
    heading: 'Marlwood Estates at PGA National Homes for Sale',
    tagline: 'The largest of PGA National’s original custom-home neighborhoods, wrapped around The Match course.',
    metaTitle: 'Marlwood Estates at PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Marlwood Estates at PGA National: live listings matched by address, county lot and home sizes, 24-month sales, The Match course and a neighborhood map.',
    association: 'Marlwood Homeowners Association, Inc.',
    manager: 'Lang Management',
    hero: 'fairwaySunset',
    heroPosition: '30% 50%',
    distinguishing: 'Most homes of the ten; The Match course, lakes and gardens (POA)',
    gate: `Marlwood Estates is one of the four original single-family communities the POA names (with Burwick, Glengary and Thurston). ${POA_GATES}`,
    gateShort: 'No own gate; POA guardhouses',
    story: [
      'Marlwood Estates fills the northwest corner of PGA National along Ryder Cup Boulevard. The POA describes it as custom estate homes of about 2,400 to 4,700 square feet set on The Match course, lakes and gardens. It is recorded as three plats (PGA Resort Community plats 4, 5 and 6), which is why MLS listings for the same neighborhood appear under several different names.',
      'It is the largest neighborhood in this guide by a wide margin, so it has the most homes for sale in a typical month and the deepest record of recent sales to price against. Most homes date from the 1980s; many have been rebuilt inside since, and condition explains much of the spread between the lowest and highest sale.',
      'Marlwood Park, one of the three POA parks, is on the west side of Ryder Cup Boulevard beside the Townhomes of Marlwood, with a playground, a half basketball court and a gazebo by a preserve.',
    ],
    golfNote: 'The POA places Marlwood Estates on The Match course, the 2021 Andy Staples redesign of the former Squire course.',
    location: [
      'Northwest corner of PGA National, along Ryder Cup Boulevard',
      'The PGA Boulevard entrance at Ryder Cup Boulevard is the nearest way in and out',
      'Marlwood Park is across Ryder Cup Boulevard, next to the Townhomes of Marlwood',
    ],
    faqs: [
      {
        q: 'Are Marlwood Estates and the Townhomes of Marlwood the same place?',
        a: 'No. Marlwood Estates is the single-family neighborhood on this page, run by Marlwood Homeowners Association, Inc. The Townhomes of Marlwood is a separate townhome association beside Marlwood Park. Both are inside PGA National and both pay the master association, but they have different rules, budgets and prices.',
      },
    ],
    related: ['burwick-pga-national', 'preston-estates-pga-national', 'thurston-estates-pga-national', 'the-island-pga-national'],
    priceCuts: [1_000_000, 1_250_000, 1_750_000],
    mlsNames: [
      { subdivision: 'Marlwood Estates At Pga National' }, { subdivision: 'Marlwood Estates' }, { community: 'Marlwood Estates' },
      { subdivision: 'Pga Resort Community 4' }, { subdivision: 'Pga Resort Community 5' }, { subdivision: 'Pga Resort Community 6' },
    ],
    notVerified: [NO_DUES, NO_BUILDER, 'Where the POA guardhouse serving Marlwood Estates stands.'],
  },
  'the-island-pga-national': {
    heading: 'The Island at PGA National Homes for Sale',
    tagline: 'Estate homes on three streets, ringed by a preserve and entered through a manned gate of their own.',
    metaTitle: 'The Island at PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'The Island at PGA National: a privately gated enclave surrounded by preserve. Live listings matched by address, county home and lot sizes and 24-month sales.',
    association: 'The Islands Property Owners Association Inc',
    manager: 'FirstService Residential',
    hero: 'oaks',
    heroPosition: '50% 30%',
    distinguishing: 'Own manned gate; ringed by preserve, no golf frontage',
    gate: 'The Island has its own manned gate, according to the POA. We have not confirmed the hours it is staffed.',
    gateShort: 'Own manned gate (POA); hours not confirmed',
    story: [
      'The Island is on the west side of PGA National. The POA describes it as private, manned-gated estate homes of about 2,600 to 4,600 square feet with lake or preserve views, surrounded by a wilderness preserve. The City’s association list gives the legal name as The Islands Property Owners Association.',
      'The setting is what sets it apart. In the county record no lot here touches a golf course parcel: the homes back to preserve and water instead. A buyer who wants PGA National’s location and club access without living on a fairway usually ends up comparing The Island with the interior streets of Preston.',
      'Recent sales here have fallen in a narrower range than in the older custom-home neighborhoods, which fits a neighborhood built over a short period to a consistent standard.',
    ],
    golfNote: 'None of the lots touches a golf course parcel in the county record. The POA describes lake or preserve views.',
    location: [
      'West side of PGA National, off Ryder Cup Boulevard',
      'Three streets: Cayman Place, Windward Isle and Martinique Cove',
      'Surrounded by preserve, per the POA',
    ],
    faqs: [
      {
        q: 'Is The Island on a golf course?',
        a: 'No. County parcel records show no lot in The Island touching a golf course parcel. The PGA Property Owners Association describes the homes as having lake or preserve views and the neighborhood as surrounded by a wilderness preserve. Owners can still apply for club membership like any other PGA National resident.',
      },
    ],
    related: ['preston-estates-pga-national', 'grand-cay-pga-national', 'marlwood-estates-pga-national', 'burwick-pga-national'],
    priceCuts: [1_250_000, 1_500_000],
    mlsNames: [{ subdivision: 'Island' }, { subdivision: 'The Island' }, { community: 'The Island' }],
    notVerified: [NO_DUES, NO_BUILDER, 'The hours The Island’s gate is staffed.', 'How many lots have open-water views: the county waterbody layer shows only two lots touching mapped water, and the POA describes lake or preserve views.'],
  },
  'thurston-estates-pga-national': {
    heading: 'Thurston Estates at PGA National Homes for Sale',
    tagline: 'One of the first neighborhoods built at PGA National, on the lakes and The Fazio course near the resort.',
    metaTitle: 'Thurston Estates at PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Thurston at PGA National: custom homes on The Fazio course near the resort. Live listings matched by address, county lot and home sizes and 24-month sales.',
    association: 'Thurston Homeowners Association, Inc.',
    manager: 'Reef Property Management',
    hero: 'flagPond',
    heroPosition: '40% 40%',
    distinguishing: 'Closest of the ten to the resort; lakes and The Fazio course (POA)',
    gate: `Thurston is one of the four original single-family communities the POA names (with Marlwood, Burwick and Glengary). ${POA_GATES}`,
    gateShort: 'No own gate; POA guardhouses',
    story: [
      'Thurston is at the north end of PGA National, between PGA Boulevard and the resort. The association is registered as Thurston Homeowners Association; the POA also writes Thurston Estates, and the county records the neighborhood as PGA Resort Community Plat 1, the first plat in the community. The POA describes custom estate homes on lakes and The Fazio course.',
      'Its age shows in the record: the earliest homes date from 1980, the year the first course opened. For a buyer that means mature trees and established streets, and it also means roof, plumbing, electrical and window updates are the first things to check on any home that has not been renovated.',
      'Of the ten neighborhoods in this guide, Thurston is the closest to the resort, the clubhouse and the Avenue of the Champions entrance on PGA Boulevard.',
    ],
    golfNote: 'The POA places Thurston on The Fazio course, which opened in 1980 as The Haig and reopened in 2012 after a Tom Fazio II renovation.',
    location: [
      'North end of PGA National, just inside PGA Boulevard',
      'Nearest of the ten to the resort and to the Avenue of the Champions entrance',
      'Villas of Burwick and Thurston, a separate townhome association, is alongside',
    ],
    faqs: [
      {
        q: 'Is it Thurston or Thurston Estates?',
        a: 'The homeowners association is registered as Thurston Homeowners Association, Inc. The PGA Property Owners Association also calls it Thurston Estates, and MLS listings use both, along with “PGA Resort Community 1”, the name of its recorded plat. The Villas of Burwick and Thurston is a different association of townhomes.',
      },
    ],
    related: ['burwick-pga-national', 'glengary-pga-national', 'marlwood-estates-pga-national', 'eagleton-estates-pga-national'],
    priceCuts: [900_000, 1_100_000, 1_400_000],
    mlsNames: [{ subdivision: 'Thurston At Pga National' }, { community: 'Pga Resort - Thurston' }, { subdivision: 'Pga Resort Community 1' }],
    notVerified: [
      NO_DUES,
      NO_BUILDER,
      'The exact line between Thurston and Burwick on the ground. This page counts every home in recorded Plat 1 as Thurston, including Berwick Road; the associations’ own maps were not available to us.',
    ],
  },
  'burwick-pga-national': {
    heading: 'Burwick at PGA National Homes for Sale',
    tagline: 'Custom homes on quarter- to half-acre lots at the north end of PGA National.',
    metaTitle: 'Burwick at PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Burwick at PGA National: custom homes on larger lots. Live listings matched by address, lot and home sizes from county records, 24-month sales and a map.',
    association: 'Burwick Homeowners Association, Inc.',
    manager: 'Lang Management',
    hero: 'fairwaySunset',
    heroPosition: '70% 50%',
    distinguishing: 'Custom homes on quarter- to half-acre lots (POA); newest rebuilds of the ten',
    gate: `Burwick is one of the four original single-family communities the POA names (with Marlwood, Glengary and Thurston). ${POA_GATES}`,
    gateShort: 'No own gate; POA guardhouses',
    story: [
      'Burwick is on the north side of PGA National, west of Thurston. The POA describes it as custom single-family homes on quarter- to half-acre lots. The county records it as PGA Resort Community Plat 3, and that plat name is how many Burwick homes are entered in the MLS, alongside “Burwick at PGA National” and a few misspellings. It is the reason a name search for Burwick misses homes.',
      'Most homes were built in the 1980s and early 1990s, but Burwick also has the most recent construction of the ten neighborhoods: the county shows a home completed in 2022. A custom-home street like this has no standard floor plan, so two neighbors can differ by a thousand square feet and several hundred thousand dollars.',
      'Burwick Park, a POA park with a playground and gazebo, is at Tournament Boulevard and Medalist.',
    ],
    golfNote: 'More than half the lots touch a golf course parcel in the county record. The POA does not name the course, and we have not confirmed it from a primary source.',
    location: [
      'North side of PGA National, between Marlwood Estates and Thurston',
      'The PGA Boulevard entrances are the nearest way in and out',
      'Burwick Park is at Tournament Boulevard and Medalist',
    ],
    faqs: [
      {
        q: 'Why do Burwick homes show up under different names in a home search?',
        a: 'Because listing agents enter the subdivision by hand. Burwick homes we matched by address were filed as “PGA Resort Community 3” (the recorded plat), “Burwick at PGA National”, “Burwick Estates”, plain “PGA National” and at least two misspellings. A search on one name misses the rest. The listings on this page are matched to Burwick’s county addresses instead, so they do not depend on the name.',
      },
    ],
    related: ['thurston-estates-pga-national', 'marlwood-estates-pga-national', 'glengary-pga-national', 'preston-estates-pga-national'],
    priceCuts: [1_000_000, 1_250_000, 1_750_000],
    mlsNames: [{ subdivision: 'Pga Resort Community 3' }, { subdivision: 'Burwick At Pga National' }, { community: 'Burwick @ Pga National' }],
    notVerified: [NO_DUES, NO_BUILDER, 'Which golf course the Burwick fairway lots face.', 'A brokerage count of 96 homes circulates; the county record shows 137 residential parcels in recorded Plat 3, which is the figure used here.'],
  },
  'glengary-pga-national': {
    heading: 'Glengary at PGA National Homes for Sale',
    tagline: 'An original custom-home neighborhood on the east side, with the most attainable prices of the four.',
    metaTitle: 'Glengary at PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Glengary at PGA National: original custom homes on the east side. Live listings matched by address, county lot and home sizes, 24-month sales and a map.',
    association: 'Glengary Homeowners Association, Inc.',
    manager: 'FirstService Residential',
    hero: 'oaks',
    heroPosition: '30% 70%',
    distinguishing: 'East side near Fairway Drive; smallest homes and lots of the four originals',
    gate: `Glengary is one of the four original single-family communities the POA names (with Marlwood, Burwick and Thurston). ${POA_GATES}`,
    gateShort: 'No own gate; POA guardhouses',
    story: [
      'Glengary is on the east side of PGA National, near Fairway Drive and the Turnpike side of the community. The POA lists it as a custom single-family estate neighborhood. It is recorded as PGA Resort Community Plat 2, and like Thurston its first homes date from 1980.',
      'Homes and lots here run smaller than in Marlwood Estates, Burwick or Thurston, and recent sale prices have been lower to match. That makes Glengary the usual starting point for a buyer who wants a detached custom home in PGA National rather than a patio home or a townhome. As with every neighborhood of this age, the spread between an original home and a fully renovated one is wide.',
      'The Villas of Glengary, a separate association of 48 townhomes, is next door and is not counted here.',
    ],
    golfNote: 'About three in ten lots touch a golf course parcel in the county record. The POA does not name the course, and we have not confirmed it from a primary source.',
    location: [
      'East side of PGA National, near Fairway Drive',
      'The Fairway Drive entrance on PGA Boulevard is the nearest way in and out',
      'Villas of Glengary, a separate townhome association, is alongside',
    ],
    faqs: [
      {
        q: 'How is Glengary different from the Villas of Glengary?',
        a: 'Glengary is the single-family neighborhood on this page, run by Glengary Homeowners Association, Inc. The Villas of Glengary is a separate association of 48 townhomes next to it. They share a name and a location, not a budget or a set of rules.',
      },
    ],
    related: ['thurston-estates-pga-national', 'burwick-pga-national', 'eagleton-estates-pga-national', 'eagleton-cove-pga-national'],
    priceCuts: [800_000, 1_000_000, 1_300_000],
    mlsNames: [{ subdivision: 'Pga Resort Community 2' }, { community: 'Glengary At Pga National' }, { subdivision: 'Glengary At Pga National' }],
    notVerified: [NO_DUES, NO_BUILDER, 'Which golf course the Glengary fairway lots face.'],
  },
  'eagleton-estates-pga-national': {
    heading: 'Eagleton Estates at PGA National Homes for Sale',
    tagline: 'Two streets of single-family homes inside the Eagleton gate, built in four years around 1990.',
    metaTitle: 'Eagleton Estates at PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Eagleton Estates at PGA National: 58 homes inside the Eagleton gate. Live listings matched by address, county home and lot sizes, 24-month sales and a map.',
    association: 'Eagleton Estates Homeowners Association, Inc.',
    manager: 'Reef Property Management',
    hero: 'flagPond',
    heroPosition: '70% 70%',
    distinguishing: 'Inside the Eagleton gate; compact lots, consistent 1989 to 1992 homes',
    gate: EAGLETON_GATE,
    gateShort: 'Inside the Eagleton gate, guests registered 24 hours (POA)',
    story: [
      'Eagleton Estates is two streets, Eagleton Estates Boulevard and Eagleton Estates Drive, in the southern part of PGA National’s gated Eagleton section. Despite the name, the lots are compact: this is a neighborhood of single-family homes on smaller homesites, not acreage.',
      'Every home in the county record was built between 1989 and 1992. That short building period gives the streets a consistent look and makes the homes easier to compare with one another than in the custom-home neighborhoods. Recent sales have clustered more tightly as a result.',
      'Eagleton is a set of separate associations sharing one gate. Besides Eagleton Estates it includes Eagleton Cove, Eagleton Lakes, Grand Cay and the Eagleton Pointe neighborhoods. Each has its own association and budget.',
    ],
    golfNote: 'About a quarter of the lots touch a golf course parcel in the county record. The POA does not name the course, and we have not confirmed it from a primary source.',
    location: [
      'Southern part of the gated Eagleton section',
      'Two streets: Eagleton Estates Boulevard and Eagleton Estates Drive',
      'The Northlake Boulevard entrance at Ryder Cup Boulevard is the nearest way in and out',
    ],
    faqs: [
      {
        q: 'Are Eagleton Estates homes estate-sized?',
        a: 'Not in the usual sense. County records put the median lot at well under a quarter acre and the median home at a little over 2,300 square feet. The name describes the neighborhood, not the lot. For larger homesites inside PGA National, look at Preston, Marlwood Estates and Burwick.',
      },
    ],
    related: ['eagleton-cove-pga-national', 'general-pointe-pga-national', 'grand-cay-pga-national', 'glengary-pga-national'],
    priceCuts: [800_000, 1_000_000],
    mlsNames: [{ subdivision: 'Eagleton Estates' }, { subdivision: 'Pga Resort Community Of Eagleton Estates' }, { community: 'Eagleton Estates At Pga National' }, { community: 'Eagleton Estates - Pga National' }],
    notVerified: [NO_DUES, NO_BUILDER, 'Which golf course the fairway lots face.', 'What each owner pays the Championship Property Owners Association for the shared Eagleton gate and roads.'],
  },
  'eagleton-cove-pga-national': {
    heading: 'Eagleton Cove at PGA National Homes for Sale',
    tagline: 'Sixty-one homes on two streets inside the Eagleton gate, half of them on the water.',
    metaTitle: 'Eagleton Cove at PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'Eagleton Cove at PGA National: 61 homes inside the Eagleton gate, half on the water. Live listings matched by address, county sizes and 24-month sales.',
    association: 'Eagleton Cove Homeowners Association, Inc.',
    manager: 'Reef Property Management',
    hero: 'fairwaySunset',
    heroPosition: '50% 50%',
    distinguishing: 'Inside the Eagleton gate; about half the lots touch a lake',
    gate: EAGLETON_GATE,
    gateShort: 'Inside the Eagleton gate, guests registered 24 hours (POA)',
    story: [
      'Eagleton Cove is two streets, Eagleton Cove Way and Eagleton Cove Trace, in the middle of PGA National’s gated Eagleton section, next to Grand Cay. Homes were built through the 1990s on compact lots.',
      'Water is the feature here. About half the lots touch a county-mapped lake, a higher share than in any other neighborhood in this guide, and roughly a quarter touch a golf course parcel. Homes are a little larger than in Eagleton Estates.',
      'It is a small neighborhood, so sales are few: the county recorded only a handful in the last 24 months. Treat the price figures below as a description of those particular homes.',
    ],
    golfNote: 'Roughly a quarter of the lots touch a golf course parcel in the county record. The POA does not name the course, and we have not confirmed it from a primary source.',
    location: [
      'Middle of the gated Eagleton section, beside Grand Cay',
      'Two streets: Eagleton Cove Way and Eagleton Cove Trace',
      'The resort and clubhouse are to the northeast',
    ],
    faqs: [
      {
        q: 'How does Eagleton Cove compare with Eagleton Estates?',
        a: 'They are neighbors inside the same gate with separate associations. In the county record Eagleton Cove’s homes are somewhat larger and newer (built through the 1990s rather than 1989 to 1992), and about half its lots touch a lake against a small share in Eagleton Estates. Lot sizes are about the same. Both see only a few sales a year.',
      },
    ],
    related: ['eagleton-estates-pga-national', 'grand-cay-pga-national', 'general-pointe-pga-national', 'glengary-pga-national'],
    priceCuts: [800_000, 1_000_000],
    mlsNames: [{ subdivision: 'Eagleton Cove' }, { subdivision: 'Eagleton Cove At Pga National' }],
    notVerified: [NO_DUES, NO_BUILDER, 'Which golf course the fairway lots face.', 'What each owner pays the Championship Property Owners Association for the shared Eagleton gate and roads.'],
  },
  'general-pointe-pga-national': {
    heading: 'General Pointe at PGA National Homes for Sale',
    tagline: 'Eleven homes on one cul-de-sac inside the Eagleton gate, every one backing to golf.',
    metaTitle: 'General Pointe at PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription:
      'General Pointe at PGA National: eleven golf-course homes on one street inside the Eagleton gate. Live listings by address, county sizes and recent sales.',
    association: 'Eagleton Pointe Homeowners Association, Inc.',
    manager: 'Lang Management',
    hero: 'oaks',
    heroPosition: '70% 45%',
    distinguishing: 'Smallest of the ten: 11 homes, every lot on golf',
    gate: EAGLETON_GATE,
    gateShort: 'Inside the Eagleton gate, guests registered 24 hours (POA)',
    story: [
      'General Pointe is the smallest neighborhood in this guide: eleven homes on a single street, General Pointe Trace, built in 1996 to 1998. Every lot touches a golf course parcel in the county record.',
      'It does not have an association of its own. The City’s association list places it under Eagleton Pointe Homeowners Association, together with Augusta Pointe, Diamond Head, The Masters and Pinehurst. The Palmer course opened in 1984 as The General, and the neighborhood shares that name.',
      'With eleven homes there is often nothing for sale and seldom more than one sale a year. A buyer set on this street should ask to be told when a home is coming, and a buyer who likes the idea should also look at Diamond Head and Augusta Pointe, which are larger neighborhoods in the same association.',
    ],
    golfNote: 'All eleven lots touch a golf course parcel in the county record. The neighborhood shares its name with The General, the original name of The Palmer course; we have not confirmed from a primary source which course the lots face.',
    location: [
      'Southern part of the gated Eagleton section',
      'One street: General Pointe Trace',
      'The Northlake Boulevard entrance at Ryder Cup Boulevard is the nearest way in and out',
    ],
    faqs: [
      {
        q: 'Does General Pointe have its own homeowners association?',
        a: 'No. The City of Palm Beach Gardens association list places General Pointe under Eagleton Pointe Homeowners Association, Inc., which also covers Augusta Pointe, Diamond Head, The Masters and Pinehurst. Ask for that association’s documents and budget, plus the Championship Property Owners Association’s and the PGA Property Owners Association’s, before you make an offer.',
      },
    ],
    related: ['eagleton-estates-pga-national', 'eagleton-cove-pga-national', 'grand-cay-pga-national', 'preston-estates-pga-national'],
    priceCuts: [900_000, 1_100_000],
    mlsNames: [{ subdivision: 'General Pointe' }],
    notVerified: [NO_DUES, NO_BUILDER, 'Which golf course the lots face.', 'What each owner pays the Championship Property Owners Association for the shared Eagleton gate and roads.'],
  },
}

export interface Guide extends GuideCopy {
  slug: string
  path: string
  n: PgaNeighborhood
  bands: PriceBand[]
  /** The full-search link built from `mlsNames`. */
  fullSearchUrl: string
  facts: { label: string; value: string }[]
  /** County-built questions followed by the hand-written ones. */
  allFaqs: { q: string; a: string }[]
}

const sampleNote = (n: PgaNeighborhood): string =>
  n.sales.n < SMALL_SAMPLE ? ` That is a small sample, so read these as a description of ${n.sales.n === 1 ? 'that sale' : `those ${n.sales.n} sales`}, not a forecast for the next one.` : ''

function dataFaqs(n: PgaNeighborhood, c: GuideCopy): { q: string; a: string }[] {
  const s = n.sales
  const streets = n.streets.length <= 6 ? list(n.streets) : `${n.streets.slice(0, 5).join(', ')} and ${n.streets.length - 5} more`
  return [
    {
      q: `How many homes are in ${n.name}, and on which streets?`,
      a: `Palm Beach County records show ${n.homes} single-family homes in ${n.name}, on ${n.streets.length === 1 ? 'one street' : `${n.streets.length} streets`}: ${streets}. That count is of residential parcels in the neighborhood’s recorded ${n.platNames.length === 1 ? 'plat' : 'plats'}, read ${REVIEWED.records}.`,
    },
    {
      q: `How big are the homes and lots in ${n.name}?`,
      a: `Most homes have ${num(n.livingArea!.p10)} to ${num(n.livingArea!.p90)} square feet under air, with a median of ${num(n.livingArea!.median)}, according to the Property Appraiser. Most lots are ${n.lotAcres!.p10.toFixed(2)} to ${n.lotAcres!.p90.toFixed(2)} of an acre, with a median of ${n.lotAcres!.median.toFixed(2)}. “Most” here means the middle 80 percent, so a few homes fall outside those ranges.`,
    },
    {
      q: `When were ${n.name} homes built?`,
      a: `The middle 80 percent were built ${n.yearBuilt!.p10 === n.yearBuilt!.p90 ? `in ${n.yearBuilt!.p10}` : `between ${n.yearBuilt!.p10} and ${n.yearBuilt!.p90}`}; the earliest year on record is ${n.yearBuilt!.min} and the latest is ${n.yearBuilt!.max}. Many homes of this age have been renovated since, so the year built says little about the kitchen and a lot about what to ask regarding the roof, plumbing, electrical panel and windows.`,
    },
    {
      q: `What have homes in ${n.name} sold for recently?`,
      a:
        s.n === 0
          ? `The county recorded no arm’s-length sales in ${n.name} between ${REVIEWED.salesFrom} and ${REVIEWED.salesTo}. Ask us and we will pull the most recent sales from the MLS.`
          : `Between ${REVIEWED.salesFrom} and ${REVIEWED.salesTo} the county recorded ${s.n} warranty-deed ${s.n === 1 ? 'sale' : 'sales'} in ${n.name}, from ${money(s.min)} to ${money(s.max)}, with a median of ${money(s.median)}${s.medianPpsf ? ` and a median of ${money(s.medianPpsf)} per square foot under air` : ''}.${sampleNote(n)} Condition, lot and view move individual prices a long way from the median.`,
    },
    {
      q: `Is ${n.name} gated?`,
      a: `${c.gate} Gate procedures can change, so confirm the current arrangement with the association before you rely on it.`,
    },
    {
      q: `Do I have to join the club to own a home in ${n.name}?`,
      a: 'No source we found makes membership a condition of owning in PGA National. The PGA Property Owners Association says a purchase “may or may not” come with a membership, and the club says memberships are open to residents and non-residents. The club lists four categories (Golf, Junior Executive, Sports and Resort Social) and does not publish its prices, so we do not print them either. Ask us and we will get the current schedule for the category you want.',
    },
    {
      q: `How many ${n.name} homes are on the golf course or the water?`,
      a: `In the county parcel record, ${golfExposure(n)} and ${waterExposure(n)}. “Touch” means the lot shares a boundary with a golf course parcel or a county-mapped lake or canal; it does not measure the view from the house. ${c.golfNote}`,
    },
    {
      q: `Can I rent out a home in ${n.name}?`,
      a: `The master association’s lease package sets the floor for all of PGA National: a lease must be for 30 days or more and for the whole home, only one lease may be active at a time, subleases are not allowed, and the PGA Property Owners Association must approve the lease. Sales need its approval as well. ${c.association} may add stricter rules of its own, and we could not confirm those from the association, so read its documents before buying with rental income in mind.`,
    },
    {
      q: `Who runs ${n.name}?`,
      a: `${c.association} is the neighborhood association. The PGA Property Owners Association’s list of management companies dated November 25, 2025 shows ${c.manager} as its manager. Every owner also belongs to the PGA Property Owners Association, the master association for the whole community, which runs the guardhouses, security patrol, common landscaping and the three POA parks. Managers change, so confirm the current contact when you order association documents.`,
    },
  ]
}

function buildGuide(n: PgaNeighborhood): Guide {
  const c = GUIDE_COPY[n.key]
  const locations: SearchLocation[] = c.mlsNames.map((m) => ({ ...m, ...PBG }))
  return {
    ...c,
    slug: n.key,
    path: `/communities/${n.key}`,
    n,
    bands: bandsFrom(c.priceCuts),
    fullSearchUrl: searchUrl(locations, { area: n.name }),
    facts: [
      { label: 'Homes', value: `${n.homes} single-family homes (county parcels)` },
      { label: 'Streets', value: n.streets.length <= 4 ? list(n.streets) : `${n.streets.slice(0, 3).join(', ')} and ${n.streets.length - 3} more` },
      { label: 'Built', value: `Mostly ${yearsBuilt(n)}` },
      { label: 'Home size', value: homeSize(n) },
      { label: 'Lot size', value: lotSize(n) },
      { label: 'Golf and water', value: `${golfExposure(n)}; ${waterExposure(n)}` },
      { label: 'Gate', value: c.gateShort },
      { label: 'Association', value: `${c.association}, plus the PGA Property Owners Association` },
    ],
    allFaqs: [...dataFaqs(n, c), ...c.faqs],
  }
}

/** The neighborhood guides, in the order the brief approved them. */
export const GUIDE_LIST: Guide[] = GUIDES.filter((n) => GUIDE_COPY[n.key]).map(buildGuide)
export const getGuide = (slug: string): Guide | undefined => GUIDE_LIST.find((g) => g.slug === slug)
export const isPgaGuide = (slug: string): boolean => GUIDE_LIST.some((g) => g.slug === slug)

// ── Hub ─────────────────────────────────────────────────────────────────────

/** Community names the MLS uses for PGA National as a whole, for the full-search link. */
export const HUB_SEARCH_URL = searchUrl([{ community: 'Pga National', ...PBG }], { area: 'PGA National' })
export const hubBandSearchUrl = (band: PriceBand): string => searchUrl([{ community: 'Pga National', ...PBG }], { area: 'PGA National', band })
export const HUB_BANDS: PriceBand[] = bandsFrom([500_000, 800_000, 1_200_000, 2_000_000])

export const HUB_META = {
  title: 'PGA National Homes for Sale & Neighborhood Guide | Palm Beach Gardens',
  description:
    'PGA National in Palm Beach Gardens: a map of every neighborhood, live homes for sale, golf courses, club membership, gates and 24-month sales by neighborhood.',
  heading: 'PGA National Homes for Sale',
}

export const HUB_INTRO = [
  `PGA National is a gated golf community in Palm Beach Gardens, built around a resort and its golf courses between PGA Boulevard and Northlake Boulevard, just west of Florida’s Turnpike. The PGA Property Owners Association describes it as a 2,340-acre community made up of almost 40 individual neighborhood associations. County parcel records show ${num(TOTAL_HOMES)} homes in the ${NEIGHBORHOODS.length} neighborhoods mapped on this page, from one-bedroom condominiums to custom homes on half-acre golf lots.`,
  'That range is the thing to understand before you search. “PGA National” is an address, a master association and a club, and they are three different things. Every owner belongs to the master association and to a neighborhood association. Nobody has to join the club. And the neighborhoods differ from one another more than most buyers expect: in price, in age, in what the dues cover, and in whether there is a second gate.',
  'This guide maps every neighborhood from county records, shows what is for sale now, and goes deep on ten of the single-family neighborhoods, with more to follow.',
]

export interface SourcedFact { label: string; value: string; source: string; url?: string }

export const HUB_FACTS: SourcedFact[] = [
  { label: 'Location', value: 'Palm Beach Gardens, between PGA Boulevard and Northlake Boulevard, west of Florida’s Turnpike. ZIP code 33418.', source: 'Palm Beach County parcels', url: SOURCES.countyParcels },
  { label: 'Size', value: `2,340 acres by the master association’s count. The outline we could draw from recorded plats covers about ${num(BOUNDARY_ACRES)} acres.`, source: 'PGA POA; county parcels', url: SOURCES.poa },
  { label: 'Neighborhoods', value: `“Almost 40 individual neighborhood associations”, in the POA’s words. Its management list has 45 entries; ${NEIGHBORHOODS.length} residential neighborhoods are mapped here.`, source: 'PGA POA', url: SOURCES.poaCommunities },
  { label: 'Homes', value: `${num(TOTAL_HOMES)} residential parcels in the mapped neighborhoods: single-family homes, patio homes, townhomes and condominiums. The POA does not publish an official count.`, source: 'Palm Beach County parcels', url: SOURCES.countyParcels },
  { label: 'First homes', value: 'The earliest homes on record date from 1980, the year the first golf course opened.', source: 'Property Appraiser', url: SOURCES.propertyAppraiser },
  { label: 'Master association', value: 'PGA Property Owners Association, Inc., 7100 Fairway Drive. It runs the guardhouses, security patrol, common landscaping and three parks.', source: 'PGA POA', url: SOURCES.poa },
  { label: 'Entrances', value: 'PGA Boulevard at Avenue of the Champions, PGA Boulevard at Fairway Drive and Northlake Boulevard at Ryder Cup Boulevard are the entrances the resort and POA name. County road centerlines also show Ryder Cup Boulevard meeting PGA Boulevard.', source: 'PGA POA; county roads', url: SOURCES.poaGates },
  { label: 'Golf', value: 'Five courses and 79 holes on the resort’s list: The Champion, The Palmer, The Fazio, The Match and The Wee Bear. A sixth, off-site course is being rebuilt as a private club.', source: 'PGA National Resort', url: SOURCES.resortCourses },
  { label: 'Tournament', value: 'The Champion hosts the PGA Tour’s Cognizant Classic in The Palm Beaches, known as the Honda Classic until 2024.', source: 'PGA National Resort', url: SOURCES.resortTournament },
  { label: 'Club membership', value: 'Not tied to owning a home. The club lists Golf, Junior Executive, Sports and Resort Social memberships and does not publish prices.', source: 'PGA National Resort; PGA POA', url: SOURCES.resortMembership },
  { label: 'Resort owner', value: 'Henderson Park, with Salamander Collection and South Street Partners, since January 30, 2025. Salamander manages the resort.', source: 'Henderson Park', url: SOURCES.hendersonPark },
  { label: 'Leasing', value: 'Master association rule: leases of 30 days or more, whole home only, one lease at a time, with POA approval. Neighborhoods may be stricter.', source: 'PGA POA lease package', url: SOURCES.poaLease },
]

export const HUB_HISTORY: { year: string; text: string }[] = [
  { year: '1965', text: 'The PGA of America moves its headquarters to Palm Beach Gardens. Its first home here was the club that is now BallenIsles.' },
  { year: '1980', text: 'Developer E. Llwyd Ecclestone Jr. opens the first course at the new PGA National on March 4. It was called The Haig and is now The Fazio. The first homes in Thurston and Glengary date from the same year.' },
  { year: '1981', text: 'The Champion opens on November 17. The resort gives 1981 as its opening year.' },
  { year: '1982 to 2000', text: 'The Senior PGA Championship is played on The Champion every year.' },
  { year: '1983', text: 'The Ryder Cup is played on The Champion. The Squire course opens.' },
  { year: '1984', text: 'The General, designed by Arnold Palmer, opens on February 28. It was renovated and renamed The Palmer in 2006.' },
  { year: '1987', text: 'The PGA Championship is played on The Champion and won by Larry Nelson.' },
  { year: '1990', text: 'Jack Nicklaus redesigns The Champion, creating the three-hole stretch known as the Bear Trap. He returned for further work in 2002, 2014 and 2018.' },
  { year: '2007', text: 'The Honda Classic moves to The Champion.' },
  { year: '2021', text: 'A renovation reported at about $100 million finishes: guest rooms, restaurants, pools, a 40,000-square-foot spa and two new Andy Staples courses, The Match (on the former Squire) and a short course called The Staple.' },
  { year: '2022', text: 'The PGA of America opens its new headquarters in Frisco, Texas. The name PGA National stays with the resort and the community.' },
  { year: '2024', text: 'The Honda Classic becomes the Cognizant Classic in The Palm Beaches.' },
  { year: '2025', text: 'Henderson Park, with Salamander Collection and South Street Partners, buys the resort from Brookfield on January 30.' },
  { year: '2026', text: 'Nico Echavarria wins the Cognizant Classic. The resort announces that its off-site Estate course will be rebuilt as Triple Stick Golf Club, a private members-only course. The short course is now listed as The Wee Bear.' },
]

export interface Course { name: string; designer: string; opened: string; card: string; where: string; note: string }

export const COURSES: Course[] = [
  { name: 'The Champion', designer: 'George and Tom Fazio; redesigned by Jack Nicklaus', opened: '1981', card: 'Par 72, about 7,050 yards', where: 'On site', note: 'Home of the Cognizant Classic in The Palm Beaches and of the Bear Trap, holes 15, 16 and 17. Hosted the 1983 Ryder Cup and the 1987 PGA Championship.' },
  { name: 'The Palmer', designer: 'Arnold Palmer', opened: '1984, as The General', card: 'Par 72, 7,077 yards', where: 'On site', note: 'Renovated and renamed in 2006.' },
  { name: 'The Fazio', designer: 'George and Tom Fazio; renovated by Tom Fazio II', opened: '1980, as The Haig', card: 'Par 72, 6,977 yards', where: 'On site', note: 'The first course at PGA National. Reopened in November 2012 after its renovation.' },
  { name: 'The Match', designer: 'Andy Staples', opened: '2021, on the former Squire course (1983)', card: 'Par 67, 5,789 yards', where: 'On site', note: 'Designed for match play, with fewer than 20 bunkers.' },
  { name: 'The Wee Bear', designer: 'Andy Staples', opened: '2021, as The Staple', card: '7 holes, par 21', where: 'On site', note: 'A short course with holes of roughly 60 to 130 yards. It opened with nine holes; the resort now lists seven.' },
  { name: 'Triple Stick Golf Club (formerly The Estate)', designer: 'Karl Litten originally; rebuild by Love Golf Design', opened: '1984, as Stonewall', card: 'Planned par 70', where: 'Off site, in Bay Hill Estates off Northlake Boulevard, several miles west', note: 'Part of PGA National since 1988. Announced in September 2026 as a private members-only club with the course due in late fall 2026 and a clubhouse in 2028. We have not confirmed that it has opened.' },
]

export const GOLF_NOTES = [
  'The Bear Trap is the three-hole stretch on The Champion that decides most tournaments played here: the par-3 15th, the par-4 16th and the par-3 17th, all over or beside water. A bronze bear and a plaque stand at the 15th tee. The plaque reads, “It should be won or lost right here.”',
  'The courses are private in practice. Play is for club members, their guests and guests staying at the resort; there is no daily public tee sheet. Living in PGA National does not by itself give an owner a tee time.',
  'Golf course frontage varies a great deal by neighborhood. The directory and the comparison table below show, from county parcel records, how many lots in each neighborhood actually touch a golf course.',
]

export const MEMBERSHIP = {
  intro: [
    'Club membership at PGA National is separate from home ownership. The master association says a home purchase “may or may not” include a membership, and the club says its memberships are available to residents and non-residents. We found no association document that requires an owner to join. That is different from several neighboring communities, including BallenIsles, Mirasol and Frenchman’s Creek, where membership comes with the home.',
    'So there are three sets of costs to keep apart when you compare homes here, and only the first two come with every purchase.',
  ],
  layers: [
    { title: 'Master association', text: 'Every owner pays the PGA Property Owners Association an annual assessment per home. It funds the guardhouses and security patrol, common landscaping and the three POA parks. The fiscal year runs July 1 to June 30 and the budget is published each year.' },
    { title: 'Neighborhood association', text: 'Every home is also in one neighborhood association, and this is where costs differ most. Some cover little beyond common areas; others include lawn care, exterior paint, roofs, cable or a second gate. In Eagleton, owners also fund the Championship Property Owners Association for the shared gate and roads.' },
    { title: 'Club (optional)', text: 'The club lists four categories: Golf, Junior Executive (for members under 40), Sports and Resort Social. Each has a joining fee and annual dues. The club does not publish them and they change, so we get the current schedule for you instead of printing a figure that may be out of date.' },
  ],
  disclaimer: `We do not print membership prices, association dues or assessment amounts on this page. The club does not publish its schedule, and association budgets change every year. Verified ${REVIEWED.facts}: the categories and structure above. Ask us for current figures for a specific home and we will request them from the club and the associations in writing.`,
}

export const AMENITIES: { name: string; who: string; text: string }[] = [
  { name: 'Golf', who: 'Club members, their guests and resort guests', text: 'Five courses on the resort’s list, including The Champion. A Golf or Junior Executive membership is the route to regular play.' },
  { name: 'Sports & Racquet Club', who: 'Club members', text: 'A 33,000-square-foot building with fitness, 16 Har-Tru tennis courts (11 lit), 12 pickleball courts (6 lit) and croquet.' },
  { name: 'Resort pool', who: 'Club members, their guests and hotel guests', text: 'The resort says the pool is for members, their guests and registered hotel guests. Owning a home nearby does not include pool access.' },
  { name: 'Spa', who: 'Open to the public by appointment', text: 'A 40,000-square-foot spa with the “Waters of the World” mineral pools. The resort sets a minimum spend for use of the pools.' },
  { name: 'Dining', who: 'Open to the public', text: 'The Butcher’s Club, Honeybelle, Sushi by Bou, Birdie’s Diner, the Lobby Bar and The MKT are resort restaurants anyone can book. The King’s Club is for members.' },
  { name: 'POA parks', who: 'All owners', text: 'Masters Park (eight acres with a jogging path, fitness stations, gardens and a gazebo), Burwick Park (playground and gazebo) and Marlwood Park (playground, half-court basketball and a gazebo). These come with the master association, not the club.' },
  { name: 'Gates and patrol', who: 'All owners', text: 'The master association staffs the community guardhouses and a security patrol. At the POA gates guests are registered between 9 pm and 6 am; the Eagleton, Preston and Devonshire gates register guests 24 hours a day, and The Island has its own manned gate.' },
]

export const HUB_FAQS: { q: string; a: string }[] = [
  {
    q: 'Do you have to be a club member to live in PGA National?',
    a: 'No. We found no association document that makes membership a condition of owning. The PGA Property Owners Association says a purchase “may or may not” come with a membership, and the club offers memberships to residents and non-residents alike. Every owner does pay the master association and a neighborhood association.',
  },
  {
    q: 'How much is a PGA National membership?',
    a: 'The club does not publish its prices, so we do not print them. It lists four categories: Golf, Junior Executive (under 40), Sports and Resort Social, each with a joining fee and annual dues. Ask us and we will request the current schedule for the category you are considering.',
  },
  {
    q: 'How many golf courses does PGA National have?',
    a: 'The resort currently lists five courses and 79 holes: The Champion, The Palmer, The Fazio, The Match and the seven-hole Wee Bear. A sixth course several miles west, formerly The Estate, is being rebuilt as Triple Stick Golf Club, a private members-only club. Older descriptions that say “five championship courses” or “six courses” count them differently.',
  },
  {
    q: 'Is PGA National gated?',
    a: 'Yes, in layers. The master association staffs guardhouses on the roads into the community and registers guests there between 9 pm and 6 am. Three areas go further: the Eagleton, Preston and Devonshire gates register guests 24 hours a day, and The Island has its own manned gate. The four original single-family neighborhoods (Marlwood Estates, Burwick, Glengary and Thurston) have no gate of their own.',
  },
  {
    q: 'What is the most expensive neighborhood in PGA National?',
    a: (() => {
      const top = [...NEIGHBORHOODS].filter((n) => n.sales.n >= 4 && n.sales.median).sort((a, b) => b.sales.median! - a.sales.median!).slice(0, 4)
      return `By median recorded sale price over the 24 months to ${REVIEWED.salesTo}, among neighborhoods with at least four sales: ${list(top.map((n) => `${n.name} (${moneyShort(n.sales.median)}, ${n.sales.n} sales)`))}. Small neighborhoods have few sales, so the order can change with one closing.`
    })(),
  },
  {
    q: 'What tournament is played at PGA National?',
    a: 'The PGA Tour’s Cognizant Classic in The Palm Beaches, played on The Champion course in late February or early March. It was the Honda Classic from its move here in 2007 until 2024. The Champion also hosted the 1983 Ryder Cup, the 1987 PGA Championship and the Senior PGA Championship from 1982 to 2000.',
  },
  {
    q: 'Can I rent out a home in PGA National?',
    a: 'The master association allows leases of 30 days or more, for the whole home, one lease at a time, with its approval; subleases are not allowed. Many neighborhood associations add their own limits, such as a waiting period after purchase or a cap on leases per year. Check the neighborhood’s documents for any home you are considering.',
  },
  {
    q: 'Which schools serve PGA National?',
    a: 'School assignment follows the address and boundaries change, so check each home with the School District of Palm Beach County’s boundary maps. We do not rate schools.',
  },
  {
    q: 'Why do PGA National homes appear under so many names in a search?',
    a: 'Listing agents type the subdivision by hand. One neighborhood can appear under its recorded plat (“PGA Resort Community 3”), its association name (“Burwick at PGA National”), a misspelling, or just “PGA National”. The listings on this site are matched to county parcel addresses, neighborhood by neighborhood, so a home is not missed because of how it was typed.',
  },
]

/** Nearby communities a PGA National buyer usually also considers. Only pages that exist. */
export const NEARBY: { slug: string; name: string; note: string }[] = [
  { slug: 'palm-beach-gardens', name: 'Palm Beach Gardens', note: 'The city guide: neighborhoods, schools and prices' },
  { slug: 'ballen-isles', name: 'BallenIsles', note: 'Across the Turnpike; membership comes with the home' },
  { slug: 'mirasol', name: 'Mirasol', note: 'Newer homes; membership comes with the home' },
  { slug: 'old-palm', name: 'Old Palm Golf Club', note: 'Estate homes and a private club' },
  { slug: 'frenchmans-creek', name: 'Frenchman’s Creek', note: 'Beach club and marina; membership comes with the home' },
  { slug: 'eastpointe', name: 'Eastpointe Country Club', note: 'Social membership for new owners; golf optional' },
  { slug: 'avenir', name: 'Avenir', note: 'New construction to the west, no club requirement' },
  { slug: 'panther-national', name: 'Panther National', note: 'New estate homes and a private club inside Avenir' },
]

export const HUB_NOT_VERIFIED = [
  'An official count of homes. The POA does not publish one; the figure here is county residential parcels in the neighborhoods we could map.',
  'Current club prices. The club does not publish them, and we do not print figures from third-party sheets.',
  'Neighborhood association dues, and each association’s own rental and pet rules.',
  'A primary statement that membership is optional in every neighborhood. The POA and club wording supports it, and we found nothing that says otherwise.',
  'Whether Triple Stick Golf Club has opened.',
  'The location of each guardhouse, which is why the map marks road entrances and not gatehouses.',
  'Which golf course each neighborhood faces, beyond the three the POA names (Grand Cay on The Champion, Marlwood Estates on The Match, Thurston on The Fazio).',
  'The line between Thurston and Burwick on the ground, and Burwick’s home count: each is taken here from its recorded county plat.',
]

export const HUB_SOURCE_GROUPS = [
  {
    group: 'Associations and government',
    items: [
      { label: 'PGA Property Owners Association', url: SOURCES.poa, used: 'Acreage, the “almost 40 associations” description, the POA’s role' },
      { label: 'PGA POA: communities', url: SOURCES.poaCommunities, used: 'Neighborhood names, home types and the descriptions quoted on neighborhood pages' },
      { label: 'PGA POA: management companies, November 25, 2025', url: SOURCES.poaManagers, used: 'Each association’s manager' },
      { label: 'PGA POA: gate access', url: SOURCES.poaGates, used: 'Which gates register guests at which hours' },
      { label: 'PGA POA: lease application package', url: SOURCES.poaLease, used: 'Master leasing rules and approval of sales and leases' },
      { label: 'PGA POA: budget for fiscal year 2025 to 2026', url: SOURCES.poaBudget, used: 'What the master assessment funds (no amounts are printed here)' },
      { label: 'PGA POA: parks', url: SOURCES.poaParks, used: 'Masters, Burwick and Marlwood parks' },
      { label: 'City of Palm Beach Gardens: homeowners and property owners associations', url: SOURCES.cityHoaList, used: 'Legal names of the neighborhood associations' },
    ],
  },
  {
    group: 'County records',
    items: [
      { label: 'Palm Beach County parcel layer', url: SOURCES.countyParcels, used: 'Home counts, streets, lot sizes, golf and lake adjacency, map outlines' },
      { label: 'Palm Beach County Property Appraiser', url: SOURCES.propertyAppraiser, used: 'Year built, area under air and recorded sales for every home' },
    ],
  },
  {
    group: 'Resort, club and golf',
    items: [
      { label: 'PGA National Resort: golf courses', url: SOURCES.resortCourses, used: 'The current course list, designers, par and yardage' },
      { label: 'PGA National Resort: membership', url: SOURCES.resortMembership, used: 'Membership categories and who may join' },
      { label: 'PGA National Resort: racquet sports', url: SOURCES.resortRacquets, used: 'Court counts and the Sports & Racquet Club' },
      { label: 'PGA National Resort: resort pool', url: SOURCES.resortPool, used: 'Who may use the pool' },
      { label: 'PGA National Resort: spa', url: SOURCES.resortSpa, used: 'Spa size and public access' },
      { label: 'PGA National Resort: dining', url: SOURCES.resortDining, used: 'Restaurant names' },
      { label: 'PGA National Resort: Cognizant Classic', url: SOURCES.resortTournament, used: 'Tournament name and host course' },
      { label: 'Henderson Park: acquisition announcement, January 30, 2025', url: SOURCES.hendersonPark, used: 'Current ownership and management' },
      { label: 'Triple Stick Golf Club announcement, September 16, 2026', url: SOURCES.tripleStick, used: 'The Estate course rebuild and its planned dates' },
      { label: 'Nicklaus Design: The Champion', url: SOURCES.nicklaus, used: 'The Bear Trap and the Nicklaus redesigns' },
    ],
  },
]

/** Directory rows: every mapped neighborhood, grouped by category on the hub. */
export const directory = (): PgaNeighborhood[] => NEIGHBORHOODS

/** The next neighborhoods to build, ranked by median recorded sale (at least four sales), excluding existing guides. */
export const NEXT_GUIDES: PgaNeighborhood[] = NEIGHBORHOODS.filter((n) => !n.guide && n.sales.n >= 4 && n.sales.median)
  .sort((a, b) => b.sales.median! - a.sales.median!)
  .slice(0, 10)

export { getNeighborhood }
