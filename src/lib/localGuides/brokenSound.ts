// Broken Sound, City of Boca Raton. Facts checked 2026-12-12; the record of every
// source is docs/batch-2/broken-sound-research.md. Membership is mandatory under
// the Club's General Rules (s.10.02.A, amended through January 2024).
//
// LISTING SCOPE (verified 2026-12-12): the MLS spells the 28 village names dozens
// of ways, so the scope asks for the community field plus the few plat names
// used by homes that leave it blank. Every returned home was matched to a county
// residential parcel or a Broken Sound street; none fell outside the community.
// The office park and the two rental communities that share the name are not
// included.

import type { AbacoaScope, ScopeLocation } from '../abacoaScopes.ts'
import { BROKEN_SOUND_BOUNDARY, BROKEN_SOUND_VILLAGE_POINTS } from './brokenSoundGeometry.ts'
import { BROKEN_SOUND_VILLAGES } from './brokenSoundVillages.ts'
import { guideSearchUrl } from './search.ts'
import type { LocalGuide } from './types.ts'
import { villageEntries } from './villages.ts'

const at = (key: 'community' | 'subdivision', name: string): ScopeLocation => ({ [key]: name, city: 'Boca Raton', state: 'FL' })

export const BROKEN_SOUND_LOCATIONS: ScopeLocation[] = [
  at('community', 'Broken Sound'),
  at('community', 'Broken Sound Country Club'),
  at('subdivision', 'Broken Sound'),
  ...[
    'Broken Sound Country Club', 'Broken Sound Par 29', 'Banyans', 'Banyans Of Arvida Country Club',
    'Banyans Of Arvida Country', 'Banyans Arvida Country Cl', 'Cedar Cay', 'Oak Run Of Arvida Country Club',
    'Oak Run Of Arvida Country', 'Arvida Country Club 2 Of University Park', 'Fairway Landing', 'Bent Creek',
    'Timbermill',
  ].map((n) => at('subdivision', n)),
]

export const BROKEN_SOUND_SCOPE: AbacoaScope = {
  slug: 'broken-sound',
  name: 'Broken Sound',
  kind: 'hub',
  status: 'verified',
  cities: ['BOCA RATON'],
  area: 'Boca Raton',
  prefixes: ['BROKEN SOUND'],
  locations: BROKEN_SOUND_LOCATIONS,
  evidence: ['2026-12-12: all 19 active and 188 recent sold listings matched to county parcels were returned, and no returned home was outside Broken Sound.'],
}

const search = (propertyTypes: string[]) => guideSearchUrl('Boca Raton', BROKEN_SOUND_LOCATIONS, { propertyTypes })

