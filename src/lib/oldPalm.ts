// Copy, facts and sources for /communities/old-palm.
//
// RULES FOR THIS FILE (see docs/country-club-page-playbook.md)
//  * Every factual statement traces to an entry in SOURCES. Where sources
//    disagree, both figures are given with who said them.
//  * No initiation, dues, capital or association dollar amount appears here.
//    Fee figures, if ever approved, go only through lib/clubFees.
//  * Membership rules come from the December 2010 offering plan and bylaws.
//    They are always dated; later amendments are assumed and not seen.
//  * Residential collections are matched to streets by us, from county lot sizes
//    and an older community site plan. The page says so.
//  * Grand Palm Way is in BallenIsles, not Old Palm.
//  * No beach club, tennis or pickleball claim: none was found in current club
//    material.
//  * No in-body links to the club's website. Sources are linked only in the
//    Sources section.
//  * No market figure is typed here. Figures are computed from the live feed.

import mapData from './oldPalmData.generated.json' with { type: 'json' }
import type { CollectionKey } from './oldPalmScope'

/** Dates of the last real review. Change one only when that material was actually re-checked. */
export const REVIEWED = {
  facts: 'December 4, 2026',
  factsIso: '2026-12-04',
}

export const META = {
  title: 'Old Palm Golf Club Homes for Sale & Community Guide',
  description:
    'Old Palm Golf Club in Palm Beach Gardens: homes for sale, a county-record community map, Raymond Floyd golf, the new short course, membership rules and costs.',
}

export const H1 = 'Old Palm Golf Club Homes for Sale & Luxury Community Guide'
export const MEMBERSHIP_CTA = 'Request Current Old Palm Membership & Ownership Information'

export const PHOTO_DIR = '/images/old-palm'
export const PHOTO_CREDIT = 'Aerial imagery: Palm Beach County, 2026 flight. Cropped only.'

const shot = (file: string, alt: string, width: number, height: number) => ({ src: `${PHOTO_DIR}/${file}`, alt, width, height })

export const PHOTOS = {
  // Stock, at John's request: a generic golf photo, captioned as not Old Palm
  // wherever it appears. See public/images/old-palm/SOURCES.md.
  hero: {
    ...shot('golf-flag-stock.jpg', 'Stock photo of a red and white checkered flag on a golf green beside a pond', 800, 1000),
    caption: 'Stock photo of a golf course, not Old Palm.',
    credit: 'Photo: Brandon Williams / Unsplash',
    creditUrl: 'https://unsplash.com/photos/a-red-and-white-checkered-flag-on-a-golf-course-WTdnXuF16vA',
  },
  clubhouse: shot('old-palm-aerial-clubhouse.jpg', 'Aerial view of the Old Palm clubhouse, pools, the island green beside it and surrounding homes and lakes', 1200, 1500),
  community: shot('old-palm-aerial-community.jpg', 'Aerial view of the whole Old Palm community showing the golf course, lakes, preserve and homes', 1600, 1800),
  golfStudio: shot('old-palm-aerial-golf-studio.jpg', 'Aerial view of the Old Palm practice grounds and Golf Studio east of Central Boulevard', 1600, 1067),
  golf: shot('old-palm-aerial-golf-estates.jpg', 'Aerial view of homes with pools along fairways and water in the Golf Estates streets of Old Palm', 1200, 800),
  isle: shot('old-palm-aerial-isle-estates.jpg', 'Aerial view of homes along Plantation Way, the Isle Estates street at Old Palm', 1200, 800),
  grand: shot('old-palm-aerial-grand-estates.jpg', 'Aerial view of larger homes on the courts of the Grand Estates area at Old Palm', 1200, 800),
  custom: shot('old-palm-aerial-custom-estates.jpg', 'Aerial view of large custom homes on lots of about an acre at Old Palm', 1200, 800),
  og: { url: `${PHOTO_DIR}/golf-flag-stock-og.jpg`, width: 1200, height: 630, alt: 'Stock photo of a golf course, not Old Palm' },
} as const

export const MAP = { src: `${PHOTO_DIR}/old-palm-map.svg`, width: 1000, height: 1386 }
export const HOME_LOTS = mapData.homeLots
export const MAP_PLACES = mapData.places

const data = (key: CollectionKey) => mapData.collections.find((c) => c.key === key)!
export const COTTAGE_LOTS = data('cottage').lots
export const ESTATE_LOTS = mapData.homeLots - COTTAGE_LOTS

export const INTRO =
  'A private residential golf community east of Florida’s Turnpike in Palm Beach Gardens, where a Raymond Floyd golf course, custom estate architecture and recently transformed club amenities share one gate.'

export const QUICK_FACTS: { label: string; value: string }[] = [
  { label: 'Location', value: 'Palm Beach Gardens 33418: north of PGA Boulevard, east of the Turnpike' },
  { label: 'Size', value: 'About 650 acres (club); 651 in the community district’s founding ordinance' },
  { label: 'Homesites', value: `${mapData.homeLots} on the county plats, including ${COTTAGE_LOTS} golf-cottage lots` },
  { label: 'Course designer', value: 'Raymond Floyd' },
  { label: 'Golf', value: '18 holes, par 72, plus a 19th “bye hole”' },
  { label: 'Short course', value: 'The Preserve: nine-hole walkable par 3, celebrated as new in late 2026' },
  { label: 'Residential collections', value: 'Golf, Isle, Grand and Custom Estates' },
  { label: 'Club structure', value: 'Member-owned equity club' },
  { label: 'Lifestyle center', value: 'Fitness, spa and pools; published sizes differ' },
]

