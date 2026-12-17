// Royal Palm Yacht & Country Club, City of Boca Raton. Facts checked
// 2026-12-12; the record of every source is docs/batch-2/royal-palm-research.md.
// The subdivision, the Royal Palm Improvement Association and the private club
// are three different things: keep them apart. Not the Village of Royal Palm
// Beach, and not Royal Palm Polo, Royal Palm Place or other "Royal Palm" plats,
// so never widen the scope to the word "Royal Palm" alone.
//
// LISTING SCOPE (verified 2026-12-12): the community field plus the spellings of
// the one county plat, ROYAL PALM YACHT & COUNTRY CLUB SUB. 27 active and 85
// recent sold listings matched to county parcels were all returned, and no
// returned home was outside the plat.

import type { AbacoaScope, ScopeLocation } from '../abacoaScopes.ts'
import { ROYAL_PALM_BOUNDARY } from './royalPalmGeometry.ts'
import { guideSearchUrl } from './search.ts'
import type { LocalGuide } from './types.ts'

const at = (key: 'community' | 'subdivision', name: string): ScopeLocation => ({ [key]: name, city: 'Boca Raton', state: 'FL' })

export const ROYAL_PALM_LOCATIONS: ScopeLocation[] = [
  at('community', 'Royal Palm Yacht & Country Club'),
  ...[
    'Royal Palm Yacht & Country Club', 'Royal Palm Yacht & Country Club Sub',
    'Royal Palm Yacht & Countr', 'Royal Palm Yacht & Country Cluyb',
  ].map((n) => at('subdivision', n)),
]

export const ROYAL_PALM_SCOPE: AbacoaScope = {
  slug: 'royal-palm-yacht-cc',
  name: 'Royal Palm Yacht & Country Club',
  kind: 'hub',
  status: 'verified',
  cities: ['BOCA RATON'],
  area: 'Boca Raton',
  prefixes: ['ROYAL PALM YACHT'],
  locations: ROYAL_PALM_LOCATIONS,
  evidence: ['2026-12-12: all 27 active and 85 recent sold listings matched to county parcels were returned, and no returned home was outside the subdivision.'],
}

