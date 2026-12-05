// Copy, facts and sources for /communities/loxahatchee-club.
//
// RULES FOR THIS FILE (same as admiralsCove.ts; see docs/country-club-page-playbook.md)
//  * Every factual statement traces to an entry in SOURCES.
//  * The no-photos rule on the club tour is John Oliver's firsthand knowledge
//    (told to us December 4, 2026). A member-recommendation requirement could
//    not be confirmed, so the page does not claim one.
//  * Membership is stated plainly as required for homeowners (John's ruling,
//    December 4, 2026; LINKS Magazine reports the same).
//  * Where sources disagree (the course's opening year), both are shown.
//  * No membership fee, dues figure or association fee appears here, and no
//    sale count, median or appreciation claim. Sales are a live widget.
//  * What the club's public material leaves open is written as a question for
//    the membership office or the association, never as a fact. See NOT_VERIFIED.
//  * No in-body links to the club's own site (club sites often point to an
//    on-site brokerage). Sources are linked only in the Sources section.
//  * Forbes list inclusion and "Platinum Club" recognition are different claims.
//    Only the first is made, attributed to the club and dated.

import county from './loxahatcheeClubData.generated.json' with { type: 'json' }

/** Dates of the last real review. Change one only when that material was actually re-checked. */
export const REVIEWED = {
  facts: 'December 4, 2026',
  factsIso: '2026-12-04',
  records: new Date(`${county.retrieved}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }),
}

export const COUNTY = county

// ── Photography ──────────────────────────────────────────────────────────
// Stock, because the club allows no photos on its tour. It is a different golf
// course, so every use says so. See public/images/loxahatchee-club/SOURCES.md.

export const PHOTOS = {
  hero: {
    src: '/images/loxahatchee-club/golf-course-oaks-stock.jpg',
    width: 2400,
    height: 1800,
    alt: 'Stock photo of live oaks casting long shadows across a Florida golf course near sunset',
    caption: 'Stock photo of a golf course in St. Lucie County, Florida, not The Loxahatchee Club.',
    credit: 'Photo: Tom Schaeffer / Unsplash',
    creditUrl: 'https://unsplash.com/photos/a-golf-course-with-a-green-and-trees-ejl5WTeFT4M',
  },
  og: {
    url: '/images/loxahatchee-club/golf-course-oaks-stock-og.jpg',
    width: 1200,
    height: 630,
    alt: 'Stock photo of a Florida golf course near sunset, not The Loxahatchee Club',
  },
}

// ── Sources ──────────────────────────────────────────────────────────────

const CLUB = 'https://www.theloxahatcheeclub.org'

export const URLS = {
  clubHome: `${CLUB}/`,
  clubContact: `${CLUB}/contact`,
  forbes: 'https://www.forbes.com/sites/jimdobson/2025/01/07/the-20-most-exclusive-golf-and-country-clubs-in-america-honored-with-platinum-status/',
  nicklaus: 'https://nicklausdesign.com/course/loxahatchee/',
  links: 'https://linksmagazine.com/the-loxahatchee-club/',
  seniorAm: 'https://en.wikipedia.org/wiki/U.S._Senior_Amateur',
  propublica: 'https://projects.propublica.org/nonprofits/organizations/592784038',
  papa: 'https://www.pbcpao.gov/',
  papaHomestead: 'https://www.pbcpao.gov/homestead-exemption.htm',
  statuteAssessment: 'https://www.flsenate.gov/Laws/Statutes/2025/193.155',
  gisParcels: county.sources.parcels,
  gisWater: county.sources.water,
  gisRoads: county.sources.centerline,
  osm: 'https://www.openstreetmap.org/copyright',
  fema: 'https://msc.fema.gov/portal/search',
  schoolFinder:
    'https://arcgis.palmbeachschools.org/arcgisportal/apps/experiencebuilder/experience?id=0468f231866f42ae8cb11da91b97b92e',
  bearsClub: 'https://www.thebearsclub.com/golf',
  bearsAbout: 'https://www.thebearsclub.com/about-us',
  jccGolf: 'https://www.invitedclubs.com/clubs/jupiter-country-club/golf/golf-course/',
  jccMembership: 'https://www.invitedclubs.com/clubs/jupiter-country-club/membership/',
  jccContact: 'https://www.invitedclubs.com/clubs/jupiter-country-club/contact-us/',
  acSports: 'https://www.admiralscove.net/sports',
  acAbout: 'https://www.admiralscove.net/About',
  acAmenities: 'https://www.admiralscove.net/amenities',
  acMembership: 'https://www.admiralscove.net/Membership',
  acPoa: 'https://www.acmpoa.com/about.html',
}

export const SOURCES: { group: string; items: { label: string; url: string; used: string }[] }[] = [
  {
    group: 'The club',
    items: [
      { label: 'The Loxahatchee Club: home page (undated; read December 4, 2026)', url: URLS.clubHome, used: '285 homes, 340 acres, 71 acres of lakes, 40 acres of greenbelt, the Signature Jack Nicklaus course, dining facilities, Activities Center, homeowners association, membership inquiry form, the 2025 Forbes listing statement' },
      { label: 'The Loxahatchee Club: contact page (undated; read December 4, 2026)', url: URLS.clubContact, used: '1350 Echo Drive, the Toney Penna Drive entrance and security gate, membership office phone' },
      { label: 'Forbes: article by Jim Dobson, January 7, 2025, as linked from the club’s home page (we could not open it)', url: URLS.forbes, used: 'The article the club cites for its Forbes listing' },
    ],
  },
  {
    group: 'DO Homes Group, firsthand',
    items: [
      { label: 'John Oliver, REALTOR®: experience with the club (December 4, 2026)', url: '/team', used: 'Membership is required for homeowners; security is tight and photos are not allowed on the club tour' },
    ],
  },
  {
    group: 'Golf history',
    items: [
      { label: 'Nicklaus Design: The Loxahatchee Club course page', url: URLS.nicklaus, used: 'Opened 1984; the members’ course design; the Jack Nicklaus quotation; Golf Digest best new course selection; 1989 Golf Digest top-100 rating' },
      { label: 'LINKS Magazine: The Loxahatchee Club (undated feature)', url: URLS.links, used: 'The 1980 origin with developer Gordon Gray, 1985 date, members’ course and walking design, the Jack Nicklaus quotation, caddie program, 2016 course renovation, 1992 U.S. Senior Amateur, Florida State Amateur championships, membership required for homeowners with limited non-resident options' },
      { label: 'Wikipedia: U.S. Senior Amateur winners', url: URLS.seniorAm, used: 'The 1992 championship venue' },
    ],
  },
  {
    group: 'Government and public records',
    items: [
      { label: 'Palm Beach County GIS: Property Appraiser parcels', url: URLS.gisParcels, used: 'Recorded plats, lot and street counts, club and association ownership, the golf course parcel' },
      { label: 'Palm Beach County GIS: water bodies', url: URLS.gisWater, used: 'Lakes on the map and lake-adjoining lots' },
      { label: 'Palm Beach County GIS: road centerlines', url: URLS.gisRoads, used: 'Streets and the entrance on the map' },
      { label: 'OpenStreetMap, with current aerial imagery', url: URLS.osm, used: 'Locating the clubhouse, pool and tennis courts' },
      { label: 'ProPublica Nonprofit Explorer: Loxahatchee Club Inc', url: URLS.propublica, used: 'The club entity’s tax status (501(c)(7) social and recreational club)' },
      { label: 'Palm Beach County Property Appraiser: Homestead exemption', url: URLS.papaHomestead, used: 'The homestead filing deadline' },
      { label: 'Florida Statutes 193.155 (2025): homestead assessments', url: URLS.statuteAssessment, used: 'Assessment at just value on January 1 after a change of ownership' },
      { label: 'FEMA Flood Map Service Center', url: URLS.fema, used: 'Address-level flood zone lookup' },
      { label: 'School District of Palm Beach County: Find My School', url: URLS.schoolFinder, used: 'School assignment by address' },
    ],
  },
  {
    group: 'Comparison clubs',
    items: [
      { label: 'The Bear’s Club: golf and about pages (read December 4, 2026)', url: URLS.bearsClub, used: '18 holes, Jack Nicklaus design, 7,164 yards, 369 acres' },
      { label: 'The Bear’s Club: about', url: URLS.bearsAbout, used: 'Founded 1999 by Jack and Barbara Nicklaus' },
      { label: 'Invited: Jupiter Country Club golf course', url: URLS.jccGolf, used: '18 holes, par 72, 7,257 yards' },
      { label: 'Invited: Jupiter Country Club membership', url: URLS.jccMembership, used: 'Full Golf, Associate Golf and Social memberships' },
      { label: 'Invited: Jupiter Country Club contact page', url: URLS.jccContact, used: 'Street address' },
      { label: 'The Club at Admirals Cove: Sports', url: URLS.acSports, used: '45 holes of golf' },
      { label: 'The Club at Admirals Cove: About', url: URLS.acAbout, used: 'Member-owned equity club' },
      { label: 'The Club at Admirals Cove: Amenities', url: URLS.acAmenities, used: 'Private marina' },
      { label: 'The Club at Admirals Cove: Membership', url: URLS.acMembership, used: 'No ownership rule stated on the page' },
      { label: 'Admirals Cove Master Property Owners Association: About', url: URLS.acPoa, used: '893 homes, including condominiums' },
    ],
  },
  {
    group: 'Listings and sales',
    items: [
      { label: 'Beaches MLS and partner MLS feeds, through our search site', url: 'https://search.doyouneedahome.com/', used: 'Active listings and recent closed sales, updated live' },
    ],
  },
]

// ── Quick facts ──────────────────────────────────────────────────────────

export const GLANCE: { label: string; value: string }[] = [
  { label: 'Where', value: '1350 Echo Drive, Jupiter, Florida 33458. Gated entrance on Toney Penna Drive' },
  { label: 'Size', value: '285 homes on 340 acres, as the club states it' },
  { label: 'Homes', value: `Single-family houses. County records show ${county.homes} houses and ${county.vacant} vacant lots on the club’s plats` },
  { label: 'Golf', value: 'One 18-hole Jack Nicklaus Signature course' },
  { label: 'Water and green', value: 'More than 71 acres of freshwater lakes and 40 acres of greenbelt, per the club' },
  { label: 'Dining and activities', value: 'The club names dining facilities and an Activities Center' },
  { label: 'Racquets and pool', value: 'Tennis courts and a pool sit just inside the entrance on club land' },
  { label: 'Membership', value: 'Required for homeowners' },
  { label: 'Association', value: 'A homeowners association, separate paperwork from the club' },
]

export const FACILITIES: { title: string; body: string; ask: string }[] = [
  {
    title: 'Golf course',
    body: 'The club calls its course a Signature Jack Nicklaus design and describes the community as built around it. It is one 18-hole course, and LINKS Magazine reports a tee-to-green renovation in 2016.',
    ask: 'Tee time access by membership type, guest rules, and any work scheduled on the course.',
  },
  {
    title: 'Walking and caddies',
    body: 'LINKS Magazine describes a routing designed for walkers, with short walks from green to tee, a caddie program running since the course opened, and most members walking with a caddie. The feature is undated.',
    ask: 'The current rules for walking and carts, when caddies are required, and what a round with a caddie costs.',
  },
  {
    title: 'Clubhouse and dining',
    body: 'The clubhouse is at 1350 Echo Drive. The club’s public site mentions dining facilities without listing venues, hours or minimums.',
    ask: 'Which dining rooms are open, in which months, and whether there is a food and beverage minimum.',
  },
  {
    title: 'Pool, tennis and fitness',
    body: 'A pool and tennis courts are visible just inside the entrance, on land the county shows as the club’s. The club names an Activities Center but publishes no description of fitness, spa or racquet programs.',
    ask: 'What the Activities Center holds, the number of tennis courts, whether there is pickleball, fitness hours, and which memberships include each.',
  },
]

// ── History ──────────────────────────────────────────────────────────────

export const HISTORY_LEAD =
  'The club began with Jack Nicklaus wanting a championship course near his own Palm Beach County home. LINKS Magazine reports that he mentioned the idea over golf in Naples in 1980, and that developer Gordon Gray took it up. The result was designed as a members’ course, laid out with walkers in mind.'

/** In Nicklaus's own words, as published by Nicklaus Design and LINKS Magazine. */
export const NICKLAUS_QUOTE = 'It’s one of my most imaginative courses and certainly one of the best I have ever done.'

export const HISTORY: { when: string; what: string }[] = [
  { when: '1980', what: 'The idea starts: Nicklaus and developer Gordon Gray, as LINKS Magazine tells it.' },
  { when: '1984–85', what: 'The course arrives. Nicklaus Design dates the opening to 1984; LINKS Magazine writes 1985. LINKS says the caddie program has run since the opening.' },
  { when: 'Debut honor', what: 'Golf Digest selects it as the best new course, according to Nicklaus Design and LINKS.' },
  { when: '1989', what: 'Golf Digest rates it among the top 100 courses in North America, according to Nicklaus Design.' },
  { when: '1992', what: 'The club hosts the USGA’s U.S. Senior Amateur. LINKS also reports that it has hosted numerous Florida State Amateur championships.' },
  { when: '2016', what: 'An extensive tee-to-green renovation of the course is completed, according to LINKS.' },
]

/** Recent recognition: attributed and dated. */
export const RECOGNITION: string[] = [
  'The club’s website states that The Loxahatchee Club was listed in Forbes in 2025, and links to a January 7, 2025 Forbes article on exclusive golf and country clubs.',
]

// ── Map and streets ──────────────────────────────────────────────────────

const s = county.settings
export const MAP_DESCRIPTION =
  'Map of The Loxahatchee Club, inside Toney Penna Drive on the north and Maplewood Drive on the west. ' +
  'You enter from Toney Penna Drive near the northeast corner, with a pool and tennis courts just east of the entrance drive. ' +
  'The clubhouse is near the middle. The golf course winds around fingers of homes, with a long lake along the west side that separates the Locha Drive lots from the course. ' +
  'Echo Drive and Hawksbill Way run through the northern finger, Terrapin Trail through the middle, Birkdale Lane near the entrance, Sota Drive on the east between two arms of water, and Locha Drive around the west and south edge.'

export const SETTING_GUIDE: { title: string; look: string; verify: string }[] = [
  {
    title: 'Closer to the clubhouse',
    look: 'The clubhouse sits in the middle, at the end of the entrance drive. Compare addresses on the map, then drive or walk the route from the house.',
    verify: 'How you would actually get there, and how much arrival, event and service traffic passes the lot.',
  },
  {
    title: 'Lake frontage',
    look: `County mapping puts water against the edge of ${s.lakeOnly + s.both} of the ${county.homes} houses’ lots. Most of Locha, Sota, Micmac and Chinook adjoin a lake.`,
    verify: 'The width of the view from the rooms you use, the bank and any maintenance easement, and what the association allows at the water’s edge.',
  },
  {
    title: 'Golf course frontage',
    look: `${s.golfOnly + s.both} lots touch the club’s golf course parcel, many on Terrapin Trail, Echo Drive, Echo Lane and Hawksbill Way. That parcel also holds club buildings and practice areas.`,
    verify: 'Which hole, tee, green or facility the lot faces, from the patio itself.',
  },
  {
    title: 'Privacy and interior lots',
    look: `${s.neither} lots touch neither a mapped lake nor the golf parcel, including those on Micco Circle, Toteka Circle, Lanitee Circle and Caballo Lane. An interior lot can be the more private one.`,
    verify: 'Neighbouring windows, landscaping you would own, cart paths, and sight lines from the pool deck.',
  },
]

export const LOT_ORIENTATION: string[] = [
  'The way the back of the house faces decides where afternoon sun lands on the pool and patio. Visit late in the day.',
  'A lot beside a landing area gets more stray golf balls than one behind a tee. Look at the windows, screen enclosure and roof, and ask the seller about damage.',
  'A lot near a green or tee hears players and early maintenance. Stand there in the morning before deciding.',
  'In a walking-friendly layout, golfers and caddies on the path may be close. Check where the path runs relative to the lanai.',
]

// ── Membership ───────────────────────────────────────────────────────────

export const MEMBERSHIP_SETTLED: string[] = [
  'Membership is required for homeowners.',
  'The club takes membership inquiries directly; its website has a membership form and a membership office phone line.',
  'The club (Loxahatchee Club Inc) is registered as a 501(c)(7) social and recreational club.',
  'The community also has a homeowners association. County records show it owning common land inside the community.',
]

export const MEMBERSHIP_QUESTIONS: { topic: string; q: string }[] = [
  { topic: 'Type', q: 'Which membership types are open to the buyer of this home today, and is there a waiting list?' },
  { topic: 'Sponsorship', q: 'Is a sponsor or an invitation required? If so, how many sponsors, and what happens if the buyer knows no members?' },
  { topic: 'Approval', q: 'What are the application, interview and board steps, and how long do they take right now?' },
  { topic: 'Timing', q: 'Must approval come before closing? Can the contract be conditioned on it, and what happens to the deposit if the club declines?' },
  { topic: 'Seller rights', q: 'Does the seller hold a membership, refund, credit or bond tied to this home? Does any of it pass to the buyer, and does the club or association have any right over the sale?' },
  { topic: 'Leaving', q: 'On resignation or resale, is anything refunded, when, and are dues owed until the membership is reissued?' },
]

export const MEMBERSHIP_ANSWER =
  'Membership is required for homeowners. Before you sign, confirm the membership type, any sponsorship requirement and the approval steps in writing for the address you are buying.'

export const COSTS: { when: string; items: { name: string; how: string }[] }[] = [
  {
    when: 'Due at or around purchase',
    items: [
      { name: 'Club initiation or contribution', how: 'Amount, equity or non-equity terms, when it is due and whether any part is refundable.' },
      { name: 'Association entry charges', how: 'Any capital contribution, bond, application or transfer fee, and who pays it under the contract.' },
      { name: 'Prorations and open assessments', how: 'Dues paid ahead by the seller, and any approved or proposed club or association assessment.' },
      { name: 'Closing, lender and inspection costs', how: 'Include wind mitigation and four-point inspections for the insurance quote.' },
    ],
  },
  {
    when: 'Recurring',
    items: [
      { name: 'Club dues and assessments', how: 'Annual dues by membership type, capital assessments, minimums, locker, caddie and other use charges.' },
      { name: 'Homeowners association', how: 'Dues, what they cover (security, landscaping, cable or none of these), reserves and special assessments.' },
      { name: 'Property taxes', how: 'After a change of ownership, assessed value resets to just (market) value the next January 1, with limited exceptions. Estimate from your price, not the seller’s bill. Homestead filings are due March 1.' },
      { name: 'Insurance', how: 'Homeowners, windstorm and flood. Quote the specific house: roof age and elevation matter.' },
    ],
  },
]

export const BEFORE_OFFER: string[] = [
  'The membership office’s written answers for the address, including timing against closing.',
  'The current club fee schedule and the club documents that govern joining and leaving.',
  'The association declaration, budget, reserve information, estoppel certificate and meeting minutes.',
  'Rules on leasing, pets, construction, exterior changes and contractor hours.',
  'A FEMA flood lookup, insurance quotes, roof and permit history for the house.',
]

// ── Comparison ───────────────────────────────────────────────────────────

export const COMPARE: { name: string; href: string; golf: string; membership: string; differs: string }[] = [
  {
    name: 'The Bear’s Club',
    href: '/communities/bears-club',
    golf: '18-hole Jack Nicklaus course, 7,164 yards, on 369 acres; founded 1999 by Jack and Barbara Nicklaus.',
    membership: 'Required for homeowners. Types and terms are not stated on the public pages we read.',
    differs: 'A second Nicklaus address, in a later club. Compare the age of the homes, the setting and each club’s joining terms.',
  },
  {
    name: 'Admirals Cove',
    href: '/communities/admirals-cove',
    golf: '45 holes, with a member-owned equity club and a private marina.',
    membership: 'Required with ownership (confirmed by John Oliver of DO Homes Group, December 4, 2026). The club’s page we read does not set out the terms.',
    differs: 'The choice if you want a boat behind the house or more than one course. It is much larger, at 893 homes by its property owners association’s count, including condominiums.',
  },
  {
    name: 'Jupiter Country Club',
    href: '/communities/jupiter-country-club',
    golf: '18 holes, par 72, 7,257 yards, run by Invited.',
    membership: 'Required with ownership (confirmed by John Oliver of DO Homes Group, December 4, 2026). The club’s page lists Full Golf, Associate Golf and Social memberships, priced on inquiry.',
    differs: 'A club with published membership types and an operator, at 300 Marsala Court in Jupiter. Ask what the requirement means for the home you like.',
  },
]

// ── FAQs ─────────────────────────────────────────────────────────────────

export const FAQS: { q: string; a: string }[] = [
  {
    q: 'Is club membership required when I buy a home at The Loxahatchee Club?',
    a: 'Yes. Membership is required for homeowners. The club’s public site does not publish sponsorship rules, approval steps or timing, so ask for written answers for the specific address before you sign.',
  },
  {
    q: 'How much are the membership fees and dues?',
    a: 'The club does not publish them, and we do not print figures that we cannot date and source. Use “Request Current Membership Fees” and we will pursue the current schedule for the membership type you want.',
  },
  {
    q: 'What does the homeowners association cost?',
    a: 'It depends on the property and the year. Ask for the current budget and the estoppel certificate, and ask separately about any capital contribution, bond or special assessment due from a buyer.',
  },
  {
    q: 'Does every home have a golf or lake view?',
    a: 'No. County mapping shows many lots on a lake or against the golf course parcel, and some touching neither. Streets are often mixed, so check the address, then stand on the patio.',
  },
  {
    q: 'How do I arrange a showing?',
    a: 'Choose “Arrange a Private Showing” and send the address or the kind of home you want. Security is tight, so tours are scheduled in advance, and photos are not allowed on the club tour.',
  },
  {
    q: 'Is The Loxahatchee Club the same as the town of Loxahatchee?',
    a: 'No. The Loxahatchee Club is a gated golf community in Jupiter. Loxahatchee and Loxahatchee Groves are rural communities in western Palm Beach County.',
  },
]

export const NOT_VERIFIED: string[] = [
  'The membership types, whether a sponsor is required, approval steps and any waiting list.',
  'Every initiation fee, dues figure, assessment, bond and association fee.',
  'Any right of the club or association over a resale, and what happens to a seller’s membership.',
  'The Forbes article itself (it would not open for us), so no rank or rating from it is repeated. “Platinum Club” recognition is a separate claim and we found no source from an awarding body for it.',
  'The course opening year: Nicklaus Design says 1984, LINKS Magazine says 1985. Golf Digest’s award year is not given by either.',
  'Current dining venues, fitness and spa facilities, tennis court count, pickleball, and which building is the Activities Center.',
  'The current walking, cart and caddie rules.',
  'The club states 285 homes; county records on its plats show houses and vacant lots totalling one fewer.',
]
