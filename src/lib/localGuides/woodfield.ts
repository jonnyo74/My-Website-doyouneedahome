// Woodfield Country Club ("Woodfield Boca Raton"), inside the City of Boca
// Raton. Facts checked 2026-12-12; the record of every source is
// docs/batch-2/woodfield-research.md. Woodfield Hunt Club and its Carriage
// Homes are separate communities south of Yamato Road: never add them here.
//
// LISTING SCOPE (verified 2026-12-12): the community field plus the plat names
// used by homes that leave it blank. Returned homes were compared with county
// residential parcels and none sat on a Hunt Club or Carriage Homes parcel.

import type { AbacoaScope, ScopeLocation } from '../abacoaScopes.ts'
import { guideSearchUrl } from './search.ts'
import type { LocalGuide } from './types.ts'
import { villageEntries } from './villages.ts'
import { WOODFIELD_BOUNDARY, WOODFIELD_VILLAGE_POINTS } from './woodfieldGeometry.ts'
import { WOODFIELD_VILLAGES } from './woodfieldVillages.ts'

const at = (key: 'community' | 'subdivision', name: string): ScopeLocation => ({ [key]: name, city: 'Boca Raton', state: 'FL' })

export const WOODFIELD_LOCATIONS: ScopeLocation[] = [
  at('community', 'Woodfield Country Club'),
  at('community', 'Woodfield'),
  at('subdivision', 'Woodfield Country Club'),
  ...[
    'Hamilton Place', 'Stratford Green', 'Victoria Isles', 'Cambridge Park',
    'Briarcliff At Woodfield Country Club', 'Kensington At Woodfield Country Club', 'Kensington At Woodfield C',
    'Mayfair At Woodfield Coun', 'Coventry At Woodfield Country Club',
  ].map((n) => at('subdivision', n)),
]

export const WOODFIELD_SCOPE: AbacoaScope = {
  slug: 'woodfield-country-club',
  name: 'Woodfield Country Club',
  kind: 'hub',
  status: 'verified',
  cities: ['BOCA RATON'],
  area: 'Boca Raton',
  prefixes: ['WOODFIELD COUNTRY CLUB'],
  locations: WOODFIELD_LOCATIONS,
  evidence: ['2026-12-12: every active listing matched to a Woodfield county parcel was returned, and no returned home was in Woodfield Hunt Club or Carriage Homes.'],
}

const search = (propertyTypes: string[]) => guideSearchUrl('Boca Raton', WOODFIELD_LOCATIONS, { propertyTypes })

