// Copy, facts and sources for /communities/eastpointe.
//
// RULES FOR THIS FILE (same as admiralsCove.ts; see docs/country-club-page-playbook.md)
//  * Every factual statement traces to an entry in SOURCES.
//  * Where sources disagree, both are shown (the East Course credit, The Pointe's
//    opening month) or the claim is left out (the original developer).
//  * No membership fee, dues or association fee appears here, and no sale
//    count, median or appreciation claim. The only dollar figure is The Pointe's
//    PROJECT amount as the club's management company announced it in 2023.
//  * What the club's public material leaves open is written as a question for
//    the specific address, never as a fact. See NOT_VERIFIED.
//  * No in-body links to the club's site. Sources are linked only in the
//    Sources section.

import data from './eastpointeData.generated.json' with { type: 'json' }

/** Dates of the last real review. Change one only when that material was actually re-checked. */
// John Oliver's own photograph. It is captioned with the person and names no
// course: it was not taken at Eastpointe. See public/images/eastpointe/SOURCES.md.
export const HERO_PHOTO = {
  src: '/images/eastpointe/john-oliver-backswing-hero.jpg',
  width: 520,
  height: 650,
  alt: 'John Oliver of DO Homes Group at the top of a golf backswing on a tee box',
  caption: 'John Oliver, DO Homes Group, mid-backswing',
}
export const OG_IMAGE = { url: '/images/eastpointe/john-oliver-backswing-og.jpg', width: 1200, height: 630, alt: 'John Oliver of DO Homes Group mid-backswing on a tee box' }

export const REVIEWED = {
  facts: 'December 4, 2026',
  factsIso: '2026-12-04',
  records: data.retrieved,
}

export const COUNTS = data.counts
const n = (v: number) => v.toLocaleString('en-US')

// ── Sources ──────────────────────────────────────────────────────────────

const CLUB = 'https://www.eastpointe-cc.com'

export const URLS = {
  clubHome: `${CLUB}/`,
  clubGolf: `${CLUB}/Golf`,
  clubMembership: `${CLUB}/Memberships`,
  clubRacquets: `${CLUB}/Amenities/Tennis_Pickleball`,
  clubDining: `${CLUB}/Amenities/Dining`,
  clubPress: `${CLUB}/Press`,
  pointeRelease: 'https://www.bobbyjoneslinks.com/news/bobby-jones-links-opens-the-pointe-a-new-12-million-additional-amenity-at-eastpointe-country-club',
  managerRelease: 'https://www.bobbyjoneslinks.com/news/bobby-jones-links-selected-to-manage-36-hole-south-florida-club',
  golfInc: 'https://golfincmagazine.com/eastpointe-country-club-is-catering-to-members-of-all-ages/',
  merger: 'https://thegolfwire.com/322641-2',
  plan2018: 'https://thegolfwire.com/eastpointe-cc-launches-ambitious-enhancement-program',
  golfGuide: 'https://www.golfguide.com/eastpointe-country-club-two-clubs-in-one/',
  eastlakes: 'https://www.eastlakespoa.com/resident-information.html',
  resolution2019: 'https://discover.pbc.gov/pzb/zoning/Resolutions-2015-Current/R-2019-1823.pdf',
  notice2026: 'https://discover.pbc.gov/pzb/zoning/PDF/PublicHearing/2025-01486%20(1980-00028)%20Eastpointe%20Country%20Club%20PUD-Web%20Notice.pdf',
  pulte: 'https://pultegroupseflorida.com/our-region/palm-beach-county/',
  yimby: 'https://floridayimby.com/2025/01/pultegroup-plans-75-single-family-homes-on-property-of-the-eastpointe-country-club-in-palm-gardens-fl.html',
  reservePlans: 'https://jome.com/community/fl/310745-the-reserve-at-eastpointe-by-divosta-palm-beach-gardens-fl',
  parcels: 'https://gis.pbcgov.org/arcgis/rest/services/Parcels/PARCEL_INFO/MapServer/4',
  water: 'https://gis.pbcgov.org/arcgis/rest/services/ENG/WATER/MapServer/34',
  centerline: 'https://gis.pbcgov.org/arcgis/rest/services/ENG/CENTERLINE/MapServer/0',
  osm: 'https://www.openstreetmap.org/#map=16/26.8745/-80.1370',
  papa: 'https://www.pbcpao.gov/',
}

