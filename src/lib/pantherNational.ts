// Copy, facts and sources for /communities/panther-national.
//
// RULES FOR THIS FILE (see docs/country-club-page-playbook.md)
//  * Every factual statement traces to an entry in SOURCES. One exception:
//    that membership is REQUIRED was confirmed by John Oliver, December 4, 2026.
//  * Developer statements are attributed and dated. Where the developer's own
//    material disagrees with itself or with county records, both are stated.
//  * Developer starting prices are not MLS asking prices and not sales. They
//    live only in DEVELOPER_PRICES and are always labelled.
//  * Membership copy is evergreen: it is required, and categories, fees, timing,
//    openings and resale terms are requested by inquiry. No caps, counts or
//    notes about what the developer has or has not published.
//  * No membership, dues or HOA amount appears here: none has a current,
//    dated official source. Listing remarks and press figures are not one.
//    The only fee amounts printed are the Avenir district's adopted budget.
//  * An amenity is "open" only if the developer describes it as operating now
//    and nothing newer from the developer calls it planned.
//  * No appreciation, early-buyer or VIP-access language.
//  * No in-body links to the developer's site (it sells through its own
//    brokerage). Sources are linked only in the Sources section.

import mapData from './pantherNationalData.generated.json'
import { CDD as CDD_DATA, CDD_OM, CDD_YEAR, cddRangeText, usd2 } from './avenirCosts'

/** Dates of the last real review. Change one only when that material was actually re-checked. */
export const REVIEWED = {
  facts: 'December 4, 2026',
  factsIso: '2026-12-04',
}

export const DEVELOPER_FAQ_DATE = 'November 2, 2026'
export const SITE_PLAN_DATE = 'November 23, 2026'

export const META = {
  title: 'Panther National Homes & Homesites for Sale | DO Homes Group',
  description:
    'Panther National in Palm Beach Gardens: homes and homesites for sale, a county-record lot map, developer starting prices, club status and ownership costs.',
}

export const PHOTO_DIR = '/images/panther-national'

/** Stills John Oliver shot on video at Panther National. Cropped only. */
export const PHOTOS = {
  hero: {
    src: `${PHOTO_DIR}/pool-and-covered-patio.jpg`,
    alt: 'Rectangular pool beside a covered patio with a wood-lined ceiling at a modern flat-roofed home in Panther National',
    width: 1080,
    height: 1440,
  },
  gallery: [
    {
      src: `${PHOTO_DIR}/living-room-sliding-doors.jpg`,
      alt: 'Furnished living room with floor-to-ceiling sliding glass doors opening to the outdoor space',
      caption: 'Living room and sliding doors',
      width: 1080,
      height: 1440,
    },
    {
      src: `${PHOTO_DIR}/dining-room.jpg`,
      alt: 'Dining table and chairs set beside tall glass walls inside the same style of contemporary home',
      caption: 'Dining area',
      width: 1080,
      height: 1440,
    },
    {
      src: `${PHOTO_DIR}/kitchen-island.jpg`,
      alt: 'Kitchen with a long stone island, bar seating and flat-front cabinetry',
      caption: 'Kitchen island',
      width: 1080,
      height: 1440,
    },
    {
      src: `${PHOTO_DIR}/pool-spa-and-loungers.jpg`,
      alt: 'Backyard pool with a raised spa and lounge chairs under a clear sky',
      caption: 'Pool, spa and loungers',
      width: 1080,
      height: 1440,
    },
  ],
  golf: {
    src: `${PHOTO_DIR}/golf-course-bunker-and-lake.jpg`,
    alt: 'A sand bunker, fairway and lake on the Panther National golf course',
    width: 1080,
    height: 810,
  },
  og: {
    url: `${PHOTO_DIR}/panther-national-og.jpg`,
    width: 1200,
    height: 630,
    alt: 'The Panther National golf course: bunker, fairway and lake',
  },
} as const

export const PHOTO_CREDIT = 'Photo: John Oliver, still from video taken at Panther National. Cropped, not retouched.'

// ── Map and lot guide ────────────────────────────────────────────────────

