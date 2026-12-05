// Copy, facts and sources for /communities/jupiter-country-club.
//
// RULES FOR THIS FILE (see docs/country-club-page-playbook.md)
//  * Every factual statement traces to an entry in SOURCES.
//  * Membership is stated plainly as required for homeowners (John Oliver's
//    confirmation, December 4, 2026). The minimum level is NOT confirmed: what
//    listing agents write about it is reported as what they write.
//  * No membership fee, dues figure or association fee appears here. Sale
//    figures live only in jupiterCountryClubMarket.generated.json and the live
//    sold widget.
//  * Greg Norman is credited with the original design (Toll Brothers material).
//    The current work is the reimagining led by Agustín Pizá. Scheduled dates
//    are attributed and never presented as promises.
//  * "Carriage homes" and "golf villas" appear in Toll Brothers material.
//    "Heritage" and "Signature" collections do not, so neither is presented as
//    an official collection and no street is assigned to a villa plan.
//  * No in-body links to the club's own site. Sources are linked only in the
//    Sources section.

import county from './jupiterCountryClubData.generated.json' with { type: 'json' }
import market from './jupiterCountryClubMarket.generated.json' with { type: 'json' }

const longDate = (isoDay: string) =>
  new Date(`${isoDay}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

/** Dates of the last real review. Change one only when that material was actually re-checked. */
export const REVIEWED = {
  facts: 'December 4, 2026',
  factsIso: '2026-12-04',
  records: longDate(county.retrieved),
}

export const COUNTY = county

export const MARKET = {
  ...market,
  retrievedLong: longDate(market.retrieved),
  periodLong: `${longDate(market.periodStart)} to ${longDate(market.periodEnd)}`,
}

export const META = {
  title: 'Jupiter Country Club Homes for Sale & Real Estate Guide',
  description:
    'Jupiter Country Club homes for sale, community map, carriage homes, golf course renovation, membership fees, HOA fees and recent sales.',
}

export const OG = {
  url: '/images/jupiter-country-club/jupiter-country-club-aerial-og.jpg',
  width: 1200,
  height: 630,
  alt: 'Jupiter Country Club real estate guide, over a county aerial of the clubhouse, golf holes and homes',
}

/** Palm Beach County aerial of the community itself. See public/images/jupiter-country-club/SOURCES.md. */
export const HERO = {
  src: '/images/jupiter-country-club/jupiter-country-club-aerial.jpg',
  small: '/images/jupiter-country-club/jupiter-country-club-aerial-1000.jpg',
  width: 2000,
  height: 1140,
  alt: 'Aerial view of Jupiter Country Club showing the clubhouse, practice ground, golf holes, lakes and rows of homes',
  caption: 'Jupiter Country Club clubhouse, golf holes and homes from above. Aerial: Palm Beach County, 2026.',
}

export const MAP = {
  src: '/images/jupiter-country-club/jupiter-country-club-map.svg',
  width: 1000,
  height: 2017,
}

const n = (value: number) => value.toLocaleString('en-US')
const street = (name: string) => county.streets.find((s) => s.name === name)!
const tresana = street('Tresana Boulevard')

// ── Sources ──────────────────────────────────────────────────────────────

const CLUB = 'https://www.invitedclubs.com/clubs/jupiter-country-club'
const TOLL = 'https://cdn.tollbrothers.com/communities'

export const URLS = {
  clubHome: `${CLUB}/`,
  clubMembership: `${CLUB}/membership/`,
  clubGolf: `${CLUB}/golf/`,
  clubCourse: `${CLUB}/golf/golf-course/`,
  clubRenovation: 'https://invitedclubs.com/clubs/jupiter-country-club/renovation-updates',
  clubDining: `${CLUB}/club-life/dining-culinary/`,
  clubRacquets: `${CLUB}/racquet-sports-fitness/racquet-sports/`,
  clubFitness: `${CLUB}/racquet-sports-fitness/fitness/`,
  clubSwim: `${CLUB}/racquet-sports-fitness/swimming/`,
  pizaRelease: 'https://pizagolf.com/piza-golf-selected-by-invited-golf-for-the-renovation-of-jupiter-country-club/',
  golfWire: 'https://thegolfwire.com/jupiter-country-club-launches-comprehensive-renovation/',
  tollBrochure: `${TOLL}/6046/lifestyle_brochure/lifestyle_guide.pdf`,
  tollRelease: `${TOLL}/11306/press_release.pdf`,
  tollCarriage: `${TOLL}/10386/outstanding_features.pdf`,
  tollVillas: `${TOLL}/10589/outstanding_features.pdf`,
  release2009: 'https://www.prlog.org/10391997-jupiter-country-club-ranked-top-luxury-living-community-by-best-retirement-destinations.html',
  gisParcels: county.sources.parcels,
  gisWater: county.sources.water,
  gisRoads: county.sources.centerline,
  papa: 'https://www.pbcpao.gov/',
  papaHomestead: 'https://www.pbcpao.gov/homestead-exemption.htm',
  statuteAssessment: 'https://www.flsenate.gov/Laws/Statutes/2025/193.155',
  statuteCondo: 'https://www.flsenate.gov/Laws/Statutes/2025/718.112',
  osm: 'https://www.openstreetmap.org/copyright',
  fema: 'https://msc.fema.gov/portal/search',
  schoolFinder:
    'https://arcgis.palmbeachschools.org/arcgisportal/apps/experiencebuilder/experience?id=0468f231866f42ae8cb11da91b97b92e',
}

export const SOURCES: { group: string; items: { label: string; url: string; used: string }[] }[] = [
  {
    group: 'The club (Invited), read December 4, 2026',
    items: [
      { label: 'Jupiter Country Club: home page', url: URLS.clubHome, used: 'Address, phone, operator, the newly reimagined 24-hour fitness center' },
      { label: 'Membership', url: URLS.clubMembership, used: 'Full Golf, Associate Golf and Social terms, who a membership covers, upgrades, the statement about renovation fees' },
      { label: 'Golf', url: URLS.clubGolf, used: 'Practice facilities, instruction, club storage and repair, booking through the member app' },
      { label: 'Golf course', url: URLS.clubCourse, used: 'Par, yardage, rating, slope, tee sets, hole-by-hole figures, the Pizá reimagining' },
      { label: 'Renovation updates', url: URLS.clubRenovation, used: 'Checked for dated progress reports: this address opens the club home page, which gives none' },
      { label: 'Dining and culinary', url: URLS.clubDining, used: 'Sway, Cay, The Turn, reservations, events, dining access' },
      { label: 'Racquet sports', url: URLS.clubRacquets, used: 'Har-Tru tennis, pickleball, programs, bocce, basketball' },
      { label: 'Fitness', url: URLS.clubFitness, used: 'Equipment, studios, classes, training' },
      { label: 'Swimming', url: URLS.clubSwim, used: 'The two heated pools, cabanas, lessons and aquatic fitness' },
    ],
  },
  {
    group: 'The golf renovation',
    items: [
      { label: 'Pizá Golf announcement, June 30, 2026', url: URLS.pizaRelease, used: 'Designer and builder, two phases, hole groupings and the schedule given in June' },
      { label: 'The Golf Wire, May 5, 2026', url: URLS.golfWire, used: 'Scope of work, March start, the November phase dates' },
    ],
  },
  {
    group: 'Developer material (historical)',
    items: [
      { label: 'Toll Brothers lifestyle brochure (April 2006)', url: URLS.tollBrochure, used: 'Original developer, Greg Norman design credit, Tuscan Mediterranean architecture, clubhouses planned and under construction' },
      { label: 'Toll Brothers news release (November 23, 2010)', url: URLS.tollRelease, used: 'Carriage homes, golf villas and single-family homes; location on Indiantown Road west of the Turnpike' },
      { label: 'Toll Brothers: Carriage Homes features sheet (March 2014)', url: URLS.tollCarriage, used: 'Carriage home features, the 23,000 square foot Grand Clubhouse, 24-hour staffed gate' },
      { label: 'Toll Brothers: Golf Villas features sheet (February 2014)', url: URLS.tollVillas, used: 'Golf villa features' },
      { label: 'Community announcement, 2009 (PRLog)', url: URLS.release2009, used: 'Opening of the fitness club, staffed gatehouse, entrance at Cortona Boulevard' },
    ],
  },
  {
    group: 'Government and public records',
    items: [
      { label: 'Palm Beach County GIS: Property Appraiser parcels', url: URLS.gisParcels, used: 'Recorded plats, home counts by street, club and association land' },
      { label: 'Palm Beach County Property Appraiser: property records', url: URLS.papa, used: 'Living area and year built for each home' },
      { label: 'Palm Beach County GIS: water bodies and road centerlines', url: URLS.gisWater, used: 'Lakes, canal and streets on the map; facility positions read from the county 2026 aerial' },
      { label: 'OpenStreetMap data, routed with OSRM', url: URLS.osm, used: 'Approximate driving distances and times, without traffic' },
      { label: 'Palm Beach County Property Appraiser: Homestead exemption', url: URLS.papaHomestead, used: 'Homestead filing deadline' },
      { label: 'Florida Statutes 193.155 (2025)', url: URLS.statuteAssessment, used: 'Assessment at just value after a change of ownership' },
      { label: 'Florida Statutes 718.112 (2025)', url: URLS.statuteCondo, used: 'Condominium reserve study requirements to ask about' },
      { label: 'FEMA Flood Map Service Center', url: URLS.fema, used: 'Address-level flood zone lookup' },
      { label: 'School District of Palm Beach County: Find My School', url: URLS.schoolFinder, used: 'School assignment by address' },
    ],
  },
  {
    group: 'DO Homes Group',
    items: [
      { label: 'John Oliver, REALTOR®: confirmation of December 4, 2026', url: '/team', used: 'Club membership is required with ownership' },
      { label: 'Beaches MLS and partner MLS feeds, through our search site', url: 'https://search.doyouneedahome.com/', used: `Active listings, closed sales, the market snapshot (${MARKET.retrievedLong}) and what listing agents had entered about membership, leasing, pets and association coverage` },
    ],
  },
]

// ── Quick facts ──────────────────────────────────────────────────────────

export const QUICK_FACTS: { label: string; value: string; source: string }[] = [
  { label: 'Location', value: 'Indiantown Road just west of Florida’s Turnpike, in the Town of Jupiter. Club address: 300 Marsala Court, Jupiter, FL 33478', source: 'Club; county records' },
  { label: 'Homes', value: `${n(county.homes)} homes: ${n(county.singleFamily.parcels)} single-family and ${n(county.condominium.parcels)} condominium, built ${county.singleFamily.yearMin} to ${county.singleFamily.yearMax}`, source: `County records, ${REVIEWED.records}` },
  { label: 'Developer', value: 'Toll Brothers, with Tuscan-inspired Mediterranean architecture', source: 'Toll Brothers, 2006 and 2010' },
  { label: 'Gate', value: 'Guard-gated entrance on Cortona Boulevard; developer material describes a gate staffed 24 hours', source: 'Toll Brothers, 2014' },
  { label: 'Golf', value: 'One 18-hole course, par 72, 7,257 yards from the back tees; original design credited to Greg Norman; now being reimagined', source: 'Club; Toll Brothers' },
  { label: 'Club', value: 'Operated by Invited. Grand Clubhouse, Sports Club, two heated pools, 6 Har-Tru tennis courts, 5 pickleball courts, 24-hour fitness center', source: 'Club' },
  { label: 'Membership', value: 'Required with ownership. Levels listed: Full Golf, Associate Golf and Social', source: 'John Oliver; club' },
  { label: 'Fees', value: 'The club quotes them on inquiry. Association and condominium fees are separate', source: 'Club' },
]

// ── Overview ─────────────────────────────────────────────────────────────

export const OVERVIEW: string[] = [
  `Jupiter Country Club is a guard-gated golf community on Indiantown Road, just west of Florida’s Turnpike. Toll Brothers developed it, with homes in a Tuscan-inspired Mediterranean style: tile roofs, stucco and arched details. County records show ${n(county.homes)} homes on its recorded plats today.`,
  'Most homes, the golf course and the Sports Club sit on the south side of Indiantown Road, behind the Cortona Boulevard gate. The Grand Clubhouse and the golf practice ground are directly across the road on Marsala Court. The neighboring homes beside the Grand Clubhouse belong to Sonoma Isles, a separate community.',
  `County records show the club company owning about ${county.golfAcres} acres of golf land south of Indiantown Road and about ${county.northClubAcres} acres on the north side.`,
]

export const TIMELINE: { when: string; what: string }[] = [
  { when: '2006', what: 'Toll Brothers markets a new Jupiter golf community with a Greg Norman Signature Golf Course, its first project with Greg Norman Golf Course Design. Amenities are under construction.' },
  { when: '2007', what: 'County records date the earliest homes standing today to this year.' },
  { when: '2009–10', what: 'The Palestra fitness club has opened, and Toll Brothers is selling carriage homes, golf villas and single-family homes.' },
  { when: String(county.singleFamily.yearMax), what: 'The newest homes in county records are dated to this year.' },
  { when: '2026', what: 'Invited begins a two-phase reimagining of the golf course led by Agustín Pizá, built by Aspen Golf Construction.' },
]

export const OWNERSHIP_MODEL: string[] = [
  'Invited, the company formerly known as ClubCorp, operates the club, and county records show the golf land in the name of a club company. That differs from a member-owned equity club, where members share ownership, elect a board and can be assessed for capital projects.',
  'Invited’s membership page says members do not face surprise fees tied to renovations or long-term improvements. That is a statement about the club. It does not protect an owner from homeowners association or condominium assessments, and your membership agreement controls what the club can charge. Ask for that agreement in writing, including dues increases, minimums and any capital or service charges.',
  'Ask just as directly what a company-run membership does not give you: whether anything is refundable when you leave, whether it can pass to a buyer, and what happens if the club changes operator.',
]

export const SEASONAL: { who: string; check: string }[] = [
  { who: 'Living here all year', check: 'Summer is when Associate Golf offers earlier tee times. Ask about summer hours for dining and fitness, course maintenance weeks, and storm preparation for the home.' },
  { who: 'Using it seasonally', check: 'Associate Golf plays after noon in the winter months, so decide whether that fits your day. Ask whether any membership can be paused, plan home-watch and hurricane shutters or impact glass, and read the leasing limits before counting on rent.' },
]

// ── Map and streets ──────────────────────────────────────────────────────

export const MAP_DESCRIPTION =
  'Map of Jupiter Country Club. Indiantown Road runs across the map, with Florida’s Turnpike on the east. North of the road, Marsala Court leads to the Grand Clubhouse, with the golf practice ground to its east. ' +
  'South of the road, Cortona Boulevard passes the gatehouse and runs down the middle of the community. Rosalia Court, Carmela Court and Elena Court branch west. Sonata Drive and Partisan Court branch northeast around a wooded area. ' +
  'Tresana Boulevard, with the condominiums, runs northeast above the canal. Lucia Court and Lunata Court branch southwest. The Sports Club, pools, tennis and pickleball courts sit at the south end of Cortona Boulevard, where Carina Drive continues southwest to Carrara Court and Castalina Court. ' +
  'The golf course and lakes wind between the streets, and a canal bounds the southeast side.'

const STREET_NOTES: Record<string, string> = {
  'Tresana Boulevard': 'The condominium street, northeast of the Cortona Boulevard junction, between a long lake and the canal side. Listings call these carriage homes.',
  'Carina Drive': 'Starts at the Sports Club and runs southwest along the canal side. The closest single-family street to the pools and courts.',
  'Lucia Court': 'West of Cortona Boulevard, a short way north of the Sports Club.',
  'Lunata Court': 'A small loop off Lucia Court.',
  'Sonata Drive': 'Runs northeast from Cortona Boulevard, beside the wooded center of the community.',
  'Partisan Court': 'A loop off the north end of Sonata Drive, around a small lake.',
  'Carmela Court': 'A cul-de-sac running west from Cortona Boulevard between water and fairway.',
  'Elena Court': 'West of Cortona Boulevard, with the largest homes by county living area.',
  'Rosalia Court': 'The northernmost cul-de-sac west of Cortona Boulevard, nearest the gate and Indiantown Road.',
  'Carrara Court': 'Runs north off the southern end of Carina Drive.',
  'Castalina Court': 'At the far southwest end of the community.',
}

export const STREETS = county.streets.map((s) => ({
  ...s,
  typeLabel: s.type === 'condo' ? 'Condominium' : 'Single-family',
  sizes: `${n(s.areaMin)}–${n(s.areaMax)}`,
  median: n(s.areaMedian),
  years: s.yearMin === s.yearMax ? String(s.yearMin) : `${s.yearMin}–${s.yearMax}`,
  note: STREET_NOTES[s.name] ?? '',
}))

// ── Home collections ─────────────────────────────────────────────────────

export interface HomeType {
  id: 'carriage' | 'villas' | 'single'
  title: string
  status: string
  summary: string
  details: [string, string][]
  search?: 'condo' | 'house'
}

export const HOME_TYPES: HomeType[] = [
  {
    id: 'carriage',
    title: 'Carriage homes',
    status: 'A Toll Brothers product. Current listings use the name for homes on Tresana Boulevard, which county records show as condominiums.',
    summary: 'The lower-maintenance way into the community: attached condominium residences with a garage, near the center of the club’s streets.',
    details: [
      ['Size', `${n(tresana.areaMin)} to ${n(tresana.areaMax)} square feet of county living area on Tresana (median ${n(tresana.areaMedian)}), built ${tresana.yearMin} to ${tresana.yearMax}`],
      ['Floor plans', 'The 2014 developer sheet describes single-level living and lists a private elevator option. Confirm stairs and elevator for the exact unit'],
      ['Garage and outdoors', 'Two-car garage, covered lanai and paver drive in the 2014 developer sheet'],
      ['Construction', 'Impact glass, tile roof and tankless water heater are listed on that sheet. Verify what the unit has today'],
      ['Maintenance', 'The developer describes a maintenance-free landscape package. Condominium budgets set what is covered now'],
      ['Views and location', 'Golf, lake or preserve homesites were offered. Tresana is a short drive or cart ride from the Sports Club'],
    ],
    search: 'condo',
  },
  {
    id: 'villas',
    title: 'Golf villas',
    status: 'A Toll Brothers product. We could not match villa plans to streets from a reliable record, so we do not assign them.',
    summary: 'Toll’s detached-living step between the carriage homes and the larger single-family plans.',
    details: [
      ['Garage and outdoors', 'Two-car garage and covered paver lanai in the 2014 developer sheet'],
      ['Interiors', 'Coffered ceilings and arches on some plans, and a cabana bath, per that sheet'],
      ['Maintenance', 'Landscape packages are listed. Confirm which exterior items the association handles for the address'],
      ['How to identify one', 'Ask for the builder model name and floor plan from the seller or the original closing documents'],
    ],
  },
  {
    id: 'single',
    title: 'Single-family homes',
    status: `County records show ${n(county.singleFamily.parcels)} single-family homes on ten streets.`,
    summary: 'Detached homes from one-story plans to large two-story residences, many with private pools.',
    details: [
      ['Size', `${n(county.singleFamily.areaMin)} to ${n(county.singleFamily.areaMax)} square feet of county living area (median ${n(county.singleFamily.areaMedian)}), built ${county.singleFamily.yearMin} to ${county.singleFamily.yearMax}`],
      ['Stories', `${n(county.singleFamily.oneStory)} one-story and ${n(county.singleFamily.twoStory)} two-story homes in county records`],
      ['Views', 'Golf, lake and preserve outlooks vary lot by lot. Stand on the patio before you decide'],
      ['Maintenance', 'You maintain the house; ask what the association includes, such as grounds, cable or internet'],
      ['Garage and outdoors', 'Garage count, pool, summer kitchen and generator differ by home. Verify on the listing and at inspection'],
    ],
    search: 'house',
  },
]

export const COLLECTION_NAMES_NOTE =
  'You may see “Heritage” or “Signature” collection names. We found neither in the Toll Brothers material we read. Some listing agents call homes on Partisan, Carmela and Rosalia Courts “Heritage Estates”; treat that as a listing description, not an official classification, and ask for the model name.'

// ── Golf ─────────────────────────────────────────────────────────────────

export const GOLF_STATS: { label: string; value: string }[] = [
  { label: 'Holes', value: '18' },
  { label: 'Par', value: '72' },
  { label: 'Back tees', value: '7,257 yards' },
  { label: 'Rating / slope', value: '75.30 / 139' },
  { label: 'Tee sets', value: 'Five' },
  { label: 'Original design', value: 'Greg Norman' },
]

/** Back tees: [hole, par, yards], as the club's course page listed them on December 4, 2026. */
export const SCORECARD: [number, number, number][] = [
  [1, 4, 392], [2, 3, 131], [3, 4, 368], [4, 5, 515], [5, 4, 430], [6, 3, 213], [7, 4, 460], [8, 4, 439], [9, 5, 533],
  [10, 4, 418], [11, 4, 426], [12, 5, 620], [13, 4, 396], [14, 3, 194], [15, 4, 459], [16, 5, 552], [17, 3, 226], [18, 4, 459],
]

export const GOLF_PROGRAM: { title: string; body: string }[] = [
  { title: 'Practice', body: 'A grass-tee driving range, short-game area and putting greens. The county aerial shows the practice ground east of the Grand Clubhouse.' },
  { title: 'Instruction', body: 'PGA professionals, TPI-certified coaches and TrackMan-certified instructors, with private lessons, clinics, TrackMan fittings and PGA Junior League.' },
  { title: 'Carts', body: 'Both golf memberships list a private golf cart program. Ask about registration, trail fees, insurance, charging and the association’s street rules.' },
  { title: 'Tee times', body: 'Full Golf books 10 days ahead and Associate Golf 7 days ahead, through the member app or portal.' },
  { title: 'Services', body: 'Club storage, regripping and repair are listed.' },
  { title: 'Golf membership availability', body: 'The club publishes no availability or waiting list. Some recent listing remarks mention a golf waitlist, and others offer a golf membership with the home. Get the club’s answer before you offer.' },
]

export const RENOVATION = {
  asOf: 'December 4, 2026',
  summary:
    'Invited is reimagining the course in two phases with architect Agustín Pizá and Aspen Golf Construction, keeping the existing corridors. Announced work includes more intentional bunkering, more dynamic angles and expanded water, with some lakes enlarged or repositioned.',
  timeline: [
    { when: 'March 2026', status: 'Reported', what: 'Work begins on the first phase.' },
    { when: 'May 5, 2026', status: 'Announcement', what: 'The first nine is described as wrapping up in November 2026, and the second nine as starting in 2027 with completion in November 2027.' },
    { when: 'June 30, 2026', status: 'Announcement', what: 'The designer’s release schedules holes 1, 2, 18 and 4 through 9 by late 2026, and anticipates holes 3 and 10 through 17 in 2027.' },
    { when: 'December 4, 2026', status: 'Our check', what: 'We found no published update confirming that the first phase has reopened. The club’s renovation-updates address opened its home page, with no dated progress report.' },
  ],
  notPublished: 'Which holes are open today, temporary routings or tees, practice-area closures, dues treatment during construction and the second-phase closure dates.',
  caution: 'The 2027 dates are announced schedules, not guarantees. Weather, materials and grow-in can move them.',
}

// ── Membership ───────────────────────────────────────────────────────────

export const MEMBERSHIP_ANSWER =
  'Club membership is required when you own in Jupiter Country Club. The club lists three levels. Which minimum applies to a specific home, what is available and what it costs should be confirmed in writing before you sign.'

/** Rows: [topic, Full Golf, Associate Golf, Social]. */
export const MEMBERSHIP_TABLE: [string, string, string, string][] = [
  ['Golf access', 'Unlimited 18-hole access', 'Unlimited access, limited by time of day in season', 'No golf'],
  ['Seasonal restriction', 'None listed', 'After 12 noon in the winter months; earlier tee times in summer', 'Not applicable'],
  ['Tee time booking', '10 days ahead', '7 days ahead', 'Not applicable'],
  ['Private golf cart program', 'Listed', 'Listed', 'Not listed'],
  ['Clubhouse and dining', 'Included access', 'Same club access', 'Included access'],
  ['Sports Club, fitness and pools', 'Included access', 'Same club access', 'Included access'],
  ['Tennis, pickleball, bocce, basketball', 'Included access', 'Same club access', 'Included access'],
  ['Who it covers', 'Primary member, spouse and dependent children 26 and younger', 'Same', 'Same'],
  ['Changing level', 'The club says members may upgrade or adjust', 'Same', 'Same'],
  ['Waiting list', 'Not published', 'Not published', 'Not published'],
  ['Transfer on resale', 'Not published', 'Not published', 'Not published'],
  ['Initiation and dues', 'Quoted by the club', 'Quoted by the club', 'Quoted by the club'],
]

export const NETWORK_NOTE =
  'Invited offers XLife+ as an optional enhancement, described as access to up to 650+ golf courses, 50% off dining when traveling and racquet, fitness and aquatics access at other clubs. Its pages also cite 350+ private clubs, and up to 40% off at 150+ Troon courses for golf members with XLife. Terms, eligibility and cost are the club’s, and can change.'

export const MEMBERSHIP_QUESTIONS: { topic: string; q: string }[] = [
  { topic: 'Minimum', q: 'What is the lowest membership level this address must carry? Several current and recent listings say a social membership is the minimum.' },
  { topic: 'Availability', q: 'Is Full Golf or Associate Golf open now? If not, how long is the wait and how is the list ordered?' },
  { topic: 'The seller’s membership', q: 'Does anything transfer with this home? Is any initiation credit, deposit or refund involved?' },
  { topic: 'Timing', q: 'Must the application be approved before closing? Can the contract be conditioned on it?' },
  { topic: 'Money', q: 'What is due at joining, what recurs monthly, what are the dining minimums and service charges, and how have dues changed recently?' },
  { topic: 'Leaving or leasing', q: 'What notice ends a membership, and can a tenant use the club?' },
]

export const FEE_CTA = 'Request the Current Jupiter Country Club Membership Fee Schedule'

export const COSTS: { who: string; note: string; items: { name: string; how: string }[] }[] = [
  {
    who: 'Paid to the club (Invited)',
    note: 'Set by the club’s membership agreement.',
    items: [
      { name: 'Initiation', how: 'Due on joining. Ask for the current figure, any promotion and its expiry.' },
      { name: 'Dues', how: 'Recurring, by membership level.' },
      { name: 'Usage charges', how: 'Dining minimums, service charges, cart, trail, locker, guest and lesson fees.' },
      { name: 'Optional programs', how: 'XLife+ and any other add-on.' },
    ],
  },
  {
    who: 'Paid to the homeowners and condominium associations',
    note: 'Separate organizations, separate bills. The club’s statement about renovation fees does not apply to them.',
    items: [
      { name: 'HOA fees', how: 'Listings show coverage that varies, commonly grounds, cable, security and common areas, sometimes internet, pest, trash or reserves.' },
      { name: 'Condominium fees', how: 'Carriage-home owners should ask for the condominium budget as well as any master HOA charge.' },
      { name: 'Assessments and reserves', how: 'Approved or proposed special assessments. For condominiums, ask whether the building is subject to Florida’s milestone inspection and structural reserve study rules.' },
      { name: 'Entry charges', how: 'Application, transfer and capital contribution fees, and who pays them under your contract.' },
    ],
  },
  {
    who: 'Paid for the home itself',
    note: 'Quote these on the specific address.',
    items: [
      { name: 'Property taxes', how: 'After a sale, assessed value resets to just (market) value the next January 1, with limited exceptions. Do not budget from the seller’s bill. Homestead filings are due March 1.' },
      { name: 'Insurance', how: 'Homeowners or condominium unit, windstorm and flood. Roof age and openings matter.' },
      { name: 'Upkeep', how: 'Pool, landscaping not covered by the association, air conditioning and home watch.' },
    ],
  },
]

// ── Amenities ────────────────────────────────────────────────────────────

export const AMENITIES: { id: string; title: string; pin?: number; body: string; ask: string }[] = [
  { id: 'grand-clubhouse', title: 'Grand Clubhouse', pin: 2, body: 'At 300 Marsala Court, across Indiantown Road from the gate. Toll Brothers described a 23,000 square foot clubhouse with dining, locker rooms, a golf shop and a card room. Dress is resort-casual, with proper golf attire and soft spikes for golf.', ask: 'Current hours, summer closures and which areas have been refreshed.' },
  { id: 'sway', title: 'Sway', pin: 2, body: 'The Grand Clubhouse restaurant, with golf views: casual at lunch and a more elevated à la carte dinner, with bocce and a fire pit nearby. The club takes no lunch reservations and strongly suggests dinner reservations in peak winter.', ask: 'This season’s nights of service, minimums and guest limits.' },
  { id: 'cay', title: 'Cay', pin: 4, body: 'The more casual restaurant in the Sports Club. The Turn, by the Sports Club and pool, adds a bar and grab-and-go. Dining is reserved for members and their guests, apart from some ticketed events.', ask: 'Hours, poolside service and takeout.' },
  { id: 'sports-club', title: 'Sports Club', pin: 4, body: 'The social and activity hub inside the gate, beside the southern roundabout and the canal, with the pools and courts around it. Developer material also describes locker and massage rooms.', ask: 'Which services, including massage, are offered today.' },
  { id: 'pools', title: 'Pools', pin: 4, body: 'Two heated pools: a family pool with a zero-entry beach area and an adult pool for lap swimming. Half and full day cabanas, seasonal swim lessons and aquatic fitness are listed.', ask: 'Cabana pricing, guest rules and pool maintenance dates.' },
  { id: 'fitness', title: 'Fitness and wellness', pin: 4, body: 'The club calls its 24-hour fitness center newly reimagined, with Technogym equipment, three spaces, a group studio, HIIT, Reformer Pilates on BalancedBody equipment, Pilates, yoga, boot camp, Zumba and personal training. It publishes no renovation date or remaining scope, so see it in person.', ask: 'Whether any improvement work remains, class fees and age rules for 24-hour access.' },
  { id: 'tennis', title: 'Tennis', pin: 5, body: 'Six lighted Har-Tru courts, with reservations online or through staff, leagues, mixers, tournaments, clinics, lessons, junior programs, a ball machine and restringing.', ask: 'Court booking windows in season and league openings.' },
  { id: 'pickleball', title: 'Pickleball', pin: 5, body: 'Five courts beside the tennis courts, with club programming.', ask: 'Peak-hour availability and whether guests can play.' },
  { id: 'bocce', title: 'Bocce and basketball', body: 'Bocce and an outdoor basketball court are listed with the club’s recreation.', ask: 'League nights and equipment.' },
  { id: 'social', title: 'Social calendar', body: 'A year-round calendar with wine tastings, cooking and mixology classes, themed dinners, live entertainment, holiday events and card and game groups.', ask: 'A recent monthly calendar and which events carry a charge.' },
  { id: 'family', title: 'Family recreation', body: 'A children’s play area, youth activities, junior golf and tennis, swim lessons and the zero-entry family pool.', ask: 'Camp dates, age limits and supervision rules.' },
]

// ── Location ─────────────────────────────────────────────────────────────

/** Approximate driving distance and time from the Cortona Boulevard gate, without traffic. */
export const DRIVES: { place: string; miles: string; minutes: string }[] = [
  { place: 'Florida’s Turnpike at Indiantown Road', miles: 'Under 1', minutes: '3' },
  { place: 'Publix on West Indiantown Road', miles: '2.4', minutes: '6' },
  { place: 'I-95 at Indiantown Road', miles: '2.5', minutes: '5' },
  { place: 'Jupiter Medical Center', miles: '5.2', minutes: '11' },
  { place: 'Harbourside Place', miles: '5.5', minutes: '11' },
  { place: 'Abacoa Town Center (shopping and dining)', miles: '5.8', minutes: '11' },
  { place: 'Carlin Park (Jupiter beaches)', miles: '6.1', minutes: '13' },
  { place: 'Jupiter Inlet Lighthouse', miles: '6.4', minutes: '13' },
  { place: 'The Gardens Mall', miles: '9.4', minutes: '16' },
  { place: 'Palm Beach airport (PBI, now President Donald J. Trump International)', miles: '19.8', minutes: '27' },
]

export const TRADE_OFFS: { gain: string[]; give: string[] } = {
  gain: [
    'The Turnpike is close to the gate and I-95 is a few minutes east, which helps with airport runs and driving south.',
    'Newer homes than many coastal Jupiter neighborhoods: county records date the whole community to 2007 or later.',
    'Distance from the ocean generally means a different insurance and flood conversation than at the beach. Quote the address; do not assume.',
  ],
  give: [
    'The beach is a drive, not a walk, and season traffic on Indiantown Road lengthens it.',
    'Restaurants and shops are mostly east, apart from those along Indiantown Road.',
    'Turnpike and Indiantown Road noise reaches some lots. Visit the specific home at rush hour.',
    'There is no boating from home; marinas and ramps are toward the Intracoastal.',
  ],
}

// ── Comparison ───────────────────────────────────────────────────────────

export interface ClubRow {
  name: string
  href?: string
  location: string
  housing: string
  golf: string
  membership: string
  amenities: string
  ownership: string
  link?: string
}

export const COMPARE: ClubRow[] = [
  { name: 'Jupiter Country Club', location: 'Indiantown Road west of the Turnpike, Jupiter', housing: `${n(county.homes)} homes: single-family and condominium`, golf: 'One 18-hole course, original Greg Norman design, being reimagined', membership: 'Required; Full Golf, Associate Golf or Social listed', amenities: 'Two clubhouse buildings, pools, tennis, pickleball, fitness', ownership: 'Operated by Invited' },
  { name: 'Admirals Cove', href: '/communities/admirals-cove', link: 'Admirals Cove waterfront and golf guide', location: 'Jupiter, both sides of Alternate A1A, to the Intracoastal', housing: 'Single-family, townhomes and condominiums', golf: '45 holes', membership: 'Required; Golf, Sports, Tennis and Social listed', amenities: 'Two clubhouses, private hotel, private marina, wellness and racquets', ownership: 'Member-owned equity club' },
  { name: 'The Loxahatchee Club', href: '/communities/loxahatchee-club', link: 'The Loxahatchee Club golf community guide', location: 'Off Toney Penna Drive, Jupiter', housing: 'Single-family houses', golf: 'One 18-hole Jack Nicklaus Signature course', membership: 'Required; types not published', amenities: 'Golf-centered, with dining and an activities center', ownership: 'Club organized as a social and recreational nonprofit' },
  { name: 'Jonathan’s Landing', href: '/communities/jonathans-landing', link: 'Jonathan’s Landing villages and golf guide', location: 'Jupiter, with a second golf campus at Old Trail', housing: 'Single-family, townhome and condominium villages', golf: 'Three courses', membership: 'Golf and marina memberships described as optional', amenities: 'Tennis, pickleball, spa, dining, optional marina', ownership: 'Private club beside property owners associations' },
  { name: 'Mirasol', href: '/communities/mirasol', link: 'Mirasol membership and street guide', location: 'Palm Beach Gardens, north of PGA Boulevard', housing: 'Single-family village and estate homes, some condominiums', golf: 'Two 18-hole courses', membership: 'Comes with ownership; Golf, Sports or Social', amenities: 'Clubhouse, fitness, spa and aquatics, tennis, pickleball', ownership: 'Private club; ask about initiation and equity portions' },
  { name: 'BallenIsles', href: '/communities/ballen-isles', link: 'BallenIsles neighborhoods and membership guide', location: 'Palm Beach Gardens, PGA Boulevard corridor', housing: 'Estate, single-family, patio and coach homes', golf: 'Three 18-hole courses', membership: 'Mandatory for new residents', amenities: 'Large sports and lifestyle complex, tennis, dining', ownership: 'Member equity club' },
  { name: 'PGA National', href: '/communities/pga-national', link: 'PGA National community guide', location: 'Palm Beach Gardens', housing: 'Many neighborhoods: houses, townhomes, condominiums', golf: 'Several resort and members club courses', membership: 'May or may not come with a purchase', amenities: 'Racquet and fitness club, spa, pools, resort dining', ownership: 'Resort and members club, separate from the property owners association' },
  { name: 'Panther National', href: '/communities/panther-national', link: 'Panther National new construction guide', location: 'Northwest Palm Beach Gardens, in Avenir', housing: 'Resales, developer-built homes and custom homesites', golf: '18 holes by Jack Nicklaus and Justin Thomas, plus a par-3 course', membership: 'Required, subject to approval', amenities: 'Still building out; main clubhouse scheduled by the developer for December 2027', ownership: 'New developer-led community' },
]

export const COMPARE_COLUMNS: { key: 'location' | 'housing' | 'golf' | 'membership' | 'amenities' | 'ownership'; label: string }[] = [
  { key: 'location', label: 'Location' },
  { key: 'housing', label: 'Housing' },
  { key: 'golf', label: 'Golf' },
  { key: 'membership', label: 'Membership' },
  { key: 'amenities', label: 'Amenities' },
  { key: 'ownership', label: 'Club ownership' },
]

export const COMPARE_LEAD =
  'In short: Jupiter Country Club is one course, newer homes and a company-run club close to the Turnpike. Choose a member-equity club if you want an ownership voice, a multi-course club if variety matters most, Admirals Cove for boating, or an optional-membership community if you do not want a required club.'

// ── Selling ──────────────────────────────────────────────────────────────

export const SELLER_STEPS: string[] = [
  'Ask the club what your membership allows on a sale: whether anything transfers, what notice ends it and when dues stop.',
  'Order association and condominium estoppel letters early, and disclose approved or pending assessments.',
  'Gather roof, impact window, pool, air conditioning and permit records. Buyers ask for them for insurance.',
  'Say where the course work stands beside your home, in writing and without guessing a finish date.',
]

// ── FAQs ─────────────────────────────────────────────────────────────────

export const FAQS: { q: string; a: string }[] = [
  { q: 'Is club membership required when I buy in Jupiter Country Club?', a: 'Yes. Membership is required with ownership. Confirm the minimum level for the specific home with the club and the association before you sign; several listings state that a social membership is the minimum.' },
  { q: 'How much are Jupiter Country Club membership fees?', a: 'The club quotes initiation and dues on inquiry, and we do not print figures we cannot date and source. Request the current schedule through the form on this page.' },
  { q: 'What golf memberships are offered?', a: 'Full Golf, with unlimited access and booking 10 days ahead, and Associate Golf, which plays after noon in the winter months and books 7 days ahead. Social membership has no golf.' },
  { q: 'Is there a golf membership waitlist?', a: 'The club publishes no waitlist. Some listing remarks mention one and some offer golf with the home, so ask the membership office for the current position in writing.' },
  { q: 'Does a membership transfer when a home is sold?', a: 'The public pages do not say. Do not rely on a listing remark: ask the club what, if anything, passes to a buyer, and have the contract reflect the written answer.' },
  { q: 'What is the status of the golf course renovation?', a: 'As of December 4, 2026, announcements from May and June 2026 described a first phase due late in 2026 and a second in 2027, ending around November 2027. We found no published confirmation that the first phase has reopened. Ask the club which holes are open.' },
  { q: 'Who designed the golf course?', a: 'Toll Brothers material credits the original course to Greg Norman. The current reimagining is led by Agustín Pizá, with Aspen Golf Construction.' },
  { q: 'What are Jupiter Country Club HOA fees?', a: 'They differ by property and change by year, so we do not print one. Ask for the current budget and estoppel letter; carriage-home buyers should ask for condominium figures too. HOA fees are separate from club dues.' },
  { q: 'What are the carriage homes?', a: `Attached condominium residences built by Toll Brothers, which listings place on Tresana Boulevard. County records show ${n(tresana.parcels)} condominium units there, from ${n(tresana.areaMin)} to ${n(tresana.areaMax)} square feet.` },
  { q: 'Are pets allowed?', a: 'Listing agents generally enter that pets are allowed with limits on number or breed, and a number of entries show a maximum of two. The recorded documents and current rules for your association control, so read them before you commit.' },
  { q: 'Can I rent out my home?', a: 'Rules differ. Recent listing entries show one or two leases a year, with minimum terms ranging from about three months to a full year, and often require approval. Get the rule for the exact property in writing, and ask the club whether a tenant can use it.' },
  { q: 'Does the association approve buyers?', a: 'Many listings say buyer approval is required. Ask for the application, fee, interview and timing, and build them into your contract dates.' },
  { q: 'Can I drive a golf cart in the community?', a: 'The golf memberships list a private golf cart program. Ask the club about registration and fees, and the association about street use, drivers and insurance.' },
  { q: 'Can non-members use the club or dine there?', a: 'Dining is for members and invited guests, apart from some ticketed events. Guest fees and limits may apply to golf and other facilities.' },
  { q: 'Where do members eat?', a: 'Sway in the Grand Clubhouse, Cay in the Sports Club, and The Turn for a bar and grab-and-go by the pool. Dinner reservations are strongly suggested in peak winter.' },
  { q: 'How far is Jupiter Country Club from the beach?', a: 'About 6 miles, roughly 13 minutes to Carlin Park from the gate without traffic. Allow longer in season.' },
  { q: 'What other ownership costs should I plan for?', a: 'Club initiation, dues and charges; homeowners and any condominium fees and assessments; property taxes reset after your purchase; insurance including windstorm and flood; and upkeep.' },
  { q: 'Which schools serve the community?', a: 'Assignment depends on the address and can change. Use the School District of Palm Beach County’s Find My School tool for the specific home.' },
]

export const NOT_VERIFIED: string[] = [
  'Every initiation fee, dues figure, club charge, homeowners fee, condominium fee and assessment.',
  'The minimum membership level for any address, waiting lists, transfer or refund terms and approval timing.',
  'Which golf holes and practice areas are open today, and any temporary arrangements during the renovation.',
  'Total community acreage. A 2005 developer announcement is reported to give 483 acres, but we could not open it.',
  'The date and terms on which the club passed from Toll Brothers to ClubCorp.',
  'Official home collection names beyond carriage homes and golf villas, builder floor plans, and which streets the golf villas are on.',
  'Association pet, leasing, golf cart and approval rules. We have only what listing agents entered.',
  'Whether the 2014 developer features are still present in any given home.',
]