// ── At a glance and quick facts ──────────────────────────────────────────

export const AT_A_GLANCE: { label: string; value: string }[] = [
  { label: 'Golf', value: '36 private holes: East and West' },
  { label: 'Membership', value: 'Resident Social required for new owners; golf optional' },
  { label: 'Homes', value: `About ${n(COUNTS.residences)} residences: houses, villas, condos` },
  { label: 'Newest homes', value: `Reserve at Eastpointe, ${COUNTS.reserveLots} homesites` },
  { label: 'Location', value: 'Donald Ross Road to Hood Road, west of I-95' },
]

export interface Fact {
  label: string
  value: string
  source: string
}

export const QUICK_FACTS: Fact[] = [
  { label: 'Club address', value: '13535 Eastpointe Boulevard, Palm Beach Gardens, FL 33418', source: 'Club' },
  { label: 'Jurisdiction', value: 'Unincorporated Palm Beach County with a Palm Beach Gardens mailing address. Zoning is the county’s, not the city’s', source: 'Palm Beach County zoning resolution R-2019-1823 and 2026 hearing notice' },
  { label: 'Size', value: 'A 664.63-acre planned unit development between Donald Ross Road and Hood Road, with 371.28 acres of open space', source: 'Palm Beach County zoning documents' },
  { label: 'Residences', value: `County parcel records show ${n(COUNTS.houses)} single-family homes, ${COUNTS.townhomes} attached homes recorded as townhouses, ${COUNTS.briarwoodCondos + COUNTS.pinewoodCondos} condominium units and the ${COUNTS.reserveLots} Reserve homesites: ${n(COUNTS.residences)} in all. The association’s older figure is 875 homes, which predates the Reserve`, source: 'County parcel records; Eastlakes POA' },
  { label: 'Golf', value: 'Two 18-hole courses. East: par 72, 7,011 yards. West: par 70, 6,068 yards', source: 'Club (Golf page)' },
  { label: 'Membership', value: 'All new homeowners are required to hold a Resident Social Membership. Full Golf is optional', source: 'Club (Memberships page)' },
  { label: 'Associations', value: 'Every owner belongs to the Eastpointe Homeowners Association, plus either a property owners association or a condominium association', source: 'Eastlakes POA (resident information)' },
  { label: 'History', value: 'The club dates itself to 1974. The county approved the planned unit development in 1975. The two original clubs merged in 2015', source: 'Club management company; county notice; The Golf Wire, August 26, 2015' },
  { label: 'Management', value: 'Member-owned; managed by Bobby Jones Links since November 2021', source: 'Bobby Jones Links release, November 2, 2021' },
]

// ── Overview ─────────────────────────────────────────────────────────────

export const OVERVIEW: string[] = [
  'Eastpointe is a gated country club community on about 665 acres between Donald Ross Road and Hood Road, just west of Interstate 95. The mailing address is Palm Beach Gardens, but the land is unincorporated Palm Beach County.',
  'It grew as two separate clubs, each with its own course and clubhouse: the original 1974 club and the Golf & Racquet Club, whose course opened in 1982. They merged in 2015, which is why one community of this size has 36 holes and two clubhouse sites.',
  'What sets it apart from most neighboring clubs is the membership requirement. A new owner must hold the Resident Social Membership, not a golf or equity membership. Golf is an upgrade you choose, and the club also sells golf memberships to people who live elsewhere.',
  'The homes are mostly from the late 1970s through the 1980s, so condition varies widely from one address to the next. The exception is the Reserve at Eastpointe, where DiVosta began building new homes in 2025.',
]

// ── Golf ─────────────────────────────────────────────────────────────────

