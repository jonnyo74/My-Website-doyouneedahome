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
  poaCommunitiesPdf: 'https://www.pga-poa.com/documents/communities.pdf',
  poaRules: 'https://pga-poa.com/documents/SIXTH%20AMENDED%20RULES%20FINAL%20CLEAN.pdf',
  prestwick: 'https://www.prestwickchasepga.com/',
  prestwickFiles: 'https://engage.goenumerate.com/s/prestwickchase/files/16813/dyn544030/',
  windermere: 'https://windermerepganational.org/',
  championshipPoa: 'https://championship-poa.com/boards/',
  milestone: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899',
  condoReserves: 'https://www.flsenate.gov/Laws/Statutes/2026/718.112',
  montereyPacket: 'https://seabreezecms.com/wp-content/uploads/2020/03/MP-HOA-website-Welcome-Packet-sept-2019.pdf.pdf',
  ironwoodBooklet: 'https://seabreezecms.com/wp-content/uploads/2022/05/IW-Owners-Info-Booklet.pdf',
  championshipAbout: 'https://championship-poa.com/about/',
  burwickVillasAmendment: 'https://seabreezecms.com/wp-content/uploads/2022/04/VBT-2022-Amendment-Changes-4.15.22-2.pdf',
  burwickVillasApplication: 'https://seabreezecms.com/wp-content/uploads/2022/08/Villas-of-Burwick-and-Thurston-HOA-Purchase-App-8-2022.pdf',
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
export const golfExposure = (n: PgaNeighborhood): string =>
  n.onGolf == null ? 'golf frontage is not measured for condominiums' : n.onGolf === 0 ? 'no lots touch a golf course' : `${share(n.onGolf, n.homes)} lots touch a golf course`
export const waterExposure = (n: PgaNeighborhood): string =>
  n.onWater == null ? 'water frontage is not measured for condominiums' : `${share(n.onWater, n.homes)} touch a lake or canal`

// ── Home forms ──────────────────────────────────────────────────────────────
// A condominium has no lot of its own, so its page must not talk about lots or
// golf frontage, and the county records its size as total square feet rather
// than area under air.

export type HomeForm = 'single-family' | 'townhome' | 'villa' | 'cottage' | 'condo'

export const FORMS: Record<HomeForm, { many: string; one: string; sizeLabel: string; sizeBasis: string; sellFrom: string }> = {
  'single-family': { many: 'single-family homes', one: 'home', sizeLabel: 'Home size', sizeBasis: 'square feet under air', sellFrom: 'your own streets, adjusted for your lot, plan and updates' },
  townhome: { many: 'townhomes', one: 'townhome', sizeLabel: 'Home size', sizeBasis: 'square feet under air', sellFrom: 'your own streets, adjusted for your floor plan, position and updates' },
  villa: { many: 'villas', one: 'villa', sizeLabel: 'Home size', sizeBasis: 'square feet under air', sellFrom: 'your own streets, adjusted for your floor plan, courtyard, position and updates' },
  cottage: { many: 'cottages', one: 'cottage', sizeLabel: 'Home size', sizeBasis: 'square feet under air', sellFrom: 'the other cottages, adjusted for your view, position and updates' },
  condo: { many: 'condominium units', one: 'condo', sizeLabel: 'Unit size', sizeBasis: 'square feet of county-recorded total area', sellFrom: 'your own buildings, adjusted for your floor plan, floor, view and updates' },
}

export const formOf = (c: { form?: HomeForm }): HomeForm => c.form ?? 'single-family'

/** "2 bedrooms (140), 3 bedrooms (36)", most common first; null when the county does not record it. */
export const bedroomMix = (n: PgaNeighborhood): string | null => {
  const rows = Object.entries(n.bedrooms ?? {}).filter(([k]) => Number(k) > 0).sort((a, b) => b[1] - a[1])
  const known = rows.reduce((sum, [, v]) => sum + v, 0)
  // Too thinly recorded to describe the neighborhood.
  if (known < n.homes * 0.8) return null
  return rows.filter(([, v]) => v >= known * 0.02).map(([k, v]) => `${k} ${k === '1' ? 'bedroom' : 'bedrooms'} (${num(v)})`).join(', ')
}

const builtPhrase = (n: PgaNeighborhood): string => {
  const y = n.yearBuilt
  if (!y) return 'at dates the county does not record'
  return y.p10 === y.p90 ? `in ${y.p10}` : `between ${y.p10} and ${y.p90}`
}

/** The county-record paragraph that closes each page's overview. */
export const countySummary = (n: PgaNeighborhood, form: HomeForm, noun?: string): string => {
  const f = { ...FORMS[form], many: noun ?? FORMS[form].many }
  const size = n.livingArea ? `, with a median of ${num(n.livingArea.median)} ${f.sizeBasis}` : ''
  const lot = n.lotAcres && form !== 'condo' ? ` on a median lot of ${n.lotAcres.median.toFixed(2)} of an acre` : ''
  const exposure = form === 'condo' ? '' : ` ${golfExposure(n).replace(/^./, (ch) => ch.toUpperCase())}, and ${waterExposure(n)}.`
  return `In county records, ${n.name} has ${num(n.homes)} ${f.many}. Most were built ${builtPhrase(n)}${size}${lot}.${exposure}`
}

export interface DocSource { label: string; url: string; used: string }

/** One line of the ownership table. */
export interface OwnershipItem {
  label: string
  text: string
}

export type DataFaqKey = 'count' | 'size' | 'built' | 'sold' | 'gated' | 'club' | 'exposure' | 'rent' | 'manager'

/** Fewer than this many sales and the page says the figures describe those homes, not the neighborhood. */
export const SMALL_SAMPLE = 8

// ── Neighborhood guides ─────────────────────────────────────────────────────

export interface GuideCopy {
  /** Kind of home. Single-family when left out. */
  form?: HomeForm
  /** Wording for the homes when the form's own noun would be wrong. */
  noun?: string
  /** Which county-built questions to ask. All of them when left out. */
  dataFaqKeys?: DataFaqKey[]
  /** Ownership, maintenance and rules, item by item. */
  ownership?: { intro: string; items: OwnershipItem[] }
  /** Extra things to ask for, beyond the list every page shows. */
  checklist?: string[]
  /** Sources used for this page beyond the ones every page lists. */
  sources?: DocSource[]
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
}

const PBG = { city: 'Palm Beach Gardens', state: 'FL' }
const POA_GATES =
  'It has no gate of its own. It sits behind the PGA Property Owners Association guardhouses, where the POA says guests are registered between 9 pm and 6 am.'
const EAGLETON_GATE =
  'It is inside the Eagleton gate, which the POA lists among the gates where guests are registered 24 hours a day. The Championship Property Owners Association looks after the gatehouse, roads, landscaping and lighting shared by the Eagleton neighborhoods.'

