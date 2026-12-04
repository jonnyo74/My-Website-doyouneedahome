// Copy, facts and sources for /communities/frenchmans-creek.
//
// RULES FOR THIS FILE (same as admiralsCove.ts; see docs/country-club-page-playbook.md)
//  * Every factual statement traces to an entry in SOURCES.
//  * Where sources disagree, both are shown (golf architects, bridge side of a
//    canal lot) or the figure is left out (clubhouse square footage: the club's
//    home page and the architect publish different numbers).
//  * No membership fee, dues or association fee appears here, and no sale
//    count, median, price band or appreciation claim. The only dollar figure is
//    the clubhouse PROJECT amount as announced in 2022, labelled that way.
//    Fee figures we hold for reference live in lib/clubFees as 'internal'.
//  * What the club's public material leaves open is written as a question for
//    the specific address, never as a fact. See NOT_VERIFIED.
//  * No in-body links to the club's site (it lists its own real estate office).
//    Sources are linked only in the Sources section.

import data from './frenchmansCreekData.generated.json' with { type: 'json' }

/** Dates of the last real review. Change one only when that material was actually re-checked. */
export const REVIEWED = {
  facts: 'December 4, 2026',
  factsIso: '2026-12-04',
}

export const COUNTS = data.counts

// ── Photography ──────────────────────────────────────────────────────────
// Stock, because no cleared photograph of the community is on file. It is a
// different golf course, so every use says so.
// See public/images/frenchmans-creek/SOURCES.md.

export const PHOTOS = {
  hero: {
    src: '/images/frenchmans-creek/golf-flag-pond-stock.jpg',
    width: 1600,
    height: 1000,
    alt: 'Stock photo of a red and white checkered golf flag on a green beside a pond under an overcast sky',
    caption: 'Stock photo of a golf course in Florida, not Frenchman’s Creek.',
    credit: 'Photo: Brandon Williams / Unsplash',
    creditUrl: 'https://unsplash.com/photos/a-red-and-white-checkered-flag-on-a-golf-course-WTdnXuF16vA',
  },
  og: {
    url: '/images/frenchmans-creek/golf-flag-pond-stock-og.jpg',
    width: 1200,
    height: 630,
    alt: 'Stock photo of a golf flag beside a pond, not Frenchman’s Creek',
  },
}

// ── Sources ──────────────────────────────────────────────────────────────

const CLUB = 'https://www.frenchmanscreek.com'

export const URLS = {
  clubHome: `${CLUB}/`,
  clubBeach: `${CLUB}/beach-club`,
  clubGolf: `${CLUB}/golf`,
  clubMembership: `${CLUB}/membership`,
  clubRealEstate: `${CLUB}/real-estate`,
  clubPoa: `${CLUB}/real-estate/property-owners-association`,
  clubInclusions: `${CLUB}/Images/Library/POAAmenitites.png`,
  clubHistory: `${CLUB}/about-us/featured-highlight-area`,
  clubEstoppel: `${CLUB}/membership/estoppel-certificate-request-instructions`,
  turfnet: 'https://turfnet.com/directory/jobs/assistant-golf-course-superintendent-46/',
  golfpassNorth: 'https://www.golfpass.com/travel-advisor/courses/2375-north-at-frenchmans-creek-beach-country-club',
  golfpassSouth: 'https://www.golfpass.com/travel-advisor/courses/2372-south-at-frenchmans-creek-beach-country-club',
  ryanGolf: 'https://ryangolf.com/projects/frenchmans-creek',
  golfWire: 'https://thegolfwire.com/nmp-golf-renovations-frenchmans-creek-beach/',
  architect: 'https://peacockandlewis.com/our-work/frenchmans-creek-beach-country-club/',
  golfInc: 'https://golfincmagazine.com/clubhouse-of-the-year-2026-the-new-heart-of-the-club/',
  announcement2022: 'https://www.newswire.com/news/frenchmans-creek-announces-build-of-new-74-million-clubhouse-project-21629638',
  parcels: 'https://gis.pbcgov.org/arcgis/rest/services/Parcels/PARCEL_INFO/MapServer/4',
  water: 'https://gis.pbcgov.org/arcgis/rest/services/ENG/WATER/MapServer/34',
  centerline: 'https://gis.pbcgov.org/arcgis/rest/services/ENG/CENTERLINE/MapServer/0',
  holeMap: 'https://18birdies.com/golf-courses/club/90c5da60-86ac-11e4-8c28-020000005b00/frenchmans-creek',
  aerial: 'https://gis.pbcgov.org/image/rest/services/Aerialphotgraphy_2026_WebMercator/ImageServer',
  bridgeInventory: 'https://geodata.bts.gov/datasets/national-bridge-inventory',
  coastPilot: 'https://nauticalcharts.noaa.gov/publications/coast-pilot/files/cp4/CPB4_C12_WEB.pdf',
  papa: 'https://www.pbcpao.gov/',
  fema: 'https://msc.fema.gov/portal/search',
}