export const GOLF_TABLE: { row: string; east: string; west: string }[] = [
  { row: 'Holes and par', east: '18, par 72', west: '18, par 70' },
  { row: 'Length from the back tees', east: '7,011 yards', west: '6,068 yards' },
  { row: 'Design credit', east: 'George and Tom Fazio on the club’s golf page; George Fazio alone on its home page', west: 'Tom Fazio' },
  { row: 'Opened', east: '1974', west: '1982' },
  { row: 'Recent work', east: 'Restored in 2025: greens, bunkers and contouring, per the club', west: 'No recent renovation announced that we found' },
  { row: 'Clubhouse', east: 'Main clubhouse, 13535 Eastpointe Boulevard', west: '13462 Crosspointe Drive, beside The Pointe' },
]

export const GOLF_NOTES: string[] = [
  'Thirty-six private holes serve a community of about 950 residences. Old Marsh and Frenchman’s Reserve, nearby, have 18 each. Two courses also mean one can close for maintenance or an event while the other stays open.',
  'The East is the longer, par-72 course. The West is nearly 1,000 yards shorter at par 70.',
  'Golf Inc. reported in April 2025 that the driving range, main putting green and short-game areas were restored along with the East Course. The club has not named the architect or contractor for the 2025 work.',
  'The club says both courses are certified by Audubon International.',
]

// ── The Pointe and club amenities ────────────────────────────────────────

export const POINTE_POINTS: { title: string; body: string }[] = [
  { title: 'A second clubhouse', body: 'The management company announced The Pointe as a $12 million addition beside the West Course, with a grand opening on June 22, 2023. Golf Inc. dates the opening to May 2023.' },
  { title: 'Pools', body: 'A heated resort-style pool area with a walk-in entry, a lap section, a hot tub and poolside food and drink service.' },
  { title: 'Fitness', body: 'A fitness center of about 8,000 square feet with Technogym equipment, group class rooms and a Pilates room.' },
  { title: 'The Bistro', body: 'A casual restaurant at The Pointe, with firepits and lounge seating outside. The main clubhouse keeps the East Dining Room and the Grille Room.' },
  { title: 'Racquets', body: 'The club lists six Har-Tru tennis courts and six pickleball courts.' },
  { title: 'Why it matters to a buyer', body: 'Most of the homes are forty years old, and until 2023 so were the club buildings. The Pointe is the part of the club a social member uses most, and social is the membership every new owner pays for.' },
]

// ── Map and layout ───────────────────────────────────────────────────────

export const MAP_DESCRIPTION = `Eastpointe fills the block between Donald Ross Road on the north and Hood Road on the south, from North Jog Road on the west to Florida’s Turnpike on the east, with Interstate 95 just beyond. County road data shows community streets meeting the perimeter at five points: Eastpointe Way and Cross Pointe Drive on Donald Ross Road, Eastpointe Boulevard and Briarlake Drive on Hood Road, and Rossinch Drive on North Jog Road, which serves the Reserve. The main clubhouse is on Eastpointe Boulevard in the northeast, with the East Course around it. The Pointe and the West Course clubhouse site are on Crosspointe Drive near the middle, with the West Course to the west and south. The Reserve at Eastpointe is the northwest corner, by Jog and Donald Ross roads. The Briarwood condominiums are in the southwest by Hood Road, and the Pinewood condominiums are on Touchstone Place.`