const MASTER_RULES: DocSource = { label: 'PGA POA: rules and regulations', url: SOURCES.poaRules, used: 'Community-wide street parking, stored vehicle and pet rules' }
const OLD_LIST: DocSource = { label: 'PGA POA: community descriptions (older document)', url: SOURCES.poaCommunitiesPdf, used: 'Amenities and home descriptions, read beside the current page' }
const STATUTES: DocSource[] = [
  { label: 'Florida Statutes 553.899, milestone inspections', url: SOURCES.milestone, used: 'Which buildings need a milestone inspection' },
  { label: 'Florida Statutes 718.112(2)(g), reserve studies', url: SOURCES.condoReserves, used: 'Which condominium buildings need a structural integrity reserve study' },
]
const item = (label: string, text: string): OwnershipItem => ({ label, text })
const CITY_ASSOCIATIONS: DocSource = { label: 'City of Palm Beach Gardens: association list', url: SOURCES.cityHoaList, used: 'Association names for this neighborhood' }
const MANAGER_LIST: DocSource = { label: 'PGA POA: management companies, November 25, 2025', url: SOURCES.poaManagers, used: 'Which company manages which buildings' }
const THREE_STORY = 'Florida’s milestone inspection law and its structural integrity reserve study requirement apply to condominium buildings that are three habitable stories or more in height. Ask the association how many habitable stories these buildings have under the Florida Building Code, and for any inspection report or reserve study it holds.'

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
    distinguishing: 'Largest lots of any guide here, own 24-hour gate',
    gate: 'Preston has its own gatehouse. The POA lists the Preston gate among those where guests are registered 24 hours a day.',
    gateShort: 'Own gate, guests registered 24 hours (POA)',
    story: [
      'Preston sits at the southern end of PGA National, reached from Ryder Cup Boulevard. The association’s legal name is Preston Homeowners Association; the PGA Property Owners Association also calls the neighborhood Preston Estate Homes and Preston Estates, which is the name most buyers search for. All three mean the same streets.',
      'The POA describes it as gated custom estate homes on oversized lots with fairway and lake views. County records agree on the lots: the median here is the largest of any neighborhood with a guide here. Preston Courts, a separate association of 25 zero-lot-line homes, sits inside the same gate and is not counted in the figures on this page.',
    ],
    golfNote: 'The POA describes fairway and lake views. Ask which course and hole a given lot faces.',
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
    related: ['marlwood-estates-pga-national', 'grand-cay-pga-national', 'the-island-pga-national', 'burwick-pga-national', 'thurston-estates-pga-national'],
    priceCuts: [1_250_000, 1_750_000, 2_250_000],
    mlsNames: [{ subdivision: 'Preston At Pga National' }, { subdivision: 'Pga Resort Community Of Preston' }, { subdivision: 'Pga Resort Community Of Preston Golfview' }, { subdivision: 'Pga Resort Community Of Preston Lakes 2' }],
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
    gate: `The POA describes Grand Cay as gated estate homes in Eagleton. ${EAGLETON_GATE}`,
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
    related: ['preston-estates-pga-national', 'the-island-pga-national', 'eagleton-cove-pga-national', 'eagleton-estates-pga-national', 'diamond-head-pga-national'],
    priceCuts: [1_500_000, 2_000_000],
    mlsNames: [{ subdivision: 'Grand Cay' }],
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
    distinguishing: 'The most single-family homes of any guide here; The Match course, lakes and gardens (POA)',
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
    related: ['preston-estates-pga-national', 'burwick-pga-national', 'thurston-estates-pga-national', 'glengary-pga-national', 'the-island-pga-national'],
    priceCuts: [1_000_000, 1_250_000, 1_750_000],
    mlsNames: [
      { subdivision: 'Marlwood Estates At Pga National' }, { subdivision: 'Marlwood Estates' }, { community: 'Marlwood Estates' },
      { subdivision: 'Pga Resort Community 4' }, { subdivision: 'Pga Resort Community 5' }, { subdivision: 'Pga Resort Community 6' },
    ],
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
    gate: 'The Island has its own manned gate, according to the POA.',
    gateShort: 'Own manned gate (POA)',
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
    related: ['grand-cay-pga-national', 'preston-estates-pga-national', 'marlwood-estates-pga-national', 'burwick-pga-national'],
    priceCuts: [1_250_000, 1_500_000],
    mlsNames: [{ subdivision: 'Island' }, { subdivision: 'The Island' }, { community: 'The Island' }],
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
    distinguishing: 'The closest single-family guide to the resort; lakes and The Fazio course (POA)',
    gate: `Thurston is one of the four original single-family communities the POA names (with Marlwood, Burwick and Glengary). ${POA_GATES}`,
    gateShort: 'No own gate; POA guardhouses',
    story: [
      'Thurston is at the north end of PGA National, between PGA Boulevard and the resort. The association is registered as Thurston Homeowners Association; the POA also writes Thurston Estates, and the county records the neighborhood as PGA Resort Community Plat 1, the first plat in the community. The POA describes custom estate homes on lakes and The Fazio course.',
      'Its age shows in the record: the earliest homes date from 1980, the year the first course opened. For a buyer that means mature trees and established streets, and it also means roof, plumbing, electrical and window updates are the first things to check on any home that has not been renovated.',
      'Of the single-family neighborhoods with a guide here, Thurston is the closest to the resort and to the Avenue of the Champions entrance on PGA Boulevard.',
    ],
    golfNote: 'The POA places Thurston on The Fazio course, which opened in 1980 as The Haig and reopened in 2012 after a Tom Fazio II renovation.',
    location: [
      'North end of PGA National, just inside PGA Boulevard',
      'Close to the resort and to the Avenue of the Champions entrance',
      'Villas of Burwick and Thurston, a separate townhome association, is alongside',
    ],
    faqs: [
      {
        q: 'Is it Thurston or Thurston Estates?',
        a: 'The homeowners association is registered as Thurston Homeowners Association, Inc. The PGA Property Owners Association also calls it Thurston Estates, and MLS listings use both, along with “PGA Resort Community 1”, the name of its recorded plat. The Villas of Burwick and Thurston is a different association of townhomes.',
      },
    ],
    related: ['burwick-pga-national', 'glengary-pga-national', 'marlwood-estates-pga-national', 'eagleton-estates-pga-national', 'general-pointe-pga-national'],
    priceCuts: [900_000, 1_100_000, 1_400_000],
    mlsNames: [{ subdivision: 'Thurston At Pga National' }, { community: 'Pga Resort - Thurston' }, { subdivision: 'Pga Resort Community 1' }],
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
    distinguishing: 'Custom homes on quarter- to half-acre lots (POA); newest rebuilds of any guide here',
    gate: `Burwick is one of the four original single-family communities the POA names (with Marlwood, Glengary and Thurston). ${POA_GATES}`,
    gateShort: 'No own gate; POA guardhouses',
    story: [
      'Burwick is on the north side of PGA National, west of Thurston. The POA describes it as custom single-family homes on quarter- to half-acre lots. The county records it as PGA Resort Community Plat 3, and that plat name is how many Burwick homes are entered in the MLS, alongside “Burwick at PGA National” and a few misspellings. It is the reason a name search for Burwick misses homes.',
      'Most homes were built in the 1980s and early 1990s, but Burwick also has the most recent construction of any neighborhood with a guide here: the county shows a home completed in 2022. A custom-home street like this has no standard floor plan, so two neighbors can differ by a thousand square feet and several hundred thousand dollars.',
      'Burwick Park, a POA park with a playground and gazebo, is at Tournament Boulevard and Medalist.',
    ],
    golfNote: 'More than half the lots touch a golf course parcel in the county record. Check which hole a given lot faces.',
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
    related: ['thurston-estates-pga-national', 'marlwood-estates-pga-national', 'glengary-pga-national', 'the-island-pga-national'],
    priceCuts: [1_000_000, 1_250_000, 1_750_000],
    mlsNames: [{ subdivision: 'Pga Resort Community 3' }, { subdivision: 'Burwick At Pga National' }, { community: 'Burwick @ Pga National' }],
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
    golfNote: 'About three in ten lots touch a golf course parcel in the county record. Check which hole a given lot faces.',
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
    related: ['thurston-estates-pga-national', 'burwick-pga-national', 'eagleton-estates-pga-national', 'coventry-pga-national', 'marlwood-estates-pga-national'],
    priceCuts: [800_000, 1_000_000, 1_300_000],
    mlsNames: [{ subdivision: 'Pga Resort Community 2' }, { community: 'Glengary At Pga National' }, { subdivision: 'Glengary At Pga National' }],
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
    golfNote: 'About a quarter of the lots touch a golf course parcel in the county record. Check which hole a given lot faces.',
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
    related: ['eagleton-cove-pga-national', 'general-pointe-pga-national', 'augusta-pointe-pga-national', 'eagleton-lakes-pga-national', 'thurston-estates-pga-national'],
    priceCuts: [800_000, 1_000_000],
    mlsNames: [{ subdivision: 'Eagleton Estates' }, { subdivision: 'Pga Resort Community Of Eagleton Estates' }, { community: 'Eagleton Estates At Pga National' }, { community: 'Eagleton Estates - Pga National' }],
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
    golfNote: 'Roughly a quarter of the lots touch a golf course parcel in the county record. Check which hole a given lot faces.',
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
    related: ['eagleton-estates-pga-national', 'grand-cay-pga-national', 'eagleton-lakes-pga-national', 'augusta-pointe-pga-national', 'pinehurst-pga-national'],
    priceCuts: [800_000, 1_000_000],
    mlsNames: [{ subdivision: 'Eagleton Cove' }, { subdivision: 'Eagleton Cove At Pga National' }],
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
    distinguishing: 'The smallest guide: 11 homes, every lot on golf',
    gate: EAGLETON_GATE,
    gateShort: 'Inside the Eagleton gate, guests registered 24 hours (POA)',
    story: [
      'General Pointe is the smallest neighborhood with a guide here: eleven homes on a single street, General Pointe Trace, built in 1996 to 1998. Every lot touches a golf course parcel in the county record.',
      'It does not have an association of its own. The City’s association list places it under Eagleton Pointe Homeowners Association, together with Augusta Pointe, Diamond Head, The Masters and Pinehurst. The Palmer course opened in 1984 as The General, and the neighborhood shares that name.',
      'With eleven homes there is often nothing for sale and seldom more than one sale a year. A buyer set on this street should ask to be told when a home is coming, and a buyer who likes the idea should also look at Diamond Head and Augusta Pointe, which are larger neighborhoods in the same association.',
    ],
    golfNote: 'All eleven lots touch a golf course parcel in the county record.',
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
    related: ['augusta-pointe-pga-national', 'diamond-head-pga-national', 'eagleton-estates-pga-national', 'eagleton-cove-pga-national'],
    priceCuts: [900_000, 1_100_000],
    mlsNames: [{ subdivision: 'General Pointe' }],
  },
  'golf-villas-pga-national': {
    form: 'condo',
    dataFaqKeys: ['size', 'sold'],
    heading: 'Golf Villas at PGA National Condos for Sale',
    tagline: 'Condominiums from the early 1980s on the Brackenwood streets, with two pools and a short hop to the resort.',
    metaTitle: 'Golf Villas PGA National Condos for Sale | Palm Beach Gardens',
    metaDescription: 'Golf Villas condos at PGA National: live listings matched by address, unit sizes and sales from county records, condo ownership questions and a map.',
    association: 'Golf Villas at PGA National Association, Inc.',
    manager: 'Coastal Property Management',
    hero: 'fairwaySunset',
    heroPosition: '35% 60%',
    distinguishing: 'Condominiums near the resort; two pools (POA)',
    gate: POA_GATES,
    gateShort: 'POA guardhouses only; no gate of its own found',
    story: [
      'Golf Villas is a condominium community on the Brackenwood streets, in the north-western part of PGA National next to Burwick. The PGA Property Owners Association describes 340 units in buildings laid out in groups of four or six, with two swimming pools and views of lakes and fairways. An older association document describes buildings of four to twelve two-bedroom units, so check the building you are looking at.',
      'These are early-1980s buildings and most units are modest in size, which puts Golf Villas among the lower-priced ways into PGA National. If you plan to use a unit seasonally, the questions that matter are who looks after the unit and building while you are away, what the master insurance policy covers, and what the association allows if you want to lease it.',
    ],
    golfNote: 'The POA describes lake and fairway views. Condominium units have no lot in the county record, so we cannot count golf frontage; the view depends on the unit.',
    location: [
      'North-western part of PGA National, on Brackenwood Lane, Road, Cove, Circle, Place and Terrace',
      'Next to Burwick, and close to Club Cottages and the resort',
      'The PGA Boulevard entrance at Ryder Cup Boulevard is the nearest way in and out',
    ],
    ownership: {
      intro: 'Golf Villas is a condominium: you own your unit and a share of the common elements, and the association’s recorded documents decide who maintains and insures what.',
      items: [
        item('Ownership form', 'A condominium community of 340 units, in the master association’s description, run under recorded documents by a board.'),
        item('Pools', 'Two community swimming pools, per the POA. Ask which are open and what the guest rules are.'),
        item('Roof, exterior, water and cable', 'Get the current budget and the maintenance section of the declaration to see which of these the assessment covers.'),
        item('Insurance', 'Ask for the master policy declarations page, its deductible and what your own unit-owner policy must carry.'),
        item('Reserves and assessments', 'Ask for the reserve schedule, the last two years of minutes and any special assessment passed or discussed.'),
        item('Inspections and reserve study', THREE_STORY),
        item('Parking and storage', 'Ask how many spaces a unit has and where guests park. Community rules prohibit street parking from midnight to 6 am.'),
        item('Rentals and pets', 'The master association requires leases of 30 days or more, for the whole home, one lease at a time, with its approval, and does not allow subleases. Ask for the condominium’s own lease limits and pet rules.'),
      ],
    },
    checklist: [
      'The condo questionnaire your lender will need, and whether recent buyers financed here',
      'The master insurance declarations page and deductible',
    ],
    sources: [MASTER_RULES, OLD_LIST, ...STATUTES],
    faqs: [
      { q: 'Is Golf Villas a condo or a townhome community?', a: 'It is a condominium. The PGA Property Owners Association describes a 340-unit condominium community, so ownership, insurance and maintenance follow the condominium documents rather than a lot you own.' },
      { q: 'Does the Golf Villas assessment cover the roof and exterior?', a: 'Check the documents before you offer. Get the current budget and the declaration’s maintenance section, and ask who pays for roofs, exterior paint, water, cable and pest control.' },
      { q: 'Is there a pool at Golf Villas?', a: 'Yes. The PGA Property Owners Association lists two swimming pools for the community. Pool hours and guest rules come from the condominium association.' },
      { q: 'Can I lease my Golf Villas condo for the winter season?', a: 'Possibly. The master association requires leases of 30 days or more, for the whole home, one lease at a time, with its approval, and does not allow subleases. The condominium may set a longer minimum, limit leases per year or require a waiting period after purchase. Read its current rules before counting on seasonal income.' },
      { q: 'Can I get a mortgage on a Golf Villas unit?', a: 'That depends on the lender’s review of the whole association: reserves, insurance, owner occupancy, litigation and building condition. Have your lender order the condo questionnaire early, and keep a financing deadline that allows for it.' },
      { q: 'Golf Villas or Lexington Green?', a: 'Both are condominiums. Golf Villas is the older and larger community, north near the resort, with two pools. Lexington Green is smaller, sits in the south beside Masters Park, and the POA says its condos have attached garages.' },
    ],
    related: ['lexington-green-pga-national', 'the-lakes-pga-national', 'dunbar-woods-pga-national', 'meadow-brook-pga-national', 'legends-pga-national'],
    priceCuts: [300_000, 400_000],
    mlsNames: [{ subdivision: 'Golf Villas Condo' }, { subdivision: 'Golf Villas' }, { community: 'Golf Villas' }],
  },
  'glenwood-pga-national': {
    form: 'townhome',
    dataFaqKeys: ['size', 'sold', 'exposure'],
    heading: 'Glenwood at PGA National Townhomes for Sale',
    tagline: 'Two-story townhomes from 1980 on sixteen numbered terraces, each with a fenced patio, near the north entrances.',
    metaTitle: 'Glenwood PGA National Townhomes for Sale | Palm Beach Gardens',
    metaDescription: 'Glenwood townhomes at PGA National: live listings matched by address, county sizes and 24-month sales, patios, pool and courts, HOA questions and a map.',
    association: 'Glenwood Homeowners Association',
    manager: 'CMC (Century) Management',
    hero: 'flagPond',
    heroPosition: '30% 50%',
    distinguishing: '1980 townhomes with fenced patios, pool and courts (POA)',
    gate: POA_GATES,
    gateShort: 'POA guardhouses only; no gate of its own found',
    story: [
      'Glenwood is one of the first neighborhoods at PGA National: the county records its townhomes as built in 1980, with a single living area across them. The streets are numbered, 1st through 16th Terrace, toward the PGA Boulevard side of the community.',
      'The master association describes Mansard-style two-story townhomes with two or three bedrooms, grouped four to a building, each with a private fenced patio. It lists a swimming pool, a park, racquetball, tennis and the neighborhood’s own walking and cycling trails. The county also records two bedrooms for each, and rolled composition roofing on most, a point to raise with your insurer early. With one recorded size, what separates one listing from another is mostly condition, position and the age of the major systems.',
    ],
    golfNote: 'Only a handful of lots touch a golf course or water in the county record; the setting here is mainly the terraces, the patios and the park.',
    location: [
      'North-eastern part of PGA National, on 1st through 16th Terrace',
      'Beside Glengary and the Patio Homes',
      'The PGA Boulevard entrances at Avenue of the Champions and Fairway Drive are the closest',
    ],
    ownership: {
      intro: 'These are townhomes grouped four to a building, so ask exactly where your responsibility ends and the association’s begins: roofs and walls are shared structures.',
      items: [
        item('Home layout', 'Two-story townhomes with two or three bedrooms, four to a building, each with a fenced patio (POA).'),
        item('Amenities', 'Pool, park, racquetball, tennis and walking and cycling trails (POA). Ask which are open today.'),
        item('Ownership form', 'The association is listed as a homeowners association. Confirm in the recorded declaration that title is to a townhome lot and not a condominium unit; the condominium inspection and reserve laws turn on that.'),
        item('Roofs, paint and exterior', 'Ask for the declaration, to see who repairs and replaces roofs and exterior walls, and for the last roof dates on your building.'),
        item('Insurance', 'Ask whether the association insures any part of the building or whether each owner insures the whole townhome, and get a quote early.'),
        item('Parking', 'Ask how spaces are assigned and where guests park. Community rules prohibit street parking from midnight to 6 am.'),
        item('Rentals and pets', 'The master association requires leases of 30 days or more, for the whole home, one lease at a time, with its approval, and does not allow subleases. Ask for Glenwood’s own lease limits and pet rules in writing.'),
        item('Reserves and assessments', 'Ask for the budget, reserves, any special assessment and recent minutes.'),
      ],
    },
    checklist: [
      'Roof age for your building and who pays to replace it',
      'Whether the courts, pool and trails are open and funded in the current budget',
    ],
    sources: [MASTER_RULES, OLD_LIST],
    faqs: [
      { q: 'Are Glenwood homes townhouses or condos?', a: 'County records classify them as townhouses and the association is listed as a homeowners association. The recorded declaration is what settles the legal form, so read it, especially because maintenance and insurance duties depend on it.' },
      { q: 'What amenities does Glenwood have?', a: 'The PGA Property Owners Association lists a swimming pool, a park, tennis, racquetball and the neighborhood’s own walking and cycling trails. These are neighborhood amenities, separate from the optional PGA National club.' },
      { q: 'Does each Glenwood townhome have private outdoor space?', a: 'The master association says each townhome has its own private fenced patio. Fence, screen and exterior changes need association and master architectural approval.' },
      { q: 'Can I keep a pet in Glenwood?', a: 'PGA National’s community rules leave pet limits to each neighborhood association and require leashes outside a visibly fenced lot; City ordinances apply too. Get Glenwood’s current written rule before you offer.' },
      { q: 'How does Glenwood compare with Windermere or Prestwick Chase?', a: 'Glenwood is older, from 1980, and the POA lists a broad set of neighborhood sports amenities. Windermere and Prestwick Chase date from the mid-1980s, and far more of their lots touch golf. Compare recorded prices on each page and the dues for the specific home.' },
    ],
    related: ['villas-of-glengary-pga-national', 'prestwick-chase-pga-national', 'patio-homes-pga-national', 'windermere-pga-national', 'club-cottages-pga-national'],
    priceCuts: [325_000, 375_000],
    mlsNames: [{ subdivision: 'Glenwood Twnhs' }, { subdivision: 'Glenwood' }, { subdivision: 'Glenwood - Pga National' }, { community: 'Glenwood At Pga National' }],
  },
  'barclay-club-pga-national': {
    dataFaqKeys: ['size', 'sold', 'exposure', 'built'],
    heading: 'Barclay Club at PGA National Homes for Sale',
    tagline: 'Late-1980s one and two-story homes with garages and a community pool, some on water or golf.',
    metaTitle: 'Barclay Club PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription: 'Barclay Club homes for sale at PGA National: live listings matched by address, lot and home sizes, 24-month sales, pool, HOA questions and a map.',
    association: 'Barclay Club at PGA National HOA, Inc.',
    manager: 'Triton',
    hero: 'oaks',
    heroPosition: '25% 50%',
    distinguishing: 'Pastel homes with garages, community pool, lake and golf views (POA)',
    gate: POA_GATES,
    gateShort: 'POA guardhouses only; no gate of its own found',
    story: [
      'Barclay Club is a single-family neighborhood in the south-eastern part of PGA National, on Dorchester Circle and the lanes and courts around it. Most homes date from the late 1980s and sit on compact lots.',
      'The master association describes one and two-story homes with two or three bedrooms and garages, a pool for residents and their guests, water or golf views from some homes, and a consistent look: light pastel walls and white roofs. An older association document also mentions a clubhouse. County records show a meaningful share of lots on the water and a smaller share on golf, so the lot accounts for part of any price difference.',
    ],
    golfNote: 'The POA says some homes have water or golf views. The county count is of lots that touch either, which is not the same as a view.',
    location: [
      'South-eastern part of PGA National, on Dorchester Circle, Windsor, Selby, Wyndham and Elgin Lanes and nearby courts',
      'Beside Windermere, close to Ironwood and Canterbury',
      'The Northlake Boulevard entrance at Ryder Cup Boulevard is the nearest way in and out',
    ],
    ownership: {
      intro: 'These are houses on their own lots in an association with a shared look, so exterior standards matter as much as exterior maintenance.',
      items: [
        item('Homes', 'One and two-story homes with two or three bedrooms and garages (POA).'),
        item('Pool', 'A pool for residents and guests (POA); an older POA document also lists a clubhouse.'),
        item('Exterior look', 'Light pastel paint and white roofs (POA). Get approval before changing either.'),
        item('Maintenance and lawn', 'Get the declaration and current budget to see whether the association paints, mows or maintains roofs.'),
        item('Insurance', 'Confirm what, if anything, the association insures. Plan on insuring the whole house, and check roof age and wind mitigation.'),
        item('Rentals', 'The master association requires leases of 30 days or more, for the whole home, one lease at a time, with its approval, and does not allow subleases. Ask the manager whether a new owner must wait before leasing, and get the current rule in writing.'),
        item('Pets and vehicles', 'Ask for the neighborhood’s own rules. Community rules prohibit commercial vehicles and overnight street parking.'),
        item('Reserves and assessments', 'Ask for the budget, any special assessment and recent minutes.'),
      ],
    },
    checklist: [
      'The approved paint colors and what a roof replacement needs for approval',
      'Any waiting period before a new owner may lease',
    ],
    sources: [MASTER_RULES, OLD_LIST],
    faqs: [
      { q: 'Do Barclay Club homes have garages?', a: 'The master association describes the neighborhood as one and two-story homes with garages. Confirm the garage size for the specific home, and note that community rules keep trailers, boats and golf carts inside a closed garage.' },
      { q: 'Is there a Barclay Club pool?', a: 'Yes, the POA describes a pool for residents and their guests. It is a neighborhood amenity and does not depend on PGA National club membership.' },
      { q: 'Can I paint my Barclay Club home any color?', a: 'No. The neighborhood is described as having light pastel homes with white roofs, and exterior changes need approval from the association and the master architectural review.' },
      { q: 'What do Barclay Club HOA fees cover?', a: 'Coverage is set by the association’s budget. Ask us to request it, and check specifically for lawn care, painting, cable and the pool.' },
      { q: 'How does Barclay Club compare with Bristol Club or Villa D’Este?', a: 'All three are compact-lot neighborhoods of detached homes. Barclay Club has a larger share of lots on water, Villa D’Este a larger share on golf and a Mediterranean design, and Bristol Club has recorded lower prices. Each page shows the county figures.' },
    ],
    related: ['canterbury-pga-national', 'ironwood-pga-national', 'bristol-club-pga-national', 'villa-deste-pga-national'],
    priceCuts: [525_000, 625_000, 725_000],
    mlsNames: [{ subdivision: 'Barclay Club At Pga Natl' }, { subdivision: 'Barclay Club At Pga National' }, { community: 'Barclay Club' }],
  },
  'club-cottages-pga-national': {
    form: 'cottage',
    dataFaqKeys: ['size', 'sold', 'exposure'],
    heading: 'Club Cottages at PGA National Homes for Sale',
    tagline: 'One-story cottages from 1981 beside the resort, with the neighborhood’s own heated pool and pavilion.',
    metaTitle: 'Club Cottages PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription: 'Club Cottages at PGA National: live listings matched by address, county sizes and sales, the heated pool, seasonal ownership questions and a map.',
    association: 'PGA Club Cottages Homeowners Association, Inc.',
    manager: 'FirstService Residential',
    hero: 'fairwaySunset',
    heroPosition: '65% 55%',
    distinguishing: 'One-story 2 bed, 2 bath cottages near the resort; own heated pool (POA)',
    gate: POA_GATES,
    gateShort: 'POA guardhouses only; no gate of its own found',
    story: [
      'Club Cottages lines Club Drive, close to the PGA National resort. The master association describes 220 cottages with fairway and lake views, all with two bedrooms and two baths, and the neighborhood’s own heated pool and pavilion. County records show one-story homes of a single size, built in 1981, nearly all with composition shingle roofs.',
      'The sameness is useful: sales here compare cleanly, and price differences come down mainly to the view and how far a cottage has been updated. The size and location can suit a part-time owner or anyone who wants the resort close by. Being near the resort does not by itself give an owner use of its pool, courts or courses.',
    ],
    golfNote: 'The POA describes fairway and lake views, and the county record shows a share of lots touching each.',
    location: [
      'Club Drive, in the northern part of PGA National',
      'A short distance from the resort, beside Burwick',
      'The PGA Boulevard entrances at Ryder Cup Boulevard and Avenue of the Champions are both near',
    ],
    ownership: {
      intro: 'County records classify the cottages as townhouse parcels under a homeowners association. Confirm the legal form and the maintenance split in the recorded documents.',
      items: [
        item('Homes', '220 cottages with two bedrooms and two baths (POA); one story in the county record.'),
        item('Pool and pavilion', 'The neighborhood has its own heated pool and pavilion (POA).'),
        item('Roofs, paint and exterior', 'Ask for the declaration to see who repairs roofs and exterior walls, and for the last roof dates and any special assessment.'),
        item('Insurance', 'Ask what the association insures and what each owner must carry.'),
        item('Rentals', 'The master association requires leases of 30 days or more, for the whole home, one lease at a time, with its approval, and does not allow subleases. Get the neighborhood’s own rental rule in writing.'),
        item('Pets', 'Get the neighborhood’s written pet rule before you offer.'),
        item('Parking', 'Ask how many spaces go with a cottage and where guests park. Community rules prohibit street parking from midnight to 6 am.'),
        item('Reserves and assessments', 'Ask for the reserve schedule, current and proposed assessments and recent minutes.'),
      ],
    },
    checklist: [
      'The status of any roof assessment, and who pays it at closing',
      'The written minimum lease term and any waiting period',
    ],
    sources: [MASTER_RULES, OLD_LIST],
    faqs: [
      { q: 'Are all Club Cottages the same floor plan?', a: 'The master association says every cottage has two bedrooms and two baths, and the county records one living area. Interiors can differ a great deal after more than forty years of renovations.' },
      { q: 'Does living in Club Cottages include the resort pool?', a: 'No. The neighborhood has its own heated pool and pavilion. The resort pool is for club members, their guests and hotel guests.' },
      { q: 'Can I use a Club Cottage as a short-term rental?', a: 'The master association requires leases of 30 days or more, for the whole home, one lease at a time, with its approval, and does not allow subleases. Do not buy here expecting nightly or weekly rentals. The neighborhood may be stricter still, so read its current rule.' },
      { q: 'Does Club Cottages suit a part-time owner?', a: 'It can: the homes are small, single-level and close to the resort. Before buying for seasonal use, check what exterior care the association handles, your insurer’s vacancy terms and the lease rules.' },
    ],
    related: ['patio-homes-pga-national', 'heather-run-pga-national', 'glenwood-pga-national', 'prestwick-chase-pga-national', 'villas-of-glengary-pga-national'],
    priceCuts: [425_000, 475_000],
    mlsNames: [{ subdivision: 'Pga Club Cottages' }, { subdivision: 'Club Cottages At Pga National' }, { subdivision: 'Pga National Club Cottages' }, { community: 'Pga Club Cottages' }],
  },
  'lexington-green-pga-national': {
    form: 'condo',
    dataFaqKeys: ['size', 'sold', 'built'],
    heading: 'Lexington Green at PGA National Condos for Sale',
    tagline: '1980s condominiums with attached garages, private lakes and a community pool beside Masters Park.',
    metaTitle: 'Lexington Green PGA National Condos for Sale | Palm Beach Gardens',
    metaDescription: 'Lexington Green condos at PGA National: live listings matched by address, unit sizes and 24-month sales, garages, pool, condo questions and a map.',
    association: 'Lexington Green Condominium Association, Inc.',
    manager: 'Reef Property Services',
    hero: 'flagPond',
    heroPosition: '70% 50%',
    distinguishing: 'Condos with attached garages, private lakes and pool, by Masters Park (POA)',
    gate: POA_GATES,
    gateShort: 'POA guardhouses only; no gate of its own found',
    story: [
      'Lexington Green is a condominium neighborhood on Lexington Lane in the south of PGA National, near the Northlake Boulevard entrance. The master association describes two and three-bedroom condominiums with attached garages, private lakes and a community pool for residents.',
      'Two things set it apart among PGA National condos: the garage, and the park. An older association document places the neighborhood next to Masters Park, with its gardens and fitness trail, and the POA says PGA National Park is within walking distance. Units differ in plan and position, so compare stairs, garage and outlook as well as price.',
    ],
    golfNote: 'The POA describes private lakes. Ask what a particular unit looks out on.',
    location: [
      'South part of PGA National, on Lexington Lane',
      'Beside Bristol Club and Canterbury, next to Masters Park',
      'The Northlake Boulevard entrance at Ryder Cup Boulevard is close by',
    ],
    ownership: {
      intro: 'A condominium association stands behind the buildings, the grounds and the shared money, so its health matters as much as the unit’s.',
      items: [
        item('Ownership form', 'Condominium, by the association’s registered name and the county land use.'),
        item('Garages', 'Two and three-bedroom condos with attached garages (POA).'),
        item('Pool and lakes', 'A community pool for residents, and private lakes (POA).'),
        item('Roof, exterior and utilities', 'Get the budget and declaration from the manager to see what the assessment covers.'),
        item('Insurance', 'Ask for the master policy, its windstorm deductible and the unit-owner coverage you must buy.'),
        item('Inspections and reserve study', THREE_STORY),
        item('Rentals and pets', 'The master association requires leases of 30 days or more, for the whole home, one lease at a time, with its approval, and does not allow subleases. Ask for the condominium’s own lease limits and pet rules.'),
        item('Reserves and assessments', 'Ask for reserves, special assessments and the last two years of minutes.'),
      ],
    },
    checklist: [
      'The condo questionnaire for your lender',
      'How the garage is titled: part of the unit or a limited common element',
    ],
    sources: [MASTER_RULES, OLD_LIST, ...STATUTES],
    faqs: [
      { q: 'Do Lexington Green condos have garages?', a: 'The master association describes the two and three-bedroom condos here as having attached garages. Check the individual unit, including how the garage is titled and whether the driveway holds a second car.' },
      { q: 'Are there stairs in Lexington Green units?', a: 'Some units may have them. Ask about the specific unit’s entry, floor, stairs and any elevator before you visit, particularly if you need single-level living.' },
      { q: 'What amenities does Lexington Green have?', a: 'A community pool for residents and private lakes, according to the POA. Masters Park, a master-association park, is next door.' },
      { q: 'Who maintains the buildings at Lexington Green?', a: 'The condominium association, managed by Reef Property Services on the master association’s list. The declaration decides which items are the association’s and which are yours, such as windows, doors and air conditioning.' },
      { q: 'What should a condo buyer here ask before offering?', a: 'Reserves, the master insurance policy, any special assessment, building inspection reports, lease and pet rules, and whether your lender will approve the association.' },
      { q: 'How does Lexington Green compare with Bristol Club?', a: 'They sit side by side. Lexington Green is a condominium with attached garages and lower recorded prices; Bristol Club is detached homes with garages, where you own and may look after more yourself.' },
    ],
    related: ['golf-villas-pga-national', 'meadow-brook-pga-national', 'the-lakes-pga-national', 'dunbar-woods-pga-national', 'legends-pga-national'],
    priceCuts: [350_000, 425_000],
    mlsNames: [{ subdivision: 'Lexington Green Condo' }, { subdivision: 'Lexington Green At Pga National' }, { community: 'Lexington Green' }],
  },
  'eagleton-lakes-pga-national': {
    dataFaqKeys: ['size', 'sold', 'exposure', 'built'],
    heading: 'Eagleton Lakes at PGA National Homes for Sale',
    tagline: 'Zero-lot-line homes from the late 1980s inside the 24-hour Eagleton gate, with lakes, golf and many private pools.',
    metaTitle: 'Eagleton Lakes PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription: 'Eagleton Lakes homes at PGA National: live listings matched by address, county sizes and sales, the 24-hour Eagleton gate, golf and lake lots, a map.',
    association: 'Eagleton Lakes Homeowners Association, Inc.',
    manager: 'Harbor Management',
    hero: 'bearTrap',
    heroPosition: '50% 60%',
    distinguishing: 'Inside the 24-hour Eagleton gate; zero-lot-line homes by The Champion',
    gate: EAGLETON_GATE,
    gateShort: 'Inside the Eagleton gate, guests registered 24 hours (POA)',
    story: [
      'Eagleton Lakes is a single-family neighborhood inside the gated Eagleton section, on Eagleton Lake Boulevard, Eagleton Golf Drive, Eagleton Court and Eagleton Lane. An older master association document describes zero-lot-line homes bordering The Champion course, many with their own pool, plus a community pool for Eagleton Lakes residents.',
      'Zero-lot-line means the house is set to one side of its lot, which leaves a more usable yard on the other and puts a wall on or near one boundary. Owners here belong to three associations: Eagleton Lakes, the Championship Property Owners Association that looks after the shared gate and roads, and the PGA Property Owners Association.',
    ],
    golfNote: 'An older POA document says the neighborhood borders The Champion course. The county record shows which share of lots touch a golf course parcel and which touch water.',
    location: [
      'Inside the Eagleton gate, southern part of PGA National',
      'Beside Eagleton Estates, near Prestwick Chase, General Pointe and The Masters',
      'The Northlake Boulevard entrance at Ryder Cup Boulevard is the nearest way in and out',
    ],
    ownership: {
      intro: 'A house here carries a neighborhood association, the Championship association for the gate and the master association. Get all three sets of documents.',
      items: [
        item('Homes', 'Zero-lot-line single-family homes, many with private pools (older POA document).'),
        item('Community pool', 'A pool for Eagleton Lakes residents, listed in the association’s older community description. Ask about current hours.'),
        item('Gate', 'Community rules require residents here to authorize guests at all times at the 24-hour gate.'),
        item('Three associations', 'Eagleton Lakes HOA, the Championship Property Owners Association and the PGA Property Owners Association.'),
        item('Maintenance and lawns', 'Ask who maintains lawns, paint and roofs.'),
        item('Lot-line easements', 'Ask for the easements that let a neighbor maintain a wall on your lot line, and the reverse.'),
        item('Rentals, pets and vehicles', 'The master association requires leases of 30 days or more, for the whole home, one lease at a time, with its approval, and does not allow subleases. Ask for the neighborhood’s own rules.'),
        item('Reserves and assessments', 'Ask each association for its budget and any special assessment.'),
      ],
    },
    checklist: [
      'Documents, budgets and estoppels from Eagleton Lakes and the Championship association',
      'The lot-line easement and where a fence, pool or pool equipment may sit',
    ],
    sources: [MASTER_RULES, OLD_LIST, { label: 'Championship Property Owners Association', url: SOURCES.championshipPoa, used: 'That Eagleton Lakes has its own association inside the gate' }],
    faqs: [
      { q: 'How does guest access work in Eagleton Lakes?', a: 'The neighborhood is behind the Championship and Eagleton gate, where community rules require residents to authorize guests at all times, day and night.' },
      { q: 'Do Eagleton Lakes homes have private pools?', a: 'Many do, according to an older master association description, and the neighborhood also has a pool for its residents. Check the individual home, its pool equipment and its screen enclosure.' },
      { q: 'How many association fees will I pay in Eagleton Lakes?', a: 'Plan on three: the Eagleton Lakes association, the Championship Property Owners Association and the PGA Property Owners Association, plus the club only if you join. We get current amounts in writing for a specific address.' },
      { q: 'Can I play The Champion if I live in Eagleton Lakes?', a: 'Only as a club member, a member’s guest or a resort guest. Living beside the course does not include play, and owning here does not require you to join.' },
      { q: 'Eagleton Lakes or Eagleton Estates?', a: 'Both are inside the Eagleton gate. Eagleton Lakes is the zero-lot-line neighborhood with its own community pool; Eagleton Estates has its own page here. Compare home sizes, lots and recorded sales on the two.' },
    ],
    related: ['pinehurst-pga-national', 'augusta-pointe-pga-national', 'eagleton-cove-pga-national', 'eagleton-estates-pga-national', 'the-masters-pga-national'],
    priceCuts: [800_000, 950_000, 1_100_000],
    mlsNames: [{ subdivision: 'Eagleton Lakes' }, { subdivision: 'Eagleton Lakes - Pga National' }, { subdivision: 'Pga Resort Community Of Eagleton' }, { community: 'Eagleton Lakes' }],
  },
  'villa-deste-pga-national': {
    dataFaqKeys: ['size', 'sold', 'exposure', 'built'],
    heading: 'Villa D’Este at PGA National Homes for Sale',
    tagline: 'A Mediterranean-style village of 1990s homes with cobblestone streets, piazzas, tile roofs and many golf lots.',
    metaTitle: 'Villa D’Este PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription: 'Villa D’Este homes at PGA National: live listings matched by address, county sizes and 24-month sales, Mediterranean design, golf lots and a map.',
    association: 'Villa D’Este at PGA National HOA, Inc.',
    manager: 'Seacrest Services',
    hero: 'oaks',
    heroPosition: '75% 60%',
    distinguishing: 'Mediterranean village design; many golf-course lots',
    gate: POA_GATES,
    gateShort: 'POA guardhouses only; no gate of its own found',
    story: [
      'Villa D’Este is built as an Italian-style village on streets such as Via Del Corso, Via Verona, Via Aurelia and Via Sorrento. The master association’s description lists art niches, trellis entries, cobblestone streets and patios, tile roofs and small piazzas with fountains and stone benches.',
      'It describes 202 single-family homes of one and two stories with two or three bedrooms. They date mostly from the first half of the 1990s, later than much of the community. The county records three bedrooms for them, so check how the extra room is used. County records also show a high share of lots touching a golf course. Lots are compact, so courtyards and patios do the work of a yard.',
    ],
    golfNote: 'A large share of lots touch a golf course parcel in the county record, and the POA mentions many golf and water views. Check which course a given street faces.',
    location: [
      'Eastern side of PGA National, on the Via streets',
      'Beside Windermere, close to Monterey Pointe, Barclay Club and Ironwood',
      'Roughly midway between the PGA Boulevard entrances and the Northlake Boulevard entrance',
    ],
    ownership: {
      intro: 'A strongly designed village depends on owners keeping to it, so ask what the association maintains and what it only controls.',
      items: [
        item('Homes', '202 single-family homes of one and two stories, two or three bedrooms (POA).'),
        item('Design', 'Cobblestone streets and patios, tile roofs and piazzas with fountains (POA).'),
        item('Streets, fountains and cobblestones', 'Ask who maintains them and what the reserves hold for them.'),
        item('Roofs, paint and lawns', 'Ask how the association and owner split the work. Tile roofs are costly to replace; get the roof’s age and permit history.'),
        item('Parking and vehicles', 'Ask about driveway length and garage size for the plan. Community rules prohibit overnight street parking and commercial vehicles.'),
        item('Rentals and pets', 'The master association requires leases of 30 days or more, for the whole home, one lease at a time, with its approval, and does not allow subleases. Ask for the neighborhood’s own lease and pet rules.'),
        item('Reserves and assessments', 'Ask for the budget, reserves and any special assessment.'),
      ],
    },
    checklist: [
      'The reserve line for paving, cobblestones and fountains',
      'Tile roof age, repair history and the approved tile',
    ],
    sources: [MASTER_RULES, OLD_LIST],
    faqs: [
      { q: 'What makes Villa D’Este different architecturally?', a: 'It was laid out as a Mediterranean village: tile roofs, art niches, trellised entries, cobblestone streets and patios and piazzas with fountains, in the master association’s description.' },
      { q: 'Is Villa D’Este at PGA National the same as Villa D’Este in Boca Raton?', a: 'No. They are unrelated communities with separate associations. Make sure any rules or fee figures you find online name Palm Beach Gardens.' },
      { q: 'Are Villa D’Este yards large?', a: 'No. Lots are compact and outdoor living centers on patios and courtyards. Check the lot line, any private pool or spa and what architectural approval allows.' },
      { q: 'How does Villa D’Este compare with Windermere next door?', a: 'Villa D’Este is detached homes, mostly from the early 1990s. Windermere is mid-1980s townhomes, also described as Mediterranean, with a community pool, and it has recorded lower prices.' },
    ],
    related: ['monterey-pointe-pga-national', 'canterbury-pga-national', 'coventry-pga-national', 'barclay-club-pga-national', 'fairway-villas-pga-national'],
    priceCuts: [600_000, 700_000, 800_000],
    mlsNames: [{ subdivision: 'Villa D Este' }, { subdivision: 'Villa Deste' }, { community: 'Villa D’ Este' }],
  },
  'bristol-club-pga-national': {
    dataFaqKeys: ['size', 'sold', 'exposure', 'built'],
    heading: 'Bristol Club at PGA National Homes for Sale',
    tagline: 'Compact one and two-story homes with garages from about 1989, within walking distance of the parks.',
    metaTitle: 'Bristol Club PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription: 'Bristol Club homes at PGA National: live listings matched by address, floor sizes and 24-month sales from county records, parks, HOA questions, a map.',
    association: 'The Bristol Club at PGA National HOA, Inc.',
    manager: 'Reef Property Services',
    hero: 'fairwaySunset',
    heroPosition: '50% 40%',
    distinguishing: 'Compact detached homes with garages near two parks (POA)',
    gate: POA_GATES,
    gateShort: 'POA guardhouses only; no gate of its own found',
    story: [
      'Bristol Club is a neighborhood of 154 homes on Admirals Court, Governors Court, Commodore Place and Commanders Drive, in the south of PGA National. The master association describes one and two-story homes with two or three bedrooms and garages, many with golf or canal views, within walking distance of PGA National Park and Masters Park.',
      'County records show three recurring home sizes, all modest, on small lots. That makes Bristol Club one of the more approachable ways to own a detached house with a garage inside PGA National, and makes recent sales of the same size the most useful comparison.',
    ],
    golfNote: 'The POA mentions numerous golf and canal views. The county record counts the lots that actually touch a golf course or water.',
    location: [
      'South part of PGA National, on Admirals Court, Governors Court, Commodore Place and Commanders Drive',
      'Beside Canterbury, Windermere and Lexington Green',
      'The Northlake Boulevard entrance at Ryder Cup Boulevard is nearby',
    ],
    ownership: {
      intro: 'Associations over small detached homes differ widely in how much upkeep they take on. Establish which kind this is before you compare costs.',
      items: [
        item('Homes', '154 one and two-story homes with two or three bedrooms and garages (POA).'),
        item('Parks', 'Walking distance to PGA National Park and Masters Park (POA).'),
        item('Roofs, paint and lawns', 'Get the declaration and budget from the manager to see who maintains them.'),
        item('Pets', 'Get the written pet rule before you offer.'),
        item('Rentals', 'The master association requires leases of 30 days or more, for the whole home, one lease at a time, with its approval, and does not allow subleases. Ask for the neighborhood’s own rental limits.'),
        item('Insurance', 'Plan on insuring the house yourself unless the documents say otherwise, and check roof age and wind mitigation.'),
        item('Reserves and assessments', 'Ask for the budget, reserves, assessments and recent minutes.'),
      ],
    },
    checklist: [
      'The written pet rule',
      'Whether the association maintains lawns, paint or roofs',
    ],
    sources: [MASTER_RULES, OLD_LIST],
    faqs: [
      { q: 'What home sizes are there in Bristol Club?', a: 'County records show three recurring sizes of detached home. The figures near the top of this page give the typical range, and the Property Appraiser’s page for a specific address gives its own.' },
      { q: 'Does Bristol Club allow pets?', a: 'Do not assume either way. PGA National’s community rules leave pet limits to each neighborhood association and require leashes outside a visibly fenced lot; City ordinances apply too. Get Bristol Club’s written rule before you offer.' },
      { q: 'Do Bristol Club homes have garages?', a: 'The master association says they do. Confirm one car or two for the plan, since street parking is prohibited overnight.' },
      { q: 'Can I walk to a park from Bristol Club?', a: 'The POA says PGA National Park and Masters Park are within walking distance. Walk your own route before relying on it.' },
      { q: 'How would a Bristol Club home be priced?', a: 'With a few recurring sizes, same-size sales inside the neighborhood, adjusted for view, condition and garage, are the strongest evidence. Sales in other neighborhoods are weaker comparisons.' },
    ],
    related: ['barclay-club-pga-national', 'canterbury-pga-national', 'ironwood-pga-national', 'heather-run-pga-national'],
    priceCuts: [475_000, 550_000],
    mlsNames: [{ subdivision: 'Bristol Club At Pga Natl' }, { subdivision: 'Bristol Club At Pga National' }, { community: 'Bristol Club' }],
  },
  'prestwick-chase-pga-national': {
    form: 'townhome',
    noun: 'patio homes and townhomes',
    dataFaqKeys: ['size', 'sold', 'exposure'],
    heading: 'Prestwick Chase at PGA National Homes for Sale',
    tagline: 'Mid-1980s patio homes and golf-side townhomes with courtyards, lanais and a residents-only pool.',
    metaTitle: 'Prestwick Chase PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription: 'Prestwick Chase at PGA National: patio homes and townhomes listed live, county sizes and sales, published pet, rental and parking rules, and a map.',
    association: 'Prestwick Chase Homeowners Association, Inc.',
    manager: 'Triton',
    hero: 'flagPond',
    heroPosition: '50% 60%',
    distinguishing: 'Patio homes and townhomes by The Champion; residents’ pool',
    gate: POA_GATES,
    gateShort: 'POA guardhouses only; no gate of its own found',
    story: [
      'Prestwick Chase is two kinds of home in one association. Its website describes 226 units: 144 two and three-bedroom patio homes arranged in 36 groups of four, and 82 townhomes with a one-car garage and a screened lanai looking over The Champion course. The streets are Prestwick Circle and Prestwick Lane.',
      'It also publishes its rules, which makes the pet, rental, parking and maintenance terms below more concrete than for most neighborhoods we have written about. Documents change, so read the current set before you rely on any line of it.',
    ],
    golfNote: 'The POA describes Champion course views from some patios, and the association says its townhomes overlook The Champion. The county record shows which share of lots touch a golf parcel.',
    location: [
      'West-central part of PGA National, on Prestwick Circle and Prestwick Lane',
      'Near Coventry, Eagleton Lakes, Marlwood Estates and Dunbar Woods',
      'Reached from Ryder Cup Boulevard',
    ],
    ownership: {
      intro: 'These terms come from the association’s published rules, community standards and lease application. Owners carry more of the exterior than the word townhome might suggest.',
      items: [
        item('Exterior maintenance', 'The rules make owners responsible for maintaining and replacing exterior items including barrel roof tiles, windows, doors, garage doors, gutters and fences, to association standards and with approval.'),
        item('Landscaping and pavement', 'Owners keep up planting inside their lot. Roadways, parking spaces and driveways are association common space, and townhome owners maintain and repaint their driveways and lanai frames.'),
        item('Pool', 'A community pool for residents’ exclusive use; guests may use it with an owner or tenant present.'),
        item('Parking', 'Two spaces per unit, assigned for patio homes. Residents may not use guest spaces, and unauthorized parking is subject to towing.'),
        item('Vehicles', 'No trailers, campers, boats or vans larger than a minivan; commercial vehicles only for temporary service; no vehicle may overhang its space.'),
        item('Pets', 'No more than two dogs or cats combined, each no more than 25 pounds, registered with the association.'),
        item('Rentals', 'The 2026 lease application sets a minimum of one month, no more than four leases a year and no more than twelve consecutive months, with association and master approval. Ask for the application and any later amendment.'),
        item('Body paint, insurance, cable and reserves', 'Ask the manager for the declaration, budget, reserves and any assessment.'),
      ],
    },
    checklist: [
      'The lease amendment referred to in the lease application',
      'Whether the unit is a patio home or a townhome, and the condition of its roof tiles and windows',
    ],
    sources: [MASTER_RULES, { label: 'Prestwick Chase Homeowners Association', url: SOURCES.prestwick, used: 'Unit mix, pool and the association’s published documents' }, { label: 'Prestwick Chase rules and regulations', url: `${SOURCES.prestwickFiles}PWC%20-%20Rules%20%20Regulations%20Triton%2007-2025.pdf`, used: 'Pets, parking, vehicles, pool and owner maintenance' }, { label: 'Prestwick Chase lease application', url: `${SOURCES.prestwickFiles}PWC%20-%20Lease%20App%20%28Triton%29%204.21.26.pdf`, used: 'Lease term and frequency limits' }],
    faqs: [
      { q: 'Are Prestwick Chase homes townhomes?', a: 'Some are. The association describes 82 townhomes with a garage and screened lanai, and 144 patio homes grouped in fours. Know which you are looking at, because parking, outdoor space and upkeep differ.' },
      { q: 'What pets does Prestwick Chase allow?', a: 'The published rules allow up to two dogs or cats combined, each weighing no more than 25 pounds, registered with the association with veterinary records updated yearly.' },
      { q: 'How often can I rent out a Prestwick Chase home?', a: 'The 2026 lease application allows leases of at least one month, no more than four times a year and no longer than twelve consecutive months, with approval. The master rule of at least 30 days also applies, and the application mentions an amendment you should read.' },
      { q: 'Who replaces roof tiles and windows in Prestwick Chase?', a: 'The published rules put maintenance and replacement of exterior items, including barrel roof tiles, windows, doors and garage doors, on the owner, within association standards and with prior approval.' },
      { q: 'Where do residents and guests park?', a: 'Units are limited to two spaces, and patio homes have two assigned ones. Residents may not use guest parking, and vehicles parked without authorization can be towed.' },
    ],
    related: ['townhomes-of-marlwood-pga-national', 'windermere-pga-national', 'glenwood-pga-national', 'heather-run-pga-national', 'villas-of-glengary-pga-national'],
    priceCuts: [425_000, 500_000, 600_000],
    mlsNames: [{ subdivision: 'Prestwick Chase' }, { subdivision: 'Prestwick Chase At Pga National' }, { subdivision: 'Pga Resort Community Pl Of Prestwick Chase Unit 1' }, { subdivision: 'Pga Resort Community Pl Of Prestwick Chase Unit 2' }],
  },
  'windermere-pga-national': {
    form: 'townhome',
    dataFaqKeys: ['size', 'sold', 'exposure'],
    heading: 'Windermere at PGA National Townhomes for Sale',
    tagline: 'Mediterranean-style townhomes from the mid-1980s between the Fazio and Palmer courses, with a community pool.',
    metaTitle: 'Windermere PGA National Townhomes for Sale | Palm Beach Gardens',
    metaDescription: 'Windermere townhomes at PGA National: live listings matched by address, county sizes and 24-month sales, the community pool, HOA questions and a map.',
    association: 'Windermere Homeowners Association, Inc.',
    manager: 'Realtime Property Management',
    hero: 'bearTrap',
    heroPosition: '40% 40%',
    distinguishing: 'Mediterranean townhomes between The Fazio and The Palmer; pool',
    gate: POA_GATES,
    gateShort: 'POA guardhouses only; no gate of its own found',
    story: [
      'Windermere has a street of its own, Windermere Way, on the eastern side of PGA National. The association describes 131 townhomes set between the Fazio and Palmer golf courses, and the master association describes Mediterranean-style homes with two or three bedrooms, private entrances with wrought-iron gates and a community pool with a lounge area.',
      'The association publishes a few practical details worth knowing early: how touch-up painting works, where overnight parking is and is not allowed, and that new buyers contribute to reserves at closing. The governing documents themselves are behind an owner login, so request them through the seller or manager.',
    ],
    golfNote: 'The association places the neighborhood between The Fazio and The Palmer courses. The county record shows which share of lots touch a golf parcel or water.',
    location: [
      'Windermere Way, eastern side of PGA National',
      'Between Barclay Club, Villa D’Este, Ironwood and Bristol Club',
      'The Northlake Boulevard entrance at Ryder Cup Boulevard is the nearest way in and out',
    ],
    ownership: {
      intro: 'The association’s public pages answer some ownership questions and leave the larger ones, roofs, full repainting and insurance, to the documents.',
      items: [
        item('Homes', '131 townhomes (association), two and three bedrooms with private gated entries (POA).'),
        item('Pool', 'A community pool with a lounge area (POA).'),
        item('Touch-up paint', 'The association keeps touch-up paint; residents handle touch-ups and buy paint for larger areas.'),
        item('Parking and garages', 'Residents may not park overnight in common-area spaces such as those by the pool, which are for overnight guests; garage doors stay closed except for entry and exit.'),
        item('Reserve contribution at closing', 'The association’s site says new buyers pay a one-time amount at closing, tied to annual dues, into reserves.'),
        item('Roofs, full repainting and insurance', 'Request the declaration and budget to see who handles each.'),
        item('Cable and internet', 'The site lists a bulk telecom contact; ask whether service is included in the dues.'),
        item('Rentals and pets', 'The master association requires leases of 30 days or more, for the whole home, one lease at a time, with its approval, and does not allow subleases. Ask for Windermere’s own rules.'),
      ],
    },
    checklist: [
      'The reserve contribution due from you at closing',
      'Whether cable and internet are included in the dues',
    ],
    sources: [MASTER_RULES, { label: 'Windermere Homeowners Association', url: SOURCES.windermere, used: 'Home count, setting between courses, paint, parking, garage and reserve contribution notes' }],
    faqs: [
      { q: 'Where is Windermere in relation to the golf courses?', a: 'The homeowners association describes the neighborhood as set between the PGA National Fazio and Palmer courses. Views vary by townhome.' },
      { q: 'Is there an extra payment when you buy in Windermere?', a: 'The association’s website says new buyers make a one-time contribution to reserves at closing, calculated from annual dues. Ask for the current figure in the estoppel and settle in the contract who pays it.' },
      { q: 'Can residents park by the Windermere pool overnight?', a: 'No. The association says common-area spaces such as those near the pool are for overnight guests, not residents.' },
      { q: 'Does Windermere paint the townhomes?', a: 'Its public pages say the association keeps touch-up paint and residents take care of touch-ups, buying paint for larger areas. Check the documents for who handles a full repaint.' },
      { q: 'Windermere or Prestwick Chase?', a: 'Both are mid-1980s attached homes with golf nearby and their own pool. Prestwick Chase publishes detailed pet and lease rules and mixes patio homes with townhomes; Windermere is smaller and has recorded higher prices and larger homes.' },
    ],
    related: ['prestwick-chase-pga-national', 'townhomes-of-marlwood-pga-national', 'villas-of-burwick-and-thurston-pga-national', 'glenwood-pga-national', 'ironwood-pga-national'],
    priceCuts: [525_000, 600_000],
    mlsNames: [{ subdivision: 'Windermere At Pga National' }, { subdivision: 'Pga Resort Community Pl Of Windermere Unit 1' }, { subdivision: 'Pga Resort Community Pl Of Windermere Unit 2' }, { community: 'Windermere' }],
  },
  'monterey-pointe-pga-national': {
    form: 'villa',
    noun: 'zero-lot-line homes and attached villas',
    dataFaqKeys: ['size', 'sold', 'exposure', 'rent'],
    heading: 'Monterey Pointe at PGA National Homes for Sale',
    tagline: 'Mediterranean-style homes and attached villas from the 1990s, inside the 24-hour Eagleton gate.',
    metaTitle: 'Monterey Pointe PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription: 'Monterey Pointe at PGA National: homes and villas listed live, county sizes and 24-month sales, the Eagleton gate, pool, lease rules and a map.',
    association: 'Monterey Pointe Homeowners Association, Inc.',
    manager: 'Seacrest Services',
    hero: 'fairwaySunset',
    heroPosition: '60% 50%',
    distinguishing: 'Eagleton gate, own pool, homes and villas together',
    gate: EAGLETON_GATE,
    gateShort: 'Eagleton gate, guests registered 24 hours',
    story: [
      'Monterey Pointe is the larger of the neighborhoods in this part of Eagleton by home count, on Monterey Pointe Drive, Spyglass Way, Porta Vista Circle and Pinnacle Cove. The master association describes a stone-paved entry leading to a roundabout with a fountain, Mediterranean-inspired homes of about 1,600 to 2,600 square feet with two to four bedrooms, and a community pool with a cabana area and air-conditioned restrooms.',
      'It is a mix, and that matters when you compare prices. The county records some parcels as single-family homes and a little over half as townhouses, and the association’s welcome packet dated 2019 also describes individual homes and townhomes, including quad villas. Compare a detached home with detached sales and an attached villa with attached ones.',
    ],
    golfNote: 'The association’s 2019 welcome packet says some homes face The Palmer course and others face lakes. Check what a particular lot looks out on.',
    location: [
      'Inside the Eagleton gate, south of the resort',
      'Beside Augusta Pointe, The Masters, Diamond Head and Windermere',
      'The Northlake Boulevard entrance at Ryder Cup Boulevard is the nearest of the outer entrances',
    ],
    ownership: {
      intro: 'Monterey Pointe owners belong to their own homeowners association, to the Championship association that runs the Eagleton gate and shared areas, and to the PGA Property Owners Association.',
      items: [
        item('Three associations', 'Monterey Pointe Homeowners Association, the Championship Property Owners Association and the PGA Property Owners Association.'),
        item('Pool', 'A community pool, open dawn to dusk to residents and their guests, according to the 2019 welcome packet. A pool key goes with the home.'),
        item('Cable', 'The 2019 packet says basic cable is included in the maintenance fee. Check the current budget.'),
        item('Maintenance and roofs', 'The packet refers to a separate sheet dividing owner and association responsibilities. Ask for the current one, and for roof dates on the home.'),
        item('Rentals', 'The 2019 packet says a home may not be rented in the first year of ownership, and afterward for no less than 30 days with the association’s lease form. The master lease rules apply as well. Get the current rule in writing.'),
        item('Pets', 'The 2019 packet limits pets to two in total: dogs, cats or one of each. Ask for the current rule.'),
        item('Parking', 'The 2019 packet allows parking only on paved surfaces, bars work vehicles, trucks, panel vans, motorcycles and trailers from driveways overnight, and adds rules for the shared aprons at quad villas.'),
        item('Exterior changes', 'Prior written approval from the neighborhood architectural committee and the PGA POA, per the packet.'),
      ],
    },
    checklist: [
      'The current owner-versus-association responsibility sheet',
      'The current lease rule, including any first-year restriction',
      'Whether the home is detached, a villa or a quad villa on the declaration',
    ],
    sources: [MASTER_RULES, OLD_LIST, { label: 'Monterey Pointe HOA welcome packet, 2019', url: SOURCES.montereyPacket, used: 'Home mix, pool, cable, leasing, pets, parking and exterior approval, as of 2019' }],
    faqs: [
      { q: 'Are Monterey Pointe homes detached or attached?', a: 'Both. County records show detached single-family parcels and townhouse parcels, and the association’s 2019 welcome packet describes individual homes and townhomes. Check the type of the specific address before comparing prices or insurance.' },
      { q: 'Can I rent out a Monterey Pointe home right after I buy it?', a: 'The association’s 2019 welcome packet says no renting in the first year of ownership, then terms of at least 30 days with its lease form. Rules can be amended, so read the current documents before you count on rental income.' },
      { q: 'Is cable included in the Monterey Pointe fee?', a: 'The 2019 welcome packet says everyone receives basic cable in the maintenance fee. Confirm the service and provider in the current budget.' },
      { q: 'Monterey Pointe or Augusta Pointe?', a: 'Both sit inside the Eagleton gate. Augusta Pointe is a smaller street of larger detached homes with higher recorded prices; Monterey Pointe mixes villas with detached homes, has its own pool and starts lower.' },
    ],
    related: ['augusta-pointe-pga-national', 'villa-deste-pga-national', 'fairway-villas-pga-national', 'the-masters-pga-national', 'canterbury-pga-national'],
    priceCuts: [650_000, 800_000],
    mlsNames: [{ subdivision: 'Pga Resort Community Of Monterey Pointe' }, { subdivision: 'Monterey Pointe 2' }, { subdivision: 'Monterey Pointe 4' }, { subdivision: 'Monterey Pointe At Pga National' }, { community: 'Monterey Pointe' }],
  },
  'patio-homes-pga-national': {
    form: 'villa',
    noun: 'attached courtyard homes',
    dataFaqKeys: ['size', 'sold', 'exposure', 'gated'],
    heading: 'Patio Homes at PGA National for Sale',
    tagline: 'Attached courtyard homes from the early 1980s on one street, most of them touching the golf course.',
    metaTitle: 'Patio Homes PGA National for Sale | Palm Beach Gardens',
    metaDescription: 'Patio Homes at PGA National: courtyard homes on Old Meadow Way listed live, county sizes and 24-month sales, golf frontage, pool and a map.',
    association: 'PGA Patio Homeowners Association, Inc.',
    manager: 'RealManage',
    hero: 'oaks',
    heroPosition: '20% 60%',
    distinguishing: 'Courtyard homes, most lots touching golf, community pool',
    gate: POA_GATES,
    gateShort: 'POA guardhouses only',
    story: [
      'Patio Homes is one street, Old Meadow Way, east of the resort beside Glengary and Glenwood. The master association describes two and three bedroom attached homes in a courtyard style: each has a private courtyard, most have an enclosed garage or storage area, and layouts vary, with fireplaces, loft main bedrooms and split floor plans among them. It also lists a community pool and tree-lined streets.',
      'These are early-1980s homes on small lots, and the county records concrete tile on nearly all the roofs. What distinguishes them in the record is golf: a large majority of the lots share a boundary with a golf course parcel, an unusual share for an attached neighborhood at this price level.',
    ],
    golfNote: 'Check which course and hole a given lot faces, and walk the courtyard side before deciding.',
    location: [
      'Eastern part of PGA National, on Old Meadow Way',
      'Beside Glengary and Glenwood, with Villa D’Este to the south',
      'The PGA Boulevard entrances at Avenue of the Champions and Fairway Drive are the closest',
    ],
    ownership: {
      intro: 'These are attached homes under a homeowners association, so the declaration decides where your responsibility for walls, roof and courtyard ends.',
      items: [
        item('Home layout', 'Two and three bedroom attached courtyard homes with private courtyards; most with an enclosed garage or storage area (POA).'),
        item('Pool', 'A community pool, per the master association. Ask about hours, keys and guest rules.'),
        item('Roofs, paint and shared walls', 'Get the declaration and ask who repairs and replaces each, and the last roof date for the building.'),
        item('Courtyards and landscaping', 'Ask what the association maintains outside and inside the courtyard wall, and what approval a change needs.'),
        item('Insurance', 'Ask whether the association insures any part of the structure, and price your own policy early for a home of this age.'),
        item('Rentals and pets', 'The master association requires leases of 30 days or more, for the whole home, one lease at a time, with its approval, and does not allow subleases. Ask for the neighborhood’s own lease and pet rules.'),
        item('Parking', 'Check garage and driveway fit for your cars. Community rules prohibit overnight street parking and commercial vehicles.'),
      ],
    },
    checklist: [
      'The declaration section on shared walls, roofs and courtyards',
      'Permits for any enclosed courtyard or garage conversion',
    ],
    sources: [MASTER_RULES, OLD_LIST, CITY_ASSOCIATIONS],
    faqs: [
      { q: 'What is a Patio Homes courtyard home like?', a: 'The master association describes attached two and three bedroom homes, each with a private courtyard, with layouts that include fireplaces, loft main bedrooms and split plans. Tour more than one, because they differ.' },
      { q: 'Do Patio Homes have garages?', a: 'The master association says most have an enclosed garage or storage area. Confirm what a given home has, and whether an earlier owner converted it.' },
      { q: 'Is there a pool on Old Meadow Way?', a: 'Yes, the master association lists a community pool for the Patio Homes. It is separate from the resort pool, which is for club members and hotel guests.' },
      { q: 'Patio Homes or Glenwood?', a: 'They are neighbors from the same early years. Patio Homes are courtyard homes with far more golf frontage and higher recorded prices; Glenwood is two-story townhomes with tennis and racquetball among its amenities.' },
    ],
    related: ['heather-run-pga-national', 'club-cottages-pga-national', 'glenwood-pga-national', 'townhomes-of-marlwood-pga-national', 'preston-courts-pga-national'],
    priceCuts: [450_000, 550_000],
    mlsNames: [{ subdivision: 'Pga Patio Homes' }, { subdivision: 'Patio Homes' }, { community: 'Pga Patio Homes' }],
  },
  'legends-pga-national': {
    form: 'condo',
    dataFaqKeys: ['count', 'size', 'sold', 'gated'],
    heading: 'Legends at PGA National Condos for Sale',
    tagline: 'Three-bedroom condominium villas with garages from the late 1980s, on Legendary Circle near the resort.',
    metaTitle: 'Legends PGA National Condos for Sale | Palm Beach Gardens',
    metaDescription: 'Legends condos at PGA National: three-bedroom villas with garages listed live, county sizes and 24-month sales, pool, association questions, map.',
    association: 'Legends Condominium Association',
    manager: 'Triton Community Association Management',
    hero: 'flagPond',
    heroPosition: '65% 45%',
    distinguishing: 'Larger three-bedroom condo villas with garages and a pool',
    gate: POA_GATES,
    gateShort: 'POA guardhouses only',
    story: [
      'Legends is a condominium community on Legendary Circle, west of the resort between Townhomes of Marlwood and Ryder Cup Villas. The master association describes a Mediterranean flavor, three-bedroom villas with garages of about 1,900 to 2,200 square feet, many with lake or Champion course views, and a private pool and relaxation area.',
      'The county records every unit as three bedrooms, and the sizes sit in a narrow band. That makes Legends a condominium for buyers who want house-like room without a lot to look after, and it puts view, floor position, garage and the state of renovation at the center of any price comparison.',
    ],
    golfNote: 'The master association says many units look onto a lake or The Champion course. The county gives condo units no lot of their own, so judge the view unit by unit.',
    location: [
      'Western part of PGA National, on Legendary Circle',
      'Between Townhomes of Marlwood and Ryder Cup Villas',
      'The PGA Boulevard entrance at Ryder Cup Boulevard is the nearest of the outer entrances',
    ],
    ownership: {
      intro: 'Legends is a condominium: you own your unit and a share of the common elements, and the recorded declaration assigns maintenance and insurance.',
      items: [
        item('Units', 'Three-bedroom villas with garages (POA). Ask how the garage and any assigned space are described in the declaration.'),
        item('Pool', 'A private pool and relaxation area, per the master association.'),
        item('Roof, exterior and utilities', 'Get the budget and declaration to see what the assessment covers, including roof, paint, cable, water and pest control.'),
        item('Insurance', 'Ask for the master policy declarations page, its deductible and what your unit-owner policy must carry.'),
        item('Inspections and reserve study', THREE_STORY),
        item('Assessments and records', 'Ask for the reserve schedule, recent minutes and any special assessment passed or under discussion.'),
        item('Rentals and pets', 'The master association requires leases of 30 days or more, for the whole home, one lease at a time, with its approval, and does not allow subleases. Ask for the condominium’s own lease limits and pet rules.'),
        item('Seasonal ownership', 'Ask about water shutoff, hurricane shutter and unit-check rules for owners who are away.'),
      ],
    },
    checklist: [
      'The condo questionnaire your lender will need',
      'Entry details for the unit: floor, stairs and any elevator',
    ],
    sources: [MASTER_RULES, OLD_LIST, CITY_ASSOCIATIONS, ...STATUTES],
    faqs: [
      { q: 'How many bedrooms do Legends condos have?', a: 'Three. The master association describes three-bedroom villas, and the county bedroom records for the units agree.' },
      { q: 'Do Legends villas come with a garage?', a: 'The master association says the villas have garages. Confirm its size and how it is titled for the unit you are considering.' },
      { q: 'Do Legends condos have golf views?', a: 'Some do. The master association mentions lake and Champion course views for many homes, so ask for the unit’s exact position and stand on its patio or balcony.' },
      { q: 'Is Legends a good fit for a seasonal owner?', a: 'It can be, since the association looks after the common elements. Check who watches the unit while you are away, what the master policy covers and what the lease rules allow.' },
      { q: 'Legends or Lexington Green?', a: 'Both are condominiums with garages. Legends is smaller, with three bedrooms throughout and higher recorded prices; Lexington Green offers two and three bedroom plans further south beside Masters Park.' },
    ],
    related: ['ryder-cup-villas-pga-national', 'lexington-green-pga-national', 'townhomes-of-marlwood-pga-national', 'golf-villas-pga-national'],
    priceCuts: [600_000, 700_000],
    mlsNames: [{ subdivision: 'Legends Condo' }, { subdivision: 'Legends' }, { subdivision: 'Legends At Pga National' }, { community: 'Legends At Pga' }],
  },
  'dunbar-woods-pga-national': {
    form: 'condo',
    dataFaqKeys: ['count', 'size', 'sold', 'gated'],
    heading: 'Dunbar Woods at PGA National Condos for Sale',
    tagline: 'Mid-1980s condominiums on Duncan Circle beside preserve land, among the lowest recorded prices in these guides.',
    metaTitle: 'Dunbar Woods PGA National Condos for Sale | Palm Beach Gardens',
    metaDescription: 'Dunbar Woods condos at PGA National: live listings matched by address, county unit sizes and 24-month sales, the four condo associations and a map.',
    association: 'Dunbar Woods Condominium Associations No. 1 to No. 4 and the Dunbar Woods Property Owners Association',
    manager: 'Coastal Property Management (condominiums) and Hawk-Eye Management (property owners association)',
    hero: 'oaks',
    heroPosition: '80% 40%',
    distinguishing: 'Smaller condos beside preserve, four condo associations',
    gate: POA_GATES,
    gateShort: 'POA guardhouses only',
    story: [
      'Dunbar Woods is on Duncan Circle at the western side of PGA National, with Heather Run to the south. The master association describes two and three bedroom condominiums of about 1,000 to 1,350 square feet next to a 240-acre preserve. An older association description adds a community pool shared with Heather Run.',
      'Recorded prices here are among the lowest of any neighborhood with a guide, which draws first-time, seasonal and investment buyers alike. The detail to get right is structural: there are four separate condominium associations, divided by building number, plus a property owners association. Two units that look alike can sit under different budgets and reserves.',
    ],
    golfNote: 'The setting the master association describes is preserve rather than golf. Ask what a particular unit looks out on.',
    location: [
      'Western part of PGA National, on Duncan Circle',
      'Beside Heather Run, with Coventry to the south and Prestwick Chase to the east',
      'The entrances at Ryder Cup Boulevard on Northlake and PGA Boulevards serve this side',
    ],
    ownership: {
      intro: 'Check the building number first. The master association’s management list puts buildings 24 to 26 in Condo 1, 22 and 27 in Condo 2, 21 in Condo 3 and 28 to 32 in Condo 4.',
      items: [
        item('Which association', 'Four condominium associations by building number, and the Dunbar Woods Property Owners Association above them (POA management list, November 2025).'),
        item('Managers', 'Coastal Property Management for the four condominiums and Hawk-Eye Management for the property owners association, on the same list.'),
        item('Pool', 'An older association description gives Dunbar Woods and Heather Run a shared community pool. Ask which association runs it and what it costs you.'),
        item('Roof, exterior and utilities', 'Read the budget and declaration of the specific condominium to see what its assessment covers.'),
        item('Insurance', 'Ask for that condominium’s master policy, deductible and your required unit-owner coverage.'),
        item('Inspections and reserve study', THREE_STORY),
        item('Parking', 'Ask how many spaces go with the unit, whether they are assigned and where guests park. Community rules prohibit overnight street parking.'),
        item('Rentals and pets', 'The master association requires leases of 30 days or more, for the whole home, one lease at a time, with its approval, and does not allow subleases. Ask for the rules of the specific condominium.'),
      ],
    },
    checklist: [
      'The condominium number for the building',
      'Budgets from both the condominium and the property owners association',
    ],
    sources: [MASTER_RULES, OLD_LIST, MANAGER_LIST, CITY_ASSOCIATIONS, ...STATUTES],
    faqs: [
      { q: 'Why are there four Dunbar Woods condo associations?', a: 'The community was set up as separate condominiums. The master association’s management list assigns buildings 21 through 32 among Condo 1 to Condo 4, so budgets, reserves and rules can differ by building.' },
      { q: 'Is Dunbar Woods an affordable way into PGA National?', a: 'By recorded sales it is at the lower end of the neighborhoods with guides. Add the dues of both associations, the master assessment and insurance before judging what a unit costs to carry.' },
      { q: 'Does Dunbar Woods have a pool?', a: 'An older description from the master association lists a community pool shared with Heather Run. Ask the association about access before you rely on it.' },
      { q: 'Who manages Dunbar Woods?', a: 'On the master association’s list dated November 25, 2025, Coastal Property Management manages the four condominiums and Hawk-Eye Management the property owners association. Managers change, so confirm the contact when you order documents.' },
      { q: 'Dunbar Woods or Meadow Brook?', a: 'Both are late-1980s era condominium communities with similar recorded prices. Dunbar Woods sits by preserve on the west side under four associations; Meadow Brook is in the south on a lake under one.' },
    ],
    related: ['meadow-brook-pga-national', 'golf-villas-pga-national', 'lexington-green-pga-national', 'cypress-point-pga-national', 'heather-run-pga-national'],
    priceCuts: [275_000, 325_000],
    mlsNames: [{ subdivision: 'Dunbar Woods Condo I Ii And Iii In Or4410p782' }, { subdivision: 'Dunbar Woods Condo 4' }, { subdivision: 'Dunbar Woods' }, { community: 'Dunbar Woods' }],
  },
  'meadow-brook-pga-national': {
    form: 'condo',
    dataFaqKeys: ['count', 'size', 'sold', 'rent'],
    heading: 'Meadow Brook at PGA National Condos for Sale',
    tagline: 'Two and three bedroom condos from 1988 on Cypress Point Drive, overlooking a lake in the south of the community.',
    metaTitle: 'Meadow Brook PGA National Condos for Sale | Palm Beach Gardens',
    metaDescription: 'Meadow Brook condos at PGA National: live listings matched by address, county unit sizes and 24-month sales, lake setting, pool, questions and a map.',
    association: 'Meadow Brook at P.G.A. Condominium Association, Inc.',
    manager: 'Reef Property Services',
    hero: 'flagPond',
    heroPosition: '15% 55%',
    distinguishing: '1988 condos on a lake, one association, community pool',
    gate: POA_GATES,
    gateShort: 'POA guardhouses only',
    story: [
      'Meadow Brook, also written Meadowbrook, is a condominium community on Cypress Point Drive near the Northlake Boulevard side of PGA National. The master association describes buildings overlooking a lake with fountains, two and three bedroom units of about 1,250 to 1,410 square feet, and a community pool.',
      'The county records the units as built in 1988, with two bedrooms far more common than three. Because the plans repeat, recent sales within the community are a useful guide to value, adjusted for floor, lake view and how much of the unit has been replaced since the building was new.',
    ],
    golfNote: 'The setting the master association describes is the lake and its wildlife. Ask what a particular unit looks out on.',
    location: [
      'Southern part of PGA National, on Cypress Point Drive',
      'Beside Cypress Point, Lexington Green, Barclay Club and Canterbury',
      'The Northlake Boulevard entrance at Ryder Cup Boulevard is the nearest of the outer entrances',
    ],
    ownership: {
      intro: 'Meadow Brook is a condominium: the recorded declaration sets what the association repairs and insures and what falls to the unit owner.',
      items: [
        item('Units', 'Two and three bedroom condominium units (POA).'),
        item('Pool and lake', 'A community pool for residents and guests and a lake with fountains, per the master association.'),
        item('Roof, exterior and utilities', 'Get the current budget and declaration to see what is covered, including windows, doors and air conditioning.'),
        item('Insurance', 'Ask for the master policy declarations page and deductible, and quote your unit-owner policy before the inspection period ends.'),
        item('Inspections and reserve study', THREE_STORY),
        item('Parking', 'Ask whether a space is assigned, whether any garage goes with the unit and what guests do. Community rules prohibit overnight street parking.'),
        item('Rentals and pets', 'The master association requires leases of 30 days or more, for the whole home, one lease at a time, with its approval, and does not allow subleases. Ask for the condominium’s own lease limits and pet rules.'),
        item('Full-time or seasonal', 'Ask about away-season rules, such as water shutoff and unit checks, if you will not be here all year.'),
      ],
    },
    checklist: [
      'The condo questionnaire and recent financing history',
      'The age of the air conditioner, water heater and windows in the unit',
    ],
    sources: [MASTER_RULES, OLD_LIST, CITY_ASSOCIATIONS, ...STATUTES],
    faqs: [
      { q: 'Is it Meadow Brook or Meadowbrook?', a: 'Both spellings are in use. The association is registered on the City’s list as Meadow Brook at P.G.A. Condominium Association, and the master association’s description writes Meadowbrook. This page matches listings by street address, so either spelling appears.' },
      { q: 'What floor plans does Meadow Brook have?', a: 'Two and three bedroom units, about 1,250 to 1,410 square feet in the master association’s description. The county records far more two-bedroom units than three.' },
      { q: 'Is there a lake at Meadow Brook?', a: 'Yes, the master association describes the buildings overlooking a lake with fountains and wildlife. Not every unit has the same outlook.' },
      { q: 'Can I live in Meadow Brook year round?', a: 'Nothing in the sources used here limits it to seasonal use. If you plan to lease it instead, read the condominium’s lease rules along with the master rules.' },
    ],
    related: ['dunbar-woods-pga-national', 'cypress-point-pga-national', 'the-lakes-pga-national', 'lexington-green-pga-national', 'golf-villas-pga-national'],
    priceCuts: [300_000, 350_000],
    mlsNames: [{ subdivision: 'Meadowbrook At Pga Condo' }, { subdivision: 'Meadowbrook' }, { subdivision: 'Meadow Brook' }, { community: 'Meadowbrook' }],
  },
  'ironwood-pga-national': {
    dataFaqKeys: ['count', 'size', 'sold', 'exposure'],
    heading: 'Ironwood at PGA National Homes for Sale',
    tagline: 'Early-1980s single-family homes on Ironwood Way, along the edge of the Fazio course, with a neighborhood pool.',
    metaTitle: 'Ironwood PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription: 'Ironwood homes at PGA National: live listings matched by address, county sizes and 24-month sales, Fazio course setting, pool, HOA rules and a map.',
    association: 'Ironwood No. 1 Homeowners Association, Inc.',
    manager: 'Realtime Property Management',
    hero: 'oaks',
    heroPosition: '40% 35%',
    distinguishing: 'Compact 1980s homes by The Fazio, owner-maintained, own pool',
    gate: POA_GATES,
    gateShort: 'POA guardhouses only',
    story: [
      'Ironwood is a single street of detached homes on the eastern side of PGA National, between Windermere and Barclay Club. The master association describes single-family homes with private garages and individual mailboxes along the edge of the Fazio course, with a community pool, and layouts of two and three bedrooms. The county records three bedrooms for each home.',
      'The homes were built between 1981 and 1984 in a very tight range of sizes on small lots. That uniformity is useful: recorded prices sit close together, and the spread comes mainly from golf position and renovation. A dated interior here is a straightforward project to price, because many neighbors have the same footprint.',
    ],
    golfNote: 'The master association places Ironwood along the edge of The Fazio, first opened as The Haig. Check which lots back to the course and which face other homes.',
    location: [
      'Eastern part of PGA National, on Ironwood Way',
      'Between Windermere and Barclay Club, with Glengary to the north',
      'The entrances at Fairway Drive on PGA Boulevard and Ryder Cup Boulevard on Northlake serve this side',
    ],
    ownership: {
      intro: 'The association’s owner’s booklet, with rules adopted in 1997 and recorded with the county, puts most upkeep of a home on its owner. Rules can be amended, so ask for the current set.',
      items: [
        item('Exterior and roof', 'Under the 1997 rules each owner maintains the dwelling inside and out, including walls, paint, windows, doors, roof and gutters.'),
        item('Lawn and entry', 'Owners also maintain their own lawn and landscaping, the concrete apron to the street, and the entry way, privacy wall and gate.'),
        item('Pool', 'A neighborhood pool with its own rules, open dawn to dusk in the booklet, with no animals in the pool area.'),
        item('Rentals', 'The 1997 rules allow leasing no more than twice a year, for terms of at least three months, with board approval as well as PGA POA approval.'),
        item('Pets', 'The 1997 rules permit pets, with a written description filed with the board, no more than three dogs and four cats without its approval, leashes and designated walking areas.'),
        item('Vehicles', 'Parking is limited to paved lot areas and garages. Boats, trailers, commercial vehicles, campers and larger trucks are restricted.'),
        item('Insurance and changes', 'Plan on insuring the whole house, check roof age and wind mitigation, and get association and master approval before exterior changes.'),
      ],
    },
    checklist: [
      'The current rules, to compare with the 1997 booklet',
      'Roof age and permits, since the roof is the owner’s to replace',
    ],
    sources: [MASTER_RULES, OLD_LIST, { label: 'Ironwood owner’s information booklet, rules adopted 1997', url: SOURCES.ironwoodBooklet, used: 'Maintenance, pool, leasing, pet and parking rules as recorded' }],
    faqs: [
      { q: 'Who replaces the roof on an Ironwood home?', a: 'The owner, under the rules adopted in 1997, which also put exterior paint, windows, doors and gutters on the owner. Check the current documents for any later change.' },
      { q: 'Can I rent an Ironwood home month to month?', a: 'Not under the 1997 rules: they allow no more than two leases a year, each at least three months, with board and PGA POA approval.' },
      { q: 'Is there room to renovate in Ironwood?', a: 'Interiors are the usual project in homes of this age. Anything that changes the exterior needs approval from the association and the master architectural review, so ask before you buy on the strength of a plan.' },
      { q: 'Does Ironwood have its own pool?', a: 'Yes. The master association lists a community pool for residents and their guests, and the owner’s booklet sets out its rules.' },
      { q: 'Ironwood or Glengary?', a: 'Ironwood homes are compact, uniform and close together beside The Fazio. Glengary is custom single-family homes on larger lots, with higher recorded prices.' },
    ],
    related: ['barclay-club-pga-national', 'bristol-club-pga-national', 'canterbury-pga-national', 'coventry-pga-national', 'windermere-pga-national'],
    priceCuts: [550_000, 600_000],
    mlsNames: [{ subdivision: 'Ironwood At Pga National' }, { subdivision: 'Pga Resort Community Of Ironwood 1' }, { subdivision: 'Pga Resort Community Of Ironwood Pl 1' }, { subdivision: 'Ironwood' }, { community: 'Ironwood' }],
  },
  'augusta-pointe-pga-national': {
    dataFaqKeys: ['size', 'sold', 'exposure', 'club', 'rent'],
    heading: 'Augusta Pointe at PGA National Homes for Sale',
    tagline: 'Sixty single-family homes from the mid-1990s inside the Eagleton gate, split between golf and water.',
    metaTitle: 'Augusta Pointe PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription: 'Augusta Pointe at PGA National: 60 homes in the Eagleton gate listed live, county home and lot sizes, 24-month sales, golf and lake lots, a map.',
    association: 'Augusta Pointe at Eagleton Pointe',
    manager: 'Lang Management',
    hero: 'fairwaySunset',
    heroPosition: '25% 60%',
    distinguishing: 'Eagleton gate, larger detached homes, golf and lake lots',
    gate: EAGLETON_GATE,
    gateShort: 'Eagleton gate, guests registered 24 hours',
    story: [
      'Augusta Pointe is one street, Augusta Pointe Drive, in the Eagleton section south of the resort, next to Monterey Pointe, The Masters and Grand Cay. The master association groups it with Masters, Pinehurst, Diamond Head and General Pointe as the Eagleton Pointe neighborhoods, which an older description places largely along the Champion course and lakes.',
      'These are detached homes of the mid-1990s, larger than much of PGA National and in a fairly tight size range, mostly with three bedrooms and some with four. About half the lots touch golf in the county record and about half touch water, so outlook is the first thing that separates one address from another.',
    ],
    golfNote: 'An older master association description places the Eagleton Pointe neighborhoods along The Champion and lakes. Check which hole or lake a given lot faces.',
    location: [
      'Inside the Eagleton gate, on Augusta Pointe Drive',
      'Next to Monterey Pointe, The Masters and Grand Cay',
      'The Eagleton gatehouse controls the way in; the outer entrances are on Northlake and PGA Boulevards',
    ],
    ownership: {
      intro: 'Expect more than one layer: the neighborhood association, the Championship association for Eagleton’s shared areas and the PGA Property Owners Association.',
      items: [
        item('Which associations', 'The City’s association list carries both an Augusta Point and an Eagleton Pointe homeowners association. The estoppel letters show which of them charge a given home.'),
        item('Eagleton layer', 'The Championship Property Owners Association looks after the gatehouse, roads, landscaping and lighting shared by the Eagleton neighborhoods, and its assessment is in addition to the others.'),
        item('Roofs, paint and lawns', 'Ask how the association and owner split the work. Roof age and permits matter on homes of this age.'),
        item('Pool', 'Ask whether the home has a private pool and what shared pool, if any, the assessments give you.'),
        item('Insurance', 'Plan on insuring the whole house; ask for wind mitigation and four-point reports early.'),
        item('Rentals and pets', 'The master association requires leases of 30 days or more, for the whole home, one lease at a time, with its approval, and does not allow subleases. Ask for the neighborhood’s own lease and pet rules.'),
        item('Exterior changes', 'Neighborhood and master architectural approval before work starts.'),
      ],
    },
    checklist: [
      'Estoppel letters from every association that charges the home',
      'Survey showing the lot line against the golf or lake edge',
    ],
    sources: [MASTER_RULES, OLD_LIST, CITY_ASSOCIATIONS, { label: 'Championship Property Owners Association', url: SOURCES.championshipPoa, used: 'The Eagleton umbrella association' }],
    faqs: [
      { q: 'What extra association applies in Augusta Pointe?', a: 'Eagleton homes support the Championship Property Owners Association for the shared gate, roads, landscaping and lighting, on top of the neighborhood and master associations.' },
      { q: 'How do visitors get in to Augusta Pointe?', a: 'Through the Eagleton gate, which the master association lists among those registering guests around the clock. Set up your guest procedure with the association after closing.' },
      { q: 'Are Augusta Pointe homes zero lot line?', a: 'Check the survey and plat for the home you like. The county records detached single-family homes on small to mid-size lots.' },
      { q: 'Augusta Pointe or General Pointe?', a: 'Both belong to the Eagleton Pointe group. General Pointe is a tiny street of larger homes that rarely trades; Augusta Pointe has many more homes and so more frequent sales.' },
      { q: 'How does Augusta Pointe compare with Eagleton Lakes and Eagleton Cove?', a: 'All are detached homes inside the Eagleton gate. Eagleton Cove averages larger homes and Eagleton Lakes has its own community pool. Each page shows county sizes and recorded prices side by side.' },
    ],
    related: ['diamond-head-pga-national', 'general-pointe-pga-national', 'eagleton-lakes-pga-national', 'the-masters-pga-national', 'eagleton-estates-pga-national', 'monterey-pointe-pga-national'],
    priceCuts: [850_000, 1_000_000],
    mlsNames: [{ subdivision: 'Pga Resort Community Of Augusta At Eagleton' }, { community: 'Augusta Pointe' }, { subdivision: 'Augusta Pointe - Pga National' }],
  },
  'canterbury-pga-national': {
    dataFaqKeys: ['count', 'size', 'sold', 'exposure', 'gated'],
    heading: 'Canterbury at PGA National Homes for Sale',
    tagline: 'About a hundred Mediterranean-style single-family homes around lakes in the south, with a private pool and clubhouse.',
    metaTitle: 'Canterbury PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription: 'Canterbury homes at PGA National: live listings matched by address, county home and lot sizes, 24-month sales, lake lots, pool, clubhouse and a map.',
    association: 'Canterbury Homeowners Association, Inc.',
    manager: 'Sea Breeze Community Management',
    hero: 'flagPond',
    heroPosition: '45% 40%',
    distinguishing: 'Mediterranean homes, many on water, own pool and clubhouse',
    gate: POA_GATES,
    gateShort: 'POA guardhouses only',
    story: [
      'Canterbury sits on Canterbury Drive and Canterbury Circle near the Northlake Boulevard side of PGA National, between Barclay Club and Bristol Club. The master association describes a Mediterranean-inspired community of about 100 single-family homes with two to four bedrooms in one and two stories, and a private pool overlooking a lake, with a recreation center and clubhouse.',
      'The county dates most homes to the 1990s, later than many of the neighbors, and shows plenty of lots on water and very little golf. A sixteen-unit condominium, The Lakes, sits within Canterbury and shares its pool and clubhouse; those units are a separate association and are not counted in the figures here.',
    ],
    golfNote: 'Canterbury is a water setting more than a golf one: very few lots touch a golf course parcel.',
    location: [
      'Southern part of PGA National, on Canterbury Drive and Canterbury Circle',
      'Between Barclay Club and Bristol Club, with Windermere to the north',
      'The Northlake Boulevard entrance at Ryder Cup Boulevard is the nearest of the outer entrances',
    ],
    ownership: {
      intro: 'Canterbury owners belong to the Canterbury Homeowners Association and the PGA Property Owners Association.',
      items: [
        item('Pool and clubhouse', 'A private community pool and a recreation center and clubhouse by a lake (POA), shared with The Lakes condominium.'),
        item('Roofs, paint and lawns', 'Ask for the declaration to see what the association maintains and what is yours, and for the roof date.'),
        item('Lakes and lot lines', 'Ask where the lot ends relative to the water, and what the rules allow on the lake side.'),
        item('Insurance', 'Plan on insuring the whole house; get wind mitigation and roof information early.'),
        item('Rentals and pets', 'The master association requires leases of 30 days or more, for the whole home, one lease at a time, with its approval, and does not allow subleases. Ask for Canterbury’s own lease and pet rules.'),
        item('Parking', 'Confirm garage size for the plan. Community rules prohibit overnight street parking and commercial vehicles.'),
        item('Exterior changes', 'Association and master architectural approval before work starts.'),
      ],
    },
    checklist: [
      'Survey showing the lake edge and any easement',
      'Clubhouse and pool rules, including guests and rentals',
    ],
    sources: [MASTER_RULES, OLD_LIST, CITY_ASSOCIATIONS],
    faqs: [
      { q: 'Is Canterbury the same as The Lakes condominium?', a: 'No. The Lakes is a 16-unit condominium inside Canterbury with its own association. Its residents share the Canterbury pool and clubhouse.' },
      { q: 'Are Canterbury homes one or two stories?', a: 'Both. The master association describes one and two story designs with two to four bedrooms, and the county bedroom records show three as by far the most common.' },
      { q: 'How many Canterbury homes are on water?', a: 'The county parcel record shows a large share of lots touching a lake or canal; the figure near the top of this page gives the count. Ask which lake and what the view is from the main rooms.' },
      { q: 'Canterbury or Monterey Pointe?', a: 'Canterbury is detached homes behind the master guardhouses with its own pool and clubhouse. Monterey Pointe mixes homes and villas inside the 24-hour Eagleton gate, with higher recorded prices.' },
      { q: 'Canterbury, Bristol Club or Barclay Club?', a: 'All three are neighbors with detached homes. Canterbury is the later build with a clubhouse; Bristol Club has recorded lower prices; Barclay Club is the other lake-heavy choice. Compare county sizes on each page.' },
    ],
    related: ['barclay-club-pga-national', 'bristol-club-pga-national', 'ironwood-pga-national', 'villa-deste-pga-national', 'monterey-pointe-pga-national'],
    priceCuts: [575_000, 700_000],
    mlsNames: [{ subdivision: 'Canterbury At Pga National' }, { community: 'Canterbury At Pga National' }, { community: 'Canterbury' }, { subdivision: 'Canterbury' }],
  },
  'heather-run-pga-national': {
    form: 'villa',
    noun: 'single-story villas',
    dataFaqKeys: ['count', 'size', 'sold', 'exposure', 'gated'],
    heading: 'Heather Run at PGA National Villas for Sale',
    tagline: 'Single-story villas with garages on the preserve side of PGA National, built mainly in the late 1980s.',
    metaTitle: 'Heather Run PGA National Villas for Sale | Palm Beach Gardens',
    metaDescription: 'Heather Run villas at PGA National: live listings matched by address, county sizes and 24-month sales, single-story plans, preserve setting and map.',
    association: 'Heather Run Property Owners’ Association, Inc.',
    manager: 'Reef Property Services',
    hero: 'oaks',
    heroPosition: '65% 65%',
    distinguishing: 'Single-story villas with garages, preserve setting',
    gate: POA_GATES,
    gateShort: 'POA guardhouses only',
    story: [
      'Heather Run is at the western edge of PGA National on Mahogany Place, Sabal Palm Lane, Rosewood Way and Heather Run Terrace, just south of Dunbar Woods. The master association describes two and three bedroom single-story villas with garages in a quiet setting among the community’s natural preserve.',
      'One level and a garage is the draw, and it is not common at this recorded price level inside PGA National. The county lists the parcels as townhouses, with a narrow range of sizes and small lots. No lot touches a golf course; some touch water, and the rest of the outlook is landscaping, preserve or neighbors.',
    ],
    golfNote: 'Heather Run is chosen for the preserve side and single-level living rather than golf frontage.',
    location: [
      'Western part of PGA National, on Mahogany Place, Sabal Palm Lane, Rosewood Way and Heather Run Terrace',
      'South of Dunbar Woods, with Coventry and Prestwick Chase to the east',
      'The entrances at Ryder Cup Boulevard on Northlake and PGA Boulevards serve this side',
    ],
    ownership: {
      intro: 'Heather Run has a property owners’ association; its declaration decides how roofs, walls and grounds are shared between owner and association.',
      items: [
        item('Home layout', 'Two and three bedroom single-story villas with garages (POA).'),
        item('Pool', 'An older association description gives Heather Run and Dunbar Woods a shared community pool. Ask about access and who maintains it.'),
        item('Roofs, paint and lawns', 'Get the declaration and budget to see what the association handles, and the roof date for the building.'),
        item('Insurance', 'Ask whether the association insures any part of the structure, and price your own policy early.'),
        item('Courtyards and patios', 'Ask which outdoor areas are yours to use and change, and what approval an enclosure needs.'),
        item('Rentals and pets', 'The master association requires leases of 30 days or more, for the whole home, one lease at a time, with its approval, and does not allow subleases. Ask for Heather Run’s own lease and pet rules.'),
        item('Parking', 'Check the garage and driveway against your cars. Community rules prohibit overnight street parking.'),
      ],
    },
    checklist: [
      'The maintenance split in the declaration, in writing',
      'Flood zone and preserve buffer for the specific lot',
    ],
    sources: [MASTER_RULES, OLD_LIST, CITY_ASSOCIATIONS],
    faqs: [
      { q: 'Are Heather Run villas all one level?', a: 'The master association describes single-story villas. Confirm the layout of the home itself, including any step down to the patio or garage.' },
      { q: 'Why do Heather Run homes show as townhouses?', a: 'That is the county’s parcel class for these attached homes. The master association calls them villas, and a search that filters out townhomes can miss them.' },
      { q: 'Is Heather Run next to a preserve?', a: 'The master association describes it as situated among PGA National’s natural preserve. Ask what lies behind a particular lot.' },
      { q: 'Heather Run or Patio Homes?', a: 'Heather Run is single-level villas from the late 1980s on the preserve side. Patio Homes are courtyard homes from the early 1980s near the resort, many with lofts and most on golf lots.' },
    ],
    related: ['patio-homes-pga-national', 'club-cottages-pga-national', 'prestwick-chase-pga-national', 'windermere-pga-national', 'preston-courts-pga-national'],
    priceCuts: [475_000, 525_000],
    mlsNames: [{ subdivision: 'Pga Resort Community Of Heather Run' }, { community: 'Heather Run' }, { subdivision: 'Heather Run At Pga National' }, { subdivision: 'Heather Run' }],
  },
  'townhomes-of-marlwood-pga-national': {
    form: 'townhome',
    dataFaqKeys: ['count', 'size', 'sold', 'exposure', 'club'],
    heading: 'Townhomes of Marlwood at PGA National for Sale',
    tagline: 'Townhomes with double garages on Edinburgh Drive, between Marlwood Estates, Burwick and Legends.',
    metaTitle: 'Townhomes of Marlwood for Sale | PGA National, Palm Beach Gardens',
    metaDescription: 'Townhomes of Marlwood at PGA National: live listings matched by address, county sizes and 24-month sales, double garages, pool and spa, and a map.',
    association: 'Townhomes of Marlwood',
    manager: 'GRS Community Management',
    hero: 'fairwaySunset',
    heroPosition: '80% 55%',
    distinguishing: 'Townhomes with double garages, pool and spa, by Marlwood Park',
    gate: POA_GATES,
    gateShort: 'POA guardhouses only',
    story: [
      'Townhomes of Marlwood is on Edinburgh Drive, northwest of the resort. The master association describes two and three bedroom residences of about 1,700 to 1,900 square feet, some with golf views, each with a double garage and a back patio, plus a community pool and spa and the neighboring Marlwood Park.',
      'The name invites confusion with Marlwood Estates next door. They are separate neighborhoods with separate plats and managers: the estates are custom detached homes, the townhomes an attached community built from 1982 to 1987. County sizes range more widely than the association’s description suggests, so check the plan and any additions for each address.',
    ],
    golfNote: 'About half the lots touch a golf course parcel in the county record, and the master association says some homes have golf views. Check which hole a given patio faces.',
    location: [
      'North-western part of PGA National, on Edinburgh Drive',
      'Beside Burwick, Marlwood Estates, Legends and Golf Villas',
      'The PGA Boulevard entrance at Ryder Cup Boulevard is the nearest of the outer entrances',
    ],
    ownership: {
      intro: 'These are townhomes with shared walls, under their own association and the PGA Property Owners Association.',
      items: [
        item('Home layout', 'Two and three bedroom townhomes, each with a double garage and back patio (POA).'),
        item('Pool, spa and park', 'A community pool and spa (POA), next to the master association’s Marlwood Park with its playground, half-court basketball and gazebo.'),
        item('Roofs, paint and shared walls', 'Ask for the declaration to see who repairs and replaces each, and the roof date for the building.'),
        item('Lawns and patios', 'Ask who maintains the grounds and what approval a patio screen or extension needs.'),
        item('Insurance', 'Ask what the association insures and what each owner must carry on a townhome.'),
        item('Rentals and pets', 'The master association requires leases of 30 days or more, for the whole home, one lease at a time, with its approval, and does not allow subleases. Ask for the neighborhood’s own lease and pet rules.'),
        item('Parking', 'Check the garage fit for two cars. Community rules prohibit overnight street parking and commercial vehicles.'),
      ],
    },
    checklist: [
      'The association’s exact legal name on the estoppel',
      'Permits for any enclosed or extended patio',
    ],
    sources: [MASTER_RULES, OLD_LIST, { label: 'PGA POA: parks', url: SOURCES.poaParks, used: 'Marlwood Park beside the townhomes' }],
    faqs: [
      { q: 'Are the Townhomes of Marlwood part of Marlwood Estates?', a: 'No. They are neighbors with similar names but separate county plats and separate managers. Marlwood Estates is custom detached homes; the Townhomes of Marlwood are attached.' },
      { q: 'Do Marlwood townhomes have two-car garages?', a: 'The master association says each townhome has a double garage and a back patio. Confirm that an earlier owner has not converted it.' },
      { q: 'What is next to the Townhomes of Marlwood?', a: 'Marlwood Park, a master association park with a playground, half-court basketball and a gazebo by a preserve, alongside the community’s own pool and spa.' },
      { q: 'Marlwood townhomes, Prestwick Chase or Windermere?', a: 'All are 1980s attached homes. The Marlwood townhomes offer double garages in the north near the resort; Prestwick Chase publishes detailed rules and has one-car garages in its older description; Windermere sits between two courses further southeast.' },
    ],
    related: ['villas-of-burwick-and-thurston-pga-national', 'prestwick-chase-pga-national', 'windermere-pga-national', 'glenwood-pga-national', 'legends-pga-national'],
    priceCuts: [500_000, 650_000],
    mlsNames: [{ subdivision: 'Pga Resort Community Of Townhomes Of Marlwood' }, { subdivision: 'Townhomes Of Marlwood' }, { subdivision: 'Townhomes Of Marlwood At Pga National' }, { community: 'Townhomes Of Marlwood' }],
  },
  'diamond-head-pga-national': {
    dataFaqKeys: ['count', 'size', 'sold', 'exposure', 'gated', 'manager'],
    heading: 'Diamond Head at PGA National Homes for Sale',
    tagline: 'Mid-1990s single-family homes on one street inside the Eagleton gate, most of them touching golf.',
    metaTitle: 'Diamond Head PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription: 'Diamond Head at PGA National: live listings matched by address, county home and lot sizes, 24-month sales, golf and water lots, Eagleton gate, a map.',
    association: 'Eagleton Pointe Homeowners Association, Inc.',
    manager: 'Lang Management',
    hero: 'bearTrap',
    heroPosition: '35% 60%',
    distinguishing: 'Eagleton gate, three to five bedrooms, golf and water lots',
    gate: EAGLETON_GATE,
    gateShort: 'Eagleton gate, guests registered 24 hours',
    story: [
      'Diamond Head is a single street, Diamond Head Way, in the Eagleton section south of the resort. The county records detached homes built from 1995 to 1998 with three to five bedrooms, a wider spread of sizes than most of its Eagleton neighbors, and concrete tile roofs throughout.',
      'The lots are compact for the size of the houses, and outlook does a lot of the work: most lots share a boundary with a golf course parcel and many also touch water. Two homes with the same floor area can sit far apart in price on view, pool and renovation, so compare them on those before comparing price per square foot.',
    ],
    golfNote: 'An older master association description places the Eagleton Pointe neighborhoods largely along The Champion and lakes. Ask which hole or lake a given lot faces.',
    location: [
      'Inside the Eagleton gate, off Championship Drive and General Drive',
      'On Diamond Head Way, near The Masters, Augusta Pointe and Pinehurst',
      'South of the resort; the outer entrances are on Northlake and PGA Boulevards',
    ],
    ownership: {
      intro: 'Expect two layers above the house: the Eagleton Pointe Homeowners Association, which the Championship association says covers The Masters, Diamond Head, Pinehurst, Augusta Pointe and General Pointe, and the PGA Property Owners Association. The Championship association’s costs reach owners through their homeowners association.',
      items: [
        item('Association', 'Eagleton Pointe Homeowners Association, shared with four other neighborhoods, plus the PGA Property Owners Association.'),
        item('Eagleton shared areas', 'The Championship Property Owners Association runs the Championship Drive gatehouse and the resident entry on General Drive, keeps the landscaping on both roads, negotiates the communities’ cable contract and arranges storm cleanup in areas outside the homeowners associations.'),
        item('Roofs, paint and lawns', 'Ask for the declaration to see what the association maintains and what is yours. Every county roof record here reads concrete tile, so ask for its age and underlayment history.'),
        item('Pools', 'Ask whether the home has a private pool, its permit history, and what shared pool, if any, the assessments give you.'),
        item('Insurance', 'Plan on insuring the whole house; ask for wind mitigation and four-point reports early.'),
        item('Rentals and pets', 'The master association requires leases of 30 days or more, for the whole home, one lease at a time, with its approval, and does not allow subleases. Ask for the association’s own lease and pet rules.'),
        item('Exterior changes', 'Association and master architectural approval before work starts.'),
      ],
    },
    checklist: [
      'Estoppel letters from every association that charges the home',
      'Survey showing the lot line against the golf or lake edge',
    ],
    sources: [MASTER_RULES, OLD_LIST, { label: 'Championship Property Owners Association', url: SOURCES.championshipAbout, used: 'The Eagleton Pointe association and what the Eagleton umbrella association looks after' }],
    faqs: [
      { q: 'Is Diamond Head on The Champion course?', a: 'Many Diamond Head lots touch a golf course parcel in the county record, and an older master association description places the Eagleton Pointe neighborhoods along The Champion and lakes. Confirm the course and hole for the address you are considering.' },
      { q: 'How large are Diamond Head homes compared with the rest of Eagleton Pointe?', a: 'The county sizes spread widely here, from about 2,300 square feet at the lower end to well over 3,000. Compare the specific plan, not the street average.' },
      { q: 'Diamond Head or The Masters?', a: 'Both are Eagleton Pointe streets with plenty of golf lots. Diamond Head is newer, larger on county sizes and recorded higher prices; The Masters is the earlier-1990s choice at a lower recorded median.' },
    ],
    related: ['the-masters-pga-national', 'augusta-pointe-pga-national', 'pinehurst-pga-national', 'eagleton-estates-pga-national', 'general-pointe-pga-national'],
    priceCuts: [900_000, 1_100_000],
    mlsNames: [{ subdivision: 'Diamond Head' }, { subdivision: 'Diamond Head - Pga National' }, { subdivision: 'Diamond Head In Pga National' }, { subdivision: 'Pga National Diamond Head' }, { community: 'Diamond Head' }],
  },
  'the-masters-pga-national': {
    dataFaqKeys: ['count', 'size', 'sold', 'exposure', 'rent'],
    heading: 'The Masters at PGA National Homes for Sale',
    tagline: 'Early-1990s single-family homes on Masters Way, inside the Eagleton gate with golf on most lots.',
    metaTitle: 'The Masters PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription: 'The Masters at PGA National: live listings matched by address, county home and lot sizes, 24-month sales, golf lots, Eagleton gate and a map.',
    association: 'Eagleton Pointe Homeowners Association, Inc.',
    manager: 'Lang Management',
    hero: 'fairwaySunset',
    heroPosition: '40% 45%',
    distinguishing: 'Eagleton gate, compact 1990s homes, mostly golf lots',
    gate: EAGLETON_GATE,
    gateShort: 'Eagleton gate, guests registered 24 hours',
    story: [
      'The Masters, recorded by the county as Masters at Eagleton, runs along Masters Way inside the Eagleton gate. The homes are detached, built from 1991 to 1993, mostly with three bedrooms, under concrete tile roofs.',
      'Sizes here sit at the modest end of Eagleton’s single-family streets, and about two lots in three touch a golf course parcel. For a buyer who wants the 24-hour gate and a golf boundary without a very large house to run, this is one of the streets to compare first.',
    ],
    golfNote: 'Check which course and hole the lot backs to, and stand on the patio at the time of day you would use it.',
    location: [
      'Inside the Eagleton gate, off Championship Drive and General Drive',
      'On Masters Way, near Diamond Head, Monterey Pointe and Augusta Pointe',
      'Not to be confused with Masters Park, the master association’s park',
    ],
    ownership: {
      intro: 'Expect two layers above the house: the Eagleton Pointe Homeowners Association, which the Championship association says covers The Masters, Diamond Head, Pinehurst, Augusta Pointe and General Pointe, and the PGA Property Owners Association. The Championship association’s costs reach owners through their homeowners association.',
      items: [
        item('Association', 'Eagleton Pointe Homeowners Association and the PGA Property Owners Association.'),
        item('Eagleton shared areas', 'The Championship Property Owners Association runs the Championship Drive gatehouse and the resident entry on General Drive, keeps the landscaping on both roads, negotiates the communities’ cable contract and arranges storm cleanup in areas outside the homeowners associations.'),
        item('Roofs and exterior', 'Homes from the early 1990s: ask for roof age, underlayment history, window and air-conditioner dates and the permits behind them.'),
        item('Lawns and landscaping', 'Ask what the association cuts and trims, and what stays with the owner.'),
        item('Insurance', 'Get wind mitigation and four-point reports during the inspection period and quote the house before it ends.'),
        item('Rentals and pets', 'The master association requires leases of 30 days or more, for the whole home, one lease at a time, with its approval, and does not allow subleases. Ask for the association’s own lease and pet rules.'),
        item('Parking', 'Check the garage against your cars. Community rules prohibit overnight street parking and commercial vehicles.'),
      ],
    },
    checklist: [
      'The Eagleton Pointe budget and what share goes to the Championship association',
      'Golf-side rules on fences, screens and landscaping',
    ],
    sources: [MASTER_RULES, OLD_LIST, { label: 'Championship Property Owners Association', url: SOURCES.championshipAbout, used: 'The Eagleton Pointe association and what the Eagleton umbrella association looks after' }],
    faqs: [
      { q: 'Is The Masters the same as Masters at Eagleton?', a: 'Yes. Masters at Eagleton is the county plat name and the one listing agents most often type; the master association calls the neighborhood Masters. This page matches homes on Masters Way by address, so the spelling does not matter.' },
      { q: 'Does The Masters have anything to do with Masters Park?', a: 'Only the name. Masters Park is a master association park open to all owners, with a jogging path, fitness stations, gardens and a gazebo.' },
      { q: 'What should I check on a Masters home of this age?', a: 'Roof, plumbing, electrical panel, windows and air conditioning. Ask for permits and dates rather than a description such as updated.' },
      { q: 'The Masters or Pinehurst?', a: 'Both are early-1990s Eagleton Pointe streets. The Masters is rich in golf lots; the county record shows no golf boundary on Pinehurst, whose homes run somewhat larger with a higher recorded median.' },
    ],
    related: ['diamond-head-pga-national', 'pinehurst-pga-national', 'augusta-pointe-pga-national', 'monterey-pointe-pga-national', 'coventry-pga-national'],
    priceCuts: [700_000, 825_000],
    mlsNames: [{ subdivision: 'Masters At Eagleton 1' }, { subdivision: 'Masters At Eagleton At Pga National' }, { subdivision: 'Masters At Eagleton' }, { subdivision: 'Masters At Eagleton 1-A' }, { community: 'Masters At Eagleton' }],
  },
  'pinehurst-pga-national': {
    dataFaqKeys: ['count', 'size', 'sold', 'built', 'gated'],
    heading: 'Pinehurst at PGA National Homes for Sale',
    tagline: 'Thirty single-family homes on Pinehurst Way inside the Eagleton gate, with water rather than golf along the lot lines.',
    metaTitle: 'Pinehurst PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription: 'Pinehurst at PGA National: 30 homes in the Eagleton gate listed live by address, county home and lot sizes, 24-month sales, lake lots and a map.',
    association: 'Eagleton Pointe Homeowners Association, Inc.',
    manager: 'Lang Management',
    hero: 'flagPond',
    heroPosition: '75% 60%',
    distinguishing: 'Small Eagleton street, water lots, no golf boundary',
    gate: EAGLETON_GATE,
    gateShort: 'Eagleton gate, guests registered 24 hours',
    story: [
      'Pinehurst is one of the smaller streets in Eagleton: thirty detached homes on Pinehurst Way, built from 1992 to 1995, most with three bedrooms and all recorded with concrete tile roofs.',
      'It differs from its neighbors in outlook. The county parcel record puts no Pinehurst lot against a golf course, while twelve of the thirty touch a lake or canal. Buyers who want the Eagleton gate and prefer water, or simply no golf balls near the pool, should put it on the list, knowing that few homes trade in a year.',
    ],
    golfNote: 'Pinehurst is a water and garden outlook in the county record.',
    location: [
      'Inside the Eagleton gate, off Championship Drive and General Drive',
      'On Pinehurst Way',
      'A different neighborhood from Pinehurst Gardens, which is outside PGA National',
    ],
    ownership: {
      intro: 'Expect two layers above the house: the Eagleton Pointe Homeowners Association, which the Championship association says covers The Masters, Diamond Head, Pinehurst, Augusta Pointe and General Pointe, and the PGA Property Owners Association. The Championship association’s costs reach owners through their homeowners association.',
      items: [
        item('Association', 'Eagleton Pointe Homeowners Association plus the PGA Property Owners Association.'),
        item('Eagleton shared areas', 'The Championship Property Owners Association runs the Championship Drive gatehouse and the resident entry on General Drive, keeps the landscaping on both roads, negotiates the communities’ cable contract and arranges storm cleanup in areas outside the homeowners associations.'),
        item('Water lots', 'Ask where the lot ends, who maintains the bank and what the rules allow on the water side.'),
        item('Roofs, paint and lawns', 'Ask how the association and owner split the work, and for the roof date.'),
        item('Insurance', 'Plan on insuring the whole house; ask for wind mitigation and flood-zone information.'),
        item('Rentals and pets', 'The master association requires leases of 30 days or more, for the whole home, one lease at a time, with its approval, and does not allow subleases. Ask for the association’s own lease and pet rules.'),
        item('Exterior changes', 'Written approval from the association and the master architectural review first.'),
      ],
    },
    checklist: [
      'Survey showing the water edge and any drainage easement',
      'Recent minutes covering the lake banks',
    ],
    sources: [MASTER_RULES, OLD_LIST, { label: 'Championship Property Owners Association', url: SOURCES.championshipAbout, used: 'The Eagleton Pointe association and what the Eagleton umbrella association looks after' }],
    faqs: [
      { q: 'Are any Pinehurst homes on the golf course?', a: 'The county parcel record shows no Pinehurst lot sharing a boundary with a golf course parcel. A view toward a course from a particular home is possible, so look for yourself.' },
      { q: 'Is Pinehurst the same as Pinehurst at Eagleton?', a: 'Yes. The county plat and many listings use PGA Resort Community of Pinehurst at Eagleton, and this page matches Pinehurst Way addresses.' },
      { q: 'How often do Pinehurst homes sell?', a: 'Not often, with only thirty on the street. If nothing is listed, ask for alerts and look at The Masters, Diamond Head and Eagleton Lakes in the meantime.' },
      { q: 'Pinehurst or Eagleton Lakes?', a: 'Both lean toward water inside the Eagleton gate. Eagleton Lakes is much larger with its own community pool and sells more often; Pinehurst is a short single street with larger typical sizes.' },
    ],
    related: ['the-masters-pga-national', 'eagleton-lakes-pga-national', 'diamond-head-pga-national', 'eagleton-cove-pga-national', 'coventry-pga-national'],
    priceCuts: [800_000, 950_000],
    mlsNames: [{ subdivision: 'Pga Resort Community Of Pinehurst At Eagleton' }, { subdivision: 'Pga Resort Community Pl Of Pinehurst At Eagleton' }],
  },
  'coventry-pga-national': {
    dataFaqKeys: ['count', 'size', 'sold', 'exposure', 'club', 'rent'],
    heading: 'Coventry at PGA National Homes for Sale',
    tagline: 'Fifty-eight single-family homes from the later 1980s on Coventry Place, about half of them touching golf.',
    metaTitle: 'Coventry PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription: 'Coventry at PGA National: live listings matched by address, county home and lot sizes, 24-month sales, golf lots, private pool and a map.',
    association: 'Coventry at PGA National Homeowners Association',
    manager: 'Lang Management',
    hero: 'fairwaySunset',
    heroPosition: '70% 35%',
    distinguishing: 'Uniform 1980s homes, golf lots, neighborhood pool',
    gate: POA_GATES,
    gateShort: 'POA guardhouses only',
    story: [
      'Coventry is on Coventry Place, on the western side of PGA National near Prestwick Chase and Heather Run. The master association describes 58 single-family homes of two to three bedrooms beside the course now called The Palmer, with a private community pool and relaxation area. The county records the same 58 homes, built in 1986 and 1987, mostly with three bedrooms.',
      'Home and lot sizes are unusually consistent, so condition and golf position explain much of the price spread. One detail stands out in the county record: nearly all the roofs are asphalt or composition shingle, where many PGA National neighborhoods show tile. Roof age matters to insurers, so ask early.',
    ],
    golfNote: 'The master association places Coventry beside The Palmer, once called The General. Confirm which lots back to the course.',
    location: [
      'Western part of PGA National, on Coventry Place',
      'Near Prestwick Chase, Heather Run and Dunbar Woods',
      'The entrances at Ryder Cup Boulevard on Northlake and PGA Boulevards serve this side',
    ],
    ownership: {
      intro: 'Coventry owners belong to the neighborhood homeowners association and the PGA Property Owners Association.',
      items: [
        item('Pool', 'A private community pool and relaxation area, per the master association.'),
        item('Roofs', 'County records read asphalt or composition shingle for nearly every home. Ask for the replacement date, who pays for it and how an insurer will treat it.'),
        item('Paint and lawns', 'Ask for the declaration and budget to see what the association maintains.'),
        item('Insurance', 'Plan on insuring the whole house; get a wind mitigation and four-point inspection before the inspection period ends.'),
        item('Rentals and pets', 'The master association requires leases of 30 days or more, for the whole home, one lease at a time, with its approval, and does not allow subleases. Ask for Coventry’s own lease and pet rules.'),
        item('Parking', 'Check garage and driveway fit. Community rules prohibit overnight street parking and commercial vehicles.'),
        item('Exterior changes', 'Association and master architectural approval before work starts, including roof material changes.'),
      ],
    },
    checklist: [
      'Roof permit and remaining life in writing',
      'Pool rules, hours and guest limits',
    ],
    sources: [MASTER_RULES, OLD_LIST, CITY_ASSOCIATIONS],
    faqs: [
      { q: 'Does Coventry have its own pool?', a: 'Yes, the master association lists a private community pool and relaxation area for Coventry. It is separate from the resort pool, which serves club members and hotel guests.' },
      { q: 'Why do Coventry roofs matter to a buyer?', a: 'The county record shows shingle on nearly all of them. Shingle generally has a shorter service life than tile and insurers ask its age, so get the date and a roof inspection.' },
      { q: 'Which golf course is Coventry on?', a: 'The master association describes it alongside The Palmer, which older descriptions call The General. About half the lots touch a golf course parcel in the county record.' },
      { q: 'Coventry or Ironwood?', a: 'Both are 1980s single-family streets with their own pools behind the master guardhouses. Coventry homes are considerably larger and record higher prices; Ironwood is compact and sits along The Fazio.' },
    ],
    related: ['the-masters-pga-national', 'ironwood-pga-national', 'villa-deste-pga-national', 'canterbury-pga-national', 'fairway-villas-pga-national'],
    priceCuts: [700_000, 850_000],
    mlsNames: [{ subdivision: 'Pga Resort Community Of Coventry' }, { subdivision: 'Coventry At Pga National' }, { subdivision: 'Coventry' }, { community: 'Coventry' }, { community: 'Coventry At Pga National Resort' }],
  },
  'preston-courts-pga-national': {
    form: 'villa',
    noun: 'zero-lot-line and courtyard homes',
    dataFaqKeys: ['count', 'size', 'sold', 'rent'],
    heading: 'Preston Courts at PGA National Homes for Sale',
    tagline: 'Twenty-five Mediterranean zero-lot-line homes inside the Preston gate, with irrigation and landscaping through the association.',
    metaTitle: 'Preston Courts PGA National Homes for Sale | Palm Beach Gardens',
    metaDescription: 'Preston Courts at PGA National: 25 courtyard homes in the Preston gate, listed live by address, county sizes and recorded sales, HOA scope, map.',
    association: 'Preston Courts at PGA National HOA, Inc.',
    manager: 'Harbor Management',
    hero: 'oaks',
    heroPosition: '30% 45%',
    distinguishing: 'Small gated courtyard enclave, landscaping through the HOA',
    gate: 'Preston Courts sits inside the Preston gated community, and the POA lists the Preston gate among those where guests are registered 24 hours a day.',
    gateShort: 'Preston gate, guests registered 24 hours (POA)',
    story: [
      'Preston Courts is a small enclave on Woodsmuir Court inside the Preston gate, at the southern end of PGA National. The master association describes 25 zero-lot-line Mediterranean homes, a mix of single-family, attached and courtyard homes with pools, where the association takes care of irrigation and landscaping and keeps a community pool for homes without their own.',
      'It is the lower-maintenance way into the Preston gate. The county records most parcels as single-family homes and a few as townhouses, built from 1990 to 1994, mostly with three bedrooms, and shows no lot against golf or water. Very few change hands, so treat any single recorded price as one house, not a market.',
    ],
    golfNote: 'The county record shows no Preston Courts lot sharing a boundary with a golf course. The draw is the gate and the courtyard layout.',
    location: [
      'Southern end of PGA National, on Woodsmuir Court',
      'Inside the Preston gate beside the Preston estate homes',
      'The Northlake Boulevard entrance at Ryder Cup Boulevard is the nearest of the outer entrances',
    ],
    ownership: {
      intro: 'Preston Courts has its own homeowners association inside the Preston gated community, which has a separate Preston association, under the PGA Property Owners Association.',
      items: [
        item('Irrigation and landscaping', 'Included in the association’s responsibilities, per the master association.'),
        item('Pools', 'Some homes have private pools; a community pool serves those without.'),
        item('Detached or attached', 'The mix includes single-family, attached and courtyard homes, and an older description mentions four attached duplexes. Check the type of the address.'),
        item('Roofs', 'The county records tile on most homes and wood shake on a few. Ask who replaces the roof, its material and its date.'),
        item('Gate and second association', 'Ask which charges come from Preston Courts and which from the Preston association for the gate.'),
        item('Insurance', 'Ask what, if anything, the association insures on attached homes, and quote your own policy early.'),
        item('Rentals and pets', 'The master association requires leases of 30 days or more, for the whole home, one lease at a time, with its approval, and does not allow subleases. Ask for the neighborhood’s own lease and pet rules.'),
      ],
    },
    checklist: [
      'Estoppel letters from both Preston associations',
      'The zero-lot-line access and maintenance easements for the home',
    ],
    sources: [MASTER_RULES, OLD_LIST, CITY_ASSOCIATIONS],
    faqs: [
      { q: 'Is Preston Courts part of Preston?', a: 'It is a separate 25-home association inside the Preston gated community. The Preston estate homes around it are a different neighborhood with much larger lots and their own page.' },
      { q: 'Does the Preston Courts HOA cut the grass?', a: 'The master association says the HOA includes irrigation and landscaping. Get the current budget to see exactly what that covers.' },
      { q: 'Do Preston Courts homes have pools?', a: 'Some do. The master association also lists a community pool for homes without one, so check the particular address.' },
      { q: 'Preston Courts or Preston Estates?', a: 'Preston Courts is smaller homes on small lots with landscaping handled; Preston Estates is custom homes on some of the largest lots in PGA National. Both sit behind the Preston gate.' },
      { q: 'What if no Preston Courts home is listed?', a: 'With so few homes that is common. Ask for an alert, and compare Fairway Villas, Monterey Pointe and Villa D’Este for similar low-maintenance living.' },
    ],
    related: ['fairway-villas-pga-national', 'monterey-pointe-pga-national', 'villa-deste-pga-national', 'patio-homes-pga-national', 'resort-villas-pga-national'],
    priceCuts: [500_000, 700_000],
    mlsNames: [{ subdivision: 'Pga Resort Community Of Preston Courts 2' }, { subdivision: 'Pga Resort Community Of Preston Courts' }, { subdivision: 'Preston Courts At Pga National' }, { community: 'Preston Courts' }],
  },
  'fairway-villas-pga-national': {
    form: 'villa',
    dataFaqKeys: ['count', 'size', 'sold', 'exposure', 'gated'],
    heading: 'Fairway Villas at PGA National for Sale',
    tagline: 'Forty-six villas with double garages and private courtyards on Green Point Circle, most touching golf.',
    metaTitle: 'Fairway Villas PGA National for Sale | Palm Beach Gardens',
    metaDescription: 'Fairway Villas at PGA National: live listings matched by address, county villa sizes and 24-month sales, golf and lake lots, pool and a map.',
    association: 'Fairway Villas Homeowners Association, Inc.',
    manager: 'Sunrise Property & Estate Management',
    hero: 'bearTrap',
    heroPosition: '65% 55%',
    distinguishing: 'Golf villas with double garages and courtyards',
    gate: POA_GATES,
    gateShort: 'POA guardhouses only',
    story: [
      'Fairway Villas is on Green Point Circle. The master association describes 46 homes overlooking lakes and The Palmer course, with two and three bedroom plans, a double garage, a private courtyard and a community pool. The county records them as townhouse parcels built from 1989 to 1993, with three bedrooms on record for each and a size in a narrow band.',
      'The combination is the point: low-upkeep lot sizes, a two-car garage and, for most addresses, a boundary on golf. Because the plans are so alike, recent sales here are a good guide to a home’s value once you adjust for the view, the courtyard and what has been renovated.',
    ],
    golfNote: 'The master association describes lake and Palmer course views. Most lots touch a golf course parcel in the county record; check the hole and angle.',
    location: [
      'On Green Point Circle, along The Palmer course',
      'A small community of 46 homes with its own pool',
      'See the map on this page for the closest neighbors and entrances',
    ],
    ownership: {
      intro: 'Fairway Villas owners belong to their homeowners association and the PGA Property Owners Association.',
      items: [
        item('Home layout', 'Two and three bedroom villas with a double garage and private courtyard (POA); county records show three bedrooms.'),
        item('Pool', 'A community pool, per the master association.'),
        item('Roofs', 'The county records asphalt or composition shingle throughout. Ask who replaces it and when it was last done.'),
        item('Paint, lawns and courtyards', 'Ask which of these the association handles and what approval a courtyard change needs.'),
        item('Insurance', 'Ask whether the association insures any part of the building, and quote your own policy early.'),
        item('Rentals and pets', 'The master association requires leases of 30 days or more, for the whole home, one lease at a time, with its approval, and does not allow subleases. Ask for the association’s own lease and pet rules.'),
        item('Parking', 'Check that both cars fit the garage. Community rules prohibit overnight street parking.'),
      ],
    },
    checklist: [
      'Roof age and the reserve for replacing it',
      'The declaration section on party walls and courtyards',
    ],
    sources: [MASTER_RULES, OLD_LIST, CITY_ASSOCIATIONS],
    faqs: [
      { q: 'Do Fairway Villas have two-car garages?', a: 'The master association says the homes have a double garage and a private courtyard. Check that neither has been converted at the address you like.' },
      { q: 'Are Fairway Villas two or three bedrooms?', a: 'The master association describes two and three bedroom plans, while the county records three. A third bedroom may be used as a den, so check the plan.' },
      { q: 'Do Fairway Villas look onto The Palmer?', a: 'Many do, and others face lakes. The county shows most lots on golf and a few on water; view the particular home.' },
      { q: 'Fairway Villas or Resort Villas?', a: 'Fairway Villas are larger on county sizes, with double garages, and date from around 1990. Resort Villas are newer, next to the resort, with more of them on water.' },
    ],
    related: ['resort-villas-pga-national', 'preston-courts-pga-national', 'monterey-pointe-pga-national', 'patio-homes-pga-national', 'villas-of-burwick-and-thurston-pga-national'],
    priceCuts: [650_000, 850_000],
    mlsNames: [{ subdivision: 'Fairway Villas' }, { subdivision: 'Fairway Villas At Pga National' }, { community: 'Fairway Villas' }],
  },
  'villas-of-burwick-and-thurston-pga-national': {
    form: 'townhome',
    dataFaqKeys: ['count', 'size', 'sold', 'exposure', 'club'],
    heading: 'Villas of Burwick & Thurston at PGA National for Sale',
    tagline: 'Early-1980s townhomes with double garages beside the Burwick and Thurston estate streets.',
    metaTitle: 'Villas of Burwick & Thurston for Sale | PGA National',
    metaDescription: 'Villas of Burwick and Thurston at PGA National: live listings by address, county sizes and 24-month sales, recorded upkeep, insurance and pet rules.',
    association: 'Villas of Burwick and Thurston Homeowners Association, Inc.',
    manager: 'Sea Breeze Community Management',
    hero: 'oaks',
    heroPosition: '55% 40%',
    distinguishing: 'Townhomes with double garages; association insures buildings',
    gate: POA_GATES,
    gateShort: 'POA guardhouses only',
    story: [
      'These townhomes sit along Balfour Road and Tournament Boulevard, at the edge of the Burwick and Thurston Estates single-family streets. The master association describes a small community with views of water and The Match course, two and three bedroom homes and double garages. An older description places the Thurston villas along the perimeter of Thurston Estates near the master association’s Burwick Park.',
      'They are among the early homes of PGA National, built from 1980 to 1982. What makes them unusual is the recorded split of duties: a 2022 amendment leaves roofs and exteriors with each owner, gives exterior painting to the association and has the association insure the buildings. Read that before you compare monthly costs with another townhome.',
    ],
    golfNote: 'The master association mentions views of water and The Match, formerly The Squire. Only a few lots touch a golf course parcel in the county record.',
    location: [
      'Along Balfour Road and Tournament Boulevard',
      'Beside the Burwick and Thurston Estates single-family neighborhoods',
      'Near Burwick Park, one of the master association’s parks',
    ],
    ownership: {
      intro: 'A recorded 2022 amendment to the declaration (Official Records Book 33400, page 1404) sets out the points below. Ask for the full, current declaration.',
      items: [
        item('Owner maintenance', 'Each owner maintains the unit inside and out, including walls, windows, doors, garage doors, shutters, roofs, walkways, patio decks and party walls.'),
        item('Exterior paint', 'The association paints exterior walls, trim and garage doors, and may fund a painting reserve or levy an added assessment for it.'),
        item('Building insurance', 'The association insures the buildings against fire and windstorm in the manner required for condominium buildings. Ask for the policy and what your own policy must add.'),
        item('Hurricane deductible', 'The board may assess it across lots or leave it with the damaged unit’s owner. Ask how it has been handled and carry coverage to match.'),
        item('Pets', 'Up to two dogs or cats, plus small pets such as birds or fish, with dogs leashed outside. Ask for any later change.'),
        item('Sale approval', 'The 2022 purchase application asks for submission at least 15 days before closing, a copy of homeowners insurance and association approval, with a processing fee.'),
        item('Rentals', 'The master association requires leases of 30 days or more, for the whole home, one lease at a time, with its approval, and does not allow subleases. Ask for the association’s own lease restrictions.'),
      ],
    },
    checklist: [
      'Roof age for the unit, since the owner replaces it',
      'The current building insurance declarations page and deductible',
    ],
    sources: [MASTER_RULES, OLD_LIST, { label: 'Villas of Burwick and Thurston recorded amendment, 2022', url: SOURCES.burwickVillasAmendment, used: 'Maintenance, painting, insurance, hurricane deductible and pets' }, { label: 'Villas of Burwick and Thurston purchase application, 2022', url: SOURCES.burwickVillasApplication, used: 'Sale approval steps' }],
    faqs: [
      { q: 'Who replaces the roof on a Villas of Burwick & Thurston home?', a: 'The owner. The 2022 recorded amendment lists roofs among the items each lot owner maintains, while the association handles exterior painting.' },
      { q: 'Does the association insure these townhomes?', a: 'The 2022 amendment requires it to insure the buildings for fire and windstorm much as a condominium association would. You still need your own policy; have an agent read both.' },
      { q: 'How many pets are allowed in the Burwick and Thurston villas?', a: 'The 2022 amendment allows up to two dogs or cats, along with small pets such as birds or fish. City and master association rules apply too.' },
      { q: 'Are these the same as Burwick or Thurston Estates?', a: 'No. Those are single-family estate neighborhoods with their own associations and pages. The villas are attached townhomes under one association of their own.' },
      { q: 'Burwick and Thurston villas or the Townhomes of Marlwood?', a: 'Both offer double garages in the northern part of PGA National. Compare county sizes, who handles roofs and insurance, and recent sales on each page.' },
    ],
    related: ['townhomes-of-marlwood-pga-national', 'windermere-pga-national', 'prestwick-chase-pga-national', 'fairway-villas-pga-national', 'resort-villas-pga-national'],
    priceCuts: [500_000, 575_000],
    mlsNames: [{ subdivision: 'Villas Of Thurston' }, { subdivision: 'Villas Of Burwick At Pga National' }, { subdivision: 'Villas Of Burwick' }, { subdivision: 'Villas Thurston' }, { community: 'Villas Of Thurston' }],
  },
  'villas-of-glengary-pga-national': {
    form: 'townhome',
    dataFaqKeys: ['count', 'size', 'sold', 'gated', 'rent'],
    heading: 'Villas of Glengary at PGA National for Sale',
    tagline: 'Forty-eight compact townhomes from the mid-1980s on the courts and lanes beside Glengary.',
    metaTitle: 'Villas of Glengary for Sale | PGA National, Palm Beach Gardens',
    metaDescription: 'Villas of Glengary at PGA National: live listings matched by address, county townhome sizes and recorded sales, ownership questions and a map.',
    association: 'Villas of Glengary Homeowners Association, Inc.',
    manager: 'Lang Management',
    hero: 'fairwaySunset',
    heroPosition: '15% 40%',
    distinguishing: 'Smaller two-bedroom townhomes, lower recorded prices',
    gate: POA_GATES,
    gateShort: 'POA guardhouses only',
    story: [
      'The Villas of Glengary are on the St. Giles, Kintyre, Lochwick and Bannock courts, terraces and lane, beside the Glengary single-family neighborhood. The master association describes 48 townhomes of two and three bedrooms, many with skylights and vaulted ceilings. The county records the same 48, built from 1985 to 1987, all with two bedrooms.',
      'Sizes are tight and modest, and recorded sales are few, which makes these some of the more approachable attached homes in PGA National and also some of the harder to price from averages. Look at each recent sale on its own: renovation, skylight and roof history and patio outlook matter more than the median.',
    ],
    golfNote: 'This is not a golf-front neighborhood: almost no lot touches a golf course parcel in the county record.',
    location: [
      'Eastern part of PGA National, beside Glengary',
      'On the St. Giles, Kintyre, Lochwick and Bannock streets',
      'The PGA Boulevard entrances at Avenue of the Champions and Fairway Drive are the closest',
    ],
    ownership: {
      intro: 'The villas have their own homeowners association, separate from the Glengary single-family association, under the PGA Property Owners Association.',
      items: [
        item('Home layout', 'Townhomes of two to three bedrooms in the master association’s description; county records show two.'),
        item('Skylights and vaulted ceilings', 'The master association mentions both. Ask who maintains skylights and when they were last sealed or replaced.'),
        item('Roofs, paint and lawns', 'Get the declaration to see who handles each. The county records concrete tile roofs.'),
        item('Pool', 'Ask which pool, if any, the assessment includes.'),
        item('Insurance', 'Ask what the association insures and what a townhome owner must carry.'),
        item('Rentals and pets', 'The master association requires leases of 30 days or more, for the whole home, one lease at a time, with its approval, and does not allow subleases. Ask for the association’s own lease and pet rules.'),
        item('Parking', 'Ask how many spaces go with the home and where guests park. Community rules prohibit overnight street parking.'),
      ],
    },
    checklist: [
      'Skylight and roof history for the unit',
      'The association’s assigned-parking rules',
    ],
    sources: [MASTER_RULES, OLD_LIST, CITY_ASSOCIATIONS],
    faqs: [
      { q: 'Are the Villas of Glengary the same as Glengary?', a: 'No. Glengary is a single-family estate neighborhood. The villas are 48 attached townhomes with their own association and street names, and this page counts only those.' },
      { q: 'What size are the Villas of Glengary?', a: 'The county records a narrow band of about 1,200 to 1,350 square feet under air for most of them, with two bedrooms.' },
      { q: 'Do the Glengary villas have vaulted ceilings?', a: 'The master association says many have skylights and vaulted ceilings. Look in person, and check for past leaks around the skylights.' },
      { q: 'What if nothing is listed in the Villas of Glengary?', a: 'Few sell in a year. Ask for an alert and compare Glenwood, Club Cottages and Prestwick Chase, which trade far more often.' },
      { q: 'Villas of Glengary or Glenwood?', a: 'Both are 1980s townhomes. Glenwood is much larger as a community, with frequent sales and several amenities; the Villas of Glengary are a small cluster with county sizes in a tighter range.' },
    ],
    related: ['glenwood-pga-national', 'club-cottages-pga-national', 'prestwick-chase-pga-national', 'windermere-pga-national'],
    priceCuts: [385_000, 450_000],
    mlsNames: [{ subdivision: 'Villas Of Glengary' }, { subdivision: 'Townhomes Of Glen Gary' }, { subdivision: 'Villas Of Glengary At Pga National' }],
  },
  'resort-villas-pga-national': {
    form: 'townhome',
    dataFaqKeys: ['count', 'size', 'sold', 'exposure', 'club'],
    heading: 'Resort Villas at PGA National for Sale',
    tagline: 'Late-1990s townhomes around a fountain, a short walk from the resort and club, with golf and water on many lots.',
    metaTitle: 'Resort Villas PGA National for Sale | Palm Beach Gardens',
    metaDescription: 'Resort Villas at PGA National: 45 townhomes by the resort listed live, county sizes and 24-month sales, pool, fountain, club access rules and map.',
    association: 'The Resort Villas at PGA National HOA, Inc.',
    manager: 'RealManage',
    hero: 'bearTrap',
    heroPosition: '50% 45%',
    distinguishing: 'Late-1990s townhomes, walk to the resort, community pool',
    gate: POA_GATES,
    gateShort: 'POA guardhouses; ask about the villa entry',
    story: [
      'Resort Villas is on Resort Lane beside the resort. The master association describes 45 townhomes in 22 buildings arranged around a large fountain with a bronze bird sculpture, brick pavements, golf or croquet court views from most homes, a community pool overlooking the first hole of The Fazio, and a walk to the resort and members’ club. An older description calls it gated, with two and three bedroom villas.',
      'Built in 1998 and 1999, these are newer than most attached homes in PGA National by county year, and most have three bedrooms. Living beside a working resort is the attraction and the thing to test: visit in tournament week or high season, and ask what the association’s documents say about guests and leasing.',
    ],
    golfNote: 'The master association describes golf or croquet views and a pool overlooking the first hole of The Fazio. Many lots touch golf and about half touch water.',
    location: [
      'Beside the resort and clubhouse, on Resort Lane',
      'Overlooking The Fazio at the pool',
      'The Avenue of the Champions entrance from PGA Boulevard leads to the resort',
    ],
    ownership: {
      intro: 'These are townhomes with shared buildings, under The Resort Villas association and the PGA Property Owners Association.',
      items: [
        item('Buildings and grounds', '45 townhomes in 22 buildings around a fountain, with brick pavements (POA).'),
        item('Pool', 'A community pool. It is separate from the resort pool, which is for club members and hotel guests.'),
        item('Roofs, paint and shared walls', 'Ask who repairs and replaces each, and for the roof material, age and reserve.'),
        item('Gate and access', 'An older description calls the community gated. Ask how entry works today for residents, guests and deliveries.'),
        item('Club', 'Walking distance does not include membership. Club use needs a membership bought separately.'),
        item('Insurance', 'Ask what the association insures and what each townhome owner must carry.'),
        item('Rentals and pets', 'The master association requires leases of 30 days or more, for the whole home, one lease at a time, with its approval, and does not allow subleases. Walkability draws rental interest, so read the association’s own rules before relying on income.'),
      ],
    },
    checklist: [
      'Event-week parking and access rules',
      'The reserve for roofs, fountain and brick paving',
    ],
    sources: [MASTER_RULES, OLD_LIST, CITY_ASSOCIATIONS],
    faqs: [
      { q: 'Can I walk from Resort Villas to the resort?', a: 'The master association describes the villas as within walking distance of the resort and members’ club. Using the club’s facilities requires membership or resort guest status.' },
      { q: 'Do Resort Villas include resort or club access?', a: 'Not by owning the home. The resort pool serves club members, their guests and hotel guests, and club membership is bought separately. The villas have their own community pool.' },
      { q: 'Can I use a Resort Villas home as a short-term rental?', a: 'Not on a nightly basis through a lease: the master association requires leases of 30 days or more with its approval. The villa association may add limits.' },
      { q: 'Resort Villas or Ryder Cup Villas?', a: 'Resort Villas are late-1990s townhomes on small lots beside the resort. Ryder Cup Villas are 1987 condominiums at the Champion course edge, where the association structure and building rules differ.' },
    ],
    related: ['fairway-villas-pga-national', 'ryder-cup-villas-pga-national', 'windermere-pga-national', 'villas-of-burwick-and-thurston-pga-national', 'legends-pga-national'],
    priceCuts: [675_000, 775_000],
    mlsNames: [{ subdivision: 'Resort Villas' }, { subdivision: 'Resort Villas At Pga National' }, { subdivision: 'Tr M3 Pl' }, { community: 'Resort Villas' }],
  },
  'ryder-cup-villas-pga-national': {
    form: 'condo',
    dataFaqKeys: ['count', 'size', 'sold', 'gated', 'manager'],
    heading: 'Ryder Cup Villas at PGA National Condos for Sale',
    tagline: 'Forty-two condo villas from 1987 on Ryder Cup Circle, at the edge of The Champion course.',
    metaTitle: 'Ryder Cup Villas Condos for Sale | PGA National',
    metaDescription: 'Ryder Cup Villas at PGA National: condos by The Champion listed live, county unit sizes and 24-month sales, water and golf views, pool and map.',
    association: 'Ryder Cup Villas Condominium Association, Inc.',
    manager: 'Reef',
    hero: 'bearTrap',
    heroPosition: '20% 50%',
    distinguishing: 'Condo villas at the Champion course edge, some garages',
    gate: POA_GATES,
    gateShort: 'POA guardhouses only',
    story: [
      'Ryder Cup Villas is a condominium on Ryder Cup Circle. The master association places it at the edge of The Champion course, with many homes looking over water or golf, two and three bedroom plans, some with an attached garage, and a community pool. The county records the units as built in 1987, two thirds with three bedrooms.',
      'Recorded prices here sit toward the top of the PGA National condominium range, and position is a large part of what a buyer is paying for. Unit size, floor, whether a garage is attached and exactly what the windows face separate one price from another, so compare like with like.',
    ],
    golfNote: 'The master association describes a position at the edge of The Champion with water and golf views for many homes. The county gives condo units no lot, so judge each view in person.',
    location: [
      'On Ryder Cup Circle, at the edge of The Champion',
      'On the western side of the resort area',
      'The PGA Boulevard entrance at Ryder Cup Boulevard is the nearest of the outer entrances',
    ],
    ownership: {
      intro: 'Ryder Cup Villas is a condominium: you own your unit and a share of the common elements, and the declaration assigns maintenance and insurance.',
      items: [
        item('Units', 'Two and three bedroom condominium villas, some with attached garages (POA).'),
        item('Pool', 'A community pool, per the master association.'),
        item('Roof, exterior and utilities', 'Read the budget and declaration for roof, paint, cable, water and pest control.'),
        item('Insurance', 'Ask for the master policy declarations page and deductible, and quote your unit-owner policy.'),
        item('Inspections and reserve study', THREE_STORY),
        item('Assessments and records', 'Ask for reserves, recent minutes and any special assessment passed or under discussion, and check the association’s current standing with the state.'),
        item('Rentals and pets', 'The master association requires leases of 30 days or more, for the whole home, one lease at a time, with its approval, and does not allow subleases. Ask for the condominium’s own lease limits and pet rules.'),
        item('Tournament weeks', 'Beside The Champion, ask what changes for access and parking during the Cognizant Classic.'),
      ],
    },
    checklist: [
      'The condo questionnaire your lender will need',
      'Whether the garage is part of the unit or a limited common element',
    ],
    sources: [MASTER_RULES, OLD_LIST, CITY_ASSOCIATIONS, ...STATUTES],
    faqs: [
      { q: 'Are Ryder Cup Villas on The Champion course?', a: 'The master association describes them at the edge of The Champion, with water and golf views for many. Not every unit sees the course.' },
      { q: 'Do Ryder Cup Villas have garages?', a: 'Some do, according to the master association. Check the unit and how the garage appears in the declaration.' },
      { q: 'What is it like at Ryder Cup Villas during the golf tournament?', a: 'The PGA Tour event is played on The Champion in late winter, so expect crowds and access changes near the course. Ask the association what it arranged last year.' },
      { q: 'How many bedrooms do Ryder Cup Villas have?', a: 'Two or three, with three bedrooms the more common on county records.' },
      { q: 'Ryder Cup Villas or Legends?', a: 'Both are late-1980s condominiums with recorded medians in a similar bracket. Legends is three bedrooms with garages throughout; Ryder Cup Villas offers two and three bedroom plans at the Champion edge.' },
    ],
    related: ['legends-pga-national', 'resort-villas-pga-national', 'lexington-green-pga-national', 'golf-villas-pga-national'],
    priceCuts: [575_000, 700_000],
    mlsNames: [{ subdivision: 'Ryder Cup Villas Condo' }, { subdivision: 'Ryder Cup Villas At Pga National' }, { community: 'Ryder Cup Villas Condo' }],
  },
  'cypress-point-pga-national': {
    form: 'condo',
    dataFaqKeys: ['count', 'size', 'sold', 'gated', 'rent'],
    heading: 'Cypress Point at PGA National Condos for Sale',
    tagline: 'One and two bedroom Key West style condos from 1982, the lowest recorded median among PGA National neighborhoods.',
    metaTitle: 'Cypress Point PGA National Condos for Sale | Palm Beach Gardens',
    metaDescription: 'Cypress Point condos at PGA National: one and two bedroom units listed live, county sizes and 24-month sales, lake views, pool, buyer checks, map.',
    association: 'Cypress Point Condominium Association, Inc.',
    manager: 'ERICHKAROLSITKO, PLLC',
    hero: 'flagPond',
    heroPosition: '30% 35%',
    distinguishing: 'Small one and two bedroom condos, entry-level prices',
    gate: POA_GATES,
    gateShort: 'POA guardhouses only',
    story: [
      'Cypress Point is on Cypress Point Drive in the south of PGA National, beside Meadow Brook. The master association describes Key West style buildings with lake views from living areas and sun porches, one and two bedroom units, and a community pool and entertainment area. The county records 90 units built in 1982, two thirds of them with one bedroom.',
      'These are small homes, and on recorded sales the least expensive of the PGA National neighborhoods. That makes the carrying costs the real question: association dues, the master assessment and insurance weigh more heavily against a small unit, and a lender will look closely at the building’s budget and reserves.',
    ],
    golfNote: 'The master association describes lake views rather than golf. Ask what a particular unit looks out on.',
    location: [
      'Southern part of PGA National, on Cypress Point Drive',
      'Beside Meadow Brook, Lexington Green and Canterbury',
      'The Northlake Boulevard entrance at Ryder Cup Boulevard is the nearest of the outer entrances',
    ],
    ownership: {
      intro: 'Cypress Point is a condominium: the recorded declaration sets what the association repairs and insures and what falls to the unit owner.',
      items: [
        item('Units', 'One and two bedroom condominium units with sun porches (POA).'),
        item('Pool', 'A community pool and entertainment area, per the master association.'),
        item('Laundry', 'Ask whether the unit has its own washer and dryer or uses a shared laundry.'),
        item('Roof, exterior and utilities', 'Read the budget and declaration to see what the assessment covers, including cable, water and shutters.'),
        item('Insurance and financing', 'Ask for the master policy and deductible. Ask a lender early whether the project and the unit size qualify for the loan you want.'),
        item('Inspections and reserve study', THREE_STORY),
        item('Rentals', 'The master association requires leases of 30 days or more, for the whole home, one lease at a time, with its approval, and does not allow subleases. A resort-area address does not itself permit short stays, so get the condominium’s lease and application rules in writing.'),
        item('Pets and vehicles', 'Ask for the pet limit and registration rule, assigned parking and any limits on trucks, vans, motorcycles or trailers.'),
      ],
    },
    checklist: [
      'The current management contact for the association',
      'The buyer and renter application, fees and approval time',
    ],
    sources: [MASTER_RULES, OLD_LIST, CITY_ASSOCIATIONS, MANAGER_LIST, ...STATUTES],
    faqs: [
      { q: 'How small are Cypress Point condos?', a: 'The county’s total area for most units runs from about 500 to 770 square feet, and one bedroom units outnumber two bedroom units two to one.' },
      { q: 'Can I get a mortgage on a Cypress Point condo?', a: 'Some lenders limit loans on very small units or on projects that do not meet their condo standards. Speak with a lender and order the condo questionnaire before you rely on financing.' },
      { q: 'Who should I contact for Cypress Point documents?', a: 'The master association’s list dated November 25, 2025 shows ERICHKAROLSITKO, PLLC, and the City’s association list shows a Reef contact dated April 2026. Ask which handles estoppels and applications now.' },
      { q: 'Is Cypress Point a vacation rental building?', a: 'Treat it as a residential condominium. The master association requires leases of at least 30 days with its approval, and the condominium may be stricter.' },
      { q: 'Cypress Point or Golf Villas?', a: 'Both are entry points to PGA National condo ownership. Golf Villas units are much larger with higher recorded prices and many more sales; Cypress Point is the smaller, lower-priced choice.' },
    ],
    related: ['meadow-brook-pga-national', 'dunbar-woods-pga-national', 'golf-villas-pga-national', 'lexington-green-pga-national'],
    priceCuts: [160_000, 200_000],
    mlsNames: [{ subdivision: 'Cypress Point Condo' }, { community: 'Cypress Point' }, { community: 'Cypress Point Condo' }, { subdivision: 'Cypress Point At Pga National' }, { subdivision: 'Cypress Point' }],
  },
  'the-lakes-pga-national': {
    form: 'condo',
    dataFaqKeys: ['count', 'size', 'sold', 'gated', 'manager'],
    heading: 'The Lakes at PGA National Condos for Sale',
    tagline: 'Sixteen condominiums in two buildings inside Canterbury, sharing its pool and clubhouse by the water.',
    metaTitle: 'The Lakes Condos at PGA National for Sale | Palm Beach Gardens',
    metaDescription: 'The Lakes condos at PGA National: 16 units within Canterbury listed live, county sizes and recorded sales, shared pool and clubhouse, and a map.',
    association: 'The Lakes of PGA National Condominium Association',
    manager: 'Reef',
    hero: 'flagPond',
    heroPosition: '55% 75%',
    distinguishing: 'Sixteen-unit condo sharing Canterbury’s pool and clubhouse',
    gate: POA_GATES,
    gateShort: 'POA guardhouses only',
    story: [
      'The Lakes is sixteen condominium units in two two-story buildings on Waterview Drive, set within the Canterbury neighborhood. The master association describes two bedroom homes with a private garage or a designated parking space, a front courtyard for downstairs units, and shared use of Canterbury’s pool and recreation center. The county records mostly two bedroom units, built in 1985.',
      'A community this small behaves differently from a large condominium. Only a handful sell in two years, every owner’s share of a big repair is larger, and the arrangement with Canterbury for the pool and clubhouse is worth reading in the documents before you buy.',
    ],
    golfNote: 'The setting is the water and the Canterbury amenities rather than golf frontage.',
    location: [
      'On Waterview Drive, within Canterbury',
      'Southern part of PGA National, near Bristol Club and Barclay Club',
      'The Northlake Boulevard entrance at Ryder Cup Boulevard is the nearest of the outer entrances',
    ],
    ownership: {
      intro: 'The Lakes is a condominium of its own inside Canterbury, so ask how costs and use of the shared amenities are divided.',
      items: [
        item('Units and parking', 'Mostly two bedroom units, each with a private garage or designated parking space; downstairs units have a front courtyard (POA).'),
        item('Pool and recreation center', 'Shared with Canterbury (POA). Ask for the agreement and what it costs a Lakes owner.'),
        item('Roof, exterior and utilities', 'Read the budget and declaration for what the condominium assessment covers.'),
        item('Reserves', 'With sixteen units, ask for the reserve schedule and any special assessment passed or under discussion.'),
        item('Insurance', 'Ask for the master policy declarations page and deductible, and quote your unit-owner policy.'),
        item('Inspections and reserve study', THREE_STORY),
        item('Rentals and pets', 'The master association requires leases of 30 days or more, for the whole home, one lease at a time, with its approval, and does not allow subleases. Ask for the condominium’s own lease limits and pet rules.'),
      ],
    },
    checklist: [
      'The document that grants use of the Canterbury pool and clubhouse',
      'Which parking arrangement, garage or space, goes with the unit',
    ],
    sources: [MASTER_RULES, OLD_LIST, CITY_ASSOCIATIONS, MANAGER_LIST, ...STATUTES],
    faqs: [
      { q: 'Is The Lakes part of Canterbury?', a: 'It sits within Canterbury and shares its pool and recreation center, but it is a separate condominium with its own association. Canterbury’s detached homes are counted on their own page.' },
      { q: 'Do The Lakes condos have garages?', a: 'The master association says each has a private garage or a designated parking space. Check which applies to the unit.' },
      { q: 'Upstairs or downstairs at The Lakes?', a: 'The buildings have two stories, and the master association says downstairs units have a front courtyard. Compare stair access, outlook and noise when you tour.' },
      { q: 'How often does a Lakes condo come up for sale?', a: 'Seldom, with sixteen units in all. Ask for an alert and compare Meadow Brook, Lexington Green and Golf Villas while you wait.' },
      { q: 'The Lakes or Lexington Green?', a: 'Both are southern condominiums with recorded medians in the same range. Lexington Green is far larger, with more frequent sales; The Lakes is a small group with Canterbury’s amenities.' },
    ],
    related: ['lexington-green-pga-national', 'meadow-brook-pga-national', 'golf-villas-pga-national', 'dunbar-woods-pga-national'],
    priceCuts: [325_000, 425_000],
    mlsNames: [{ subdivision: 'Lakes Condo' }, { subdivision: 'Lakes Condos Of Canterbury At Pga National' }, { subdivision: 'Lake Condos Of Canterbury' }],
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
  const form = formOf(c)
  const f = { ...FORMS[form], many: c.noun ?? FORMS[form].many }
  const condo = form === 'condo'
  const streets = n.streets.length <= 6 ? list(n.streets) : `${n.streets.slice(0, 5).join(', ')} and ${n.streets.length - 5} more`
  const area = n.livingArea
  const lot = condo ? null : n.lotAcres
  const y = n.yearBuilt
  const all: [DataFaqKey, { q: string; a: string }][] = [
    ['count', {
      q: `How many ${condo ? 'units' : 'homes'} are in ${n.name}, and on which streets?`,
      a: `Palm Beach County records show ${num(n.homes)} ${f.many} in ${n.name}, on ${n.streets.length === 1 ? 'one street' : `${n.streets.length} streets`}: ${streets}. That count is of residential parcels in the neighborhood’s recorded ${n.platNames.length === 1 ? 'plat' : 'plats'}, read ${REVIEWED.records}.`,
    }],
    ['size', {
      q: condo ? `How big are the units in ${n.name}?` : `How big are the ${form === 'single-family' || c.noun ? 'homes' : f.many} and lots in ${n.name}?`,
      a: `${area ? `Most ${condo ? 'units' : 'homes'} have ${area.p10 === area.p90 ? num(area.median) : `${num(area.p10)} to ${num(area.p90)}`} ${f.sizeBasis}, with a median of ${num(area.median)}, according to the Property Appraiser.` : 'The Property Appraiser records do not give a size we can summarize.'}${lot ? ` Most lots are ${lot.p10.toFixed(2)} to ${lot.p90.toFixed(2)} of an acre, with a median of ${lot.median.toFixed(2)}.` : ''}${condo ? ' The county’s total can include space such as a balcony or garage, so compare it with the living area on the floor plan.' : ''} “Most” here means the middle 80 percent, so a few fall outside those figures.`,
    }],
    ['built', {
      q: `When was ${n.name} built?`,
      a: y
        ? `The middle 80 percent were built ${builtPhrase(n)}; the earliest year on record is ${y.min} and the latest is ${y.max}. Many homes of this age have been renovated since, so the year built says little about the kitchen and a lot about what to ask regarding the roof, plumbing, electrical panel and windows.`
        : 'The county record does not give construction years we can summarize.',
    }],
    ['sold', {
      q: `What have ${condo ? `${n.name} condos` : `homes in ${n.name}`} sold for recently?`,
      a:
        s.n === 0
          ? `The county recorded no arm’s-length sales in ${n.name} between ${REVIEWED.salesFrom} and ${REVIEWED.salesTo}. Ask us and we will pull the most recent sales from the MLS.`
          : `Between ${REVIEWED.salesFrom} and ${REVIEWED.salesTo} the county recorded ${s.n} warranty-deed ${s.n === 1 ? 'sale' : 'sales'} in ${n.name}, from ${money(s.min)} to ${money(s.max)}, with a median of ${money(s.median)}${s.medianPpsf ? ` and a median of ${money(s.medianPpsf)} per ${condo ? 'square foot of county total area' : 'square foot under air'}` : ''}.${sampleNote(n)} Condition, position and view move individual prices a long way from the median.`,
    }],
    ['gated', {
      q: `Is ${n.name} gated?`,
      a: `${c.gate} Gate procedures can change, so confirm the current arrangement with the association before you rely on it.`,
    }],
    ['club', {
      q: `Do I have to join the club to own a home in ${n.name}?`,
      a: 'The PGA Property Owners Association says a purchase “may or may not” come with a membership, and the club says memberships are open to residents and non-residents. The club lists four categories (Golf, Junior Executive, Sports and Resort Social) and does not publish its prices, so we do not print them either. Ask us and we will get the current schedule for the category you want.',
    }],
    ['exposure', {
      q: `How many ${n.name} homes are on the golf course or the water?`,
      a: `In the county parcel record, ${golfExposure(n)} and ${waterExposure(n)}. “Touch” means the lot shares a boundary with a golf course parcel or a county-mapped lake or canal; it does not measure the view from the house. ${c.golfNote}`,
    }],
    ['rent', {
      q: `Can I rent out a home in ${n.name}?`,
      a: `The master association’s lease package sets the floor for all of PGA National: a lease must be for 30 days or more and for the whole home, only one lease may be active at a time, subleases are not allowed, and the PGA Property Owners Association must approve the lease. Sales need its approval as well. ${c.association} may add stricter rules of its own, so read its documents before buying with rental income in mind.`,
    }],
    ['manager', {
      q: `Who runs ${n.name}?`,
      a: `${c.association} is the neighborhood association. The PGA Property Owners Association’s list of management companies dated November 25, 2025 shows ${c.manager} as its manager. Every owner also belongs to the PGA Property Owners Association, the master association for the whole community, which runs the guardhouses, security patrol, common landscaping and the three POA parks. Managers change, so confirm the current contact when you order association documents.`,
    }],
  ]
  const wanted = c.dataFaqKeys
  return all.filter(([k]) => (wanted ? wanted.includes(k) : condo ? k !== 'exposure' : true)).map(([, faq]) => faq)
}