export const MAP = {
  src: `${PHOTO_DIR}/panther-national-map.svg`,
  width: 1000,
  height: 1040,
}

const setting = (key: string) => mapData.settings.find((s) => s.key === key)!
const lake = setting('lake')
const preserve = setting('preserve')
const golf = setting('golf')

export const UNASSIGNED_LOTS = mapData.homeLots - lake.lots - preserve.lots - golf.lots
export const HOME_LOTS = mapData.homeLots

const acres = (s: typeof lake) => `${s.acres.min.toFixed(2)} to ${s.acres.max.toFixed(2)} acres`
const miles = (s: typeof lake) => `${s.milesToClubhouse.min.toFixed(1)} to ${s.milesToClubhouse.max.toFixed(1)} mile`

export const SETTINGS = [
  {
    name: 'Lake Estates',
    lots: lake.lots,
    streets: 'Monte Rosa Drive and Court; Bernina Drive',
    countySizes: `${acres(lake)}: ${lake.underHalfAcre} lots under half an acre, ${lake.aboutHalfAcre} around half, ${lake.aboutOneAcre} of about an acre or more`,
    developerSizes: '⅓, ½ and 1 acre',
    outlook: 'Lakefront along the course’s water',
    distance: miles(lake),
  },
  {
    name: 'Preserve Estates',
    lots: preserve.lots,
    streets: 'Monte Rosa Court, north side',
    countySizes: `${acres(preserve)}: all about half an acre`,
    developerSizes: '½ and ⅓ acre; the Preserve lots on the plan all measure about half an acre',
    outlook: 'Toward the nature preserve to the north',
    distance: miles(preserve),
  },
  {
    name: 'Golf Estates',
    lots: golf.lots,
    streets: 'Bernina Drive and Court',
    countySizes: `${acres(golf)}: ${golf.underHalfAcre} lots around a third of an acre, ${golf.aboutHalfAcre} larger`,
    developerSizes: '½ and ⅓ acre',
    outlook: 'Near the clubhouse and golf facilities; the outer row on the southwest loop',
    distance: miles(golf),
  },
]

export const MAP_SUMMARY: string[] = [
  'Panther National is the northwest part of the Avenir development. Its golf land and home streets sit mainly north of Panther National Boulevard, with the lifestyle club site and Design Gallery just south of it. The rest of Avenir is a set of separate neighborhoods.',
  'The two staffed gatehouses are the South Gatehouse at 10391 Panther National Boulevard and the East Gatehouse at 10991 Panther National Boulevard, near Coconut Boulevard.',
  `Bernina Drive and Bernina Court run along the southwest side of the course. ${golf.lots} lots there are Golf Estates on the outer row, and Lake Estates lots face the water on the course side.`,
  `Monte Rosa Drive and Monte Rosa Court sit at the northeast. Most of their lots are Lake Estates; the ${preserve.lots} Preserve Estates lots line the north edge, next to city-owned preserve land.`,
  `${UNASSIGNED_LOTS} of the ${mapData.homeLots} platted house lots, mostly in the northwest and inside the southwest loop, are not assigned to a setting on the developer’s plan, so ask us about availability and timing for those lots.`,
  'The 18-hole course fills the middle. The practice area is on its west side; the nine-hole short course and putting course are at the east end; Red Door 14 is by the 14th green. The clubhouse site is just north of Panther National Boulevard and the Lifestyle Club and Racquet Center site just south of it.',
]

// ── Three ways to buy ────────────────────────────────────────────────────