export const AREAS: { name: string; where: string; what: string }[] = [
  { name: 'The original north and east', where: 'Eastpointe Boulevard, Eastpointe Way, Whispering Lakes Lane, Greensview and Sand Crane drives', what: 'The earliest plats, around the main clubhouse and the East Course. Single-family homes, with golf and lake lots throughout.' },
  { name: 'Brandon Street and Bonnette Drive', where: 'The southeast, toward Hood Road', what: 'Single-family homes with a pocket of attached homes the county records as townhouses.' },
  { name: 'Cross Pointe and Eastpointe Pines', where: 'The middle of the community, around The Pointe', what: 'The largest single plat: single-family homes with attached villas on Cross Pointe Drive and Touchstone Place.' },
  { name: 'Touchstone Place and Oak Knoll', where: 'The south and southwest, along the West Course', what: 'Single-family homes, attached homes and the 36 Pinewood condominium units.' },
  { name: 'Briarlake', where: 'The southwest corner by Hood Road', what: `Single-family homes on Briarlake Drive and the ${COUNTS.briarwoodCondos} Briarwood condominium units, usually the lowest prices in the live listings.` },
  { name: 'Reserve at Eastpointe', where: 'The northwest corner by North Jog Road', what: `${COUNTS.reserveLots} new single-family homesites by DiVosta on former club land.` },
]

// ── Homes ────────────────────────────────────────────────────────────────

export const HOME_TYPES: { type: string; known: string; check: string }[] = [
  {
    type: 'Single-family homes',
    known: `${n(COUNTS.houses)} in county records, outside the Reserve. Most were built from the late 1970s through the 1980s, many on a fairway or a lake.`,
    check: 'Roof age, windows and doors, plumbing and electrical updates, and whether renovations were permitted.',
  },
  {
    type: 'Villas and attached homes',
    known: `${COUNTS.townhomes} parcels the county records as townhouses, in several pockets. Listings often call them villas or golf villas.`,
    check: 'Which association maintains the roof and exterior, and what its reserves look like.',
  },
  {
    type: 'Condominiums',
    known: `Briarwood (${COUNTS.briarwoodCondos} units) and Pinewood (${COUNTS.pinewoodCondos} units). Each has its own condominium association and budget.`,
    check: 'The milestone inspection and reserve study, special assessments, and insurance. Ask for the association’s current budget.',
  },
  {
    type: 'Renovated homes',
    known: 'Many of the older homes have been rebuilt inside, to very different standards. The feed does not flag renovations reliably.',
    check: 'Permits for the work, and what was not replaced: roof, windows, drain lines.',
  },
  {
    type: 'Golf and lake lots',
    known: 'Both courses and the lakes run through the residential streets, so many lots back to one or the other. Lakes here are not boating water.',
    check: 'Where shots land, cart path traffic, early mowing, and who maintains the lake bank.',
  },
  {
    type: 'New construction',
    known: 'The Reserve at Eastpointe is the only new neighborhood. A few older homes elsewhere have been replaced or fully rebuilt.',
    check: 'See the Reserve section below.',
  },
]

export const RESERVE_POINTS: { title: string; body: string }[] = [
  { title: 'Builder and size', body: `DiVosta, a PulteGroup brand, announced 75 single-family homes. The county plat has ${COUNTS.reserveLots} homesites, which matches.` },
  { title: 'Where it is', body: 'The northwest corner, on Dalrada Avenue, Cedarbank Lane, Queenston Road and Rossinch Drive. It is former club land: the old west driving range and tennis complex, which the county re-designated for homes on November 25, 2019.' },
  { title: 'Status in county records', body: `As of ${REVIEWED.records}, the county classed ${COUNTS.reserveBuilt} of the ${COUNTS.reserveLots} lots as finished single-family homes, and ${COUNTS.reserveBuilderOwned} were still owned by the builder. County records lag closings by weeks, so ask us what is available now.` },
  { title: 'The homes', body: 'Plans of roughly 2,000 to 3,600 square feet with two to five bedrooms, on the plans a new-home listing site showed in December 2026. Confirm plans and sizes with the builder.' },
  { title: 'Membership', body: 'The club’s rule that new owners hold a Resident Social Membership applies here too. Press coverage of the builder’s announcement said the builder pays the initiation for its buyers. Get that in the purchase contract, and ask what a resale buyer pays.' },
]