export const COUNT_NOTE = `We counted ${mapData.homeLots} residential lots in Palm Beach County’s Old Palm plats on ${REVIEWED.facts}. The club’s About page also says 314 estate homes; its real estate page says “fewer than 325”. The figure 330 that circulates is the cap on equity memberships, not a count of homes.`

// ── History ──────────────────────────────────────────────────────────────

export const HISTORY: { when: string; what: string }[] = [
  { when: 'August 2002', what: 'Golf trade press reports a new private club in Palm Beach Gardens, designed by Raymond Floyd, with WCI Communities developing.' },
  { when: 'December 2002', what: 'The City creates the Old Palm Community Development District by ordinance.' },
  { when: '2004', what: 'The course and community are open. We rely on secondary golf references for the year.' },
  { when: '2007', what: 'The club reports Audubon International Gold Signature certification.' },
  { when: 'September 2010', what: 'The club and remaining land are sold to a group of investors. A new offering plan follows that December, with a membership requirement tied to purchases after September 2, 2010.' },
  { when: '2012', what: 'Greens, including the practice holes and the bye hole, are regrassed with TifEagle Bermuda; the course reopens that November.' },
  { when: 'January 2014', what: 'Isle Estates is announced as a fourth neighborhood: 33 homesites with plans from builders Courchene and Hasey.' },
  { when: 'October 2019', what: 'Club planning material dates member control of the club to this month.' },
  { when: 'January 2022', what: 'The City Council considers a site plan amendment for a 17,637 square foot lifestyle center and pool.' },
  { when: '2024 and 2025', what: 'Golf Inc. recognizes the clubhouse renovation (reported by the architect) and gives the amenity program a second place.' },
  { when: 'Late 2026', what: 'The new nine-hole short course and rebuilt practice range are celebrated.' },
]

export const HISTORY_SUMMARY =
  'Old Palm began as a developer’s golf community and became a club its members own. In between came a change of ownership, a fourth residential collection and a large rebuilding of the club’s core: clubhouse, course work, a new bistro, a new lifestyle center and now a new practice ground and short course.'

// ── Golf ─────────────────────────────────────────────────────────────────

export const TEES = [
  { tee: 'Black', yards: '7,460' },
  { tee: 'Gold', yards: '6,835' },
  { tee: 'Green', yards: '6,419' },
  { tee: 'Blue', yards: '6,001' },
  { tee: 'Blue/Silver', yards: '5,526' },
]

export const TEE_NOTE = 'Yardages and par 72 as the club publishes them. Third-party listings give a different back-tee yardage and differing ratings and slopes, so we print no rating or slope. Ask for the current scorecard.'

export const GOLF_POINTS: { name: string; detail: string }[] = [
  { name: 'The designer', detail: 'Raymond Floyd, a four-time major champion, designed the course. The club describes Floyd as living in the community and serving as honorary chairman.' },
  { name: 'The 19th “bye hole”', detail: 'An extra par 3 of 99 yards, played to an island green beside the clubhouse. It is a hole to settle a match that finished level, or to add one last shot. It does not count in the 18-hole score.' },
  { name: 'Water and sand', detail: 'Lakes come into play across much of the property, which county water mapping and the aerial show clearly. Look at the club’s hole-by-hole tour before judging a particular homesite’s view of play.' },
  { name: 'Environment', detail: 'The club reports Audubon International Gold Signature certification and says about 98% of its irrigation water is reclaimed.' },
  { name: 'Instruction', detail: 'PGA teaching professionals work from the Golf Studio. Ask for current lesson, fitting and clinic offerings.' },
]

export const GOLF_POLICIES: { name: string; detail: string }[] = [
  { name: 'Caddies and walking', detail: 'The December 2010 golf rules encourage walking and require unaccompanied guests to take a caddie. Ask for the current caddie requirement.' },
  { name: 'Carts', detail: 'The 2010 plan allowed for carts, including club-approved private carts for residents. Confirm today’s cart and trail rules.' },
  { name: 'Tee times', detail: 'Older club material described play without tee times. The 2010 plan also reserved the right to require reservations. We found no current written policy, so do not buy on the assumption that you can walk up at any hour.' },
  { name: 'Guests', detail: 'Guest play is allowed under the 2010 plan, accompanied unless the club permits otherwise. Frequency limits and fees need the current rules.' },
]

export const SHORT_COURSE = {
  dated: 'December 2, 2026',
  lead:
    'On December 2, 2026, land planner Cotleur & Hearing reported that the club had recently celebrated opening a new nine-hole short course designed by Beau Welling Design. The club calls it The Preserve: a walkable par-3 nine with short-course practice areas.',
  changed: [
    'A new walkable nine-hole par-3 course',
    'A rebuilt driving range with new target areas',
    'Upgraded putting, chipping and short-game areas',
    'Indoor practice technology in the Golf Studio (club description)',
  ],
  before:
    'Before this project the club described a 33-acre Golf Studio with a double-ended, double-tier range, a short-game area, three full-length practice holes (a par 3, a par 4 and a par 5) and video and putting analysis tools.',
  unknown:
    'We found no exact opening date, no scorecard or hole yardages for the new nine, and no statement on whether the three full-length practice holes remain. Do not assume the old and new layouts both exist today.',
}

// ── Capital program ──────────────────────────────────────────────────────