// ── Quick facts ──────────────────────────────────────────────────────────

export interface Fact {
  label: string
  value: string
  source: string
}

export const QUICK_FACTS: Fact[] = [
  { label: 'Homes', value: 'City of Palm Beach Gardens, ZIP 33410. Club address 13495 Tournament Drive', source: 'Club; county parcel records' },
  { label: 'Beach Club', value: '400 Celestial Way, Juno Beach: a separate oceanfront property, not inside the residential gates', source: 'Club (Beach Club page); county parcel records' },
  { label: 'Size', value: `About 700 acres, planned for about 600 home sites. County records show ${COUNTS.homes} homes and ${COUNTS.vacant} vacant parcels in the community plats`, source: 'Club (history); county parcel records' },
  { label: 'Home types', value: 'Townhomes, villas, patio homes and custom estates, some on navigable water', source: 'Club (Real Estate page and services sheet)' },
  { label: 'Golf', value: 'Two 18-hole courses, North and South', source: 'Club (Golf page)' },
  { label: 'Membership', value: 'Mandatory for residents. An equity fee is paid when a home is purchased; the members own and operate the club', source: 'Club (Membership page)' },
  { label: 'Associations', value: 'The club says the community and amenities are organized under a single homeowner’s association', source: 'Club (Real Estate page)' },
  { label: 'History', value: 'Developed from 1977; the Juno Beach oceanfront property was acquired and the Beach Club built in 1986', source: 'Club (history page)' },
]

// ── Golf ─────────────────────────────────────────────────────────────────

export const GOLF_TABLE: { row: string; north: string; south: string }[] = [
  { row: 'Holes', north: '18, par 72', south: '18' },
  { row: 'How the club describes it', north: 'Designed by Jim Fazio, with more pine trees than palms, and creeks', south: 'A Robert Cupp showpiece: tree-lined, with strategic water' },
  { row: 'Original design (about 1973)', north: 'Gardner Dickinson, with Bob Cupp', south: 'Gardner Dickinson, with Bob Cupp' },
  { row: 'Later architect work', north: 'Totally reconstructed by Jim Fazio, completed 2004', south: 'Further work credited to Bob Cupp and Gus Grantham in 2001; the par-3 9th reworked by Fry/Straka in 2026' },
  { row: 'Fairways and roughs', north: 'SeaIsle 1 seashore paspalum', south: 'Celebration bermudagrass' },
  { row: 'Approaches', north: 'Platinum paspalum', south: 'Not stated separately' },
  { row: 'Greens', north: 'TifEagle', south: 'TifEagle' },
]

export const GOLF_NOTES: string[] = [
  'Turf as described in a golf maintenance job posting for the club dated December 1, 2026.',
  'The same posting says renovations to both courses are proposed for 2028 and 2029, subject to member approval. Ask where that vote stands before you buy: it can affect both play and assessments.',
  'The driving range and an expanded short-game area were rebuilt in 2026, along with the South Course 9th hole beside the new clubhouse (The Golf Wire, September 15, 2026).',
]

// ── Clubhouse and Beach Club ──────────────────────────────────────────────

export const CLUBHOUSE_POINTS: { title: string; body: string }[] = [
  { title: 'Completed February 2026', body: 'A two-level, British Regency-style main clubhouse by Peacock + Lewis, built by Proctor Construction, replacing the former building.' },
  { title: 'Golf Inc. first place', body: 'Golf Inc. magazine awarded it first place for New Clubhouse in its 2026 Clubhouse of the Year competition.' },
  { title: 'Dining and club life', body: 'The architect describes a 480-seat main dining room. The club lists 26 Har-Tru and stadium courts for tennis, pickleball and creek ball, two bocce courts, a 24/7 fitness center, a spa and salon, and a dog park.' },
  { title: 'The project amount', body: 'When members voted to proceed, the club announced the project in February 2022 at $74 million. That is the announced figure, not a final cost.' },
]