export const NEW_VS_OLD: { topic: string; reserve: string; established: string }[] = [
  { topic: 'Age', reserve: 'Built from 2025', established: 'Mostly late 1970s through the 1980s' },
  { topic: 'Construction', reserve: 'Built to the current Florida Building Code, with a new roof and systems', established: 'Varies by home. Budget for roof, windows and plumbing unless already done' },
  { topic: 'Insurance', reserve: 'Usually easier to quote', established: 'Depends on roof age and updates; quote early' },
  { topic: 'Lot and trees', reserve: 'Lots of about 0.16 to 0.22 acre in county records; new landscaping', established: 'Lot sizes vary; mature trees, and often golf or a lake behind' },
  { topic: 'Price', reserve: 'The top of the community’s range', established: 'A wide range. See the live listings above' },
  { topic: 'Fees', reserve: 'HOA, a property owners association and club dues; confirm each', established: 'HOA, a property owners or condominium association and club dues; confirm each' },
]

// ── Membership and costs ─────────────────────────────────────────────────

export const MEMBERSHIP_SETTLED: string[] = [
  'The club states that all new Eastpointe homeowners are required to hold a Resident Social Membership.',
  'A full golf membership is optional. The club lists four categories: Full Golf, Young Executive (under 40), Summer and Resident Social.',
  'Full Golf and Young Executive are open to non-residents as well as residents.',
  'The club describes itself as member-owned. Its public pages do not say whether any part of what you pay to join is refundable.',
  'Every owner also belongs to the Eastpointe Homeowners Association and to a property owners or condominium association.',
]

export const CATEGORIES: { name: string; who: string; what: string }[] = [
  { name: 'Resident Social', who: 'Required of new homeowners', what: 'The social side of the club: The Pointe, dining and club events. A club sheet for 2025–26 also allowed limited afternoon golf at a per-round fee. Confirm what the category includes this year.' },
  { name: 'Full Golf', who: 'Optional; residents and non-residents', what: 'Both courses and practice facilities, plus everything in the social membership.' },
  { name: 'Young Executive', who: 'Optional; under 40', what: 'A golf category for members under 40.' },
  { name: 'Summer', who: 'Optional; seasonal', what: 'Summer-season access. Ask the club what it covers this year.' },
]

export const COSTS: { group: string; items: { name: string; how: string }[] }[] = [
  {
    group: 'Due when you buy',
    items: [
      { name: 'Club initiation fee', how: 'Charged for the Resident Social Membership, and a larger one if you choose golf. Ask whether any part is refundable.' },
      { name: 'Capital contributions', how: 'Ask whether the HOA, the property owners or condominium association, or the club collects one at closing.' },
      { name: 'Prorations and transfer charges', how: 'Dues, fees and balances, as the estoppel certificates state them. Expect one certificate per association.' },
    ],
  },
  {
    group: 'Recurring',
    items: [
      { name: 'Club dues', how: 'Annual dues for your category, part of which the club labels a capital charge.' },
      { name: 'Food and beverage minimum', how: 'The club sheets show an annual minimum and a service charge on purchases.' },
      { name: 'HOA fee', how: 'The Eastpointe Homeowners Association covers security, roads, lakes, drainage and the perimeter.' },
      { name: 'POA or condominium fee', how: 'A second association fee that depends on the address. Condominium fees also cover the building.' },
      { name: 'Golf extras', how: 'If you join for golf, the club sheets add a cart or trail plan.' },
    ],
  },
  {
    group: 'The house itself',
    items: [
      { name: 'Taxes', how: 'Estimate on your purchase price, not the seller’s bill.' },
      { name: 'Insurance', how: 'Quote the address before your inspection period ends. Roof age drives it in the older homes.' },
      { name: 'Upkeep', how: 'Roof, windows, pool and air conditioning in the older homes; special assessments in the condominiums.' },
    ],
  },
]

export const ADDRESS_QUESTIONS: string[] = [
  'What are this year’s Resident Social initiation fee, dues, capital charge and food minimum, and the next approved increase?',
  'Is any part of the initiation refundable, and what happens to the membership when you sell?',
  'Which associations does this address belong to, what does each charge, and is any special assessment pending?',
  'Does the membership requirement apply to this purchase, and is the current owner’s account paid up?',
  'What are the leasing rules for this address: minimum term, leases per year, approval, and does the tenant get club access?',
  'What does it cost to upgrade to Full Golf later, and is there a waiting list?',
  'Is any club or association capital project planned, and how would it be paid for?',
]