export const CAPITAL_NOTE =
  'Executive recruitment material for the club has been reported to put recent capital work at about 55 million dollars, covering the clubhouse, course renovation and lifestyle center. We saw that figure only in search excerpts and could not open the document, so treat it as unconfirmed. No source we read places the 2026 short course and range project inside it.'

export const IMPROVEMENTS: { name: string; detail: string; who: string }[] = [
  { name: 'Clubhouse renovation and expansion', detail: 'The builder describes about 45,000 square feet of work. Lounges were modified and bar and dining space expanded. Interiors by J. Banks Design.', who: 'Hedrick Brothers, CAA ICON, J. Banks' },
  { name: 'The Bistro and pool bar', detail: 'The former fitness building was converted into a casual restaurant with a pool bar.', who: 'CAA ICON; Simmons & White' },
  { name: 'New lifestyle center and pool', detail: 'A new health and wellness building with an adult lap pool.', who: 'City agenda; Hedrick Brothers' },
  { name: 'Golf course renovation and irrigation', detail: 'Course renovation with irrigation replacement.', who: 'CAA ICON' },
  { name: 'Golf grill and putting green', detail: 'Expansion of the men’s grill and putting green.', who: 'Simmons & White' },
  { name: 'Short course and practice range (2026)', detail: 'The newest phase, described above.', who: 'Cotleur & Hearing' },
]

export const DESIGN_TEAM = 'Project firms named in published material include Peacock + Lewis (architect), Gilbane (general contractor on the club work per CAA ICON), Hedrick Brothers Construction, J. Banks Design Group, Cotleur & Hearing and Flynn Engineering. We did not find dated completion records for each phase.'

// ── Lifestyle and dining ─────────────────────────────────────────────────

export const LIFESTYLE_FEATURES = [
  'Fitness floor and personal training, including TPI golf fitness',
  'Pilates reformers, barre, yoga, Zumba and aqua fitness',
  'Spa with massage, facials, body wraps, steam, sauna and cold pools, and a salon',
  'Adult lap pool, spin room and health café (Golf Inc.)',
  'OP Kids playroom and playground',
]

export const LIFESTYLE_SIZES: { size: string; who: string }[] = [
  { size: '29,000 sq ft', who: 'The club’s fitness page (Golf Inc. calls the building two story)' },
  { size: '20,165 sq ft', who: 'Hedrick Brothers, the builder' },
  { size: 'About 20,000 sq ft', who: 'CAA ICON' },
  { size: '17,637 sq ft', who: 'The 2022 City agenda item and the civil engineer' },
]

export const AWARD =
  'In Golf Inc. magazine’s 2025 Amenity of the Year awards, announced February 18, 2025, Old Palm placed second in the Multiple Amenities category. Separately, the architecture firm Peacock + Lewis reports a 2024 Golf Inc. first place for private club renovation.'

export const DINING: { name: string; style: string; detail: string }[] = [
  { name: 'Dining Room', style: 'Formal', detail: 'The clubhouse’s main dining room.' },
  { name: 'Grille Room', style: 'Casual', detail: 'Everyday clubhouse dining.' },
  { name: 'Bar Lounge', style: 'Casual', detail: 'Looks to the 18th green.' },
  { name: 'Clubhouse Terrace', style: 'Outdoor', detail: 'Overlooks the 9th and 18th.' },
  { name: 'Private Dining Room', style: 'Private events', detail: 'For member gatherings.' },
  { name: 'Gentlemen’s Lounge', style: 'Club lounge', detail: 'With its grill, terrace and putting green.' },
  { name: 'Ladies’ Lounge', style: 'Club lounge', detail: 'With a terrace.' },
  { name: 'The Bistro & Bar 19', style: 'Casual, indoor and outdoor', detail: 'Breakfast and lunch, evening specials, sushi, a poolside bar and wine lockers.' },
  { name: 'The Turn', style: 'On course', detail: 'Listed on the club’s dining pages. Ask for hours.' },
]

export const POOLS_CASITAS =
  'The club describes a Bistro family pool with whirlpool and a separate adult lap pool. It also offers four guest casita suites near the Bistro pool and clubhouse. The casitas are club lodging: they are not homes for sale and are not counted in the home figures on this page.'

export const NOT_ADVERTISED =
  'Some older listings and brochures mention beach club access. We did not find it among the amenities in current club material, so we do not offer it as a benefit. We also found no tennis or pickleball facility. Ask the club directly if either matters to you.'

// ── Collections ──────────────────────────────────────────────────────────

export interface Collection {
  key: CollectionKey
  id: string
  name: string
  lots: number
  streets: string
  countyAcres: string
  clubSays: string
  about: string
  photo?: { src: string; alt: string; width: number; height: number }
  check: string[]
}

const acres = (key: CollectionKey) => {
  const a = data(key).acres
  return `${a.min.toFixed(2)} to ${a.max.toFixed(2)} acres (median ${a.median.toFixed(2)})`
}
const streets = (key: CollectionKey) => data(key).streets.map((s) => s.name).join(', ')
const base = (key: CollectionKey) => ({ key, id: `${key}-estates`, lots: data(key).lots, streets: streets(key), countyAcres: acres(key) })

