// Every published fact on /communities/jonathans-landing, apart from the 27
// village records (jonathansLandingVillages), the listing scopes
// (jonathansLandingScope) and the county and MLS figures
// (jonathansLandingData.generated.json, rebuilt by
// scripts/build-jonathans-landing-data.mjs).
//
// RULES FOR THIS FILE
//  * No club or association dollar figure in copy. Fees change, the club
//    publishes none today, and older brochure figures must not read as current.
//    Dated figures, if ever published, go through lib/clubFees.
//  * Waterfront is never written as ocean access, and a dock is never promised.
//  * Where sources disagree, the page says so.

import raw from './jonathansLandingData.generated.json' with { type: 'json' }

export interface Summary {
  count: number
  medianPrice?: number
  low?: number
  high?: number
  medianPpsf?: number
  medianDays?: number
}

export interface VillageRecord {
  slug: string
  /** The number on the map. */
  n: number
  group: string
  countyHomes: number
  types: Partial<Record<'house' | 'townhouse' | 'condo', number>>
  built: { first: number; last: number; median: number }
  livingArea: { low: number; median: number; high: number; count: number }
  lots: number
  saltLots: number
  inlandLots: number
  golfLots: number
  streets: string[]
  flood: Record<string, number>
}

export const DATA = raw as unknown as {
  retrieved: string
  rollYear: number
  totals: { countyHomes: number; types: { house: number; townhouse: number; condo: number } }
  docks: { name: string; units: number }[]
  facilities: { key: string; label: string; approx: boolean }[]
  villages: VillageRecord[]
  market: {
    from: string
    to: string
    all: Required<Summary>
    byType: Record<'single' | 'attached' | 'condo', Required<Summary>>
    unassigned: number
    minSample: number
    villages: Record<string, Summary>
  }
}

export const record = (slug: string) => DATA.villages.find((v) => v.slug === slug)!

const sum = (f: (v: VillageRecord) => number) => DATA.villages.reduce((a, v) => a + f(v), 0)

export const COUNTS = {
  villages: 27,
  /** The POA's headline figure. */
  poaResidences: '1,234',
  countyHomes: DATA.totals.countyHomes,
  houses: DATA.totals.types.house,
  townhomes: DATA.totals.types.townhouse,
  condos: DATA.totals.types.condo,
  saltLots: sum((v) => v.saltLots),
  golfLots: sum((v) => v.golfLots),
  firstBuilt: Math.min(...DATA.villages.map((v) => v.built.first)),
  lastBuilt: Math.max(...DATA.villages.map((v) => v.built.last)),
}

const longDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

export const REVIEWED = {
  facts: 'December 4, 2026',
  factsIso: '2026-12-04',
  records: `${longDate(DATA.retrieved)} (${DATA.rollYear} tax roll)`,
  salesFrom: longDate(DATA.market.from),
  salesTo: longDate(DATA.market.to),
}

// No cleared photograph of the community is on file, so both of these are stock
// and say so wherever they appear. See public/images/jonathans-landing/SOURCES.md.
export const PHOTOS = {
  hero: {
    src: '/images/jonathans-landing/canal-boat-dock-stock.jpg',
    width: 1600,
    height: 1000,
    alt: 'Stock photo of a boat at a private dock on a calm Florida canal, with houses and palms behind it at low sun',
    caption: 'Stock photo of a Florida canal, not Jonathan’s Landing.',
    credit: 'Photo: Brianna Lengacher / Unsplash',
    creditUrl: 'https://unsplash.com/photos/a-body-of-water-surrounded-by-houses-and-trees-Em6Zd6BEWyo',
  },
  og: {
    url: '/images/jonathans-landing/canal-boat-dock-stock-og.jpg',
    width: 1200,
    height: 630,
    alt: 'Stock photo of a boat at a dock on a Florida canal, not Jonathan’s Landing',
  },
}