export const WOODFIELD: LocalGuide = {
  slug: 'woodfield-country-club',
  factsBelowListings: true,
  name: 'Woodfield Country Club',
  club: true,
  citySlug: 'boca-raton',
  cityName: 'Boca Raton',
  locality: 'Boca Raton',
  postalCode: '33496',
  eyebrow: 'Country club community · West Boca Raton',
  h1: 'Woodfield Country Club Boca Raton Homes for Sale',
  intro:
    'Woodfield Country Club is a gated community of 20 neighborhoods and about 1,300 homes between Yamato and Clint Moore roads, west of Jog Road. Every Woodfield Boca Raton buyer joins the club, so compare the membership category along with the house.',
  meta: {
    title: 'Woodfield Country Club Homes for Sale, Boca Raton',
    description:
      'Woodfield Country Club Boca Raton homes for sale: live listings and recent sales, all 20 neighborhoods, required membership, golf, amenities and buyer checks.',
  },
  dateModified: '2026-12-12',
  reviewedLabel: 'December 2026',
  hero: {
    src: '/images/woodfield-country-club/stock-golf-fairway-sunset.jpg',
    width: 2400,
    height: 706,
    alt: 'Golf fairway at sunset, a stock photo that is not Woodfield',
    caption: 'Stock photo for illustration. This is not Woodfield.',
    credit: 'Photo by Derick McKinney on Unsplash',
  },
  quickFacts: [
    { label: 'Homes', value: 'About 1,300 in 20 neighborhoods' },
    { label: 'Size', value: 'About 830 gated acres' },
    { label: 'Golf', value: '18 holes, redesigned by Kipp Schulties in 2020' },
    { label: 'Membership', value: 'Required to buy in Woodfield Boca Raton' },
  ],
  listings: {
    scope: WOODFIELD_SCOPE,
    noun: 'homes',
    areaNote: 'Listings the MLS files under Woodfield Country Club or one of its neighborhood names with a Boca Raton address. Woodfield Hunt Club and Carriage Homes are separate and are left out.',
    intro: 'Homes and townhomes currently listed inside Woodfield Country Club, newest first. There is no minimum price on this search.',
  },
  searches: [
    { label: 'Single-family homes', href: search(['house']) },
    { label: 'Townhomes', href: search(['townhouse']) },
  ],
  sold: {
    id: 'woodfield-country-club',
    name: 'Woodfield Country Club',
    locations: WOODFIELD_LOCATIONS,
    propertyTypes: [],
    fullSearchUrl: guideSearchUrl('Boca Raton', WOODFIELD_LOCATIONS, { sold: true }),
  },
  soldNoun: 'homes',
  soldNote: 'Townhomes, single-family homes and estate homes sell in very different ranges. Compare within your neighborhood and size first.',
  sections: [
    {
      id: 'villages',
      nav: 'Neighborhoods',
      eyebrow: 'Neighborhood directory',
      title: 'The 20 neighborhoods of Woodfield',
      paragraphs: [
        'Each neighborhood has its own homeowners association on top of the master association and the club. Filter by home type, then open a neighborhood search where one is linked.',
      ],
      directory: {
        noun: 'neighborhood',
        entries: villageEntries('Boca Raton', WOODFIELD_VILLAGES),
        note: 'Home counts and years are from county tax records and a title company’s neighborhood summaries; settings are read from the club’s community map and vary from lot to lot. Where a neighborhood has no search link, use the full Woodfield search and check the address.',
      },
    },
    {
      id: 'golf',
      nav: 'Golf',
      eyebrow: 'The course',
      title: '18 holes, rebuilt in 2020',
      paragraphs: [
        'Joe Lee designed the original course. Bob Cupp redesigned it in 2002, and Kipp Schulties carried out a full redesign in 2020 with new tees, larger greens, new drainage and irrigation, and a 12th hole moved away from the Turnpike. The club lists 7,200 yards from the back tee and an island green at the 17th.',
      ],
      points: [
        { title: 'Practice', text: 'Driving range with Toptracer, instruction, clinics and junior golf.' },
        { title: 'Access by category', text: 'How often and when you can play depends on your membership category and the season.' },
        { title: 'Full golf was listed as sold out', text: 'In December 2026 the club’s membership page said Full Equity (golf) membership was sold out. Ask where the golf waiting list stands for the date you plan to close.' },
      ],
      links: [{ label: 'Woodfield golf (club site)', href: 'https://woodfield.org/Sports/Golf' }],
    },
    {
      id: 'amenities',
      nav: 'Amenities',
      eyebrow: 'Club life',
      title: 'What the club includes',
      points: [
        { title: 'Dining', text: 'The Grille, Primrose, O Bar, poolside Waterside, Sandwedges, a smoothie bar and a seasonal food truck.' },
        { title: 'Fitness', text: 'The Cascades fitness complex, listed at 38,000 square feet, with a Pilates studio and group classes.' },
        { title: 'Spa and salon', text: 'Massage, facials, body treatments, hair and nails.' },
        { title: 'Aquatics', text: 'A heated lagoon pool listed at 12,000 square feet, a lap pool and a children’s water playground.' },
        { title: 'Racquets', text: 'Lit tennis courts and eight pickleball courts. Ask for booking rules.' },
        { title: 'Family and social', text: 'A children’s clubhouse, teen game room, camps, playgrounds, card rooms and a year-round calendar.' },
      ],
      links: [{ label: 'Woodfield Country Club', href: 'https://woodfield.org/' }],
    },
    {
      id: 'membership',
      nav: 'Membership',
      eyebrow: 'Required with your home',
      title: 'How membership works',
      paragraphs: [
        'The club limits membership to Woodfield property owners, and every Woodfield Boca Raton buyer becomes a member. Hunt Club and Carriage Homes owners are offered a one-year trial membership instead.',
      ],
      points: [
        { title: 'Full Equity', text: 'Golf, tennis and social privileges. The number is capped.' },
        { title: 'Standard Equity', text: 'Tennis, social and limited golf. Both categories include dining, fitness, pickleball and the pools.' },
        { title: 'Transferability', text: 'The club says a buyer can bypass the golf waiting list by buying a home whose seller has Transferability. Ask whether this seller has it, and confirm the terms with the Membership Office.' },
        { title: 'At closing', text: 'Plan for the equity contribution, initiation and prorated dues.' },
        { title: 'When you sell', text: 'The club’s 2024-25 member FAQ described only a partial return of equity on a sale, and a Full member whose buyer does not take golf could wait on a list while dues continued. Ask for the current terms in writing.' },
        { title: 'Ask for in writing', text: 'Open categories, waiting list position, contribution, initiation, dues, assessments, food and beverage minimum and cart fees.' },
      ],
      membershipCta: true,
      links: [
        { label: 'Woodfield membership (club site)', href: 'https://woodfield.org/Membership' },
        { label: 'Compare Palm Beach County country clubs', href: '/palm-beach-county-country-clubs' },
      ],
    },
    {
      id: 'communities',
      nav: 'Three Woodfields',
      eyebrow: 'Check which one you are buying',
      title: 'Woodfield Boca Raton, Hunt Club and Carriage Homes',
      table: {
        label: 'The three Woodfield communities',
        head: ['', 'Woodfield Boca Raton', 'Hunt Club', 'Carriage Homes'],
        rows: [
          ['Where', 'North of Yamato Road, west of Jog', 'South of Yamato Road, west of Jog', 'Beside Hunt Club on Jog'],
          ['ZIP', '33496', '33434', '33434'],
          ['Homes', 'About 1,300', 'About 325', 'About 27'],
          ['Club membership', 'Required', 'One-year trial offered', 'One-year trial offered'],
        ],
        note: 'The listings and sales on this page are Woodfield Boca Raton only. Associations, rules and amenities differ.',
      },
    },
    {
      id: 'ownership',
      nav: 'Fees & rules',
      eyebrow: 'What you pay and follow',
      title: 'Club, master and neighborhood',
      points: [
        { title: 'The club', text: 'Contribution, initiation, dues, minimums and assessments.' },
        { title: 'Master association', text: 'Gates, common areas, architectural review and a capital contribution at sale.' },
        { title: 'Neighborhood association', text: 'Its own dues, reserves, capital contribution and rules. Ask what it maintains.' },
        { title: 'Sales approval', text: 'The neighborhood and then the master association approve a purchase. Apply well ahead of closing.' },
        { title: 'Leasing', text: 'Master rules amended in 2022 limit leases to 6 to 12 months, once in any 12, and neighborhoods can be stricter. Read the recorded documents.' },
        { title: 'Pets', text: 'Some neighborhoods limit pets by number, size or breed. Read the rules for the address.' },
      ],
    },
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'Background',
      title: 'Built in stages from the late 1980s',
      paragraphs: [
        'The master declaration was recorded in 1986. County tax records show the neighborhoods filling in from 1987 in the Hamptons through about 2000, with rebuilt and infill homes since. The community is known for brick streets and English village, Tuscan and Key West influences.',
        'The age range matters to a buyer: an updated 1990s home and a recent rebuild can sit on the same street.',
      ],
    },
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'Community map',
      title: 'Where the neighborhoods sit',
      paragraphs: ['Woodfield lies between the Turnpike and Jog Road, north of Yamato Road and south of Clint Moore Road, with entrances on Yamato, Jog and Clint Moore.'],
      map: true,
    },
    {
      id: 'due-diligence',
      nav: 'Buying',
      eyebrow: 'Before you buy',
      title: 'What to check on the home itself',
      points: [
        { title: 'Age of systems', text: 'Ask for roof, air conditioning, water heater, electrical panel and plumbing ages.' },
        { title: 'Openings and insurance', text: 'Impact windows and roof age move the premium. Get a quote and a wind-mitigation report early.' },
        { title: 'Permits', text: 'Woodfield is inside the City of Boca Raton. Check permits for additions, kitchens, pools and enclosures with the City for the specific address, and ask whether older work was permitted before annexation.' },
        { title: 'Outlook', text: 'Golf, lake and interior lots differ. Stand in the back yard before you price the view.' },
        { title: 'Estoppels', text: 'Get the club statement and both association estoppels before closing.' },
        { title: 'Sun and shade', text: 'Lanai and pool exposure depend on which way the home faces.' },
      ],
      links: [
        { label: 'City of Boca Raton permit history', href: 'https://www.myboca.us/2269/Permit-History' },
        { label: 'Check sun and shade for an address', href: '/sun-shade?address=Woodfield+Country+Club%2C+Boca+Raton&lat=26.4005&lng=-80.1598' },
      ],
    },
    {
      id: 'compare',
      nav: 'Compare',
      eyebrow: 'Also consider',
      title: 'Woodfield and the other Boca Raton clubs',
      paragraphs: [
        'Woodfield is mostly single-family homes with a required equity membership. Broken Sound offers more home types and a non-golf category that meets its requirement. Boca West is larger, with four courses and condo villages. Royal Palm is near the water, with a separate invitation-only club.',
      ],
      links: [
        { label: 'Broken Sound homes for sale', href: '/communities/broken-sound' },
        { label: 'Boca West homes for sale', href: '/communities/boca-west' },
        { label: 'Royal Palm Yacht & Country Club homes for sale', href: '/communities/royal-palm-yacht-cc' },
      ],
    },
  ],
  sell: {
    title: 'Selling in Woodfield',
    paragraphs: ['Buyers compare your home with others in your neighborhood, then add the cost of joining the club. Make both easy to understand.'],
    points: [
      { title: 'Neighborhood and plan', text: 'Name the neighborhood, floor plan and size, and what has been added since.' },
      { title: 'Membership', text: 'State your category and whether it carries transferability, with the club’s current terms.' },
      { title: 'Renovation and permits', text: 'Kitchen, baths, roof, windows and mechanicals with dates and permits.' },
      { title: 'Position', text: 'Golf or lake outlook and lanai exposure, shown in photography.' },
      { title: 'Approval timeline', text: 'Set contract dates around neighborhood and master approval.' },
      { title: 'Comparable sales', text: 'Automated estimates miss renovation level, lot position and membership terms.' },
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
    { q: 'Is membership required at Woodfield Country Club?', a: 'Yes, for Woodfield Boca Raton. The club says every buyer becomes a member. Hunt Club and Carriage Homes owners are offered a one-year trial.' },
    { q: 'Do I have to join as a golf member?', a: 'No. Standard Equity covers tennis, social and a limited number of golf uses. Full Equity adds full golf, and the club listed it as sold out in December 2026.' },
    { q: 'How many neighborhoods are there?', a: 'Twenty, from townhomes at Cambridge Park to estate homes.' },
    { q: 'Is Woodfield Hunt Club the same community?', a: 'No. Hunt Club and its Carriage Homes are south of Yamato Road with their own associations and membership terms.' },
    { q: 'Is Woodfield in the City of Boca Raton?', a: 'Yes. The county property appraiser lists Woodfield parcels in the City of Boca Raton. Confirm any specific address on the appraiser’s property search.' },
  ],
  sources: [
    { label: 'Woodfield Country Club: Membership', url: 'https://woodfield.org/Membership' },
    { label: 'Woodfield Country Club: Golf', url: 'https://woodfield.org/Sports/Golf' },
    { label: 'Woodfield Homeowners’ Association', url: 'https://www.woodfieldhoa.com/' },
    { label: 'Golf Course Architecture: Schulties redesign at Woodfield', url: 'https://www.golfcoursearchitecture.net/content/kipp-schulties-oversees-us8m-redesign-at-woodfield-cc' },
    { label: 'Bay It Title: Woodfield neighborhoods and recorded documents', url: 'https://bayittitle.com/communities/woodfield-country-club' },
    { label: 'Florida statewide tax roll (cadastral)', url: 'https://floridarevenue.com/property/Pages/DataPortal.aspx' },
    { label: 'Palm Beach County property and parcel records', url: 'https://www.pbcpao.gov/' },
    { label: 'City of Boca Raton: permit history', url: 'https://www.myboca.us/2269/Permit-History' },
    { label: 'City of Boca Raton: building permit and code violation search', url: 'https://www.myboca.us/1570/Building-Permit-Code-Violation-Search-In' },
  ],
  disclaimer:
    'DO Homes Group is not Woodfield Country Club and does not sell memberships. Facts were retrieved December 2026. Membership categories, waiting lists, fees and rules change; confirm everything with the club and both associations before you sign.',
  map: {
    description: 'Map of Woodfield Country Club in Boca Raton with its 20 neighborhoods, clubhouse and entrances',
    caption: 'Approximate outline drawn around the residential parcels. Entrance positions are approximate. Tap a point for its name.',
    attribution: 'Palm Beach County parcel records; entrances from OpenStreetMap',
    boundary: WOODFIELD_BOUNDARY,
    points: [
      { label: 'Clubhouse', detail: '3650 Club Place', position: [-80.1598, 26.4005], showLabel: true },
      { label: 'Yamato Road entrance', position: [-80.1507, 26.3958] },
      { label: 'Jog Road entrance', position: [-80.1493, 26.3975] },
      ...WOODFIELD_VILLAGE_POINTS,
    ],
  },
}