export const COLLECTIONS: Collection[] = [
  {
    ...base('golf'),
    name: 'Golf Estates',
    clubSays: '3 to 5 bedrooms, about 4,000 to 5,000 square feet, about a quarter acre',
    about: 'The most compact estate lots in Old Palm. A builder, Courchene, is documented as having built a Carlisle model here.',
    photo: PHOTOS.golf,
    check: ['What the rear of the lot faces: fairway, water, another home', 'Pool and patio size within the setbacks', 'Which maintenance is covered by dues and which is yours', 'Age of roof, systems and pool equipment'],
  },
  {
    ...base('isle'),
    name: 'Isle Estates',
    clubSays: 'About 4,300 to 6,800 square feet, on Plantation Way',
    about: 'Announced in 2014 as a fourth neighborhood of 33 homesites of about a third of an acre. The launch material described four plans of roughly 5,100 to 5,500 square feet and up, in British West Indies and Bermuda styles, by builders Courchene and Hasey. Homes may differ from those plans.',
    photo: PHOTOS.isle,
    check: ['The model and builder of the particular home, and any changes made since', 'Water or preserve outlook from the specific lot', 'Builder warranty history and open permits', 'How this street relates to the clubhouse by cart or foot'],
  },
  {
    ...base('grand'),
    id: 'grand-estates',
    name: 'Grand Estates',
    clubSays: '4 to 5 bedrooms, about 4,800 to 7,000 square feet, about half an acre',
    about: 'Larger plans on a series of courts. Half-acre lots leave more room for loggias, courtyards and guest space, but what a given home has varies.',
    photo: PHOTOS.grand,
    check: ['Golf or water frontage for the exact lot', 'Whether a guest suite or cabana is permitted living area', 'Impact glass, generator and fuel supply', 'Renovation history and design approvals'],
  },
  {
    ...base('custom'),
    id: 'custom-estates',
    name: 'Custom Estates',
    clubSays: 'About an acre, about 7,000 to 15,000 square feet and up',
    about: 'Individually designed homes on the largest lots. New design and major renovation are subject to association approval; ask for the current written guidelines.',
    photo: PHOTOS.custom,
    check: ['Survey, setbacks and lot coverage before planning an addition', 'Golf or preserve frontage and privacy from neighbors', 'Garage count, guest quarters and staff space as permitted', 'For a renovation or rebuild: design review, timelines and construction rules'],
  },
]

export const COTTAGES =
  `The ${COTTAGE_LOTS} lots on Palma Drive, beside the clubhouse, are what we identify as the golf cottages. The 2010 plan puts golf cottages under a separate Club Use Agreement and does not treat that arrangement as an equity membership. Ownership and club rights for any cottage need to be read from its own documents. Golf cottages are not the club’s guest casitas.`

export const STREET_METHOD =
  'The county records streets and lot sizes, not collection names. We matched streets to collections from county lot sizes and an older community site plan. Confirm the collection for any address.'

const SETTING: Record<string, string> = {
  'Plantation Way': 'Southeast of the Central Boulevard gatehouse',
  'Palma Drive': 'Beside the clubhouse and the bye hole',
  'Charisma Way': 'Custom lots of about an acre',
  'Tillinghast Circle': 'The largest group of acre lots; the county’s largest Old Palm lot is here',
}

export const STREETS = mapData.collections.flatMap((c) =>
  c.streets.map((s) => ({
    street: s.name,
    collection: c.name,
    lots: s.lots,
    acres: s.acres.min === s.acres.max ? s.acres.min.toFixed(2) : `${s.acres.min.toFixed(2)}–${s.acres.max.toFixed(2)}`,
    median: s.acres.median.toFixed(2),
    note: SETTING[s.name] ?? (c.key === 'grand' ? 'Residential court' : 'Residential street'),
  })),
)

export const STREET_NOTE =
  'Old Palm Drive, Wild Orchid Drive and Schefflera Lane serve as access streets. Grand Palm Way, which some sites list as Old Palm, is in BallenIsles.'

export const MAP_SUMMARY: string[] = [
  'Old Palm sits between Florida’s Turnpike on the west and Central Boulevard on the east, north of PGA Boulevard. The practice grounds are the exception: they lie just across Central Boulevard to the east.',
  'There is a gatehouse on Central Boulevard and a south entrance from PGA Boulevard. Ask which one guests and vendors should use.',
  'The clubhouse, bye hole, lifestyle center, pools and casita area cluster near the Central Boulevard side, with the golf-cottage lots on Palma Drive beside them.',
  'The 18-hole course and its lakes thread between the residential streets, so frontage differs from lot to lot even on one street.',
]

// ── Membership and ownership ─────────────────────────────────────────────

export const MEMBERSHIP_DATE = 'December 2010'

export const MEMBERSHIP_RULES: { q: string; a: string }[] = [
  { q: 'Is the club member-owned?', a: 'Yes. It is organized as an equity club, a Florida not-for-profit, and planning material dates member control to October 2019.' },
  { q: 'Is membership required?', a: 'It depends on the property’s chain of title. Under the 2010 plan, anyone who bought from the developer company, or from someone who bought from it after September 2, 2010, must take a Premier membership by closing and keep it while they own. Other owners may join but were not required to. Later amendments may have changed this.' },
  { q: 'What categories existed?', a: 'Premier for property owners; Signature for non-owners; and a Select category limited to 21 non-owners. Equity memberships were capped at 330. Ask which categories are offered today.' },
  { q: 'Do I need approval?', a: 'Membership is by invitation and sponsorship. The 2010 plan required property buyers to apply and pay, and treated their approval differently from non-owners. Confirm today’s process and timing.' },
  { q: 'Does membership transfer with the home?', a: 'Memberships are resigned back to the club, not sold privately. The 2010 plan let a seller’s membership be reissued to the buyer, outside the waiting list, if the buyer applied within set deadlines before closing. An owner who is required to be a member keeps paying until a buyer joins.' },
  { q: 'Is any money refunded on resignation?', a: 'The 2010 plan paid refunds only after the membership was reissued, by formula. Get the current formula in writing.' },
  { q: 'Vacant lots and builders?', a: 'Dues for a vacant homesite began at certificate of occupancy under the 2010 plan; builders were exempt, but their buyer had to join.' },
  { q: 'Leasing?', a: 'The 2010 documents set a three-month minimum lease and allowed a tenant to be the member’s designated user, with approval and a fee.' },
]