function buildGuide(n: PgaNeighborhood): Guide {
  const c = GUIDE_COPY[n.key]
  const form = formOf(c)
  const f = { ...FORMS[form], many: c.noun ?? FORMS[form].many }
  const condo = form === 'condo'
  const locations: SearchLocation[] = c.mlsNames.map((m) => ({ ...m, ...PBG }))
  const beds = bedroomMix(n)
  const facts: { label: string; value: string }[] = [
    { label: condo ? 'Units' : 'Homes', value: `${num(n.homes)} ${f.many} (county parcels)` },
    { label: 'Streets', value: n.streets.length <= 4 ? list(n.streets) : `${n.streets.slice(0, 3).join(', ')} and ${n.streets.length - 3} more` },
    { label: 'Built', value: `Mostly ${yearsBuilt(n)}` },
    { label: f.sizeLabel, value: condo ? `${homeSize(n)} of county total area` : homeSize(n) },
    ...(beds ? [{ label: 'Bedrooms on record', value: beds }] : []),
    ...(condo ? [] : [{ label: 'Lot size', value: lotSize(n) }, { label: 'Golf and water', value: `${golfExposure(n)}; ${waterExposure(n)}` }]),
    { label: 'Recorded sales, 24 months', value: n.sales.n === 0 ? 'None recorded' : `${n.sales.n}; median ${moneyShort(n.sales.median)}${n.sales.n > 1 ? `, ${saleRange(n)}` : ''}` },
    { label: 'Gate', value: c.gateShort },
    { label: 'Association', value: `${c.association}, plus the PGA Property Owners Association` },
  ]
  return {
    ...c,
    slug: n.key,
    path: `/communities/${n.key}`,
    n,
    bands: bandsFrom(c.priceCuts),
    fullSearchUrl: searchUrl(locations, { area: n.name }),
    facts,
    allFaqs: [...dataFaqs(n, c), ...c.faqs],
  }
}