export const BROKEN_SOUND: LocalGuide = {
  slug: 'broken-sound',
  factsBelowListings: true,
  name: 'Broken Sound',
  club: true,
  citySlug: 'boca-raton',
  cityName: 'Boca Raton',
  locality: 'Boca Raton',
  postalCode: '33496',
  eyebrow: 'Country club community · City of Boca Raton',
  h1: 'Broken Sound Boca Raton Homes for Sale',
  intro:
    'Broken Sound is a gated, member-owned country club community of 28 villages and more than 1,600 homes inside the City of Boca Raton. You can buy a golf villa, a townhome, a patio home or a custom estate here. Every purchase comes with a required club membership, so compare the home and the membership together.',
  meta: {
    title: 'Broken Sound Homes for Sale | Broken Sound Club, Boca Raton',
    description:
      'Broken Sound Boca Raton homes for sale: live listings and recent sales, all 28 villages, two golf courses, required club membership and what to check before you buy.',
  },
  dateModified: '2026-12-12',
  reviewedLabel: 'December 2026',
  hero: {
    src: '/images/broken-sound/golf-flag-pond-stock.jpg',
    width: 1600,
    height: 1000,
    alt: 'Red and white flag on a golf green beside a pond, a stock photo that is not Broken Sound',
    caption: 'Stock photo for illustration. This is not Broken Sound.',
    credit: 'Photo by Brandon Williams on Unsplash',
  },
  quickFacts: [
    { label: 'Homes', value: '1,600+ in 28 villages' },
    { label: 'Golf', value: 'Two 18-hole courses: The Old Course and The Club Course' },
    { label: 'Membership', value: 'Required with every home purchase' },
    { label: 'Built', value: 'Mostly 1986 to 1995' },
  ],
  listings: {
    scope: BROKEN_SOUND_SCOPE,
    noun: 'homes',
    areaNote: 'Listings the MLS files under Broken Sound or one of its village names with a Boca Raton address. Office buildings and the rental communities that share the name are left out.',
    intro: 'Homes, townhomes and golf villas currently listed inside Broken Sound, newest first. There is no minimum price on this search.',
  },
  searches: [
    { label: 'Single-family homes', href: search(['house']) },
    { label: 'Townhomes', href: search(['townhouse']) },
    { label: 'Condos', href: search(['condo']) },
  ],
  sold: {
    id: 'broken-sound',
    name: 'Broken Sound',
    locations: BROKEN_SOUND_LOCATIONS,
    propertyTypes: [],
    fullSearchUrl: guideSearchUrl('Boca Raton', BROKEN_SOUND_LOCATIONS, { sold: true }),
  },
  soldNoun: 'homes',
  soldNote: 'Villas, patio homes and estates sell in very different ranges. Compare within your own village and home type first.',
  sections: [
    {
      id: 'villages',
      nav: 'Villages',
      eyebrow: 'Village directory',
      title: 'The 28 villages of Broken Sound',
      paragraphs: [
        'Each village has its own association, its own dues and its own rules on top of the club and master association. Filter by home type, then open a village search where one is linked.',
      ],
      directory: {
        noun: 'village',
        entries: villageEntries('Boca Raton', BROKEN_SOUND_VILLAGES),
        note: 'Home counts and years are from county parcel records; settings are read from the club’s community map and vary from lot to lot. A village without a search link is filed in the MLS under names it shares with other homes, so use the full Broken Sound search and check the address.',
      },
    },
    {
      id: 'golf',
      nav: 'Golf',
      eyebrow: 'The courses',
      title: 'The Old Course and The Club Course',
      paragraphs: [
        'The two courses are different products. The Club Course winds through the villages with wide fairways and lakes. The Old Course sits on its own wooded site east of Military Trail, outside the residential gates, with no homes on it.',
      ],
      table: {
        label: 'Broken Sound golf courses',
        head: ['', 'The Old Course', 'The Club Course'],
        rows: [
          ['Original design', 'Joe Lee, late 1970s', 'Joe Lee, mid-1980s'],
          ['Later work', 'Gene Bates, 2004; Rees Jones, early 2020s', '2001 and 2017 renovations'],
          ['Setting', 'Stand-alone course, stone bridges, lakes and elevation change', 'Runs among the villages, raised greens, lakes and lagoons'],
          ['Priority', 'Old Course members', 'New Course and Old Course members'],
        ],
        note: 'Who may play which course, and when, depends on your membership category and the season. The club’s current rules control.',
      },
      points: [
        { title: 'PGA TOUR Champions', text: 'The Old Course has hosted PGA TOUR Champions golf since 2007, including the James Hardie Pro Football Hall of Fame Invitational. Check the Tour for the current schedule.' },
        { title: 'Practice', text: 'The Old Course has a double-sided range and short-game area; the club also runs a golf academy with indoor hitting bays.' },
        { title: 'Waiting lists', text: 'Golf categories have had waiting lists. Ask where each list stands before you assume you can play right after closing.' },
      ],
      links: [
        { label: 'The Old Course history (club site)', href: 'https://www.brokensoundclub.org/ochistory' },
      ],
    },
    {
      id: 'amenities',
      nav: 'Amenities',
      eyebrow: 'Club life',
      title: 'What the club includes',
      points: [
        { title: 'Clubhouse', text: 'About 130,000 square feet after a 2023 renovation, with ballroom, card rooms, billiards and shops.' },
        { title: 'Dining', text: 'Five venues, from a poolside bistro to 1401 East at the Old Course.' },
        { title: 'Spa and salon', text: 'Moonstone Spa with treatment rooms, salon and barber.' },
        { title: 'Fitness', text: 'Fitness center with studios, spin, Pilates, personal training and physical therapy.' },
        { title: 'Aquatics', text: 'Resort pool with grotto, lap pool, children’s water play area and whirlpool.' },
        { title: 'Racquets', text: 'More than 20 Har-Tru tennis courts, plus pickleball. Ask for the current court count and booking rules.' },
      ],
      links: [{ label: 'Broken Sound Club', href: 'https://www.brokensoundclub.org/' }],
    },
    {
      id: 'membership',
      nav: 'Membership',
      eyebrow: 'Required with your home',
      title: 'How membership works',
      paragraphs: [
        'Under the club’s General Rules, anyone who buys a Broken Sound residence must become a member, apply, and pay a capital contribution. You then choose a category. Ask the club for its current Bylaws and Rules before you contract.',
      ],
      points: [
        { title: 'Categories', text: 'Sports is the minimum for new buyers and includes racquets and limited play on the Club Course. New (Club) Course adds priority golf there plus summer play on the Old Course; Old Course covers both courses. An older Social category is closed to new members.' },
        { title: 'One per home', text: 'You apply after the contract is signed, and membership does not issue before closing.' },
        { title: 'When you sell', text: 'You cannot resign while you own the home. When you sell, the membership goes back to the club and your buyer applies separately. If you are moving to another home, ask about carrying it with you.' },
        { title: 'Refunds', text: 'Terms differ by when a membership was bought. Ask the club what applies to a new member today, and ask a seller what applies to theirs.' },
        { title: 'Renting', text: 'With club approval a tenant may use your membership, for no more than 12 months and only once for that tenant. You keep paying dues and give up your own use during the lease.' },
        { title: 'Ask for in writing', text: 'Current contribution, dues, assessments, service charges, any food and beverage minimum, and cart fees.' },
      ],
      membershipCta: true,
      links: [
        { label: 'Club General Rules and Regulations', href: 'https://www.brokensoundclub.org/files/01%2017%202024%20BSC%20Rules%20and%20Regs.pdf' },
        { label: 'Compare Palm Beach County country clubs', href: '/palm-beach-county-country-clubs' },
      ],
    },
    {
      id: 'ownership',
      nav: 'Fees & rules',
      eyebrow: 'What you pay and follow',
      title: 'Club, master, village and condo',
      paragraphs: ['A Broken Sound home can carry up to four layers of obligations. Ask for documents from each.'],
      points: [
        { title: 'The club', text: 'Member-owned, governed by a board of members. Contribution, dues and assessments.' },
        { title: 'Master association', text: 'Roads, common areas, landscaping and architectural review, plus a charge at closing. Most exterior changes need its approval.' },
        { title: 'Village association', text: 'Its own dues, reserves, leasing and pet rules. These vary from village to village.' },
        { title: 'Condo association', text: 'Bridgepointe, Clubside Pointe and Nassau Bay I and II are condominiums with building budgets of their own.' },
        { title: 'Condo inspections', text: 'Ask each condo association for any milestone inspection report, reserve study and pending special assessment.' },
        { title: 'Before you sign', text: 'Read the master and village leasing, pet and vehicle rules for the exact address.' },
      ],
      links: [
        { label: 'Florida condo buyer’s due-diligence checklist', href: '/florida-condo-buyers-due-diligence-checklist' },
        { label: 'Master association', href: 'https://brokensoundmaster.communitysite.com/' },
      ],
    },
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'Background',
      title: 'From Arvida development to member ownership',
      paragraphs: [
        'Arvida developed Broken Sound. Its first golf course opened in the late 1970s, the first homes, the Club Course and the clubhouse followed in the mid-1980s, and the master association was formed in 1985. Villages filled in through the early 1990s. Members took ownership of the club from Arvida in 2000.',
        'The club tells the story of its name this way: the site was so quiet that the only thing breaking it was the sound of a golf club. Sustainability has since become part of its identity, with Audubon Sanctuary certification on both courses, GEO certification, and recycling and composting programs recognised by the Florida Department of Environmental Protection.',
      ],
    },
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'Community map',
      title: 'Where the villages sit',
      paragraphs: [
        'The residential community lies between Jog Road and Military Trail, on both sides of Clint Moore Road, north of Yamato Road. The main entrance is off St. Andrews Boulevard, with two more gates on Clint Moore Road.',
      ],
      map: true,
    },
    {
      id: 'due-diligence',
      nav: 'Buying',
      eyebrow: 'Before you buy',
      title: 'What to check on the home itself',
      points: [
        { title: 'Age of systems', text: 'Most homes date from 1986 to 1995. Ask for roof, air conditioning, water heater, electrical panel and plumbing ages.' },
        { title: 'Openings and insurance', text: 'Impact windows and roof age move the premium. Get a quote and a wind-mitigation report early.' },
        { title: 'Permits', text: 'Renovated homes are common. Confirm permits for additions, kitchens, pools and enclosures with the City of Boca Raton.' },
        { title: 'Outlook', text: 'Golf, lake and garden positions differ sharply. Stand in the back yard before you price the view.' },
        { title: 'Flood zone', text: 'Check the FEMA flood zone for the address and ask your lender and insurer what they require.' },
        { title: 'Sun and shade', text: 'Lanai and pool exposure depend on which way the home faces.' },
      ],
      links: [
        { label: 'Check sun and shade for an address', href: '/sun-shade?address=Broken+Sound%2C+Boca+Raton&lat=26.3977&lng=-80.1353' },
      ],
    },
    {
      id: 'compare',
      nav: 'Compare',
      eyebrow: 'Also consider',
      title: 'Broken Sound and the other Boca Raton clubs',
      paragraphs: [
        'Broken Sound suits buyers who want a range of home types inside city limits and a choice of golf or non-golf membership. Boca West is larger, with four courses and condo villages. Woodfield is mostly single-family homes on a newer timeline. Compare what membership requires at each before you compare houses.',
      ],
      links: [
        { label: 'Boca West homes for sale', href: '/communities/boca-west' },
        { label: 'Woodfield Country Club homes for sale', href: '/communities/woodfield-country-club' },
        { label: 'Royal Palm Yacht & Country Club homes for sale', href: '/communities/royal-palm-yacht-cc' },
      ],
    },
  ],
  sell: {
    title: 'Selling in Broken Sound',
    paragraphs: ['Buyers here weigh your home against your village, then against the membership they will have to join. Both need to be easy to understand.'],
    points: [
      { title: 'Village and plan', text: 'Name the village, floor plan and original size, and what has been added since.' },
      { title: 'Renovation and permits', text: 'Kitchen, baths, roof, windows and mechanicals with dates and permits.' },
      { title: 'Position', text: 'Golf, lake or garden outlook and lanai exposure, shown in photography.' },
      { title: 'Club facts', text: 'State your membership category and have the current club and village charges ready.' },
      { title: 'Assessments', text: 'Disclose any approved or proposed assessment from the club, master, village or condo association.' },
      { title: 'Comparable sales', text: 'Automated estimates miss renovation level and golf or lake position, which move prices within one village.' },
    ],
  },
  related: [
    { label: 'Boca Raton homes and neighborhoods', href: '/communities/boca-raton' },
    { label: 'Palm Beach County country clubs', href: '/palm-beach-county-country-clubs' },
    { label: 'Palm Beach County market report', href: '/palm-beach-county-market-report' },
  ],
  reading: [
    { label: 'Palm Beach County and Treasure Coast relocation guide', href: '/palm-beach-county-treasure-coast-relocation-guide' },
  ],
  faqs: [
    { q: 'Is club membership required to buy in Broken Sound?', a: 'Yes. The club’s General Rules require a purchaser of a Broken Sound residence to become a member and pay a capital contribution. Sports is the minimum category for new buyers.' },
    { q: 'Do I have to buy a golf membership?', a: 'No. The Sports category meets the requirement and allows limited rounds on the Club Course. Golf categories add more access and have had waiting lists.' },
    { q: 'How many villages are there?', a: 'Twenty-eight, from golf villa condominiums to custom estate homes.' },
    { q: 'Is Broken Sound in the City of Boca Raton?', a: 'Yes. The residential villages are inside city limits.' },
    { q: 'Can I rent out my home?', a: 'Leasing is governed by the club, master and village rules together, and a tenant’s club use is limited. Read the documents for the address before you buy to lease.' },
    { q: 'Are the Broken Sound apartments part of the community club?', a: 'No. The rental communities that use the Broken Sound name are separate from the club community and are not included in the listings on this page.' },
  ],
  sources: [
    { label: 'Broken Sound Club General Rules and Regulations (amended through January 2024)', url: 'https://www.brokensoundclub.org/files/01%2017%202024%20BSC%20Rules%20and%20Regs.pdf' },
    { label: 'Club real estate page: villages', url: 'https://www.brokensoundclub.org/realestate' },
    { label: 'Club community map', url: 'https://www.brokensoundclub.org/files/BSC%20Community%20Map%206-8-26.1.pdf' },
    { label: 'Club: The Old Course', url: 'https://www.brokensoundclub.org/ochistory' },
    { label: 'Broken Sound Master Association', url: 'https://brokensoundmaster.communitysite.com/' },
    { label: 'Palm Beach County property and parcel records', url: 'https://www.pbcpao.gov/' },
    { label: 'Florida DEP recognition of Broken Sound Club recycling', url: 'https://floridadep.gov/sites/default/files/BrokenSound_0.pdf' },
  ],
  disclaimer:
    'DO Homes Group is not the Broken Sound Club and does not sell memberships. Counts come from county records and the club, retrieved December 2026. Membership terms, fees, rules and court or venue counts change; confirm everything with the club and associations before you sign.',
  map: {
    description: 'Map of Broken Sound in Boca Raton with its 28 villages, clubhouse, gates and the separate Old Course',
    caption: 'Approximate outline drawn around the residential parcels. Gate positions are approximate. Tap a point for its name.',
    attribution: 'Palm Beach County parcel records; gates from OpenStreetMap',
    boundary: BROKEN_SOUND_BOUNDARY,
    points: [
      { label: 'Main clubhouse', position: [-80.1353, 26.3977], showLabel: true },
      { label: 'Main entrance', detail: 'St. Andrews Boulevard', position: [-80.1378, 26.3962] },
      { label: 'Clint Moore Road gate (Banyans)', position: [-80.1361, 26.4074] },
      { label: 'Clint Moore Road gate (Timbermill)', position: [-80.1273, 26.406] },
      { label: 'The Old Course', detail: 'Separate site, 1401 W Yamato Road', position: [-80.1171, 26.3997], showLabel: true },
      ...BROKEN_SOUND_VILLAGE_POINTS,
    ],
  },
}