export const BEACH_POINTS: { title: string; body: string }[] = [
  { title: 'The setting', body: 'Oceanfront at 400 Celestial Way in Juno Beach. The club says a private section of the beach is reserved for members and their families.' },
  { title: 'Pools and dining', body: 'A heated outdoor pool, a children’s swimming area and a private restaurant serving seafood, local dishes and seaside drinks.' },
  { title: 'Beach service', body: 'A club services sheet dated September 7, 2023 lists the beach, pool, lockers, showers, towels, chairs, umbrellas, sunscreen, valet and Wi-Fi as included in annual dues.' },
  { title: 'Getting there and guests', body: 'It is a separate drive from home. The club mentions transportation, and its 2023 sheet lists airport and local transportation as an extra-fee association service. No current shuttle schedule or guest policy is published: ask us to confirm both.' },
]

// ── Map, home types and lots ──────────────────────────────────────────────

export const MAP_DESCRIPTION = `Frenchman’s Creek sits in Palm Beach Gardens on the south side of Donald Ross Road, east of Alternate A1A. The golf courses and their lakes fill the western part, with the main clubhouse near the middle, reached by Tournament Drive from Donald Ross Road. The North Course lies generally north of the clubhouse and the South Course generally south of it. Townhomes sit by Parc Drive near the entrance. The canal homes are in the northeast, around Le Bateau, Rhone, Marseilles, Calais and La Porte drives. Prosperity Farms Road crosses the canal on a fixed bridge between most of those homes and the Intracoastal Waterway; La Porte Drive lies on the Intracoastal side. The Beach Club is not on this map: it is about ${COUNTS.beachMiles} miles east in a straight line, on the ocean in Juno Beach.`

export const HOME_TYPES: { type: string; known: string; care: string; check: string }[] = [
  {
    type: 'Townhomes',
    known: `The county classifies ${COUNTS.townhomes} parcels as townhouses, in the plats around Parc Drive near the Donald Ross Road entrance.`,
    care: 'The 2023 services sheet puts exterior painting (every six years, trim every three), yard landscaping, fencing, irrigation, and driveway and gutter pressure cleaning in the association fee.',
    check: 'Shared walls, garage and guest parking, and how close Donald Ross Road is.',
  },
  {
    type: 'Villas',
    known: 'A club home type. County records list these as single-family homes, so confirm which type an address is billed as.',
    care: 'The same exterior and yard care as townhomes, per the 2023 sheet.',
    check: 'Side-yard width, the fee class on the estoppel, and what exterior changes need approval.',
  },
  {
    type: 'Patio homes',
    known: 'A club home type, also recorded by the county as single-family.',
    care: 'The same exterior and yard care as townhomes, per the 2023 sheet.',
    check: 'Distance to the neighbors’ windows and pool, and the next scheduled repaint.',
  },
  {
    type: 'Custom estates',
    known: 'Larger individually built homes, including many of the canal homes.',
    care: 'Not in the exterior-care group on the 2023 sheet: plan to carry painting, landscaping and exterior upkeep yourself.',
    check: 'Roof, windows, pool, and on the water the seawall and dock.',
  },
]

export const LOT_CHECKS: { item: string; look: string }[] = [
  { item: 'Lot privacy', look: 'Stand on the patio and at the pool. Note which windows, docks, fairways and neighboring lanais look back at you, and what planting belongs to you.' },
  { item: 'Cart paths', look: 'Find the nearest path, tee and green. Visit during play, and ask about early mowing on that hole.' },
  { item: 'Clubhouse access', look: 'Drive the route from the driveway to the clubhouse, and ask whether your own golf cart is permitted on it.' },
  { item: 'Golf frontage', look: 'Which course and hole, where mis-hit balls land, and whether the 2028–2029 renovation proposal touches it.' },
  { item: 'Lake frontage', look: 'A lake lot is not boating water. Ask who maintains the bank and what may be planted or built beside it.' },
  { item: 'Navigable-water frontage', look: 'Canal frontage is only the start. Check dock rights, seawall, depth and the whole route out, as below.' },
]