export const WAYS = [
  {
    key: 'resale',
    name: 'A completed resale',
    source: 'MLS',
    tour: 'The home itself, by appointment through the gate, if it is built. Some MLS entries are for homes still to be built, so read the remarks.',
    included: 'Only what the contract lists. Furniture and golf cart vary by listing. Club membership is required, so check how the contract handles it.',
    timing: 'Closing on the contract’s schedule. Membership approval is a separate step with its own timing.',
    check: [
      'Certificate of occupancy, builder warranty and open permits',
      'Whether furnishings or a cart are written into the contract, and how the required membership is handled',
      'The seller’s club standing and what, if anything, passes to you',
    ],
  },
  {
    key: 'estate',
    name: 'A developer Estate Home designed by Max Strang',
    source: 'Developer',
    tour: 'The Design Gallery and Showroom, 10391 Panther National Boulevard, Monday to Friday, 10 a.m. to 5 p.m. Ask which finished or model homes can be walked now.',
    included: 'The developer lists a golf cart garage bay, electric car charger, private pool and a choice of two finish packages. Upgrades such as hot tubs, longer pools and fire features are extra. Built by Ohana Design & Build.',
    timing: 'Request the current schedule, the completion date and what happens if it slips.',
    check: [
      'Whether the starting price includes the homesite, and which one',
      'Deposit schedule, refund terms and the specification sheet',
      'Change orders, lot premiums, warranty and the completion remedy',
    ],
  },
  {
    key: 'homesite',
    name: 'A custom homesite',
    source: 'Developer or MLS',
    tour: 'The lot itself and its surroundings. Walk it with the plat and survey in hand.',
    included: 'Land. Design, permits and construction are separate unless a contract says otherwise.',
    timing: 'Design and build time depend on your team. Request the current deadlines to start and finish building.',
    check: [
      'The developer says you may use Ohana Design & Build or bring your own architect and designer; confirm builder approval rules',
      'Design review process, fees, and build-start or completion deadlines',
      'City site standards, setbacks, fill, utilities and the view from the pad',
    ],
  },
]

export const DEVELOPER_PRICES = [
  { what: 'Estate Home', kind: 'Home', price: '$5,690,000', note: 'Five Max Strang plans. Confirm whether a homesite is included.' },
  { what: 'Golf Estates homesite', kind: 'Land', price: '$2,095,000', note: '⅓ acre' },
  { what: 'Preserve Estates homesite', kind: 'Land', price: '$2,950,000', note: '½ acre' },
  { what: 'Lake Estates homesite', kind: 'Land', price: '$3,950,000', note: 'Lake Estates lots come in ⅓, ½ and 1 acre; confirm which size this price applies to' },
]

export const ESTATE_PLANS = [
  { plan: 'A', layout: 'One story, 4 bedrooms, 4+ baths', indoor: '4,494 sq ft', sites: '⅓, ½, 1 acre' },
  { plan: 'B', layout: 'One story with den, 4 bedrooms, 4+ baths', indoor: '4,941 sq ft', sites: '⅓, ½, 1 acre' },
  { plan: 'C', layout: 'One story, 4 bedrooms, 4+ baths', indoor: '5,616 sq ft', sites: '½, 1 acre' },
  { plan: 'D', layout: 'Two story with office and den, 4 bedrooms, 4+ baths', indoor: '6,235 sq ft', sites: '⅓, ½, 1 acre' },
  { plan: 'E', layout: 'Two story, 5 full baths', indoor: 'Nearly 12,000 sq ft indoor and outdoor combined', sites: '½, 1 acre' },
]

// ── Amenities ────────────────────────────────────────────────────────────

export type Status = 'Open' | 'Confirm' | 'Planned'

