// Copy, facts and sources for /communities/mirasol.
//
// RULES FOR THIS FILE (see docs/country-club-page-playbook.md and
// docs/mirasol-page.md)
//  * Street counts, lot sizes, settings, home sizes and road distances come
//    from mirasolStreets.generated.json. Never type one here; rebuild instead.
//  * No membership fee, dues, assessment or association dollar figure appears
//    in this file. Recorded home sale prices live only in mirasolStreetWatch.ts.
//  * A village name or floor plan is stated only where county records and a
//    second source agree. What could not be confirmed is in NOT_VERIFIED.
//  * No in-body links to the club's site (the club owns Mirasol Realty). Sources
//    are linked only in the Sources section.
//
// Self-contained apart from JSON, so the node:test suite can load it.

import data from './mirasolStreets.generated.json' with { type: 'json' }

/** Dates of the last real review. Change one only when that material was actually re-checked. */
export const REVIEWED = {
  facts: 'December 4, 2026',
  factsIso: '2026-12-04',
}

export const HOMES_TOTAL = data.homes
export const PRESERVE_ACRES = data.preserveAcres
export const RECORDS_DATE = data.retrieved

export const INTRO =
  'Mirasol is a gated golf club community in Palm Beach Gardens. Club membership comes with ownership, and the category attached to each home (Golf, Sports or Social) affects what you can use at the club and what the home costs to own. Choose the street and confirm the membership together.'

// ── Photos (John Oliver's own, see public/images/mirasol/SOURCES.md) ─────
// Captions stay subject-only: nothing in the frames proves which gate or road.

export const PHOTOS = {
  hero: { src: '/images/mirasol/mirasol-sign-lake-fountain.jpg', alt: 'The Mirasol sign wall beside a lake with a tall jet fountain, under a blue sky with palms' },
  roundabout: { src: '/images/mirasol/mirasol-fountain-roundabout.jpg', alt: 'A tiered white fountain in a Mirasol roundabout, ringed by date palms and coleus beds', caption: 'A tiered fountain and date palms at a roundabout inside Mirasol.' },
  storm: { src: '/images/mirasol/mirasol-sign-lake-storm.jpg', alt: 'The Mirasol sign wall and lake fountain under dark storm clouds', caption: 'The Mirasol sign wall and lake fountain on a storm-cloud afternoon.' },
}

// Individual private homes. Captions stay subject-only: no street, village or sale status.
export const GALLERY_NOTE =
  'Photographs of individual homes in Mirasol, shown for a feel of the neighborhood. A photo here does not mean that home is for sale, and views, pools and finishes differ from home to home.'

/** The call to action under the last gallery, and how the inquiry form asks about it. */
export const VIEW_CTA = {
  button: 'Find a Mirasol home with this kind of view',
  label: 'What did you like in the photos?',
  placeholder: 'A view, a pool, a room: anything the home should have, plus your price range.',
  suggestions: ['Lake view', 'Fairway view', 'Screened pool'],
}