export const DOCK_CHECKS: { item: string; why: string }[] = [
  { item: 'Dock rights', why: 'Confirm from the survey, deed, plat and association rules what you may build or keep at this address, and whether an existing dock and lift were permitted.' },
  { item: 'Fixed bridge', why: 'For most canal homes the way out passes under Prosperity Farms Road. The national bridge inventory records that span (structure 934135, built 1981) with no navigation clearance. Have a marine contractor measure clearance at high water.' },
  { item: 'Seawall', why: 'Get its age, material, permits and an inspection. Ask whether the owner or the association pays to repair or replace it.' },
  { item: 'Depth', why: 'Sound the water at the dock and along the canal at low tide. No public record we found guarantees a depth.' },
  { item: 'Boat size', why: 'Match length, beam, draft and height to the lot’s frontage, setbacks, the canal width and the turn out.' },
  { item: 'Route to the Intracoastal', why: 'Once in the Intracoastal, north toward Jupiter Inlet passes the Donald Ross Road drawbridge (35 feet closed). South toward Lake Worth Inlet passes the PGA Boulevard (24 feet) and US 1 Parker (25 feet) drawbridges.' },
]

// ── Privacy ───────────────────────────────────────────────────────────────

export const SECURITY: string[] = [
  '24-hour gate security with a full-time paramedic',
  'Perimeter fencing and a waterway patrol',
  'Alarm monitoring and vendor screening',
  'Package receipt and notary service',
  'Hurricane preparation and cleanup service',
  'Upkeep reserves for roads, drainage, lakes and waterways',
]

export const SHOWING_PRIVACY: string[] = [
  'Is the rear of the home on golf, lake, canal or another yard?',
  'Can boats, golfers or the cart path see into the pool area?',
  'Is the lot against Donald Ross Road, Alternate A1A or Prosperity Farms Road, and what do you hear?',
  'How is a guest, contractor or delivery cleared at the gate?',
  'What may you add for screening: hedge height, fencing, lighting?',
]

// ── Membership and costs ─────────────────────────────────────────────────

export const COSTS: { group: string; items: { name: string; how: string }[] }[] = [
  {
    group: 'Due when you buy',
    items: [
      { name: 'Club equity fee', how: 'Paid when a home is purchased. The club says it includes a contribution to the Capital Reserve Fund.' },
      { name: 'Other capital charges', how: 'Ask whether the association or club collects a separate capital contribution at closing.' },
      { name: 'Prorations and transfer charges', how: 'Dues, fees and any balances, as the estoppel certificate states them.' },
    ],
  },
  {
    group: 'Recurring',
    items: [
      { name: 'Club dues', how: 'Billed annually and set by the annual operating budget.' },
      { name: 'POA maintenance fees', how: 'Also set by the annual budget, and different by home type: townhomes, villas and patio homes carry exterior and yard care that custom estates do not.' },
      { name: 'Capital assessments and minimums', how: 'Ask for every current capital charge, any food and beverage minimum and any waterfront charge, with end dates.' },
    ],
  },
  {
    group: 'The house itself',
    items: [
      { name: 'Taxes', how: 'Estimate on your purchase price, not the seller’s bill.' },
      { name: 'Insurance', how: 'Quote the address for wind and flood before your inspection period ends.' },
      { name: 'Upkeep', how: 'Roof, pool, and on the water the seawall, dock and lift.' },
    ],
  },
]

export const ADDRESS_QUESTIONS: string[] = [
  'What is the equity fee for a contract signed today, and is any part of it returned when you sell? On what terms?',
  'Is there a clubhouse capital charge still running on this home? What is the balance and end date, and does the seller pay it off at closing or do you take it over?',
  'What are this year’s club dues, capital charges and minimums, and the next approved increase?',
  'Which POA fee class is this address, what is the fee this year, and is there a special assessment?',
  'If members approve the proposed course renovations, how would they be paid for?',
  'What is the approval process for membership, how long does it take, and what happens to your deposit if you are not approved?',
  'May a tenant, adult children or house guests use the golf, the clubhouse and the Beach Club?',
]

export const MEMBERSHIP_SETTLED: string[] = [
  'Club membership is mandatory for community residents.',
  'Members pay an equity fee when a home is purchased, which includes a Capital Reserve Fund contribution.',
  'Members are billed annual club dues and POA maintenance fees set by the annual budget.',
  'The club is owned and operated by its equity members.',
]