/** The neighborhood guides, in the order the brief approved them. */
export const GUIDE_LIST: Guide[] = GUIDES.filter((n) => GUIDE_COPY[n.key]).map(buildGuide)
export const getGuide = (slug: string): Guide | undefined => GUIDE_LIST.find((g) => g.slug === slug)
export const isPgaGuide = (slug: string): boolean => GUIDE_LIST.some((g) => g.slug === slug)

/** The hub shows the guides by kind of home, so a condo is never read against an estate. */
const inForms = (...forms: HomeForm[]) => (g: Guide) => forms.includes(formOf(g))
export const GUIDE_GROUPS: { label: string; guides: Guide[] }[] = [
  { label: 'Luxury and estate homes', guides: GUIDE_LIST.filter((g) => g.n.category === 'estate') },
  { label: 'Single-family homes', guides: GUIDE_LIST.filter((g) => g.n.category !== 'estate' && inForms('single-family')(g)) },
  { label: 'Patio and villa homes', guides: GUIDE_LIST.filter(inForms('villa', 'cottage')) },
  { label: 'Townhomes', guides: GUIDE_LIST.filter(inForms('townhome')) },
  { label: 'Condominiums', guides: GUIDE_LIST.filter(inForms('condo')) },
].filter((group) => group.guides.length > 0)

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
  `This guide maps all ${NEIGHBORHOODS.length} from county records, shows what is for sale now, and gives each its own page, from custom estates to patio homes, villas, townhomes and condominiums.`,
]