export const money = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`

const POA = 'https://www.jonathanslandingpoa.com'
const CLUB = 'https://www.jonathanslanding.com'

export const URLS = {
  poa: `${POA}/`,
  poaAbout: `${POA}/about/`,
  poaVillages: `${POA}/about/villages/`,
  poaAmenities: `${POA}/about/amenities/`,
  poaMap: `${POA}/about/map-of-jl/`,
  poaRules: `${POA}/documents/rules/`,
  poaGuidelines: `${POA}/wp-content/uploads/2024/09/DCB-GUIDELINES.pdf`,
  poaDeclaration: `${POA}/wp-content/uploads/2022/07/Declaration-of-Covenants-and-Restrictions-filed-May-05-2006.pdf`,
  poaTransferFee: `${POA}/wp-content/uploads/2025/11/Certificate-of-Amendment-Real-Estate-Transfer-Fee-Capital-Contribution-recorded.pdf`,
  poaPier: `${POA}/wp-content/uploads/2025/03/PIER-EASEMENT-GUIDELINES_03.01.2025.pdf`,
  poaKayak: `${POA}/wp-content/uploads/2025/10/Kayak-Rules-Regulations-for-Small-Watercraft-updated-10-2-25.pdf`,
  poaFractional: `${POA}/wp-content/uploads/2024/09/Amendment-to-Documents-Fractional-Ownership.pdf`,
  poaCartForm: `${POA}/wp-content/uploads/2023/03/Golf-Cart-Registration-Form.pdf`,
  club: `${CLUB}/`,
  clubAbout: `${CLUB}/About`,
  clubMembership: `${CLUB}/Membership`,
  clubGolf: `${CLUB}/Membership/Golf`,
  clubContact: `${CLUB}/Contact`,
  clubBrochure: 'https://www.echofineproperties.com/wp-content/uploads/2017/06/Jonathans-Landing-2024_-_Membership_Opportunities.pdf',
  villageCard: `${CLUB}/getmedia/0f963ffe-ce82-46ed-b974-97cd3e1759cc/Jonathans_Landing_Village_Course_Scorecard.aspx`,
  medalCard: `${CLUB}/getmedia/67bc1160-ce7e-4e45-a3c3-de87e6bb4506/Jonathans_Landing_Medal_Course_Scorecard.aspx`,
  matchCard: `${CLUB}/getmedia/f1228a23-9c4c-49c3-b1d5-280b042a4f06/Jonathans_Landing_Match_Course_Scorecard.aspx`,
  welling: 'https://beauwellingdesign.com/beau-welling-wraps-up-work-at-jonathans-landing-the-first-call/',
  gca: 'https://www.golfcoursearchitecture.net/content/jonathans-landing-reopens-village-course-following-welling-renovation',
  friedEgg: 'https://www.thefriedegg.com/courses/jonathans-landing-golf-club-match-course-at-old-trail',
  marina: 'https://www.loggerheadmarinas.com/marinas/jupiter-marina/',
  coastPilotIcw: 'https://nauticalcharts.noaa.gov/publications/coast-pilot/files/cp4/CPB4_C12_WEB.pdf',
  coastPilotInlet: 'https://nauticalcharts.noaa.gov/publications/coast-pilot/files/cp4/CPB4_C10_WEB.pdf',
  bridgeRule: 'https://www.law.cornell.edu/cfr/text/33/117.261',
  fdotBridge: 'https://www.fdot.gov/projects/jupiterus1bridge/main',
  milestone: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899',
  condoAct: 'https://www.flsenate.gov/Laws/Statutes/2026/718.112',
  dbpr: 'https://condos.myfloridalicense.com/inspections/',
  pbcgis: 'https://gis.pbcgov.org/arcgis/rest/services/Parcels/PARCEL_INFO/MapServer/4',
  cadastral: 'https://services9.arcgis.com/Gh9awoU677aKree0/arcgis/rest/services/Florida_Statewide_Cadastral/FeatureServer/0',
  flood: 'https://gis.pbcgov.org/arcgis/rest/services/FEMA/SFHA_2023/MapServer/57',
  papa: 'https://www.pbcpao.gov/',
  schools: 'https://www.palmbeachschools.org/students-parents/find-my-school',
  floodMaps: 'https://msc.fema.gov/portal/home',
}

// ── Quick facts ──────────────────────────────────────────────────────────

export const GLANCE: { label: string; value: string }[] = [
  { label: 'Residences', value: `About ${COUNTS.poaResidences} (property owners association); ${COUNTS.countyHomes.toLocaleString('en-US')} homes in county records` },
  { label: 'Villages', value: '27, each with its own association' },
  { label: 'Size', value: 'About 606 acres, per association documents' },
  { label: 'Golf', value: 'Three courses: one inside the community, two at Old Trail' },
  { label: 'Membership', value: 'Optional. You can own here without joining the golf club' },
  { label: 'Boating', value: 'Private docks in some villages; a commercial marina on Casseekey Island Road' },
  { label: 'Home types', value: `${COUNTS.houses} houses, ${COUNTS.townhomes} townhomes and ${COUNTS.condos} condominiums in county records` },
  { label: 'Address', value: 'Jupiter, FL 33477 · unincorporated Palm Beach County' },
]

// ── History ──────────────────────────────────────────────────────────────

export const HISTORY: { when: string; what: string }[] = [
  { when: '1696', what: 'The Quaker merchant Jonathan Dickinson is shipwrecked on this stretch of coast. The golf club ties the community’s name to him.' },
  { when: '1974', what: 'Jonathan’s Landing, Inc., formerly API of Palm Beach and a subsidiary of Alcoa Properties, holds the land, and the county approves a preliminary master plan that December.' },
  { when: '1978', what: 'The final master plan is approved, the first plats are recorded and the original golf course, by George and Tom Fazio, opens in the community.' },
  { when: '1982', what: 'The marina is operating. The village plats continue to be recorded through the decade.' },
  { when: '1986 and 1990', what: 'Two more courses are completed at Old Trail, about 12 miles west in Martin County.' },
  { when: '2000', what: 'The Village course is adjusted.' },
  { when: '2017', what: 'The date the club gives for Tom Fazio’s Medal course at Old Trail, reflecting later work on an older layout.' },
  { when: '2021', what: 'Gil Hanse and Jim Wagner rebuild the second Old Trail course as the Match course.' },
  { when: '2024', what: 'The club dates Beau Welling Design’s renovation of the Village course; trade press reported the reopening in January 2025.' },
]

export const HISTORY_NOTE = `Homes here were not built all at once. County records show construction from ${COUNTS.firstBuilt} to ${COUNTS.lastBuilt}, including later custom homes and replacements, so a village’s age is a guide, not a promise about any one house.`

// ── Golf ─────────────────────────────────────────────────────────────────

export interface Course {
  id: string
  name: string
  where: string
  designer: string
  work: string
  par: string
  yards: string
  rating: string
  story: string[]
  card: string
}

export const COURSES: Course[] = [
  {
    id: 'village-course',
    name: 'Village Course',
    where: 'Inside Jonathan’s Landing, at the Village campus on Captain Kirle Drive',
    designer: 'Original: George and Tom Fazio, 1978. Renovation: Beau Welling Design',
    work: 'Renovated 2024',
    par: '70',
    yards: '4,316 to 6,518',
    rating: '71.5 / 131 from the back tees (men)',
    card: URLS.villageCard,
    story: [
      'This is the course the community was built around. It threads between the villages and the water, which is why so many homes here look at a fairway, and it opened in 1978.',
      'Beau Welling Design’s renovation gave all 18 holes new greens, tees and bunkers, rerouted holes 3 through 7, reworked trees, irrigation, drainage and cart paths, and rebuilt the range and short-game area, with Bimini Bermuda on tees and fairways and TifEagle on greens.',
      'The 17th is the hole people talk about: a par 5 where players cross the water by ferry. It is not an island green.',
    ],
  },
  {
    id: 'medal-course',
    name: 'Medal Course at Old Trail',
    where: 'Old Trail campus, SE Clubhouse Drive, Martin County (Jupiter mailing address)',
    designer: 'Tom Fazio',
    work: 'Dated 2017 by the club',
    par: '72',
    yards: '4,577 to 7,026',
    rating: '74.2 / 135 from the back tees (men)',
    card: URLS.medalCard,
    story: [
      'The longest of the three and the one built for scoring: par 72 and just over 7,000 yards from the back tees, with five sets of tees plus combinations.',
      'The course is older than the club’s 2017 date; other sources give 1985 for construction and report a later redesign, so ask the club what that work covered. The club’s brochure says it hosted the 2019 Florida Amateur.',
    ],
  },
  {
    id: 'match-course',
    name: 'Match Course at Old Trail',
    where: 'Old Trail campus, SE Clubhouse Drive, Martin County (Jupiter mailing address)',
    designer: 'Gil Hanse and Jim Wagner',
    work: 'Rebuilt 2021',
    par: '70',
    yards: '4,176 to 6,500',
    rating: '72.1 / 132 from the Plates tees (men)',
    card: URLS.matchCard,
    story: [
      'Hanse and Wagner replaced the earlier Arthur Hills course here, breaking ground in 2021. The design is built around match play: reporting on the course describes no fixed tee boxes, with the winner of a hole choosing where the next one is played from.',
      'The club says the course ranked fourth in Golf Digest’s Best Transformation category, which it dates 2023.',
    ],
  },
]

export const OLD_TRAIL = [
  'Old Trail is the club’s second campus, in Martin County west of Jupiter, about 12 miles and half an hour by car from the residential gates. It is not inside Jonathan’s Landing and you do not drive a golf cart there.',
  'It has its own clubhouse and dining at The Perch, a driving range, a large putting green, wedge fields and a practice par 3, alongside the Medal and Match courses.',
]

// ── Membership ───────────────────────────────────────────────────────────

export const MEMBERSHIP_COLUMNS = ['Golf', 'Executive', 'Racquets', 'House (social)'] as const

/** As the club's 2024 membership brochure describes the four categories. */
export const MEMBERSHIP_ROWS: { benefit: string; cells: [string, string, string, string] }[] = [
  { benefit: 'Golf on all three courses', cells: ['Yes', 'Yes', 'Not listed', 'Not listed'] },
  { benefit: 'Tennis and pickleball', cells: ['Yes', 'Yes', 'Yes', 'Not listed'] },
  { benefit: 'Fitness and training', cells: ['Yes', 'Yes', 'Yes', 'Yes'] },
  { benefit: 'Wellness and spa access', cells: ['Yes', 'Yes', 'Yes', 'Yes'] },
  { benefit: 'Club dining', cells: ['Yes', 'Yes', 'Yes', 'Yes'] },
  { benefit: 'Social calendar', cells: ['Ask', 'Ask', 'Ask', 'Yes'] },
  { benefit: 'Guest privileges', cells: ['Ask', 'Ask', 'Ask', 'Ask'] },
  { benefit: 'Age limit', cells: ['None stated', 'Under 45 on the current website; older brochures say under 50', 'None stated', 'None stated'] },
]

export const MEMBERSHIP_POINTS: { title: string; body: string }[] = [
  { title: 'Optional with the home', body: 'The property owners association describes golf club and marina memberships as optional. Buying a home does not make you a golf member, and you do not need to be one to buy.' },
  { title: 'A separate purchase', body: 'The club is a private, member-owned club with its own application, fees and rules. Master and village association charges are owed whether or not you join.' },
  { title: 'Waiting lists', body: 'The club’s contact page says every membership category has a waiting list. Ask how long the list for your category is running before you plan your first season.' },
  { title: 'Not only for residents', body: 'The club’s brochure says its categories are open to residents and non-residents, so a home here does not by itself put you ahead. Ask whether owners get any priority.' },
]

export const MEMBERSHIP_QUESTIONS = [
  'Which categories are open today, and what does each include?',
  'What are the current initiation fee, annual dues, minimums, capital and other charges, and the date of that schedule?',
  'How long is the waiting list for each category, and do residents get any priority?',
  'What is the age limit for Executive membership, and what happens when you pass it?',
  'Is any part of the initiation refundable, and when is it paid back?',
  'Can a seller’s membership pass to a buyer, in whole or part?',
  'What are the application steps, and is a sponsor needed?',
  'What are the tee-time windows, guest rules and seasonal limits?',
]

// ── Boating ──────────────────────────────────────────────────────────────

export const WATER_TYPES: { title: string; body: string }[] = [
  { title: 'Salt water frontage', body: `County mapping shows about ${COUNTS.saltLots} home lots backing onto the Intracoastal or the saltwater canals. Frontage alone does not give you a dock, a right to build one or depth for your boat.` },
  { title: 'Freshwater frontage', body: 'Lakes and freshwater canals. Master rules limit these to small craft: canoes, sail, row and electric boats up to 25 feet. They do not connect you to the ocean.' },
  { title: 'A private dock with the home', body: 'The association owns the submerged land. A dock needs a pier easement and design approval, with setbacks, and its permit and condition should be checked for any home.' },
  { title: 'A village dock', body: 'The Anchorage leases docks through its association. Baytowne’s water side has deeded docks. Terms, availability and size limits differ.' },
  { title: 'A separately owned slip', body: `County records show separate dock condominiums, including ${DATA.docks.map((d) => `${d.name} (${d.units} parcels)`).join(' and ')}. A slip there is its own purchase with its own fees, and is not part of a home unless the deed says so.` },
  { title: 'Marina storage', body: 'The commercial marina on Casseekey Island Road stores boats in a dry stack. A home here does not reserve you a space.' },
]

export const MARINA: { label: string; value: string }[] = [
  { label: 'Operator', value: 'Loggerhead Marinas, as “Jupiter Marina”; the association calls it the JL Marina' },
  { label: 'Address', value: '3238 Casseekey Island Road, Jupiter · (561) 747-8980' },
  { label: 'Dry storage', value: '257 dry-stack slips for boats up to 40 feet, per the operator' },
  { label: 'Wet slips', value: 'Reported by directories; the operator page we read gives no count or size' },
  { label: 'Services', value: 'Fuel dock, pump-out and a marine center, per the operator' },
  { label: 'Not confirmed', value: 'Height and weight limits, rates, waiting list, lease or ownership terms' },
]

export const BRIDGES: { name: string; type: string; clearance: string; opens: string }[] = [
  { name: 'Indiantown Road (Intracoastal)', type: 'Drawbridge', clearance: 'About 35 feet closed, per NOAA', opens: 'On the hour and half hour, per federal regulation' },
  { name: 'US-1, Jupiter Federal', type: 'Drawbridge', clearance: 'NOAA lists 38 feet; Florida DOT says up to 42', opens: 'Confirm with the bridge tender' },
]

export const ROUTE_NOTE =
  'From the Intracoastal beside the community, the route runs north under the Indiantown Road bridge, into the Loxahatchee River, under the US-1 bridge and out Jupiter Inlet, a run we estimate at about three and a half statute miles. Road bridges also cross water inside the community and their clearances are not published, so whether your boat can get from a particular dock to the Intracoastal has to be checked lot by lot.'

export const INLET_NOTE =
  'NOAA’s Coast Pilot calls Jupiter Inlet dangerous, especially for small boats not built for the open sea, with shifting shallow sandbars and strong currents, and advises local knowledge. Association guidelines describe canals dredged to about 5 feet; that is a design figure, not a present sounding.'

export const BOAT_CHECKLIST: { item: string; why: string }[] = [
  { item: 'Your boat’s numbers', why: 'Length overall, beam, draft and height with antennas down.' },
  { item: 'Dock rights', why: 'Deeded, leased, part of the lot or none. Get the document.' },
  { item: 'Depth at the dock', why: 'Sounded at low tide, and in the canal on the way out.' },
  { item: 'Every bridge', why: 'Between the dock and the Intracoastal, then to the inlet.' },
  { item: 'Length and lift limits', why: 'Master and village rules; some lots carry their own length limit.' },
  { item: 'Seawall and dock condition', why: 'A marine contractor’s inspection, and the permit history.' },
  { item: 'Insurance and speed rules', why: 'Master rules require boat insurance for private-dock vessels and set idle speed in the canals.' },
  { item: 'Where the boat goes in a storm', why: 'Lift, haul-out or elsewhere; decide before you buy.' },
]

// ── Clubhouses and lifestyle ─────────────────────────────────────────────

export const LIFESTYLE: { group: string; who: string; items: { title: string; body: string }[] }[] = [
  {
    group: 'With ownership (property owners association)',
    who: 'Owners, subject to association rules and registration',
    items: [
      { title: 'South Recreation Park', body: 'Pavilions, grills, restrooms and a playground, with two lighted bocce courts nearby in the association’s amenity list.' },
      { title: 'Parks and pavilions', body: 'Butterfly Island, a dog park near the North Gate, three waterfront pavilions and a promenade for walkers, bikes and carts.' },
      { title: 'Small-craft racks', body: 'Kayak and paddle craft racks with limited space, registration, liability insurance and annual renewal.' },
      { title: 'Fishing and sailing', body: 'Catch-and-release fishing under association rules, and a radio-controlled sailing club.' },
    ],
  },
  {
    group: 'With club membership',
    who: 'Members, according to category',
    items: [
      { title: 'Village clubhouse and dining', body: 'The Landing, with a lakeside patio and sports bar; Pub 1696 with golf views and Sunday brunch; and Courtside Café.' },
      { title: 'Tennis and pickleball', body: '10 Har-Tru tennis courts and six pickleball courts, with clinics and competition play.' },
      { title: 'Wellness and fitness', body: 'A wellness center with fitness equipment, classes, training, locker and steam rooms, spa and salon. The club gives different square-footage figures for it.' },
      { title: 'Golf practice and instruction', body: 'Range and short-game areas at both campuses, instruction, and dining at The Perch at Old Trail.' },
    ],
  },
  {
    group: 'Separate from both',
    who: 'Your own arrangement with the operator or village',
    items: [
      { title: 'The marina', body: 'Commercially operated, with its own rates and terms. A private restaurant for residents, Out of the Blue, sits at the marina on limited days.' },
      { title: 'Village pools', body: 'Pools belong to individual villages or homes. The association lists no community pool, and we found none in the club’s own materials.' },
    ],
  },
]

// ── Cost of ownership ────────────────────────────────────────────────────

export const COSTS: { group: string; owed: string; items: string[] }[] = [
  {
    group: 'Every owner',
    owed: 'Owed with any home here',
    items: ['Master association assessment, billed quarterly', 'Village or condominium association assessment', 'Property taxes, reset after a sale', 'Home or unit insurance', 'Utilities, and any cable or internet billed through an association'],
  },
  {
    group: 'At the purchase',
    owed: 'One-time, paid by or for the buyer',
    items: ['Master real estate transfer fee: four quarters of the annual general assessment', 'Any village capital contribution or application fee', 'Estoppel certificates, inspections and closing costs'],
  },
  {
    group: 'Depending on the home',
    owed: 'Some addresses only',
    items: ['Flood insurance, depending on zone and lender', 'Windstorm cover and wind mitigation', 'Dock, lift and seawall upkeep', 'Separate dock or slip assessments', 'Special assessments, past votes and pending ones'],
  },
  {
    group: 'Only if you choose',
    owed: 'Optional',
    items: ['Golf club membership: initiation, dues and other club charges', 'Marina storage or dockage', 'Golf cart registration and insurance'],
  },
]

export const COST_NOTE =
  'There is no single homeowners fee for Jonathan’s Landing. The master assessment is equal per home, but each of the 27 villages sets its own budget and decides what it maintains, and neither publishes figures openly. Ask for both budgets and both estoppel certificates for the address.'

export const MASTER_RULES: { title: string; body: string }[] = [
  { title: 'Transfer fee', body: 'An amendment recorded in November 2025 charges a transfer fee equal to four quarters of the annual master assessment, with exemptions that include inheritance, spousal transfers and recent prior owners.' },
  { title: 'Rentals', body: 'We found no lease-term rule in the master documents we read, which is not the same as none. Village and condominium documents commonly set their own. A dock cannot be rented apart from its home.' },
  { title: 'Pets', body: 'Household pets are allowed under master rules; villages set weight, number and breed limits.' },
  { title: 'Golf carts', body: 'Each cart needs yearly association and club approval, a decal and liability insurance.' },
  { title: 'Vehicles', body: 'No overnight street parking. Boats, trailers, recreational and commercial vehicles must be fully inside a garage, with limited exceptions.' },
  { title: 'Fractional ownership', body: 'Banned by amendment in 2024; buyers sign and record a transfer agreement with the deed.' },
  { title: 'Security and alarms', body: 'Staffed access at the gates, and a 2025 amendment requires every home to stay connected to the association’s alarm monitoring.' },
]

// ── Condominium due diligence ────────────────────────────────────────────

export const CONDO_LAW = [
  'Florida requires a milestone structural inspection for condominium buildings of three or more habitable stories, generally by December 31 of the year the building turns 30 (a local agency may require 25), then every 10 years.',
  'The same height triggers a Structural Integrity Reserve Study, at least every 10 years. Owner-controlled associations that existed in mid-2022 had to complete theirs by the end of 2025, with a limited allowance to pair it with a milestone inspection through 2026, and required structural reserves can no longer be waived.',
  'Not every building here is automatically subject: it depends on habitable stories. Ask the association which buildings are covered and read the reports.',
]

export const CONDO_CHECKS: { item: string; why: string }[] = [
  { item: 'Milestone inspection report', why: 'Phase one findings, and phase two if one was ordered.' },
  { item: 'Reserve study and funding', why: 'What it says is needed, and what is actually saved.' },
  { item: 'Budget and fee history', why: 'This year, next year and the last few increases.' },
  { item: 'Special assessments', why: 'Levied, voted or being discussed, and who pays at closing.' },
  { item: 'Minutes', why: 'A year or more of board and member meetings.' },
  { item: 'Master insurance', why: 'Coverage, deductibles, windstorm and flood, and what you insure yourself.' },
  { item: 'Flood zone and elevation', why: 'County mapping differs between villages.' },
  { item: 'Rental and pet rules', why: 'Minimum terms, approval, limits.' },
  { item: 'Parking and storage', why: 'Assigned spaces, garage, cart barn, guest rules.' },
  { item: 'Elevators and common areas', why: 'Age, contracts and planned replacement.' },
  { item: 'Financing eligibility', why: 'Ask your lender to review the project before you rely on a loan.' },
  { item: 'Litigation', why: 'Any suit involving the association.' },
]

// ── Comparisons ──────────────────────────────────────────────────────────

export const COMPARE: { name: string; href: string; membership: string; golf: string; boating: string; homes: string; note: string }[] = [
  { name: 'Admirals Cove', href: '/communities/admirals-cove', membership: 'Required (confirmed by John Oliver, December 4, 2026)', golf: '45 holes', boating: 'Canal homes and a private club marina', homes: 'Houses, townhomes, condominiums', note: 'More estate waterfront and a bigger club marina.' },
  { name: 'Jupiter Country Club', href: '/communities/jupiter-country-club', membership: 'Required with ownership', golf: '18 holes', boating: 'Not a boating community', homes: 'Houses and townhomes', note: 'Newer homes inland, with a membership attached.' },
  { name: 'Frenchman’s Creek', href: '/communities/frenchmans-creek', membership: 'Mandatory', golf: '36 holes', boating: 'Some navigable lots; a marina next door', homes: 'Houses and townhomes', note: 'A full club with its own beach club, as a requirement.' },
  { name: 'The Loxahatchee Club', href: '/communities/loxahatchee-club', membership: 'Required for homeowners', golf: '18 holes', boating: 'Not a boating community', homes: 'Houses', note: 'A quieter, golf-first club.' },
  { name: 'The Bear’s Club', href: '/communities/bears-club', membership: 'Confirm: terms not stated publicly', golf: '18 holes plus a par 3 course', boating: 'Not a boating community', homes: 'Estates and club residences', note: 'A far higher-end private golf address.' },
  { name: 'Mirasol', href: '/communities/mirasol', membership: 'Mandatory', golf: 'Two 18-hole courses', boating: 'Not a boating community', homes: 'Houses and villas', note: 'Inland Palm Beach Gardens, membership with the home.' },
  { name: 'BallenIsles', href: '/communities/ballen-isles', membership: 'Mandatory', golf: '54 holes', boating: 'Not a boating community', homes: 'Houses, townhomes, condominiums', note: 'A large resort-style club you must join.' },
  { name: 'PGA National', href: '/communities/pga-national', membership: 'Confirm by neighborhood', golf: 'Several resort and club courses', boating: 'Not a boating community', homes: 'Houses, townhomes, condominiums', note: 'More golf and a resort, farther from the beach.' },
  { name: 'Old Port Cove', href: '/blog/best-neighborhoods-in-north-palm-beach-florida', membership: 'No mandatory golf club found', golf: 'None found', boating: 'Commercial marina beside the condominiums', homes: 'Condominiums', note: 'Marina living without the golf.' },
  { name: 'Jupiter Yacht Club', href: '/communities/jupiter-yacht-club', membership: 'No club requirement found', golf: 'None', boating: 'Slips bought separately', homes: 'Condominiums', note: 'Walkable Intracoastal condos near Harbourside.' },
]

export const COMPARE_SELF = {
  membership: 'Optional',
  golf: '54 holes, 18 inside the community',
  boating: 'Private docks in some villages; a commercial marina inside',
  homes: 'Houses, townhomes, villas, condominiums',
  note: 'Coastal gated living with boating and golf, and no mandatory golf membership.',
}

// ── Location ─────────────────────────────────────────────────────────────

/** Road distance and driving time without traffic, from the middle of the community (OpenStreetMap routing, December 2026). */
export const DRIVES: { place: string; miles: string; minutes: string; href?: string }[] = [
  { place: 'Jupiter Riverwalk', miles: '0.8', minutes: '3', href: '/blog/jupiter-riverwalk-florida' },
  { place: 'Harbourside Place', miles: '1.1', minutes: '4', href: '/blog/harbourside-place-jupiter-florida' },
  { place: 'Maltz Jupiter Theatre', miles: '1.3', minutes: '4' },
  { place: 'Jupiter Medical Center', miles: '1.7', minutes: '6' },
  { place: 'Carlin Park beach', miles: '1.8', minutes: '5', href: '/blog/jupiter-beach-access-guide' },
  { place: 'DuBois Park and Jupiter Inlet', miles: '2.3', minutes: '7' },
  { place: 'Jupiter Inlet Lighthouse', miles: '2.7', minutes: '7' },
  { place: 'Juno Beach Pier', miles: '4.2', minutes: '9' },
  { place: 'I-95 at Indiantown Road', miles: '4.2', minutes: '8' },
  { place: 'Florida’s Turnpike', miles: '4.6', minutes: '9' },
  { place: 'The Gardens Mall', miles: '7.5', minutes: '16' },
  { place: 'Old Trail golf campus', miles: '12', minutes: '29' },
  { place: 'Palm Beach International Airport', miles: '19', minutes: '31' },
]

export const JURISDICTION =
  'Homes here carry a Jupiter mailing address, but the Town of Jupiter lists the community as unincorporated Palm Beach County. County rules, permits and taxes apply; check the jurisdiction line on the property appraiser’s record for the address.'

export const MAP_DESCRIPTION =
  'Map of Jonathan’s Landing south of Indiantown Road, between Alternate A1A and the Intracoastal Waterway, showing 27 numbered villages coloured by type: condominiums, townhomes and villas, single-family homes and waterfront estate villages. Saltwater canals and the Intracoastal are shaded differently from freshwater lakes. The golf course, gates, golf clubhouse, racquet and fitness area, marina and association office are marked. Every village is also listed in the directory below.'

// ── FAQs ─────────────────────────────────────────────────────────────────

export const FAQS: { q: string; a: string; varies?: boolean }[] = [
  { q: 'Is golf club membership mandatory at Jonathan’s Landing?', a: 'No. The property owners association describes golf club and marina memberships as optional.' },
  { q: 'Can I buy a home without joining the club?', a: 'Yes. Home ownership and club membership are separate. You still pay the master and village or condominium association charges.' },
  { q: 'How many villages are there?', a: `27. The association counts about ${COUNTS.poaResidences} residences. Its village-by-village figures add to a slightly smaller number, and county records show ${COUNTS.countyHomes.toLocaleString('en-US')} homes.` },
  { q: 'What does membership cost?', a: 'The club does not publish current fees on its website, and we do not print old ones. Request the current membership guide and we will pursue the dated schedule for the category you want.', varies: true },
  { q: 'Is there a golf waiting list?', a: 'The club’s contact page says all membership categories have a waiting list. Its length changes, so ask for the current figure.', varies: true },
  { q: 'What membership categories are there?', a: 'The club says it has four. Its brochure lists Golf, Executive, Racquets and House. The current website describes Golf and Executive in detail, so confirm what is open.', varies: true },
  { q: 'Where are the three golf courses?', a: 'The Village course is inside Jonathan’s Landing. The Medal and Match courses are at the Old Trail campus in Martin County, about 12 miles away.' },
  { q: 'Who designed the courses?', a: 'George and Tom Fazio designed the original Village course, and Beau Welling Design renovated it. Tom Fazio is credited for the Medal course. Gil Hanse and Jim Wagner rebuilt the Match course.' },
  { q: 'When was the Village course renovated?', a: 'The club dates the renovation 2024. Trade publications reported the reopening in January 2025.' },
  { q: 'What is special about the 17th hole?', a: 'It is a par 5 on the Village course where players take a ferry across the water.' },
  { q: 'Can I keep a boat behind my house?', a: 'At some addresses. It depends on the lot, the dock and your right to use it, depth, bridges and rules. Waterfront alone does not mean a dock or ocean access.', varies: true },
  { q: 'Which villages have navigable water or docks?', a: 'The association describes docks or navigable water for Barrow Island, Bay Head, Baytowne’s water side, Jonathan’s Island, Passage Island, Southern Cay, The Harbour and, by lease, The Anchorage. Casseekey Island also sits on salt water. Every address still needs checking.', varies: true },
  { q: 'Does the marina have dry storage?', a: 'Yes. The operator lists 257 dry-stack slips for boats up to 40 feet, with a fuel dock and pump-out. Availability and rates come from the marina.' },
  { q: 'Can I buy a boat slip separately?', a: 'County records show separate dock condominiums within the community, so some slips are bought and sold on their own. Rules may limit who can buy. Check the declaration for the slip.', varies: true },
  { q: 'Which villages are condominiums?', a: 'Southporte, The Anchorage, Trader’s Crossing, Waterbend and West Bay.' },
  { q: 'Which villages are single-family?', a: 'Most of them, from Windrift and Shearwater to Barrow Island and The Harbour. Port Dickinson, Cape Pointe and Windward Village are attached homes, and county records class part of Baytowne as townhomes.' },
  { q: 'Which villages have private docks?', a: 'The association mentions them for Barrow Island, Bay Head, Passage Island, Southern Cay, The Harbour and the water side of Baytowne, with docks near Jonathan’s Island and leased docks at The Anchorage. Not every home in those villages necessarily has one.', varies: true },
  { q: 'What are the master association fees?', a: 'The association bills quarterly and keeps its budget behind a member login. Ask for the current figure through the estoppel certificate for the address.', varies: true },
  { q: 'What are the village fees?', a: 'Each village or condominium sets its own, and what it covers differs widely. Ask for the budget and estoppel certificate for the specific home.', varies: true },
  { q: 'Are there rental restrictions?', a: 'Rules are set mainly at village and condominium level, and we did not find a lease-term rule in the master documents we read. Confirm in writing for the address before you rely on rental income.', varies: true },
  { q: 'Are pets allowed?', a: 'Household pets are allowed under master rules, on leashes and not on Butterfly Island. Villages set their own weight, number and breed limits.', varies: true },
  { q: 'How far is the beach?', a: 'Carlin Park, the nearest public beach we measured, is about 1.8 miles, roughly five minutes by car without traffic.' },
  { q: 'Are golf carts allowed?', a: 'Yes, with yearly association and club approval, a decal and liability insurance. Carts do not go to Old Trail.' },
  { q: 'How does it compare with Admirals Cove?', a: 'Admirals Cove has more canal-front estate homes, a private club marina and 45 holes. Jonathan’s Landing has a wider range of home types, a commercial marina and optional membership. Membership is required at Admirals Cove (confirmed by John Oliver, December 4, 2026); confirm the terms with its club.' },
  { q: 'How does it compare with Jupiter Country Club?', a: 'Jupiter Country Club requires membership with ownership and has one 18-hole course away from the water. At Jonathan’s Landing membership is optional and some villages are on salt water.' },
  { q: 'Is Jonathan’s Landing in the Town of Jupiter?', a: 'The mailing address is Jupiter, but the Town of Jupiter lists the community as unincorporated Palm Beach County.' },
]

// ── Sources ──────────────────────────────────────────────────────────────

export const SOURCES: { group: string; items: { label: string; url: string; used: string }[] }[] = [
  {
    group: 'Property owners association',
    items: [
      { label: 'Jonathan’s Landing POA: villages', url: URLS.poaVillages, used: 'The 27 villages, residence counts, descriptions, sizes and managers' },
      { label: 'POA: about the community', url: URLS.poaAbout, used: 'Residence total, village types, acreage' },
      { label: 'POA: home page', url: URLS.poa, used: 'Optional golf club and marina memberships' },
      { label: 'POA: amenities', url: URLS.poaAmenities, used: 'Parks, courts, pavilions, kayak racks' },
      { label: 'POA: community map', url: URLS.poaMap, used: 'Gate names and the approximate racquet and fitness location' },
      { label: 'POA: rules', url: URLS.poaRules, used: 'Gates, pets, golf carts' },
      { label: 'Design Control Board guidelines (revised 2016 and 2023)', url: URLS.poaGuidelines, used: 'History, acreage, canal design depth, course completion years' },
      { label: 'Declaration of Covenants (recorded 2006)', url: URLS.poaDeclaration, used: 'Assessments, boats, vehicles, pets' },
      { label: 'Transfer fee amendment (recorded November 2025)', url: URLS.poaTransferFee, used: 'The buyer’s transfer fee and exemptions' },
      { label: 'Pier easement guidelines (2025)', url: URLS.poaPier, used: 'Submerged land and dock approval' },
      { label: 'Small watercraft rules (2025)', url: URLS.poaKayak, used: 'Kayak racks' },
      { label: 'Fractional ownership amendment (2024)', url: URLS.poaFractional, used: 'The ban and the recorded agreement' },
      { label: 'Golf cart registration form', url: URLS.poaCartForm, used: 'Approval and insurance' },
    ],
  },
  {
    group: 'Golf club and course design',
    items: [
      { label: 'Jonathan’s Landing Golf Club', url: URLS.club, used: 'Courses, renovation dates, Golf Digest statement, dining, courts' },
      { label: 'Club: about', url: URLS.clubAbout, used: 'The Jonathan Dickinson connection' },
      { label: 'Club: membership', url: URLS.clubMembership, used: 'Four memberships; Golf and Executive today' },
      { label: 'Club: golf', url: URLS.clubGolf, used: 'The courses and the ferry' },
      { label: 'Club: contact', url: URLS.clubContact, used: 'Waiting lists' },
      { label: 'Club membership brochure dated 2024 (copy hosted by a brokerage)', url: URLS.clubBrochure, used: 'What the four categories include' },
      { label: 'Village course scorecard', url: URLS.villageCard, used: 'Par, yardage, ratings' },
      { label: 'Medal course scorecard', url: URLS.medalCard, used: 'Par, yardage, ratings' },
      { label: 'Match course scorecard', url: URLS.matchCard, used: 'Par, yardage, ratings' },
      { label: 'Beau Welling Design: work at Jonathan’s Landing', url: URLS.welling, used: 'Original design and renovation' },
      { label: 'Golf Course Architecture: Village course reopening (January 2025)', url: URLS.gca, used: 'Renovation scope and reopening' },
      { label: 'The Fried Egg: Match course', url: URLS.friedEgg, used: 'The match-play concept' },
    ],
  },
  {
    group: 'Boating',
    items: [
      { label: 'Loggerhead Marinas: Jupiter Marina', url: URLS.marina, used: 'Dry storage, fuel, pump-out, services' },
      { label: 'NOAA Coast Pilot 4, chapter 12', url: URLS.coastPilotIcw, used: 'Intracoastal bridges' },
      { label: 'NOAA Coast Pilot 4, chapter 10', url: URLS.coastPilotInlet, used: 'Jupiter Inlet caution' },
      { label: '33 CFR 117.261', url: URLS.bridgeRule, used: 'Indiantown Road bridge schedule' },
      { label: 'Florida DOT: US-1 Jupiter bridge', url: URLS.fdotBridge, used: 'The higher clearance figure' },
    ],
  },
  {
    group: 'Public records and law',
    items: [
      { label: 'Palm Beach County GIS: parcels, water, streets', url: URLS.pbcgis, used: 'The map, village plats, water and golf adjacency, dock parcels' },
      { label: 'Florida statewide parcel data (Department of Revenue tax roll)', url: URLS.cadastral, used: 'Construction years and living areas' },
      { label: 'Palm Beach County: FEMA flood zones layer', url: URLS.flood, used: 'Flood zone by village' },
      { label: 'Palm Beach County Property Appraiser', url: URLS.papa, used: 'Where to confirm any address' },
      { label: 'Florida Statutes 553.899', url: URLS.milestone, used: 'Milestone inspections' },
      { label: 'Florida Statutes 718.112', url: URLS.condoAct, used: 'Structural reserve studies' },
      { label: 'Florida DBPR: condominium inspections', url: URLS.dbpr, used: 'Deadline summary' },
    ],
  },
]

export const NOT_VERIFIED: string[] = [
  'Every current club figure: initiation, dues, minimums, capital charges, waiting-list length, resignation and transfer terms, guest rules.',
  'The Executive membership age limit: the current website says under 45, older brochures under 50.',
  'Master and village association assessments, and what each village maintains.',
  'Village builders, construction phases, rental rules and pet limits.',
  'Which village is the fourth townhome village in the association’s count.',
  'Whether Southporte is 12 or 13 stories: the association’s page says both.',
  'Marina wet-slip count and sizes, dry-stack height and weight limits, rates and waiting list.',
  'Depth and bridge clearance on the canals inside the community.',
  'The scope and date of earlier work on the Medal course, and the Golf Digest award year for the Match course.',
]