export const FEE_DISCLAIMER = `Membership fees, dues and association fees change every year, and the club does not post its schedule on its public site. We print no amounts here. Ask us and we will request the current sheet for the category and address you are considering. Structure reviewed ${REVIEWED.facts}.`

// ── Location ─────────────────────────────────────────────────────────────

export const DISTANCES: { place: string; miles: string }[] = [
  { place: 'Interstate 95 at Donald Ross Road', miles: 'about 2.5 miles' },
  { place: 'Alton Town Center', miles: 'about 3 miles' },
  { place: 'Florida’s Turnpike at PGA Boulevard', miles: 'about 5.5 miles' },
  { place: 'The Gardens Mall', miles: 'about 6 miles' },
  { place: 'Juno Beach Park, the nearest public beach', miles: 'about 6.5 miles' },
  { place: 'Palm Beach International Airport', miles: 'about 16 miles' },
]

// ── Compare ───────────────────────────────────────────────────────────────

export const COMPARE: { name: string; href?: string; where: string; golf: string; membership: string; homes: string; note: string }[] = [
  { name: 'BallenIsles', href: '/communities/ballen-isles', where: 'Palm Beach Gardens', golf: '54 holes on three courses', membership: 'Mandatory equity membership, in several categories', homes: 'Patio, single-family, estate and coach homes', note: 'More golf and a larger club, with an equity membership required of every owner.' },
  { name: 'Mirasol', href: '/communities/mirasol', where: 'Palm Beach Gardens', golf: 'Two 18-hole courses', membership: 'Mandatory; the category is tied to the home', homes: 'About 1,170 homes in 23 neighborhoods', note: 'A membership category that comes with the address, set before you buy.' },
  { name: 'PGA National', href: '/communities/pga-national', where: 'Palm Beach Gardens', golf: 'Resort courses; the club is open to residents and non-residents', membership: 'Not required to own a home, as far as we can confirm; check the neighborhood', homes: 'Condos, townhomes and single-family homes in dozens of neighborhoods', note: 'The choice if you do not want any required club membership.' },
  { name: 'Ibis', href: '/communities/ibis', where: 'West Palm Beach', golf: 'Three courses by the Nicklaus family', membership: 'Required, in one of several golf or tennis options', homes: 'See our Ibis page', note: 'More golf, in a larger community farther south and west.' },
  { name: 'Old Marsh', where: 'Palm Beach Gardens, next door on the west', golf: '18 holes by Pete Dye', membership: 'Owners are required to apply for equity membership, per a club sheet for 2025–26', homes: 'Single-family homes only, fewer than 200', note: 'A small, golf-only club. A very different commitment from a social membership.' },
  { name: 'Frenchman’s Reserve', where: 'Palm Beach Gardens', golf: '18 holes by Arnold Palmer', membership: 'Reported as mandatory equity membership; we have not confirmed it with the club', homes: 'Not checked for this guide', note: 'One course, east of Interstate 95 on Hood Road.' },
]

export const COMPARE_PGA = 'Eastpointe versus PGA National comes down to the membership. At Eastpointe a new owner joins the club at the social level, and the 36 holes are private. PGA National is a much larger resort community where, as far as we can confirm, a home does not require a club membership, and its courses are shared with resort guests. Buyers who want a private club at a lower commitment tend to look at Eastpointe. Buyers who want no club obligation look at PGA National.'

// ── FAQs ──────────────────────────────────────────────────────────────────