export const GALLERIES = [
  {
    id: 'water',
    title: 'Pools and lake views',
    photos: [
      { src: '/images/mirasol/mirasol-pool-lake-loungers.jpg', alt: 'A curved backyard pool with two dark loungers, a black fence and a lake beyond', caption: 'A pool and two loungers facing the lake.' },
      { src: '/images/mirasol/mirasol-pool-lake-palms.jpg', alt: 'A turquoise pool, two clumps of palms and a lake with a wooded far bank', caption: 'A pool framed by palms, with the lake behind the fence.' },
      { src: '/images/mirasol/mirasol-pool-spa-palms.jpg', alt: 'A free-form pool with entry steps and a raised spa surrounded by dense palms', caption: 'A free-form pool and spa under mature palms.' },
      { src: '/images/mirasol/mirasol-pool-garden.jpg', alt: 'A kidney-shaped pool and spa on brick pavers with palms and tropical planting', caption: 'A planted backyard around the pool.' },
      { src: '/images/mirasol/mirasol-lake-lawn.jpg', alt: 'A shaded lawn sloping to a wide lake with tile-roofed homes on the far side', caption: 'Open lawn running down to the water.' },
      { src: '/images/mirasol/mirasol-lake-patio.jpg', alt: 'Two loungers and agave plants beside a black fence looking along a long lake', caption: 'A patio looking down the length of a lake.' },
    ],
  },
  {
    id: 'golf',
    title: 'Golf views and outdoor living',
    photos: [
      { src: '/images/mirasol/mirasol-screened-spa-fairway.jpg', alt: 'A spa inside a screen enclosure with a fairway, sand bunker and pond beyond', caption: 'The fairway and bunker seen from a screened spa.' },
      { src: '/images/mirasol/mirasol-screened-pool-golf.jpg', alt: 'A screened pool and tiled spa facing a pond, marsh grass and a fairway', caption: 'A screened pool and spa looking over water toward the golf course.' },
      { src: '/images/mirasol/mirasol-screened-patio-seating.jpg', alt: 'A glass patio table and teal cushioned chairs beside a screened pool facing water', caption: 'Seating beside a screened pool.' },
      { src: '/images/mirasol/mirasol-backyard-putting-green.jpg', alt: 'A backyard artificial putting green and sand bunker edged by hedges and palms', caption: 'A private backyard putting green with a sand bunker.' },
      { src: '/images/mirasol/mirasol-covered-lanai-dining.jpg', alt: 'A long wooden dining table on a covered lanai looking out to the pool and palms', caption: 'A covered lanai set for a long dinner.' },
      { src: '/images/mirasol/mirasol-outdoor-kitchen.jpg', alt: 'A covered outdoor kitchen with stone counters, a built-in grill and a small refrigerator', caption: 'An outdoor kitchen with a built-in grill.' },
    ],
  },
  {
    id: 'inside',
    title: 'Kitchens and living spaces',
    photos: [
      { src: '/images/mirasol/mirasol-kitchen-white-marble.jpg', alt: 'A white kitchen with lit glass-front cabinets, a stone island and stainless appliances', caption: 'A white kitchen with a stone island.' },
      { src: '/images/mirasol/mirasol-living-room-lake.jpg', alt: 'A living room with a dark sectional, a long linear fireplace and windows to a lake', caption: 'A living room with a linear fireplace and a lake view.' },
      { src: '/images/mirasol/mirasol-kitchen-island.jpg', alt: 'A white kitchen with a cooktop island, stone counters and an arched doorway', caption: 'A kitchen with a cooktop island and a wraparound counter.' },
      { src: '/images/mirasol/mirasol-living-room-arched-windows.jpg', alt: 'A formal living room with two white sofas, a white grand piano and three tall arched windows', caption: 'Tall arched windows in a formal living room.' },
      { src: '/images/mirasol/mirasol-family-room-golf.jpg', alt: 'A family room with tan sofas and sliding doors to a screened pool, pond and golf view', caption: 'A family room opening to the screened pool.' },
      { src: '/images/mirasol/mirasol-bath-soaking-tub.jpg', alt: 'A white freestanding tub in a marble-tiled bathroom with a glass block window', caption: 'A soaking tub beside a glass block window.' },
    ],
  },
  {
    id: 'street',
    title: 'From the street',
    photos: [
      { src: '/images/mirasol/mirasol-exterior-two-story.jpg', alt: 'A large two-story cream Mediterranean home with a circular paver drive and royal palms', caption: 'A two-story Mediterranean home with a circular drive.' },
      { src: '/images/mirasol/mirasol-exterior-courtyard-tower.jpg', alt: 'A yellow Mediterranean home with a columned tower entry and a brick paver drive', caption: 'A single-story home with a tower entry and paver motor court.' },
      { src: '/images/mirasol/mirasol-exterior-palm-garden.jpg', alt: 'A front garden of large palms and colorful bromeliads before an arched front door', caption: 'Layered palms in front of an arched entry.' },
      { src: '/images/mirasol/mirasol-exterior-paver-drive.jpg', alt: 'A curved paver driveway leading to a tile-roofed garage behind hedges and palms', caption: 'A long curved paver drive and clipped hedges.' },
    ],
  },
]


// ── Street guide ─────────────────────────────────────────────────────────

export interface StreetCopy {
  /** One line: why a buyer would put this street on a tour. */
  knownFor: string
  /** Home types, architecture and building patterns that have a second source. */
  types: string
  /** Where it sits in the market, from observable things only. */
  market: string
  /** What to settle before touring. */
  confirm: string
}

const MEMBERSHIP_CHECK = 'the membership category on the home'