/** The services sheet is the one dated club document we found. */
export const INCLUDED_IN_DUES: { area: string; items: string }[] = [
  { area: 'Golf', items: 'Green, cart, trail and range fees, practice balls, group clinics, handicap service, club fitting' },
  { area: 'Racquets', items: 'Court play, group clinics and guest fees' },
  { area: 'Fitness and spa', items: 'Fitness center, sauna and steam, pools' },
  { area: 'Beach Club', items: 'Beach, pool, lockers, showers, towels, chairs, umbrellas, sunscreen, valet, Wi-Fi' },
]

// ── Compare ───────────────────────────────────────────────────────────────

export const COMPARE: { name: string; href: string; where: string; golf: string; water: string; membership: string; note: string }[] = [
  { name: 'Admirals Cove', href: '/communities/admirals-cove', where: 'Jupiter', golf: '45 holes', water: 'Canals and a club marina; the run to Jupiter Inlet passes two drawbridges', membership: 'Member-owned equity club; whether every property requires it is not stated on its public pages', note: 'Look here first if the boat leads the decision.' },
  { name: 'BallenIsles', href: '/communities/ballen-isles', where: 'Palm Beach Gardens', golf: '54 holes on three courses', water: 'Lake settings; boating is not part of our guide', membership: 'Mandatory equity membership, in four categories', note: 'Look here if you want a choice of membership categories.' },
  { name: 'Mirasol', href: '/communities/mirasol', where: 'Palm Beach Gardens', golf: 'Two 18-hole courses, by Tom Fazio and Arthur Hills', water: 'Lake and preserve settings; boating is not part of our guide', membership: 'Mandatory; Golf, Sports or Social, tied to the home', note: 'Look here if you want a smaller commitment than full golf, on a home that carries it.' },
  { name: 'Old Palm', href: '/communities/old-palm', where: 'Palm Beach Gardens', golf: 'Raymond Floyd 18, a bye hole and a new nine-hole par 3', water: 'Lake settings; boating is not part of our guide', membership: 'Member-owned equity club; whether it is required depends on the property', note: 'Look here if you want an estate setting built around one course.' },
]

// ── FAQs ──────────────────────────────────────────────────────────────────

export const FAQS: { q: string; a: string }[] = [
  { q: 'Is club membership mandatory at Frenchman’s Creek?', a: 'Yes. The club says country club membership is mandatory for community residents, with an equity fee paid when a home is purchased, then annual club dues and POA maintenance fees.' },
  { q: 'Where is the Beach Club?', a: 'At 400 Celestial Way in Juno Beach, on the ocean. The homes and golf are in Palm Beach Gardens, so the beach is a separate trip.' },
  { q: 'What does membership cost today?', a: 'The club does not publish a fee schedule. Ask us and we will request the current one, and the figures for the address you are considering.' },
  { q: 'How are the two golf courses different?', a: 'The North was reconstructed by Jim Fazio in 2004 and is grassed in seashore paspalum on fairways and roughs. The South, which the club credits to Robert Cupp, uses Celebration bermudagrass. Both have TifEagle greens.' },
  { q: 'Can I keep a boat behind the house?', a: 'Only some homes have navigable water, and most of those reach the Intracoastal under a road bridge. Confirm dock rights, seawall, depth and bridge clearance for the exact address.' },
  { q: 'Is Frenchman’s Creek the same as Frenchman’s Reserve or Frenchman’s Harbor?', a: 'No. They are separate communities nearby. The listings and sales on this page are limited to Frenchman’s Creek.' },
  { q: 'Is there a staffed gate?', a: 'The club’s 2023 services sheet lists 24-hour gate security with a full-time paramedic, perimeter fencing, a waterway patrol and alarm monitoring in the association fee.' },
  { q: 'How do showings work?', a: 'Send us the addresses and the days that suit you. We arrange the appointments and gate entry, and can put your membership and fee questions to the club first.' },
]

// ── Sources ───────────────────────────────────────────────────────────────