export const AMENITIES: { name: string; status: Status; detail: string }[] = [
  { name: '18-hole championship course (Jack Nicklaus and Justin Thomas)', status: 'Open', detail: 'The developer lists it at 4,492 to 7,864 yards.' },
  { name: 'Nine-hole par-3 short course', status: 'Open', detail: 'Holes of 90 to 150 yards; open to members, family and accompanied guests.' },
  { name: 'Putting course', status: 'Open', detail: 'Nearly one acre.' },
  { name: 'Practice facilities', status: 'Open', detail: 'Driving range, short game area and AimPoint putting green.' },
  { name: 'Range House dining', status: 'Open', detail: 'Described by the developer as serving breakfast and an all-day menu, with a full bar.' },
  { name: 'Red Door 14, at the 14th green', status: 'Open', detail: 'Listed hours 10 a.m. to 5 p.m. during course hours.' },
  { name: 'South and East gatehouses', status: 'Open', detail: 'Staffed 24 hours, with rover patrols.' },
  { name: 'Pickleball courts', status: 'Confirm', detail: 'The developer describes pickleball open play, while the full Racquet Center is a planned phase. Ask what is playable today.' },
  { name: 'Racquet Center: tennis, pickleball and padel', status: 'Planned', detail: 'Planned as part of the next phase of development. No opening date has been announced.' },
  { name: 'Clubhouse, about 60,000 sq ft', status: 'Planned', detail: 'Planned main clubhouse with a restaurant and bar, golf shop, grab-and-go market, fitness center and locker rooms. The developer has given a projected opening but does not guarantee it, so ask us for the current schedule.' },
  { name: 'Lifestyle Club: pools, hot tub and cabanas', status: 'Planned', detail: 'Planned. The developer describes it as forthcoming and has not announced an opening date.' },
  { name: 'Spa and wellness center', status: 'Planned', detail: 'Planned as part of the next phase. No opening date has been announced.' },
  { name: 'Kids’ playground and preserve trails', status: 'Confirm', detail: 'The developer lists a playground and more than 10 miles of trails in the surrounding preserve. Ask what is open and how residents reach it.' },
]

export const OWNERSHIP =
  'Ohana Real Estate Investors announced on July 23, 2026 that it had acquired Panther National from Centaur (Palm Beach) Owner LLC. County records show a warranty deed dated July 10, 2026 to PN Owner LLC for $191,196,670.'

// ── Membership ───────────────────────────────────────────────────────────

export const MEMBERSHIP_STEPS = [
  { step: 'Category', ask: 'Which category goes with the home or homesite you want, what it includes, and what use a homesite owner has before building.' },
  { step: 'Initiation and dues', ask: 'The current initiation, any deposit and refund terms, dues, minimums and assessments.' },
  { step: 'Approval and timing', ask: 'How to apply, how long approval takes, whether your category is open now and when billing begins. Membership is separate from the purchase and subject to approval.' },
  { step: 'Resale', ask: 'What happens to the membership and any money paid when you sell, and what your buyer must do.' },
]

export const MEMBERSHIP_NOTE =
  'Tell us the home or homesite and we will request the current terms. Get the answers in writing, from the club and in your contract.'

// ── Costs ────────────────────────────────────────────────────────────────

/**
 * Avenir Community Development District, adopted budget, per unit. Every figure comes from avenirCosts.ts, the
 * one place the annual CDD update is made; debt service is the district's total less its operations line.
 */
const PANTHER_CDD = CDD_DATA['panther-national']
const PANTHER_CDD_LABELS = ['Parcel A-12 (Pod 12)', 'Parcel A-13/14, “125 ft” lots', 'Parcel A-13/14, “175 ft” lots']
export const CDD = {
  year: `Fiscal year ${CDD_YEAR.fyShort.replace('FY ', '')} (October 1, 2026 to September 30, 2027)`,
  rows: PANTHER_CDD.map((l, i) => ({ parcel: PANTHER_CDD_LABELS[i], om: usd2(CDD_OM), debt: usd2(l.total - CDD_OM), total: usd2(l.total) })),
  note: 'Gross yearly amounts per unit, before the 4% early-payment discount and including the county’s two 1% fees. Which row applies to a lot, and any bond debt already paid off, shows on that parcel’s tax bill.',
}

export const COSTS = [
  { name: 'Club initiation or deposit', how: 'Membership is required, so budget for this. Request the current schedule, refund terms and due dates.' },
  { name: 'Club dues, minimums and assessments', how: 'Request what is billed today, what changes as amenities open and when billing starts.' },
  { name: 'HOA assessment', how: 'Request the current assessment for the address, the association budget and an estoppel letter.' },
  { name: 'Avenir CDD assessment', how: 'Billed on the property tax bill. The district’s current amounts are in the table.' },
  { name: 'Property taxes', how: 'Estimate on your purchase price, not the seller’s or the developer’s bill. Vacant land and a finished home are assessed very differently.' },
  { name: 'Insurance and upkeep', how: 'Quote wind, flood and builder’s risk for the specific address or build. Budget pool, landscape and utilities.' },
]