export const LAYERS: { name: string; what: string }[] = [
  { name: 'Club membership', what: 'Initiation, dues, capital charges and minimums under the club’s current plan and bylaws.' },
  { name: 'Old Palm Foundation (master association)', what: 'Assessments, covenants, architectural review and access rules under the recorded declaration.' },
  { name: 'Any neighborhood or collection charges', what: 'We found no separate sub-association. Confirm with an estoppel letter for the address.' },
  { name: 'Old Palm Community Development District', what: 'A public district created in 2002. Its assessments appear on the property tax bill; its 2024 audit shows 2019 refunding bonds due May 2035.' },
  { name: 'Northern Palm Beach County Improvement District', what: 'A second district assessment referenced in the club plan. Check the tax bill.' },
  { name: 'Property taxes', what: 'Estimate on your purchase price and homestead status, not the seller’s bill.' },
]

export const FEE_NOTE =
  'We do not publish initiation or dues figures: the ones circulating online are undated, disagree with each other or come from brokerage sheets. We will request the current schedule for the property you are considering.'

// ── Due diligence and cost ───────────────────────────────────────────────

export const DUE_DILIGENCE: { group: string; items: string[] }[] = [
  { group: 'Club and community', items: ['Whether this property carries a membership requirement, shown from its deed history', 'Current membership plan, bylaws, rules, availability and billing start', 'Foundation estoppel letter, budget, reserves and any special assessment', 'District assessments and bond balance for the parcel', 'Architectural review rules, renovation limits and construction hours'] },
  { group: 'The house', items: ['Roof age and remaining life, and what your insurer will accept', 'Impact windows and doors; wind mitigation and four-point reports', 'Generator, fuel source, transfer equipment and permits', 'Flood zone, elevation certificate and drainage', 'Pool, spa, summer kitchen, elevator and smart-home condition', 'Open or expired permits and unpermitted living area'] },
  { group: 'Running the estate', items: ['Landscaping, pool and pest contracts, and what dues already cover', 'Estate manager or home-watch cover for seasonal ownership', 'Staff and vendor access through the gate', 'Utility, irrigation and maintenance history for a house this size'] },
]

export const COST_BUDGET = [
  'Club initiation, dues, capital charges and minimums',
  'Foundation assessments',
  'Community district and improvement district assessments',
  'Property taxes on your purchase',
  'Wind, flood and homeowner’s insurance',
  'Utilities, pool, landscaping, pest, security and estate management',
  'A reserve for roof, mechanical systems and exterior work',
]

// ── Location ─────────────────────────────────────────────────────────────

export const DRIVES: { place: string; miles: string; minutes: string }[] = [
  { place: 'PGA National Resort', miles: '3.0', minutes: '9' },
  { place: 'Alton Town Center', miles: '3.1', minutes: '9' },
  { place: 'Downtown Palm Beach Gardens', miles: '3.4', minutes: '8' },
  { place: 'The Gardens Mall', miles: '4.0', minutes: '9' },
  { place: 'Jupiter Medical Center', miles: '6.6', minutes: '14' },
  { place: 'Juno Beach Pier', miles: '6.6', minutes: '16' },
  { place: 'Carlin Park beach, Jupiter', miles: '8.6', minutes: '18' },
  { place: 'North Palm Beach County General Aviation Airport', miles: '10.8', minutes: '23' },
  { place: 'Palm Beach International Airport', miles: '14.4', minutes: '24' },
]

export const DRIVE_NOTE =
  'Approximate road distance and drive time from the clubhouse, computed from OpenStreetMap road data without traffic. Season, bridges and rush hour add time. Florida’s Turnpike and I-95 are both reached from PGA Boulevard.'

// ── Comparison ───────────────────────────────────────────────────────────

export const COMPARE: { name: string; href?: string; golf: string; short: string; membership: string; note: string }[] = [
  { name: 'Old Palm', golf: 'Raymond Floyd 18, plus bye hole', short: 'New nine-hole par 3', membership: 'Equity; requirement depends on the property', note: 'Estate lots from about a quarter acre to two acres' },
  { name: 'The Bear’s Club', href: '/communities/bears-club', golf: 'Jack Nicklaus 18', short: 'Nine-hole par 3', membership: 'Non-equity, by invitation', note: 'Jupiter; about 370 acres' },
  { name: 'Old Marsh', golf: 'Pete Dye 18', short: 'Ask the club', membership: 'Capped equity, by invitation', note: 'Palm Beach Gardens' },
  { name: 'Panther National', href: '/communities/panther-national', golf: 'Nicklaus and Justin Thomas 18', short: 'Nine-hole par 3 and putting course', membership: 'Required', note: 'New construction; some amenities still planned' },
  { name: 'Admirals Cove', href: '/communities/admirals-cove', golf: '45 holes', short: 'Golf Village nines are part of the 45', membership: 'See our guide', note: 'Boating community with a marina' },
  { name: 'Mirasol', href: '/communities/mirasol', golf: 'Two 18s (Fazio, Hills)', short: 'Ask the club', membership: 'Mandatory', note: 'Wider range of home sizes' },
  { name: 'BallenIsles', href: '/communities/ballen-isles', golf: 'Three 18s', short: 'Announced; confirm it is open', membership: 'Mandatory equity', note: 'Large community, many village types' },
  { name: 'Frenchman’s Creek', href: '/communities/frenchmans-creek', golf: 'Two 18s', short: 'Ask the club', membership: 'Mandatory, member-owned', note: 'Has its own beach club; some homes on navigable water' },
  { name: 'Frenchman’s Reserve', golf: 'Arnold Palmer 18', short: 'Three-hole practice area', membership: 'Mandatory equity', note: 'Palm Beach Gardens' },
  { name: 'The Loxahatchee Club', href: '/communities/loxahatchee-club', golf: 'Jack Nicklaus Signature 18 (1984)', short: 'Ask the club', membership: 'Required', note: 'Jupiter' },
]