export const FAQS: { q: string; a: string }[] = [
  { q: 'Is membership mandatory in Eastpointe?', a: 'Yes, for new owners. The club states that all new Eastpointe homeowners are required to hold a Resident Social Membership. Confirm in writing that it applies to the address you are buying and what it costs this year.' },
  { q: 'Do I have to purchase a golf membership?', a: 'No. The required category is Resident Social. Full Golf is optional, and so are the Young Executive and Summer categories.' },
  { q: 'How much does Eastpointe membership cost?', a: 'The club does not post a fee schedule on its public site, and the figures change every year, so we do not print them. Ask us and we will request the current sheet. Expect an initiation fee, annual dues with a capital portion, and a food and beverage minimum.' },
  { q: 'How many golf courses does Eastpointe have?', a: 'Two private 18-hole courses. The East is par 72 and 7,011 yards, restored in 2025. The West is par 70 and 6,068 yards, credited to Tom Fazio.' },
  { q: 'What is The Pointe?', a: 'The club’s second clubhouse, beside the West Course. It was announced as a $12 million project and had its grand opening in June 2023. It has resort-style pools, a fitness center of about 8,000 square feet, and The Bistro restaurant.' },
  { q: 'What types of homes are available?', a: `Single-family homes, attached villas and townhomes, and condominiums in Briarwood and Pinewood. County records show about ${n(COUNTS.residences)} residences. Most date from the late 1970s and 1980s.` },
  { q: 'Are there newer construction homes?', a: 'Yes, in the Reserve at Eastpointe, where DiVosta began building in 2025. Elsewhere a few older homes have been rebuilt.' },
  { q: 'What is Reserve at Eastpointe?', a: `A neighborhood of ${COUNTS.reserveLots} new single-family homesites by DiVosta in the northwest corner of the community, on land that was the club’s west driving range and tennis complex.` },
  { q: 'How much are HOA fees?', a: 'There is more than one. Every owner pays the Eastpointe Homeowners Association, plus a property owners association or a condominium association, plus club dues. Amounts differ by address and change yearly, so we confirm them for the specific home.' },
  { q: 'Is Eastpointe gated?', a: 'Yes. The association names gates on Donald Ross Road and Hood Road, and the homeowners association is responsible for security. We have not confirmed the staffing hours at each gate.' },
  { q: 'Can homeowners rent their properties?', a: 'The Eastpointe Homeowners Association handles lease approvals, and a condominium or property owners association may add its own limits. The rules are not published, so get the current lease rules for the address before you buy with renting in mind.' },
  { q: 'How does Eastpointe compare with PGA National?', a: 'Eastpointe is a private club community where new owners must join at the social level. PGA National is a larger resort community where, as far as we can confirm, owning a home does not require a club membership.' },
  { q: 'How far is Eastpointe from the beach and airport?', a: 'About 6.5 miles to Juno Beach Park and about 16 miles to Palm Beach International Airport by road, measured from the main clubhouse. Interstate 95 is about 2.5 miles away at Donald Ross Road.' },
]

// ── Sources ───────────────────────────────────────────────────────────────