export const STREET_COPY: Record<string, StreetCopy> = {
  'via-verde': {
    knownFor: 'Large two-story and one-story homes on a short street by the Mirasol Boulevard gate and close to the clubhouse.',
    types: 'Detached estate homes. The sampled homes are well above the size of the village plans elsewhere in Mirasol.',
    market: 'Upper end: wide, deep lots and large homes. Only three recorded sales in the last 24 months, so compare house to house rather than by street.',
    confirm: `Which way the rear faces (Sunset Course, water or a more private edge), orientation, roof age, renovation level and ${MEMBERSHIP_CHECK}.`,
  },
  'playa-rienta': {
    knownFor: 'The custom-estate street: some of the larger lots and homes in Mirasol, minutes by road from the clubhouse.',
    types: 'Detached custom estates. Sizes and footprints differ from house to house.',
    market: 'Upper end, with a documented run of high sales: every recorded sale in the last 24 months was a large home on a lot of about a third of an acre or more. See Street Watch for the figures.',
    confirm: `Whether the lot faces the Sunset Course (hole 13), water or open land, what has been renovated, pool and outdoor space, and ${MEMBERSHIP_CHECK}.`,
  },
  'porto-vecchio': {
    knownFor: 'The longest street in this guide’s first group: repeating floor plans, with lake, Sunrise Course and preserve-edge lots.',
    types: 'Detached homes in a few repeating plan sizes, mostly one story with some two-story plans. Listing records for the street name the Bardini model; ask for the original plan of the house you are weighing.',
    market: 'Middle of the Mirasol range on lot size. Prices vary widely for the same plan, so setting and condition matter more than the street name.',
    confirm: `The exact rear exposure (lake, Sunrise holes 2 to 4, preserve or neighbors), which plan it is, roof and impact protection, and ${MEMBERSHIP_CHECK}.`,
  },
  'vizcaya-estates': {
    knownFor: 'The larger-lot side of the Vizcaya pair, almost entirely on water, close to the Mirasol Way gate.',
    types: 'Detached waterfront homes on Vizcaya Estates Drive, Via Emilia and Trieste Drive. A listing on Via Emilia names the La Flora model.',
    market: 'Above Villa Vizcaya on typical lot and home size. A long drive by road to the clubhouse compared with the streets beside it.',
    confirm: `Which direction the water view runs and how wide it is, orientation, roof age and ${MEMBERSHIP_CHECK}.`,
  },
  'villa-vizcaya': {
    knownFor: 'Water-lot homes right inside the Mirasol Way gate, on smaller lots than Vizcaya Estates.',
    types: 'Detached homes on Vizcaya Drive, Via Toledo and Via Placita, in one-story and two-story plans.',
    market: 'Below Vizcaya Estates on typical lot and home size, with water on nearly every lot.',
    confirm: `Distance from the gate and the road noise at that spot, the water view, roof age and ${MEMBERSHIP_CHECK}.`,
  },
  'villa-vasari': {
    knownFor: 'Condominium ownership beside the clubhouse parcel, on Villa Vasari Drive.',
    types: 'Condominium residences, recorded as Villa Vasari at Mirasol Condominium.',
    market: 'A different kind of ownership from the detached streets: compare it on condominium budget, reserves and rules as much as on price.',
    confirm: `The condominium budget, reserves, special assessments, insurance and leasing rules, parking, the route you would take to the club, and ${MEMBERSHIP_CHECK}.`,
  },
  'via-capri': {
    knownFor: 'A small street of custom estates close to both the clubhouse and the Mirasol Boulevard gate.',
    types: 'Detached custom estates, several of them very large.',
    market: 'Upper end on lot and home size. Too few recent sales to compare streets.',
    confirm: `View and privacy lot by lot, the builder, renovation history and ${MEMBERSHIP_CHECK}.`,
  },
  'via-palacio': {
    knownFor: 'The largest typical lot of any street here, with custom homes and Sunset Course frontage on part of it.',
    types: 'Detached custom estates on two county plats, built over a longer span than most Mirasol streets.',
    market: 'Upper end on lot size. Homes differ enough that each needs its own comparable sales.',
    confirm: `Lot exposure (Sunset holes 15 and 17, water, preserve or neither), build year and builder, and ${MEMBERSHIP_CHECK}.`,
  },
  'terra-linda': {
    knownFor: 'A newer short street of larger plans toward the Mirasol Way side.',
    types: 'Detached homes, one and two stories.',
    market: 'Larger homes than the lot sizes suggest. Too few recent sales here to rank it.',
    confirm: `Whether the lot is on water or the Sunrise Course, and ${MEMBERSHIP_CHECK}.`,
  },
  'via-mariposa': {
    knownFor: 'Close to the clubhouse by road, with many lots on the Sunset Course.',
    types: 'Detached homes, one and two stories.',
    market: 'Mid-sized lots in a close-in position.',
    confirm: `Which hole the lot faces and from how far, privacy from play, and ${MEMBERSHIP_CHECK}.`,
  },
  talavera: {
    knownFor: 'A small street of large two-story homes.',
    types: 'Detached two-story homes; every sampled house is over 6,000 square feet.',
    market: 'Upper end on home size, on lots near a third of an acre. Very few homes, so sales are rare.',
    confirm: `View (water or Sunrise Course on some lots), elevator or stair layout, and ${MEMBERSHIP_CHECK}.`,
  },
  'via-quantera': {
    knownFor: 'Larger lots with a preserve edge on about half the street.',
    types: 'Detached homes, one and two stories.',
    market: 'Toward the upper end on lot size.',
    confirm: `Preserve, water or Sunrise hole 16 exposure for the specific lot, and ${MEMBERSHIP_CHECK}.`,
  },
  'remo-place': {
    knownFor: 'Larger lots, many of them on water or against preserve land.',
    types: 'Detached homes, one and two stories, among the newer ones in Mirasol.',
    market: 'Toward the upper end on lot size.',
    confirm: `Which setting the lot has, build year, and ${MEMBERSHIP_CHECK}.`,
  },
  'olivera-way': {
    knownFor: 'About the shortest drive to the clubhouse, with Sunset Course lots on half the street.',
    types: 'Detached homes, one and two stories.',
    market: 'Smaller lots, close in.',
    confirm: `Proximity to Sunset holes 11 and 12 and to club activity, and ${MEMBERSHIP_CHECK}.`,
  },
  'esperanza-way': {
    knownFor: 'A one-and-two-story village near the Mirasol Boulevard gate with Sunset Course and water lots.',
    types: 'Detached homes of modest size by Mirasol standards. Listing records name the Altessa and Chateau models.',
    market: 'Smaller lots and homes, in a close-in position.',
    confirm: `Golf (Sunset holes 6 and 7), water or interior lot, roof age and ${MEMBERSHIP_CHECK}.`,
  },
  'via-paradisio': {
    knownFor: 'Many lots on the Sunset Course, close to the clubhouse and the Mirasol Boulevard gate.',
    types: 'Detached homes, one and two stories. A listing on the street names the Dante model.',
    market: 'Mid-sized lots, close in.',
    confirm: `Which of Sunset holes 7 to 9 the lot meets, afternoon sun, and ${MEMBERSHIP_CHECK}.`,
  },
  'via-florenza': {
    knownFor: 'A street beside the clubhouse parcel with Sunset Course lots.',
    types: 'Detached homes, one and two stories. We found no village name for this street that two sources agree on.',
    market: 'Mid-sized lots in the closest-in position.',
    confirm: `Activity from the club next door, the golf exposure, and ${MEMBERSHIP_CHECK}.`,
  },
  'bianca-drive': {
    knownFor: 'Smaller homes with Sunrise Course lots on part of the street.',
    types: 'Detached homes. A listing on the street names the Bardini model.',
    market: 'Toward the smaller end on lot size.',
    confirm: `Golf (Sunrise holes 3 and 4) or interior lot, and ${MEMBERSHIP_CHECK}.`,
  },
  'viera-drive': {
    knownFor: 'A long loop of mid-to-large homes with preserve behind about half the lots.',
    types: 'Detached homes. Listing records name the Aquilla model.',
    market: 'Mid-range lots; homes span a wide size range.',
    confirm: `Preserve or Sunrise hole 7 exposure, build year, and ${MEMBERSHIP_CHECK}.`,
  },
  andalusia: {
    knownFor: 'The smaller homes near the Mirasol Way gate, nearly all on water.',
    types: 'Detached homes on Andalusia Drive and Andalusia Way. Listing records name the Belize and Dorado models.',
    market: 'The entry end of the detached streets on lot and home size.',
    confirm: `Water view width, which plan it is, roof age and ${MEMBERSHIP_CHECK}.`,
  },
  'dalena-way': {
    knownFor: 'A short water street near the Mirasol Way gate.',
    types: 'Detached homes. Listing records name the Malaga, Seville and Oviedo models.',
    market: 'Smaller lots, with water on almost all of them.',
    confirm: `The water view, which plan it is, and ${MEMBERSHIP_CHECK}.`,
  },
  'siesta-way': {
    knownFor: 'A small street with every lot on or beside water, near the Mirasol Way gate.',
    types: 'Detached homes. A listing on the street names the Seville model.',
    market: 'Mid-sized lots for this side of Mirasol.',
    confirm: `The water view, which plan it is, and ${MEMBERSHIP_CHECK}.`,
  },
  'tranquilla-drive': {
    knownFor: 'Water lots throughout, toward the Mirasol Way gate.',
    types: 'Detached homes. A listing on the street names the Malaga model. We found no village name for this street that two sources agree on.',
    market: 'Mid-sized lots on water.',
    confirm: `The water view, and ${MEMBERSHIP_CHECK}.`,
  },
  'monte-carlo-drive': {
    knownFor: 'Sunrise Course frontage on many lots, water on others.',
    types: 'Detached homes, one and two stories.',
    market: 'Mid-sized lots on the course.',
    confirm: `Which of Sunrise holes 8 and 9 the lot meets, and ${MEMBERSHIP_CHECK}.`,
  },
}