export const WHY_OLD_PALM: string[] = [
  'One 18-hole course serves about three hundred homesites.',
  'Practice is a priority: a Golf Studio, a rebuilt range and a new short course.',
  'Recent investment in the clubhouse, casual dining and wellness.',
  'East of the Turnpike, minutes from PGA Boulevard shopping and about a quarter hour from the beach.',
]

export const WHY_NOT: string[] = [
  'No marina or dockage: boaters should compare Admirals Cove or Frenchman’s Creek.',
  'One course, where BallenIsles, Mirasol and Frenchman’s Creek offer two or three.',
  'We found no current beach club or racquet program.',
]

// ── FAQs ─────────────────────────────────────────────────────────────────

/** `specific` marks answers that change from property to property. */
export const FAQS: { q: string; a: string; specific?: boolean }[] = [
  { q: 'Where is Old Palm Golf Club?', a: 'In Palm Beach Gardens, ZIP 33418, north of PGA Boulevard, east of Florida’s Turnpike and mostly west of Central Boulevard. The clubhouse address is 11889 Old Palm Drive.' },
  { q: 'Who designed the Old Palm golf course?', a: 'Raymond Floyd.' },
  { q: 'What is the 19th hole at Old Palm?', a: 'A 99-yard par-3 “bye hole” to an island green beside the clubhouse, played as an extra hole after the round.' },
  { q: 'Has the new short course opened?', a: 'Yes. Cotleur & Hearing reported on December 2, 2026 that the club had recently celebrated opening the new nine-hole short course by Beau Welling Design. Ask the club for current hours and any limits.' },
  { q: 'Is the original Golf Studio still there?', a: 'The Golf Studio remains part of the practice program and the range around it was rebuilt in 2026. We found no statement on whether the three full-length practice holes it was known for still exist.' },
  { q: 'How much was spent on the renovation?', a: 'About 55 million dollars has been reported from club recruitment material that we could not open ourselves. No source we read includes the 2026 short course and range project in it.' },
  { q: 'Is Old Palm member-owned?', a: 'Yes. It is an equity club, with member control dated to October 2019 in club planning material.' },
  { q: 'Is membership an equity membership?', a: 'The 2010 plan sets up equity memberships, with refunds paid only after a membership is reissued. Confirm the current terms and what part of any payment is refundable.' },
  { q: 'Is golf membership mandatory at Old Palm?', a: 'It depends on the property. Under the 2010 plan, buyers in a chain that bought from the developer company after September 2, 2010 must hold a Premier membership. Other properties may differ, and the rules may have been amended.', specific: true },
  { q: 'Does the membership transfer with the property?', a: 'Not automatically. The 2010 plan routes it through the club, with a way for a buyer to receive the seller’s membership if deadlines are met.', specific: true },
  { q: 'What are the initiation fees?', a: 'Request the current schedule. We do not repeat undated figures from other websites.' },
  { q: 'What are the annual dues?', a: 'Request the current dues, capital charges and minimums, and ask when billing begins for your purchase.' },
  { q: 'What are the HOA fees?', a: 'The master association is the Old Palm Foundation. The assessment is confirmed for an address by an estoppel letter and the current budget.', specific: true },
  { q: 'Is there a CDD assessment?', a: 'Yes, the community lies in the Old Palm Community Development District. The amount and any remaining bond debt are read from the parcel’s tax bill.', specific: true },
  { q: 'How many homes are in Old Palm?', a: `We count ${mapData.homeLots} residential lots on the county plats, including ${COTTAGE_LOTS} golf-cottage lots. The club also gives 314 in one place and “fewer than 325” in another.` },
  { q: 'What neighborhoods are in Old Palm?', a: 'Golf Estates, Isle Estates, Grand Estates and Custom Estates, plus a small group of golf cottages on Palma Drive.' },
  { q: 'What is the difference between Golf Estates and Grand Estates?', a: 'Mainly scale. The club describes Golf Estates as about 4,000 to 5,000 square feet on about a quarter acre, and Grand Estates as about 4,800 to 7,000 on about half an acre.' },
  { q: 'How large are Custom Estates homesites?', a: `In county records the lots on the custom streets run ${data('custom').acres.min.toFixed(2)} to ${data('custom').acres.max.toFixed(2)} acres, with a median of ${data('custom').acres.median.toFixed(2)}.` },
  { q: 'What lifestyle amenities are there?', a: 'A lifestyle center with fitness, Pilates, group classes and a spa and salon, an adult lap pool, a family pool at the Bistro, clubhouse and casual dining and a children’s playroom and playground.' },
  { q: 'Does Old Palm have a beach club?', a: 'We found none in current club material. Do not rely on older listings that mention one.' },
  { q: 'Are there guest accommodations?', a: 'The club describes four guest casita suites. Ask who may book them and on what terms.' },
  { q: 'Old Palm or Panther National?', a: 'Panther National is newer, with a Nicklaus and Justin Thomas course, new construction and some amenities still planned. Old Palm is established, with finished homes, a completed clubhouse and lifestyle program and its own new short course.' },
  { q: 'Old Palm or The Bear’s Club?', a: 'Both pair 18 holes with a nine-hole par 3. The Bear’s Club is a Jack Nicklaus club in Jupiter with non-equity membership; Old Palm is a member-owned equity club in Palm Beach Gardens.' },
  { q: 'Old Palm or Old Marsh?', a: 'Both are low-key private golf communities in Palm Beach Gardens. Old Marsh plays a Pete Dye course. Compare membership terms, home age and the practice facilities in person.' },
  { q: 'How far is Old Palm from the beach?', a: 'About 6.6 road miles to Juno Beach Pier, roughly 16 minutes without traffic.' },
  { q: 'Is Grand Palm Way in Old Palm?', a: 'No. Grand Palm Way is in BallenIsles.' },
]