export const SOURCES: { group: string; items: { label: string; url: string; used: string }[] }[] = [
  {
    group: 'The club and its manager',
    items: [
      { label: 'Eastpointe Country Club: home page', url: URLS.clubHome, used: 'Address, the George Fazio credit, Audubon certification' },
      { label: 'Eastpointe Country Club: Golf', url: URLS.clubGolf, used: 'Par, yardage, design credits, the 2025 East Course restoration' },
      { label: 'Eastpointe Country Club: Memberships', url: URLS.clubMembership, used: 'The Resident Social requirement and the membership categories' },
      { label: 'Eastpointe Country Club: Tennis and Pickleball', url: URLS.clubRacquets, used: 'Court counts' },
      { label: 'Eastpointe Country Club: Dining', url: URLS.clubDining, used: 'The three dining rooms' },
      { label: 'Eastpointe Country Club: Press', url: URLS.clubPress, used: 'Dates of club announcements' },
      { label: 'Bobby Jones Links: The Pointe opens, June 22, 2023', url: URLS.pointeRelease, used: 'The $12 million figure, the opening and what The Pointe contains' },
      { label: 'Bobby Jones Links: selected to manage the club, November 2, 2021', url: URLS.managerRelease, used: 'Member ownership, management, West Course opening year' },
    ],
  },
  {
    group: 'Associations and government',
    items: [
      { label: 'Eastlakes Property Owners Association: resident information', url: URLS.eastlakes, used: 'Association structure, what the HOA handles, the two gates, the 875-home figure' },
      { label: 'Palm Beach County Resolution R-2019-1823 (November 25, 2019)', url: URLS.resolution2019, used: 'Acreage, jurisdiction, the golf-to-residential change for the Reserve land' },
      { label: 'Palm Beach County zoning hearing notice, application 2025-01486', url: URLS.notice2026, used: 'The 1975 approval, residential pods and approved unit total' },
      { label: 'Palm Beach County GIS: parcels', url: URLS.parcels, used: 'Home counts by type, the Reserve plat and the map' },
      { label: 'Palm Beach County GIS: water bodies', url: URLS.water, used: 'Lakes on the map' },
      { label: 'Palm Beach County GIS: road centerlines', url: URLS.centerline, used: 'Roads, street labels and entrances' },
      { label: 'Palm Beach County Property Appraiser', url: URLS.papa, used: 'Parcel and tax records' },
    ],
  },
  {
    group: 'Press and other',
    items: [
      { label: 'Golf Inc.: Eastpointe Country Club, April 25, 2025', url: URLS.golfInc, used: 'The practice-area restoration, The Pointe’s opening month and fitness size' },
      { label: 'The Golf Wire: the two clubs merge, August 26, 2015', url: URLS.merger, used: 'The 2015 merger' },
      { label: 'The Golf Wire: enhancement program, May 2018', url: URLS.plan2018, used: 'The master plan and the sale of the west range and tennis land' },
      { label: 'Golf Guide: Eastpointe Country Club (2018)', url: URLS.golfGuide, used: 'East Course opening year' },
      { label: 'PulteGroup Southeast Florida: Palm Beach County communities', url: URLS.pulte, used: 'DiVosta and the 75 homes' },
      { label: 'Florida YIMBY: 75 homes planned, January 2025', url: URLS.yimby, used: 'The Reserve’s timing' },
      { label: 'Jome: The Reserve at Eastpointe by DiVosta', url: URLS.reservePlans, used: 'Plan sizes and bedroom counts, December 2026' },
      { label: 'OpenStreetMap', url: URLS.osm, used: 'Building positions for the two clubhouse pins on the map; driving distances' },
    ],
  },
  {
    group: 'Listings and sales',
    items: [
      { label: 'Beaches MLS and partner MLS feeds, through our search site', url: 'https://search.doyouneedahome.com/', used: 'Active listings and recent closed sales, updated live' },
    ],
  },
]

/** Stated plainly on the page: what we looked for and could not confirm. */
export const NOT_VERIFIED: string[] = [
  'Current initiation fees, dues, capital charges, minimums and association fees. The club’s 2025–26 sheets circulate on a broker’s site, not the club’s own, so none is printed here.',
  'Whether the club is an equity club and whether any part of the initiation is refundable.',
  'When the membership requirement began and whether any long-time owners are exempt. Secondary sources say 2003.',
  'A dispute between some residents and the homeowners association over the club agreement, raised publicly in 2024. We found no outcome.',
  'The original developer. A 2012 management release names General Electric; broker sites name another developer for the first club.',
  'The architect and contractor for the 2025 East Course restoration.',
  'The Pointe’s exact footprint. The map pin marks the pools on the club parcel at 13462 Crosspointe Drive.',
  'Which holes belong to which course. The East and West labels on the map are approximate, and the golf land is drawn together.',
  'Gate staffing hours, and which entrances are for residents only.',
  'Leasing rules for the community and for each association.',
  'A full list of the property owners associations and which streets each covers.',
  'That DiVosta pays the club initiation for Reserve buyers. This comes from press coverage, not a document we read.',
  'Membership rules at Frenchman’s Reserve and PGA National, which are reported, not confirmed with those clubs.',
  'One 2026 Briarwood sale that the listing feed does not return under any name we tried.',
]