export interface SourcedFact { label: string; value: string; source: string; url?: string }

export const HUB_FACTS: SourcedFact[] = [
  { label: 'Location', value: 'Palm Beach Gardens, between PGA Boulevard and Northlake Boulevard, west of Florida’s Turnpike. ZIP code 33418.', source: 'Palm Beach County parcels', url: SOURCES.countyParcels },
  { label: 'Size', value: `2,340 acres by the master association’s count. The outline drawn from recorded plats covers about ${num(BOUNDARY_ACRES)} acres.`, source: 'PGA POA; county parcels', url: SOURCES.poa },
  { label: 'Neighborhoods', value: `“Almost 40 individual neighborhood associations”, in the POA’s words. Its management list has 45 entries; ${NEIGHBORHOODS.length} residential neighborhoods are mapped here, each with its own guide.`, source: 'PGA POA', url: SOURCES.poaCommunities },
  { label: 'Homes', value: `${num(TOTAL_HOMES)} residential parcels in the mapped neighborhoods: single-family homes, patio homes, townhomes and condominiums.`, source: 'Palm Beach County parcels', url: SOURCES.countyParcels },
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
  { name: 'Triple Stick Golf Club (formerly The Estate)', designer: 'Karl Litten originally; rebuild by Love Golf Design', opened: '1984, as Stonewall', card: 'Planned par 70', where: 'Off site, in Bay Hill Estates off Northlake Boulevard, several miles west', note: 'Part of PGA National since 1988. Announced in September 2026 as a private members-only club with the course due in late fall 2026 and a clubhouse in 2028.' },
]