export const CONFIRM_LIST = [
  'Which membership category is required for this home or lot?',
  'Is a membership available for it now, and when must you apply?',
  'When do initiation, dues and any assessments begin?',
  'What happens to the membership and any money paid when you resell?',
  'The HOA’s name, current assessment, reserves and any capital contribution at closing.',
  'The parcel’s CDD line on its tax bill, and the remaining bond balance.',
  'For a developer home: whether land is included, the completion date and the remedies.',
  'For a lot: builder approval, design review, setbacks and any build deadline.',
  'The view, orientation and access from the specific homesite, seen in person.',
]

// ── Compare, FAQs ────────────────────────────────────────────────────────

export const COMPARE: { name: string; href: string; golf: string; membership: string }[] = [
  { name: 'BallenIsles', href: '/communities/ballen-isles', golf: 'Three 18-hole courses', membership: 'Mandatory; every new resident becomes a member' },
  { name: 'Mirasol', href: '/communities/mirasol', golf: 'Two 18-hole courses', membership: 'Comes with the home and is mandatory' },
  { name: 'Old Palm', href: '/communities/old-palm', golf: 'Raymond Floyd 18, bye hole and a new nine-hole par 3', membership: 'Member-owned; requirement depends on the property' },
  { name: 'Admirals Cove (Jupiter)', href: '/communities/admirals-cove', golf: '45 holes, plus a marina', membership: 'Required' },
]

export const FAQS: { q: string; a: string }[] = [
  {
    q: 'Where is Panther National?',
    a: 'In Palm Beach Gardens, ZIP 33412, inside the Avenir development. The developer gives 10391 Panther National Boulevard as its address. Home streets recorded in the county’s Panther National plats are Bernina Drive, Bernina Court, Monte Rosa Drive and Monte Rosa Court.',
  },
  {
    q: 'Are all Avenir homes part of Panther National?',
    a: 'No. Avenir holds many separate neighborhoods. The listings on this page are limited to the names the MLS uses for Panther National, so other Avenir neighborhoods are left out.',
  },
  {
    q: 'What does it cost to buy in Panther National?',
    a: 'The developer sells Estate Homes and homesites directly, and its starting prices change often, so ask us for the current figures. Resale asking prices are in the live MLS listings above, and recent closings are shown with their sale prices. Developer starting prices, resale asking prices and sold prices are three different things.',
  },
  {
    q: 'Is club membership required in Panther National?',
    a: 'Yes. Membership is required. It is a separate step from buying the property and is subject to approval and fees. Use the form on this page to request the current terms, and get them in writing before you commit.',
  },
  {
    q: 'What does Panther National membership cost?',
    a: 'Request the current initiation, dues and category options with the form on this page. Tell us the home or homesite you are considering, and get the figures in writing before you make an offer.',
  },
  {
    q: 'Can I join the golf club without owning a home there?',
    a: 'Membership is tied to ownership in the community. Ask us for the current guest-play rules.',
  },
  {
    q: 'When does the clubhouse open?',
    a: 'The main clubhouse is planned and is not open yet. The developer has given a projected opening date but does not guarantee it, so ask us for the current schedule before you rely on it. The golf course, practice facilities and Range House are open now.',
  },
  {
    q: 'Can I use my own builder or architect?',
    a: 'The developer says buyers of a homesite may use Ohana Design & Build or bring their own architect and designer. Ask for the written approval, design review and construction rules before you buy the lot.',
  },
  {
    q: 'Is there a CDD fee in Panther National?',
    a: `Yes. The Avenir Community Development District’s ${CDD.year.toLowerCase()} budget shows yearly per-unit totals from ${cddRangeText('panther-national')} for its Panther National parcels, gross. Check the specific parcel’s tax bill.`,
  },
  {
    q: 'Is every homesite on the water?',
    a: 'Do not assume so. The developer describes homesites as separated from play by water, but its own plan also shows preserve-edge and outer-row lots. Stand on the lot and check the view, orientation and access.',
  },
]

// ── Sources ──────────────────────────────────────────────────────────────