// ── Missing photography (also drives the report) ─────────────────────────

export const PHOTO_NOTE =
  'The banner is a stock golf photo and is labelled as one. Photos of the community here are county aerial imagery, because we do not yet hold licensed ground photography of it. We do not use AI-made images of real facilities.'

// ── Sources ──────────────────────────────────────────────────────────────

const M = 'https://members.oldpalmgc.com'
const page = (pageid: number, ssid: number) => `${M}/Default.aspx?p=DynamicModule&pageid=${pageid}&ssid=${ssid}&vnf=1`

export const URLS = {
  about: page(385192, 304253),
  audubon: page(385195, 304256),
  golf: page(385197, 304258),
  floyd: page(385198, 304259),
  holes: page(385199, 304260),
  studio: page(385201, 304262),
  clubhouse: page(385204, 304265),
  bistro: page(385205, 304266),
  fitness: page(385207, 304268),
  spa: page(385208, 304269),
  pools: page(385209, 304270),
  casitas: page(385210, 304271),
  realEstate: page(385245, 304341),
  plan: `${M}/files/OPGCPlanForOffering12.10.pdf`,
  bylaws: `${M}/files/OPGCBYLAWS12.10.pdf`,
  rules: `${M}/files/OPGolfRules12.31.10.pdf`,
  gcnews: 'https://archive.lib.msu.edu/tic/gcnew/article/2002aug14b.pdf',
  sale: 'https://www.golfcoursearchitecture.net/content/old-palm-sold-to-investment-group',
  greens: 'https://www.golfcoursearchitecture.net/content/green-renovation-for-florida-course',
  isle: 'https://www.prweb.com/releases/new_isle_estates_neighborhood_coming_soon_to_old_palm_golf_club/prweb11544474.htm',
  planning: 'https://wpmjr-mcmahongroup-com.cld.bz/Old-Palm-Golf-Club-Vision-2025',
  short: 'https://cotleurhearing.com/old-palm-golf-club-debuts-new-short-course/',
  caa: 'https://www.caaicon.com/portfolio/old-palm-golf-club-renovation',
  hedrick: 'https://hedrickbrothers.com/old-palm-country-club-hedrick-brothers-construction/',
  jbanks: 'https://jbanksdesign.com/old-palm-country-club',
  simmons: 'https://simmonsandwhite.com/old-palm-golf-club-timeless-style-meets-modern-florida-living/',
  golfinc: 'https://golfincmagazine.com/amenity-of-the-year-2025/',
  peacock: 'https://peacockandlewis.com/golf-inc-magazine-honors-frenchmans-creek-beach-and-country-club-with-best-new-clubhouse-of-the-year-award/',
  agenda: 'https://lf.pbgfl.com/WebLink/ElectronicFile.aspx?dbid=4&docid=3191752&openpdf=%22true%22',
  ordinance: 'https://54d9f461-277b-4d81-8950-5aeb83d05bcd.filesusr.com/ugd/f2bee9_7ea7c24b1b3744b3bf3c2e4ecdddb086.pdf',
  cdd: 'https://www.oldpalmcdd.com/cdd-information',
  audit: 'https://flauditor.gov/pages/specialdistricts_efile%20rpts/2024%20old%20palm%20community%20development%20district.pdf',
  hoaList: 'https://www.pbgfl.gov/DocumentCenter/View/12573/Homeowners-and-Property-Owners-Associations',
  parcels: 'https://gis.pbcgov.org/arcgis/rest/services/Parcels/PARCEL_INFO/MapServer/4',
  aerial: 'https://gis.pbcgov.org/image/rest/services/Aerialphotgraphy_2026_WebMercator/ImageServer',
  roads: 'https://gis.pbcgov.org/arcgis/rest/services/ENG/CENTERLINE/MapServer/0',
  osm: 'https://www.openstreetmap.org/copyright',
  papa: 'https://pbcpao.gov/',
  bears: 'https://www.thebearsclub.com/membership-inquiry',
  oldMarsh: 'https://www.oldmarshgolf.com/membership',
  reserve: 'https://www.frenchmansreservecc.com/-public-membership/membership-faqs',
}