/** The six the guide opens with, in this order. */
export const FEATURED = ['via-verde', 'playa-rienta', 'porto-vecchio', 'vizcaya-estates', 'villa-vizcaya', 'villa-vasari']

type Generated = (typeof data.streets)[number]
export type StreetEntry = Generated &
  StreetCopy & {
    /** Directory heading: the real street name or names. */
    title: string
    /** "Via Verde village", or a note that no village name is confirmed. */
    serves: string
    anchor: string
    /** Number shown on the map and beside the entry. */
    marker: number
  }

const FULL = (s: string) => s.replace(/\bDr$/, 'Drive').replace(/\bPl$/, 'Place').replace(/\bCir$/, 'Circle').replace(/\bCt$/, 'Court').replace(/\bLn$/, 'Lane')

const ordered = [
  ...FEATURED.map((id) => data.streets.find((s) => s.id === id)!),
  ...data.streets.filter((s) => !FEATURED.includes(s.id)),
]

export const STREETS: StreetEntry[] = ordered.map((s, i) => {
  // The street that carries the village name leads the heading.
  const key = s.village?.split(' ')[0] === 'Villa' ? s.village.split(' ')[1] : s.village?.split(' ')[0]
  const names = s.streets.map(FULL).sort((a, b) => Number(!!key && b.includes(key)) - Number(!!key && a.includes(key)))
  return {
    ...s,
    ...STREET_COPY[s.id],
    streets: names,
    title: names.join(', '),
    serves: s.village ? `${s.village}${s.condo ? ' condominium' : ' village'}` : 'Village name not confirmed',
    anchor: `street-${s.id}`,
    marker: i + 1,
  }
})