export const URLS = {
  faq: 'https://panthernational.com/panther-national-frequently-asked-questions/',
  home: 'https://panthernational.com/',
  sitePlan: 'https://panthernational.com/wp-content/uploads/Panther-Site-Map-No-Logo-11.23.26-For-web-scaled.jpg',
  release: 'https://thegolfwire.com/panther-national-estate-homes-homesites',
  ohana: 'https://ohanare.com/insights/ohana-real-estate-investors-acquires-panther-national/',
  cityApproved: 'https://www.pbgfl.gov/175/Approved-Projects',
  cityBuilding: 'https://www.pbgfl.gov/650/Projects-Under-Construction',
  cdd: 'https://avenircdd.org/wp-content/uploads/2026/10/AVR-Final-Budget-2026-2027.pdf',
  parcels: 'https://gis.pbcgov.org/arcgis/rest/services/Parcels/PARCEL_INFO/MapServer/4',
  aerial: 'https://gis.pbcgov.org/image/rest/services/Aerialphotgraphy_2026_WebMercator/ImageServer',
  roads: 'https://gis.pbcgov.org/arcgis/rest/services/ENG/CENTERLINE/MapServer/0',
  papa: 'https://pbcpao.gov/',
}

export const SOURCES: { group: string; items: { label: string; url: string; used: string }[] }[] = [
  {
    group: 'Developer',
    items: [
      { label: `Panther National: Frequently Asked Questions (updated ${DEVELOPER_FAQ_DATE})`, url: URLS.faq, used: 'Settings, starting prices, Estate Home plans and inclusions, membership, amenities, gatehouses, clubhouse date' },
      { label: 'Panther National: home page and legal footer', url: URLS.home, used: 'Membership separate from the purchase and subject to approval; seller and broker; views not guaranteed' },
      { label: `Panther National: community site plan (${SITE_PLAN_DATE})`, url: URLS.sitePlan, used: 'Which lot numbers are Lake, Preserve and Golf Estates; facility locations' },
      { label: `Developer release: new Estate Homes and Estate Homesites (${SITE_PLAN_DATE})`, url: URLS.release, used: 'Current golf facilities; clubhouse, Lifestyle Club and Racquet Center as planned' },
      { label: 'Ohana Real Estate Investors: acquisition announcement (July 23, 2026)', url: URLS.ohana, used: 'The change of ownership' },
    ],
  },
  {
    group: 'City, county and district records',
    items: [
      { label: 'City of Palm Beach Gardens: Approved Projects', url: URLS.cityApproved, used: 'Avenir and Panther National approvals' },
      { label: 'City of Palm Beach Gardens: Projects Under Construction', url: URLS.cityBuilding, used: 'Clubhouse, lifestyle center, Pod 12 and Pod 14 listed' },
      { label: 'Avenir Community Development District: final budget, FY 2026/2027', url: URLS.cdd, used: 'Per-unit assessments for the Panther National parcels' },
      { label: 'Palm Beach County GIS: parcels', url: URLS.parcels, used: 'Plat names, streets, lot numbers, acreage, owners and the July 2026 deed' },
      { label: 'Palm Beach County: 2026 aerial imagery', url: URLS.aerial, used: 'Lake outlines and a check on the clubhouse site' },
      { label: 'Palm Beach County GIS: road centerlines', url: URLS.roads, used: 'Roads on the map' },
    ],
  },
]

export const NOT_VERIFIED: string[] = [
  'Membership categories, initiation, dues, deposits, openings, billing dates and resale terms. Request the current terms.',
  'The HOA’s name, assessment and governing documents.',
  'Whether the Estate Home starting price includes a homesite, and any construction schedule.',
  'Builder approval, design review and build-deadline rules for custom homesites.',
  'What racquet courts are playable today: the developer’s November 2 and November 23 material read differently.',
  'Opening dates for the Lifestyle Club, pools, spa and Racquet Center.',
  'A unit-by-unit list of developer availability. Request the current one.',
  `Preserve Estates sizes: the developer lists ½ and ⅓ acre, while the ${preserve.lots} lots its plan colors as Preserve measure about half an acre in county records.`,
]