export const SOURCES: { group: string; items: { label: string; url: string; used: string }[] }[] = [
  {
    group: 'The club',
    items: [
      { label: 'Old Palm Golf Club: About', url: URLS.about, used: 'Size, home figure, address' },
      { label: 'Old Palm Golf Club: Golf, Raymond Floyd and hole-by-hole pages', url: URLS.golf, used: 'Par, tee yardages, bye hole, The Preserve' },
      { label: 'Old Palm Golf Club: Audubon page', url: URLS.audubon, used: 'Certification and reclaimed water' },
      { label: 'Old Palm Golf Club: Golf Studio page', url: URLS.studio, used: 'Practice facilities as described before the 2026 project' },
      { label: 'Old Palm Golf Club: Clubhouse and Bistro pages', url: URLS.clubhouse, used: 'Dining and lounge names' },
      { label: 'Old Palm Golf Club: Fitness, Spa, Pools and Casitas pages', url: URLS.fitness, used: 'Lifestyle features and one published size' },
      { label: 'Old Palm Golf Club: Real estate page', url: URLS.realEstate, used: 'Collection descriptions and “fewer than 325”' },
      { label: `Plan for the Offering of Memberships (${MEMBERSHIP_DATE})`, url: URLS.plan, used: 'Membership categories, requirement, resignation and reissue' },
      { label: `Club bylaws (${MEMBERSHIP_DATE})`, url: URLS.bylaws, used: 'Equity structure, caps, leasing' },
      { label: 'Golf rules (December 31, 2010)', url: URLS.rules, used: 'Caddie and walking rules' },
      { label: 'Club planning material, Vision 2025 (consultant-hosted)', url: URLS.planning, used: 'Date of member control' },
    ],
  },
  {
    group: 'Project firms, awards and press',
    items: [
      { label: 'Cotleur & Hearing: Old Palm Golf Club debuts new short course (December 2, 2026)', url: URLS.short, used: 'Short course, designer, range and short-game work' },
      { label: 'CAA ICON: Old Palm Golf Club renovation', url: URLS.caa, used: 'Scope of the club projects' },
      { label: 'Hedrick Brothers Construction: Old Palm', url: URLS.hedrick, used: 'Clubhouse and lifestyle building sizes' },
      { label: 'J. Banks Design Group: Old Palm', url: URLS.jbanks, used: 'Interiors' },
      { label: 'Simmons & White: Old Palm Golf Club', url: URLS.simmons, used: 'Bistro conversion, lifestyle center size' },
      { label: 'Golf Inc.: Amenity of the Year 2025', url: URLS.golfinc, used: 'Second place, Multiple Amenities' },
      { label: 'Peacock + Lewis: Golf Inc. recognition', url: URLS.peacock, used: '2024 renovation award as the architect reports it' },
      { label: 'Golf Course News (August 2002)', url: URLS.gcnews, used: 'Origin of the club' },
      { label: 'Golf Course Architecture: sale to investors, and greens renovation', url: URLS.sale, used: '2010 sale and 2012 regrassing' },
      { label: 'Isle Estates announcement (January 2014)', url: URLS.isle, used: 'Isle Estates homesites, plans and builders' },
    ],
  },
  {
    group: 'City, county, district and state records',
    items: [
      { label: 'City of Palm Beach Gardens: council agenda, January 13, 2022', url: URLS.agenda, used: 'Lifestyle center and pool site plan amendment' },
      { label: 'Ordinance creating the Old Palm Community Development District (2002)', url: URLS.ordinance, used: 'District and acreage' },
      { label: 'Old Palm Community Development District', url: URLS.cdd, used: 'District information' },
      { label: 'Florida Auditor General: district audit, fiscal 2024', url: URLS.audit, used: 'Bond maturity' },
      { label: 'City of Palm Beach Gardens: association list (March 2026)', url: URLS.hoaList, used: 'Old Palm Foundation' },
      { label: 'Palm Beach County GIS: parcels', url: URLS.parcels, used: 'Plats, streets, lot counts and acreage' },
      { label: 'Palm Beach County: 2026 aerial imagery', url: URLS.aerial, used: 'Photographs and map checks' },
      { label: 'Palm Beach County GIS: road centerlines', url: URLS.roads, used: 'Roads on the map' },
      { label: 'OpenStreetMap contributors', url: URLS.osm, used: 'Drive distances and times' },
    ],
  },
  {
    group: 'Comparison clubs',
    items: [
      { label: 'The Bear’s Club: membership', url: URLS.bears, used: 'Non-equity structure' },
      { label: 'Old Marsh Golf Club: membership', url: URLS.oldMarsh, used: 'Invitation and capped equity' },
      { label: 'Frenchman’s Reserve: membership FAQs', url: URLS.reserve, used: 'Mandatory equity membership' },
    ],
  },
]

export const NOT_VERIFIED: string[] = [
  'The current membership plan, bylaws and any amendments since December 2010.',
  'Initiation, dues, capital charges, availability and waiting list.',
  'Course rating and slope, and today’s tee-time, caddie and cart policies.',
  'The short course’s opening day and yardages, and whether the three full-length practice holes remain.',
  'The capital program figure, its scope, and completion dates for each phase.',
  'The lifestyle center’s size: published figures run from 17,637 to 29,000 square feet.',
  'Any beach club, tennis or pickleball benefit.',
  'The Old Palm Foundation’s assessment, declaration and design guidelines.',
  'The collection assigned to each street, and golf, water or preserve frontage for any lot.',
]