export const ROYAL_PALM: LocalGuide = {
  slug: 'royal-palm-yacht-cc',
  factsBelowListings: true,
  name: 'Royal Palm Yacht & Country Club',
  club: true,
  citySlug: 'boca-raton',
  cityName: 'Boca Raton',
  locality: 'Boca Raton',
  postalCode: '33432',
  eyebrow: 'Waterfront and golf community · City of Boca Raton',
  h1: 'Royal Palm Yacht & Country Club Homes for Sale',
  intro:
    'Royal Palm Yacht & Country Club is a limited-access neighborhood of single-family homes beside The Boca Raton resort, with staffed entry gates and the association’s own security patrol, with lots on the Intracoastal Waterway, on interior canals, on the golf course and on interior streets. The private club of the same name is by invitation, and buying a home does not make you a member.',
  meta: {
    title: 'Royal Palm Yacht & Country Club Homes for Sale, Boca Raton',
    description:
      'Royal Palm Boca Raton homes for sale: live listings and recent sales, waterfront and golf lots, the invitation-only club, association approval and boating checks.',
  },
  dateModified: '2026-12-12',
  reviewedLabel: 'December 2026',
  hero: {
    src: '/images/royal-palm-yacht-cc/florida-canal-neighborhood-aerial.webp',
    width: 2048,
    height: 1152,
    alt: 'Aerial view of Florida canal homes with private docks, a stock photo that is not Royal Palm',
    caption: 'Stock photo for illustration. This is not Royal Palm or Boca Raton.',
    credit: 'Photo by Matt Paul on Unsplash',
  },
  quickFacts: [
    { label: 'Homes', value: 'About 680 single-family homes' },
    { label: 'Water', value: 'Intracoastal and interior canal lots, plus golf and interior lots' },
    { label: 'Club', value: 'By invitation; not included with a home' },
    { label: 'Association', value: 'Royal Palm Improvement Association, since 1959' },
  ],
  listings: {
    scope: ROYAL_PALM_SCOPE,
    noun: 'homes',
    areaNote: 'These are homes listed in Royal Palm Yacht & Country Club in Boca Raton. Royal Palm Polo, Royal Palm Place and Royal Palm Beach are different places, so you will not see them here.',
    intro: 'Homes currently listed inside Royal Palm, newest first. Vacant homesites are not in this list; use the vacant-homesite search below. Water and golf position vary lot by lot, so check each address. There is no minimum price on this search.',
  },
  searches: [
    { label: 'All Royal Palm homes for sale', href: guideSearchUrl('Boca Raton', ROYAL_PALM_LOCATIONS, {}) },
    { label: 'Single-family homes', href: guideSearchUrl('Boca Raton', ROYAL_PALM_LOCATIONS, { propertyTypes: ['house'] }) },
    { label: 'Vacant homesites', href: guideSearchUrl('Boca Raton', ROYAL_PALM_LOCATIONS, { propertyTypes: ['land'] }) },
  ],
  sold: {
    id: 'royal-palm-yacht-cc',
    name: 'Royal Palm Yacht & Country Club',
    locations: ROYAL_PALM_LOCATIONS,
    propertyTypes: [],
    fullSearchUrl: guideSearchUrl('Boca Raton', ROYAL_PALM_LOCATIONS, { sold: true }),
  },
  soldNoun: 'homes',
  soldNote: 'Intracoastal, canal, golf and interior lots sell in very different ranges, and a recent sale may be priced for the land. Vacant-lot sales are not in this list. Compare like with like.',
  sections: [
    {
      id: 'positions',
      nav: 'Water & golf',
      eyebrow: 'Choose the lot first',
      title: 'Intracoastal, canal, golf and interior homes',
      paragraphs: ['Position matters as much as the house here. There are far more interior-canal lots than direct Intracoastal lots, and many lots touch neither water nor golf.'],
      points: [
        { title: 'Intracoastal', text: 'Lots along the east side, including parts of Royal Palm Way, East Alexander Palm Road and East Maya Palm Drive. Wide water views, with boat traffic and wake.' },
        { title: 'Interior canals', text: 'Lots on the Buccaneer Palm, Butterfly Palm, Fishtail Palm and neighboring canals. Boating use depends on the dock, depth and bridges at that address.' },
        { title: 'Golf course', text: 'Lots along the club’s course, including parts of Thatch Palm, Sabal Palm, Fan Palm and Royal Palm Way. A golf view does not include golf privileges.' },
        { title: 'Interior', text: 'Streets such as the Silver Palm, Queen Palm and Princess Palm roads, away from water and golf, often the lower-priced way into the neighborhood.' },
      ],
    },
    {
      id: 'homes',
      nav: 'Homes',
      eyebrow: 'What is here',
      title: 'Original, renovated and new homes',
      paragraphs: [
        'The first homes date from 1960. Many of the early one-story Bermuda-style cottages were later replaced by two-story homes. Today you will find original houses, renovated houses, contemporary and traditional custom estates, and new construction, sometimes on the same street.',
        'The association reviews plans before anything is built, and approval also covers exterior color, major landscaping, walls, seawalls and boathouses. Single-family homes are limited to two stories under the neighborhood’s deed restrictions, and City of Boca Raton zoning applies too.',
      ],
      points: [
        { title: 'Buying land', text: 'On an older home, price the lot and the cost to renovate or rebuild separately.' },
        { title: 'New construction', text: 'Ask for the permit record, elevation certificate, warranty and who built it.' },
      ],
      links: [{ label: 'Association architectural services', href: 'https://rpia.net/services/architectural-services/' }],
    },
    {
      id: 'club',
      nav: 'Club',
      eyebrow: 'The private club',
      title: 'Golf, marina and clubhouses',
      points: [
        { title: 'Golf', text: '18 holes. Robert Trent Jones, Sr. designed the 1960 course; Joe Lee redesigned it in the late 1980s, Jack Nicklaus in 2002 and 2014, and it had a full renovation in 2024.' },
        { title: 'Marina', text: 'The club lists more than 60 slips for yachts up to 130 feet, with a full-time dockmaster. Ask the club who can get a slip and whether there is a waiting list.' },
        { title: 'Clubhouses', text: 'A Yacht Club of nearly 50,000 square feet and a separate Country Club, with five dining outlets.' },
        { title: 'Racquets and wellness', text: 'Tennis, pickleball, bocce and croquet, a wellness center, spa and pool.' },
      ],
      links: [
        { label: 'Royal Palm Yacht & Country Club', href: 'https://www.rpycc.org/' },
        { label: 'Club marina', href: 'https://www.rpycc.org/marina' },
      ],
    },
    {
      id: 'membership',
      nav: 'Membership',
      eyebrow: 'By invitation',
      title: 'A home here is not a club membership',
      paragraphs: [
        'The club says membership is by invitation and that there is no residency requirement. Owning in Royal Palm does not convey membership, golf, or a marina slip, and members need not live in the neighborhood.',
      ],
      points: [
        { title: 'Three separate things', text: 'The subdivision is the land you buy. The Improvement Association governs it and you apply to it as a buyer. The club is a private organization with its own admission.' },
        { title: 'Categories', text: 'The club’s inquiry form asks whether you are interested in golf or social membership. Ask the club about categories, fees and privileges.' },
        { title: 'Slips', text: 'A club slip is a club matter. A private dock at your home is a property and permit matter.' },
        { title: 'Ask for in writing', text: 'Current categories, sponsorship steps, initiation or contribution, dues, assessments, minimums and slip waiting lists.' },
      ],
      membershipCta: true,
      links: [
        { label: 'Club membership inquiry', href: 'https://www.rpycc.org/home-page/forms/membership-inquiry' },
        { label: 'Compare Palm Beach County country clubs', href: '/palm-beach-county-country-clubs' },
      ],
    },
    {
      id: 'association',
      nav: 'Association',
      eyebrow: 'Buyer approval and rules',
      title: 'The Royal Palm Improvement Association',
      paragraphs: [
        'The association is a not-for-profit formed in 1959, separate from the club. It provides security and architectural review and is funded by assessments on each property. Its current applications and its published rules matter to your timeline. The by-laws were revised in 2005, so check for later amendments too.',
      ],
      points: [
        { title: 'Apply before you close', text: 'Buyers and tenants apply with the signed contract, and residents attend a mandatory orientation. Until that is done, the association will not approve a lease or issue the estoppel, the statement of what is owed that you need to close. Ask how long it takes before you set a closing date.' },
        { title: 'Right of first refusal', text: 'The deed restrictions include one with a 15-day window, and the current application still mentions it. Ask who holds it and how it is applied today.' },
        { title: 'Leasing', text: 'One lease term per year, at least six months.' },
        { title: 'Docks and seawalls', text: 'Seawalls, docks, slips and mooring posts need association approval, in addition to permits.' },
        { title: 'Signs and vehicles', text: 'No For Sale or For Rent signs, and no routine driveway parking of boats or trailers.' },
        { title: 'Get current documents', text: 'Ask for the declaration, all amendments, by-laws, budget and assessment notices.' },
      ],
      links: [
        { label: 'Royal Palm Improvement Association', href: 'https://rpia.net/' },
        { label: 'Declaration and by-laws', href: 'https://rpia.net/wp-content/uploads/2022/08/RPIA-Declaration-of-Restrictions-and-ByLaws.pdf' },
      ],
    },
    {
      id: 'boating',
      nav: 'Boating',
      eyebrow: 'Due diligence',
      title: 'Check the water at the address, not the neighborhood',
      paragraphs: [
        'Waterfront does not mean every boat fits. Date Palm Road crosses the Buccaneer, Butterfly and Fishtail canals on fixed bridges, so the route from a given dock matters. There are no official canal depths to go by.',
        'From the Intracoastal, each route to the ocean passes two drawbridges. North: East Camino Real (9 feet closed), then the A1A bridge at Boca Raton Inlet (23 feet closed). South: Hillsboro Boulevard (21 feet closed), then the A1A bridge at Hillsboro Inlet (13 feet closed), where NOAA also lists a 64-foot power cable. Clearances are NOAA figures above mean high water and change with the tide. NOAA’s Coast Pilot warns about shoaling at Boca Raton Inlet. Have a marine professional confirm the route for your boat.',
      ],
      points: [
        { title: 'Your boat', text: 'Write down length, beam, draft and air draft with the tower or antennas up, then test them against the route.' },
        { title: 'Dock and canal', text: 'Measure depth at low tide, canal width at the lot, dock length and any neighbor’s lift or boat.' },
        { title: 'Seawall', text: 'Get a seawall inspection and ask about cap elevation, repairs and city requirements.' },
        { title: 'Rights and permits', text: 'Confirm dockage rights, lift permits and what the city and association would approve.' },
        { title: 'Flood and insurance', text: 'On the FEMA flood maps that took effect in December 2024, most of the land is in zone X, but many lots have some higher-risk AE zone on them. Check where the house sits, and get an elevation certificate and insurance quotes for the address.' },
        { title: 'Marine survey', text: 'Have a captain or marine surveyor confirm the route before the inspection period ends.' },
      ],
      links: [
        { label: 'NOAA Coast Pilot 4', href: 'https://nauticalcharts.noaa.gov/publications/coast-pilot/' },
        { label: 'FEMA flood map lookup', href: 'https://msc.fema.gov/portal/search' },
      ],
    },
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'Background',
      title: 'From resort land to Royal Palm',
      paragraphs: [
        'Addison Mizner’s company built the Boca Raton hotel that opened in 1926. Arthur Vining Davis bought the resort and more than 1,000 nearby acres in 1956, and his Arvida company developed Royal Palm on land that had served the resort, including polo grounds. The deed restrictions are dated May 1959, and the first home was finished in January 1960.',
        'Sam Snead was the club’s first golf professional. The neighborhood takes its name from the royal palms along Camino Real. Mizner shaped the city’s early style; there is no record that he designed any home in Royal Palm.',
      ],
    },
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'Community map',
      title: 'Where Royal Palm sits',
      paragraphs: ['South of The Boca Raton resort and Camino Real, between Federal Highway and the Intracoastal, with the Hillsboro Canal to the south.'],
      map: true,
    },
    {
      id: 'due-diligence',
      nav: 'Buying',
      eyebrow: 'Before you buy',
      title: 'What to check on the home itself',
      points: [
        { title: 'Age and permits', text: 'Confirm year built, additions and open permits with the City of Boca Raton.' },
        { title: 'Roof and openings', text: 'Roof age and impact glazing drive insurance. Order a wind-mitigation report.' },
        { title: 'Elevation', text: 'Compare the finished floor with current flood rules before you plan a large renovation.' },
        { title: 'Lot lines', text: 'Get a survey that shows the seawall, dock and any encroachment.' },
        { title: 'Sun and shade', text: 'Pool and terrace exposure depend on which way the lot faces the water or fairway.' },
      ],
      links: [
        { label: 'Check sun and shade for an address', href: '/sun-shade?address=Royal+Palm+Yacht+%26+Country+Club%2C+Boca+Raton&lat=26.3330&lng=-80.0860' },
      ],
    },
    {
      id: 'compare',
      nav: 'Compare',
      eyebrow: 'Also consider',
      title: 'Royal Palm and the other Boca Raton clubs',
      paragraphs: [
        'Royal Palm is the choice here for buyers who want to be near the water and downtown, with club membership kept separate from the purchase. Broken Sound, Boca West and Woodfield sit inland and require membership with a home.',
      ],
      links: [
        { label: 'Broken Sound homes for sale', href: '/communities/broken-sound' },
        { label: 'Boca West homes for sale', href: '/communities/boca-west' },
        { label: 'Woodfield Country Club homes for sale', href: '/communities/woodfield-country-club' },
      ],
    },
  ],
  sell: {
    title: 'Selling in Royal Palm',
    paragraphs: ['A Royal Palm price rests on land, water and house, in that order for many buyers. Online estimates see little of the first two.'],
    points: [
      { title: 'Lot and water', text: 'Frontage, orientation, view width and whether the lot faces the Intracoastal, a canal or golf.' },
      { title: 'Boating facts', text: 'Dock and lift permits, seawall age and report, measured depth and the route out.' },
      { title: 'The house', text: 'Year built or renovated, permits, roof, openings, elevation and finish level.' },
      { title: 'Land or home', text: 'Decide whether your buyer is a resident or a builder and present the property for that buyer.' },
      { title: 'Approval timeline', text: 'Set the contract dates around association approval and the right of first refusal.' },
      { title: 'Comparable sales', text: 'Compare sales with the same water position, lot size and condition.' },
    ],
  },
  related: [
    { label: 'Boca Raton homes and neighborhoods', href: '/communities/boca-raton' },
    { label: 'Palm Beach County country clubs', href: '/palm-beach-county-country-clubs' },
    { label: 'Palm Beach County market report', href: '/palm-beach-county-market-report' },
  ],
  reading: [
    { label: 'Best neighborhoods in Boca Raton', href: '/blog/best-neighborhoods-in-boca-raton-florida' },
    { label: 'Palm Beach County and Treasure Coast relocation guide', href: '/palm-beach-county-treasure-coast-relocation-guide' },
  ],
  faqs: [
    { q: 'Does buying a home in Royal Palm include club membership?', a: 'No. The club is private and membership is by invitation. A home purchase does not convey membership or a marina slip.' },
    { q: 'Do I need approval to buy a home here?', a: 'The Royal Palm Improvement Association’s published restrictions require buyers and tenants to apply before closing or leasing. Ask for the current process and timing.' },
    { q: 'Is every home on the water?', a: 'No. There are Intracoastal lots, canal lots, golf lots and interior lots. Check the specific address.' },
    { q: 'Can I keep a large boat behind my home?', a: 'It depends on the lot, the dock, the water depth and the bridges on the route. Have a marine professional confirm it for your boat.' },
    { q: 'Is this the same as Royal Palm Beach?', a: 'No. Royal Palm Beach is a separate village in western Palm Beach County.' },
  ],
  sources: [
    { label: 'Royal Palm Yacht & Country Club', url: 'https://www.rpycc.org/' },
    { label: 'Club history', url: 'https://www.rpycc.org/since-1959/history' },
    { label: 'Royal Palm Improvement Association: history', url: 'https://rpia.net/community-info/history-of-royal-palm/' },
    { label: 'Association declaration of restrictions and by-laws', url: 'https://rpia.net/wp-content/uploads/2022/08/RPIA-Declaration-of-Restrictions-and-ByLaws.pdf' },
    { label: 'Boca Raton Historical Society, The Spanish River Papers', url: 'https://bocahistory.org/wp-content/uploads/2026/05/052-Vol.-XXVII-October-2025.pdf' },
    { label: 'Nicklaus Design: Royal Palm', url: 'https://nicklausdesign.com/course/royalpalm/' },
    { label: 'NOAA Coast Pilot 4, chapter 10', url: 'https://nauticalcharts.noaa.gov/publications/coast-pilot/files/cp4/CPB4_C10_WEB.pdf' },
    { label: 'NOAA Coast Pilot 4, chapter 12', url: 'https://nauticalcharts.noaa.gov/publications/coast-pilot/files/cp4/CPB4_C12_WEB.pdf' },
    { label: 'FEMA National Flood Hazard Layer', url: 'https://msc.fema.gov/portal/search' },
    { label: 'Palm Beach County property and parcel records', url: 'https://www.pbcpao.gov/' },
  ],
  disclaimer:
    'DO Homes Group is not the Royal Palm Yacht & Country Club or the Royal Palm Improvement Association and does not sell memberships. Facts were retrieved December 2026. Rules, approvals, membership terms, bridge operations and flood maps change; confirm everything for the address before you sign.',
  map: {
    description: 'Map of the Royal Palm Yacht & Country Club subdivision in Boca Raton',
    caption: 'The outline and golf course point are approximate. Bridge points are the drawbridges on the ocean routes and the fixed Date Palm Road canal crossings. Not for navigation.',
    attribution: 'County parcels; National Bridge Inventory',
    boundary: ROYAL_PALM_BOUNDARY,
    points: [
      { label: 'Club golf course', detail: 'Club address: 2425 W Maya Palm Drive', position: [-80.0868, 26.336], showLabel: true },
      { label: 'Camino Real drawbridge', detail: '9 feet closed, north route', position: [-80.07734, 26.33946], showLabel: true },
      { label: 'Boca Raton Inlet drawbridge', detail: 'A1A, 23 feet closed', position: [-80.07218, 26.33943] },
      { label: 'Hillsboro Blvd drawbridge', detail: '21 feet closed, south route', position: [-80.08145, 26.3143], showLabel: true },
      { label: 'Date Palm Road fixed bridge', detail: 'Buccaneer canal', position: [-80.08343, 26.32215] },
      { label: 'Date Palm Road fixed bridge', detail: 'Butterfly canal', position: [-80.08375, 26.32335] },
      { label: 'Date Palm Road fixed bridge', detail: 'Fishtail canal', position: [-80.08489, 26.32515] },
    ],
  },
}