export const SOURCES: { group: string; items: { label: string; url: string; used: string }[] }[] = [
  {
    group: 'The club',
    items: [
      { label: 'Frenchman’s Creek Beach & Country Club: home page', url: URLS.clubHome, used: 'Courts, fitness, spa, dog park and amenities' },
      { label: 'Frenchman’s Creek: Beach Club', url: URLS.clubBeach, used: 'The private beach section, pools, restaurant, waterfront homes' },
      { label: 'Frenchman’s Creek: Golf', url: URLS.clubGolf, used: 'The two courses as the club describes them' },
      { label: 'Frenchman’s Creek: Membership', url: URLS.clubMembership, used: 'Mandatory membership, equity fee, dues and POA fees, member ownership' },
      { label: 'Frenchman’s Creek: Real Estate', url: URLS.clubRealEstate, used: 'Home types, single association, homeowner concierge services' },
      { label: 'Frenchman’s Creek: Homeowner Services and Security', url: URLS.clubPoa, used: 'The page that shows the services sheet' },
      { label: 'Club services sheet, “Updated 09/07/23” (published as an image on the page above)', url: URLS.clubInclusions, used: 'What dues and association fees include, security, care by home type. It predates the new clubhouse' },
      { label: 'Frenchman’s Creek: community history', url: URLS.clubHistory, used: 'Acreage, home-site plan, 1977 development, 1986 Beach Club' },
      { label: 'Frenchman’s Creek: estoppel certificate requests', url: URLS.clubEstoppel, used: 'How balances are confirmed for a sale' },
    ],
  },
  {
    group: 'Golf and clubhouse',
    items: [
      { label: 'TurfNet: Assistant Golf Course Superintendent posting, December 1, 2026', url: URLS.turfnet, used: 'Turf on each course, recent improvements, proposed 2028–2029 renovations' },
      { label: 'GolfPass: North course record', url: URLS.golfpassNorth, used: 'Year built and architect credits' },
      { label: 'GolfPass: South course record', url: URLS.golfpassSouth, used: 'Year built and architect credits' },
      { label: '18Birdies: course map for Frenchman’s Creek', url: URLS.holeMap, used: 'Approximate position of the North and South courses on our map' },
      { label: 'Ryan Golf: completed project, Frenchman’s Creek North (2004)', url: URLS.ryanGolf, used: 'Jim Fazio’s 2004 reconstruction' },
      { label: 'The Golf Wire: NMP Golf renovations, September 15, 2026', url: URLS.golfWire, used: 'Fry/Straka work on the South 9th and the practice areas' },
      { label: 'Peacock + Lewis: Frenchman’s Creek project page', url: URLS.architect, used: 'February 2026 completion, design, dining room' },
      { label: 'Golf Inc.: Clubhouse of the Year 2026', url: URLS.golfInc, used: 'First place, New Clubhouse' },
      { label: 'Club announcement, February 22, 2022 (Newswire)', url: URLS.announcement2022, used: 'The $74 million project amount as announced' },
    ],
  },
  {
    group: 'Government and public records',
    items: [
      { label: 'Palm Beach County GIS: parcels', url: URLS.parcels, used: 'Community plats, streets, home counts and the map' },
      { label: 'Palm Beach County GIS: water bodies', url: URLS.water, used: 'Lakes and canals on the map' },
      { label: 'Palm Beach County GIS: road centerlines', url: URLS.centerline, used: 'Roads and street labels' },
      { label: 'Palm Beach County 2026 aerial imagery', url: URLS.aerial, used: 'Checking the clubhouse position and where the canals pass Prosperity Farms Road' },
      { label: 'National Bridge Inventory', url: URLS.bridgeInventory, used: 'Prosperity Farms Road bridge over the canal, structure 934135' },
      { label: 'NOAA Coast Pilot 4, chapter 12 (November 29, 2026)', url: URLS.coastPilot, used: 'Intracoastal drawbridge clearances' },
      { label: 'Palm Beach County Property Appraiser', url: URLS.papa, used: 'Parcel and tax records' },
      { label: 'FEMA Flood Map Service Center', url: URLS.fema, used: 'Address-level flood zone lookup' },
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
  'The current equity fee, club dues, capital charges, minimums and POA fees. The club publishes no schedule, so none is printed here.',
  'Whether any part of the equity fee is returned at resale.',
  'Who carries any unpaid clubhouse capital charge when a home sells.',
  'Beach Club transportation times and guest rules.',
  'Which streets or addresses are billed as villas and which as patio homes.',
  'An official routing plan for the two courses. The map’s North and South labels follow third-party hole coordinates, and the golf land is drawn together.',
  'Dock rights, seawall responsibility, canal depth and the clearance under Prosperity Farms Road for any particular home.',
  'Original design credits come from a golf database and differ from the club’s one-name descriptions.',
]