export const GOLF_NOTES = [
  'The Bear Trap is the three-hole stretch on The Champion that decides most tournaments played here: the par-3 15th, the par-4 16th and the par-3 17th, all over or beside water. A bronze bear and a plaque stand at the 15th tee. The plaque reads, “It should be won or lost right here.”',
  'The courses are private in practice. Play is for club members, their guests and guests staying at the resort; there is no daily public tee sheet. Living in PGA National does not by itself give an owner a tee time.',
  'Golf course frontage varies a great deal by neighborhood. The comparison table below shows, from county parcel records, how many lots in each neighborhood actually touch a golf course.',
]

export const MEMBERSHIP = {
  intro: [
    'Club membership at PGA National is separate from home ownership. The master association says a home purchase “may or may not” include a membership, and the club says its memberships are available to residents and non-residents. That is different from several neighboring communities, including BallenIsles, Mirasol and Frenchman’s Creek, where membership comes with the home.',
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
    a: 'No. The PGA Property Owners Association says a purchase “may or may not” come with a membership, and the club offers memberships to residents and non-residents alike. Every owner does pay the master association and a neighborhood association.',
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
      { label: 'PGA POA: rules and regulations', url: SOURCES.poaRules, used: 'Community-wide parking, stored vehicle and pet rules' },
      { label: 'PGA POA: community descriptions (older document)', url: SOURCES.poaCommunitiesPdf, used: 'Neighborhood amenities and home descriptions' },
      { label: 'Prestwick Chase Homeowners Association', url: SOURCES.prestwick, used: 'That neighborhood’s published rules' },
      { label: 'Windermere Homeowners Association', url: SOURCES.windermere, used: 'That neighborhood’s public notes' },
      { label: 'Florida Statutes 553.899, milestone inspections', url: SOURCES.milestone, used: 'Which condominium buildings need inspection' },
      { label: 'Florida Statutes 718.112(2)(g), reserve studies', url: SOURCES.condoReserves, used: 'Which condominium buildings need a structural integrity reserve study' },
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