export const NEAR_MILES = 0.4
export const LARGE_LOT_ACRES = 0.28

export const PRIORITIES: { id: string; label: string; rule: string; test: (s: StreetEntry) => boolean }[] = [
  { id: 'near-club', label: 'Near the clubhouse and amenities', rule: `Village entrance within ${NEAR_MILES} road miles of Mirasol Way at the clubhouse`, test: (s) => s.miles.clubhouse <= NEAR_MILES },
  { id: 'estates', label: 'Custom estates and larger lots', rule: `Median recorded lot of ${LARGE_LOT_ACRES} acre or more`, test: (s) => (s.lotAcres?.median ?? 0) >= LARGE_LOT_ACRES },
  { id: 'golf', label: 'Golf course settings', rule: 'At least eight lots, or a quarter of the street, measured beside mapped play', test: (s) => !!s.settings && (s.settings.golf >= 8 || s.settings.golf / s.homes >= 0.25) },
  { id: 'water', label: 'Lake or preserve settings', rule: 'At least half of lots beside county-mapped water or preserve land', test: (s) => !!s.settings && Math.max(s.settings.lake, s.settings.preserve) / s.homes >= 0.5 },
  { id: 'condo', label: 'Condo ownership', rule: 'Recorded as a condominium', test: (s) => s.condo },
]

export function milesText(miles: number): string {
  return miles < 0.1 ? 'under 0.1 mile' : `${miles.toFixed(1)} mile${miles === 1 ? '' : 's'}`
}

export function lotText(s: StreetEntry): string {
  if (!s.lotAcres) return `${s.homes} condominium residences`
  return `${s.homes} homes. Median lot ${s.lotAcres.median} acre (range ${s.lotAcres.min} to ${s.lotAcres.max})`
}

export function sampleText(s: StreetEntry): string {
  const { homes, area, year, stories } = s.sample
  const parts: string[] = []
  if (area) parts.push(`${area[0].toLocaleString('en-US')} to ${area[1].toLocaleString('en-US')} sq ft under air`)
  if (year) parts.push(year[0] === year[1] ? `built ${year[0]}` : `built ${year[0]} to ${year[1]}`)
  if (stories && !s.condo) parts.push(stories[0] === stories[1] ? (stories[0] === 1 ? 'one story' : `${stories[0]} stories`) : 'one and two stories')
  if (!parts.length) return 'Not sampled'
  return homes ? `${parts.join(', ')} (${homes} sampled homes)` : `${parts.join(', ')} (sampled county records)`
}

export function settingsText(s: StreetEntry): string {
  if (!s.settings) return 'Views differ unit by unit; none measured.'
  const { golf, lake, preserve, holes } = s.settings
  const bits: string[] = []
  if (golf) bits.push(`at least ${golf} beside golf${holes.length ? ` (${holes.slice(0, 3).map((h) => h.hole).join(', ')})` : ''}`)
  if (lake) bits.push(`${lake} beside water`)
  if (preserve) bits.push(`${preserve} beside preserve land`)
  return bits.length ? `Of ${s.homes} lots: ${bits.join('; ')}. A lot can count twice.` : 'No lot measured beside golf, water or preserve land.'
}

// ── Vizcaya, compared once ───────────────────────────────────────────────

export function vizcayaCompare(): { row: string; estates: string; villa: string }[] {
  const e = STREETS.find((s) => s.id === 'vizcaya-estates')!
  const v = STREETS.find((s) => s.id === 'villa-vizcaya')!
  const rows: [string, (s: StreetEntry) => string][] = [
    ['Streets', (s) => s.title],
    ['Homes', (s) => String(s.homes)],
    ['Median recorded lot', (s) => `${s.lotAcres!.median} acre`],
    ['Sampled homes', sampleText],
    ['Lots beside water', (s) => `${s.settings!.lake} of ${s.homes}`],
    ['Road to the Mirasol Way gate', (s) => milesText(s.miles.eastGate)],
    ['Road to the clubhouse', (s) => milesText(s.miles.clubhouse)],
  ]
  return rows.map(([row, f]) => ({ row, estates: f(e), villa: f(v) }))
}

// ── Club facilities ──────────────────────────────────────────────────────

export const FACILITIES: { name: string; detail: string }[] = [
  { name: 'Golf', detail: 'Two 18-hole courses: Sunrise by Tom Fazio and Sunset by Arthur Hills, with a golf learning center.' },
  { name: 'Grand Clubhouse', detail: 'About 74,000 square feet with dining rooms, a ballroom, card rooms and a library.' },
  { name: 'Matt Lambert Building', detail: 'The club has announced the ribbon cutting for this 41,000-square-foot golf building: golf shop, a grab-and-go outlet and the Overlook Bar & Grill.' },
  { name: 'Fitness, spa and pool', detail: 'The Esplanade fitness, spa, salon and aquatics center, with the Revive café.' },
  { name: 'Racquets', detail: 'Fifteen clay tennis courts plus a center court, outdoor pickleball, and an indoor pickleball building with seven courts.' },
]

// ── Membership ───────────────────────────────────────────────────────────

export const GOLF_FIRST =
  'Want full Golf access? Start with homes that already carry Golf membership, and confirm the category for the exact address with the club before you write an offer.'

export type CategoryKey = 'golf' | 'sports' | 'social'
export const CATEGORIES: { key: CategoryKey; name: string; short: string }[] = [
  { key: 'golf', name: 'Golf', short: 'Full golf' },
  { key: 'sports', name: 'Sports', short: 'Racquets and fitness, seasonal golf' },
  { key: 'social', name: 'Social', short: 'Dining, pool and social' },
]

export const MEMBERSHIP_TABLE: { row: string; cells: Record<CategoryKey, string> }[] = [
  {
    row: 'Who can buy it with a home',
    cells: {
      golf: 'Only a buyer of a home that carries Golf, unless the club approves a transfer.',
      sports: 'A buyer of a Sports home. A buyer of a Social home may choose Sports instead.',
      social: 'Only a buyer of a home that currently carries Social.',
    },
  },
  {
    row: 'Golf, November 1 to April 30',
    cells: {
      golf: 'Full golf, with tee times 14 days ahead. Greens fees are included in dues; cart fees apply.',
      sports: '12 rounds per membership, with greens and cart fees per player and booking five days ahead. Practice facility use is limited.',
      social: 'No golf play.',
    },
  },
  {
    row: 'Golf, May 1 to October 31',
    cells: {
      golf: 'Full golf on the same terms.',
      sports: 'Unlimited rounds with greens fees waived and booking 14 days ahead; cart fees apply.',
      social: 'One day a month, with fees.',
    },
  },
  {
    row: 'Tennis and pickleball',
    cells: { golf: 'Included, with court sign-up seven days ahead.', sports: 'Unlimited.', social: 'One day a month, May to October, with fees.' },
  },
  {
    row: 'Fitness, spa and salon',
    cells: { golf: 'Included.', sports: 'Included.', social: 'One day a month, May to October, with fees.' },
  },
  {
    row: 'Dining, pool and social events',
    cells: { golf: 'Included.', sports: 'Included.', social: 'Included.' },
  },
]

export const PUBLISHED: string[] = [
  'Membership belongs to the owners on title and comes with the home. It is mandatory for as long as you own it.',
  'At closing the buyer buys the seller’s category and pays the membership contribution, fees and prorated dues.',
  'Golf is sold with homes that carry Golf, and Social with homes that currently carry Social.',
  'A buyer of a Social home may buy Sports instead, and then cannot move back down to Social.',
  'Any other change of category, or a transfer between homes, needs the club’s approval and written agreement from the seller and the other party, under its by-laws and transfer policy.',
  'The club must approve the buyer before title passes. Applications average 21 to 35 days.',
  'The membership price can change up to closing.',
]

export const CONFIRM: string[] = [
  'The category attached to this address today, in writing.',
  'Whether any upgrade path or waiting list exists now. The current public pages and contract addendum we read describe neither.',
  'Whether any downgrade is allowed from this home’s category beyond the Social-to-Sports rule above.',
  'The current contribution, dues and assessments for the category, and what changes on the next dues year.',
  'What, if anything, comes back to you when you sell, and on what conditions.',
  'Guest, family and tenant privileges for the way you will use the home.',
]

export const MONEY: { name: string; note: string; ask: string }[] = [
  { name: 'Closing contribution', note: 'Paid to the club at closing for the category you buy. The contract addendum calls it the membership contribution and fees.', ask: 'What is the total today, and can it change before our closing date?' },
  { name: 'Initiation and equity portions', note: 'Ask whether the contribution is divided into parts, for example a non-refundable initiation amount and an equity amount. The public documents we read do not set out the split.', ask: 'How is my payment divided, and which part is non-refundable?' },
  { name: 'Possible return at resale', note: 'The addendum refers to a refund of a seller’s membership, so something may come back. Do not budget on it until the club states the terms.', ask: 'What share returns, who is eligible, when is it paid, and what is deducted?' },
  { name: 'Recurring dues', note: 'Annual dues by category, prorated at closing, plus applicable tax.', ask: 'What are this year’s dues and minimums, and how are they billed?' },
  { name: 'Club assessments', note: 'Members approved a capital-improvement assessment in 2015 whose term ends March 31, 2027. A seller may have prepaid it, with or without asking for a refund.', ask: 'Is anything outstanding or prepaid on this home, and is a new assessment approved or proposed?' },
]

export const BEFORE_OFFER: { item: string; detail: string }[] = [
  { item: 'Club obligations', detail: 'Category, contribution, dues, assessments and any golf cart approval and fees, for this address.' },
  { item: 'Master and village or condo assessments', detail: 'The Mirasol master maintenance association and the village, or the condominium at Villa Vasari: budgets, reserves, pending special assessments and rules, including pets and leasing.' },
  { item: 'Transfer charges and two estoppels', detail: 'The closing agent orders one from the club’s accounting office and one for the village and master association. Read both for balances and transfer charges.' },
  { item: 'Roof and insurance', detail: 'Roof age and permits, opening protection, a four-point and wind mitigation inspection, and quotes for the address before the inspection period ends.' },
  { item: 'Taxes', detail: 'Estimate the bill on your purchase price, not the seller’s, and check for non-ad valorem charges on the tax record.' },
  { item: 'Property-specific fees', detail: 'Improvement-district charges, cart ownership, application fees and anything the seller prepaid or still owes.' },
]

// ── Compare ──────────────────────────────────────────────────────────────

export const COMPARE: { name: string; href: string; when: string; check: string }[] = [
  {
    name: 'BallenIsles',
    href: '/communities/ballen-isles',
    when: 'Tour it as well if you want a Palm Beach Gardens club with three golf courses and a wide spread of neighborhood types, and are comfortable joining as a condition of buying.',
    check: 'Compare the membership categories side by side, and which one each home you like allows.',
  },
  {
    name: 'PGA National',
    href: '/communities/pga-national',
    when: 'Tour it if you would rather weigh club membership separately from the purchase, across many neighborhoods and price points.',
    check: 'Confirm the rules for the exact neighborhood; they are not the same across PGA National.',
  },
]

// ── FAQs ─────────────────────────────────────────────────────────────────

export const FAQS: { q: string; a: string }[] = [
  { q: 'Is club membership required at Mirasol?', a: 'Yes. Mirasol is a mandatory membership community: the buyer must be approved and must buy a membership at closing, and keeps it for as long as they own the home.' },
  { q: 'Does every Mirasol home come with Golf membership?', a: 'No. Each home carries a Golf, Sports or Social membership, and the buyer buys the seller’s category. If you want full golf, look at homes that already carry Golf and confirm it for the address.' },
  { q: 'Can I upgrade or downgrade the membership?', a: 'The published rule is narrow: a buyer of a Social home may buy Sports instead and cannot later return to Social. Other changes and transfers need the club’s approval and other parties’ written agreement. We found no waiting list in the current public material, so ask the membership office what is possible now.' },
  { q: 'How do I choose a street?', a: 'Start with how you will use the home: close to the clubhouse, a large custom lot, golf, water or preserve, or a condominium. Then compare the specific lots, because view, orientation, condition and membership differ house to house on the same street.' },
  { q: 'Can I walk or take a golf cart to the clubhouse?', a: 'We list road distance from each village entrance and have not verified sidewalk or cart routes. Drive or walk the route from the exact address, and ask the club and village about cart approval.' },
  { q: 'What does it cost to own, beyond the price?', a: 'The club contribution, dues and assessments for the home’s category, master and village or condominium assessments, transfer charges and estoppels, taxes, insurance and upkeep. We gather current figures for a specific address rather than printing amounts that change.' },
  { q: 'What is the difference between Vizcaya Estates and Villa Vizcaya?', a: 'They sit side by side near the Mirasol Way gate and both are mostly water lots. Vizcaya Estates has fewer homes on larger lots; Villa Vizcaya has more homes on smaller ones. The comparison table above gives the county figures.' },
  { q: 'How do showings work?', a: 'Send us the addresses and the days that suit you. We arrange the appointments and gate entry, and can ask the club about the membership on each home before you visit.' },
]

// ── Sources ──────────────────────────────────────────────────────────────

const CLUB = 'https://mirasolcc.com'

export const URLS = {
  clubMembership: `${CLUB}/membership/`,
  clubCommunity: `${CLUB}/community/`,
  clubGolf: `${CLUB}/golf/`,
  clubRacquet: `${CLUB}/racquet-sports/`,
  clubClubhouse: `${CLUB}/the-grand-clubhouse/`,
  clubWellness: `${CLUB}/health-wellness/`,
  clubRealtors: `${CLUB}/realtors/`,
  brochure: 'https://www.flipsnack.com/ccatmirasol/mirasol-membership-brochure/full-view.html',
  applying: 'https://www.mirasolmembers.com/files/Applying%20for%20Membership%20at%20Mirasol.pdf',
  addendum: 'https://www.mirasolmembers.com/files/MCA%20Addendum%20to%20Contract%202022.pdf',
  estoppel: 'https://www.mirasolmembers.com/files/Estoppel%20Explanation%202024.pdf',
  parcels: 'https://gis.pbcgov.org/arcgis/rest/services/Parcels/PARCEL_INFO/MapServer/4',
  water: 'https://gis.pbcgov.org/arcgis/rest/services/ENG/WATER/MapServer/34',
  centerline: 'https://gis.pbcgov.org/arcgis/rest/services/ENG/CENTERLINE/MapServer/0',
  pao: 'https://pbcpao.gov/',
  paoGis: 'https://pbcpao.gov/departments/gis.htm',
  osm: 'https://www.openstreetmap.org/copyright',
  directory: 'https://mirasolrealty.com/the-community/',
  cityGis: 'https://www.pbgfl.gov/172/Geographical-Information-Systems',
  fema: 'https://msc.fema.gov/portal/search',
}

export const SOURCES: { group: string; items: { label: string; url: string; used: string }[] }[] = [
  {
    group: 'The club',
    items: [
      { label: 'Country Club at Mirasol: Membership', url: URLS.clubMembership, used: 'Membership comes with title; the three categories' },
      { label: 'Mirasol membership brochure', url: URLS.brochure, used: 'What each category includes, seasonal Sports golf, Social limits' },
      { label: 'Applying for Membership at Mirasol (updated May 29, 2026)', url: URLS.applying, used: 'Approval before title, timeline, who applies, the two estoppels, pets and golf carts' },
      { label: 'MCA addendum to the contract for sale (updated November 2021)', url: URLS.addendum, used: 'Buying the seller’s category, transfers, the Social-to-Sports rule, price changes, the 2015 assessment' },
      { label: 'Mirasol estoppel explanation', url: URLS.estoppel, used: 'Separate club and village or master association estoppels' },
      { label: 'Mirasol: Community', url: URLS.clubCommunity, used: 'Neighborhood count, acreage and preserve' },
      { label: 'Mirasol: Golf', url: URLS.clubGolf, used: 'Courses and architects; the new golf building announcement' },
      { label: 'Mirasol: Racquet Sports', url: URLS.clubRacquet, used: 'Court counts and the indoor pickleball building' },
      { label: 'Mirasol: The Grand Clubhouse', url: URLS.clubClubhouse, used: 'Clubhouse size and rooms' },
      { label: 'Mirasol: Health and Wellness', url: URLS.clubWellness, used: 'The Esplanade center' },
      { label: 'Mirasol: Realtors', url: URLS.clubRealtors, used: 'Mandatory membership association, the master maintenance association, areas outside the gates' },
    ],
  },
  {
    group: 'Public records and map data',
    items: [
      { label: 'Palm Beach County parcel layer', url: URLS.parcels, used: 'Streets, plats, home counts, lot sizes, village outlines, preserve parcels, club parcels' },
      { label: 'Palm Beach County water layer', url: URLS.water, used: 'Which lots sit beside mapped water' },
      { label: 'Palm Beach County road centerlines', url: URLS.centerline, used: 'Road distances from village entrances' },
      { label: 'Palm Beach County Property Appraiser', url: URLS.pao, used: 'Sampled home sizes and years; recorded sales in Street Watch' },
      { label: 'OpenStreetMap contributors', url: URLS.osm, used: 'Golf holes, courts, pool and gate positions; base map' },
    ],
  },
  {
    group: 'Used as a lead only, then checked',
    items: [
      { label: 'Mirasol Realty village directory (a club-owned brokerage)', url: URLS.directory, used: 'Marketed village names to test against county street counts and listing records; no claim rests on it alone' },
    ],
  },
]

export const NOT_VERIFIED: string[] = [
  'Current fee, dues and assessment amounts, and the initiation and equity split or resale return, from a current club document.',
  'Whether an upgrade waiting list or any other downgrade path exists today.',
  'Sidewalk or golf cart routes from any street to the club.',
  'Village names for Via Florenza and Tranquilla Drive.',
  'Builders, and full floor plan lineups, village by village.',
  'What can be seen from any particular home. Lot settings are measured from lot lines.',
  'Exact positions of individual buildings on the clubhouse parcel; the clubhouse pin is approximate.',
]
