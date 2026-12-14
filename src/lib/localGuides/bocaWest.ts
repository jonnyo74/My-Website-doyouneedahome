// Boca West, unincorporated Palm Beach County with a Boca Raton mailing address.
// Facts checked 2026-12-12; sources and open items are in
// docs/batch-2/boca-west-research.md.
//
// LISTING SCOPE (verified 2026-12-12): the MLS community field (Boca West, Boca
// West Country Club) plus the few plat names used by homes that leave it blank.
// Every returned home was matched to a county residential parcel or a Boca West
// address; none fell outside the community.

import type { AbacoaScope, ScopeLocation } from '../abacoaScopes.ts'
import { BOCA_WEST_BOUNDARY, BOCA_WEST_VILLAGE_POINTS } from './bocaWestGeometry.ts'
import { BOCA_WEST_VILLAGES } from './bocaWestVillages.ts'
import { guideSearchUrl } from './search.ts'
import type { LocalGuide } from './types.ts'
import { villageEntries } from './villages.ts'

const at = (key: 'community' | 'subdivision', name: string): ScopeLocation => ({ [key]: name, city: 'Boca Raton', state: 'FL' })

export const BOCA_WEST_LOCATIONS: ScopeLocation[] = [
  at('community', 'Boca West'),
  at('community', 'Boca West Country Club'),
  at('subdivision', 'Boca West'),
  ...[
    'Waters Edge', 'Hamlet C At Boca West 3', 'Waters Edge At Boca West 2', 'Boca West/ Bridgewood',
    'Peppertree', 'Willowwood Gardens Condo', 'Fairway Oaks At Boca West', 'Gardens Of Lakewood Condo',
  ].map((n) => at('subdivision', n)),
]

export const BOCA_WEST_SCOPE: AbacoaScope = {
  slug: 'boca-west',
  name: 'Boca West',
  kind: 'hub',
  status: 'verified',
  cities: ['BOCA RATON'],
  area: 'Boca Raton',
  prefixes: ['BOCA WEST'],
  locations: BOCA_WEST_LOCATIONS,
  evidence: ['2026-12-12: all 22 active listings matched to county parcels were returned, and no returned home was outside Boca West.'],
}

const search = (propertyTypes: string[]) => guideSearchUrl('Boca Raton', BOCA_WEST_LOCATIONS, { propertyTypes })

export const BOCA_WEST: LocalGuide = {
  slug: 'boca-west',
  factsBelowListings: true,
  name: 'Boca West',
  club: true,
  citySlug: 'boca-raton',
  cityName: 'Boca Raton',
  locality: 'Boca Raton',
  postalCode: '33434',
  eyebrow: 'Country club community · Palm Beach County',
  h1: 'Boca West Country Club Homes for Sale',
  intro:
    'Boca West is a gated, member-owned country club community west of Boca Raton: 38 named villages, about 3,500 homes, four golf courses on roughly 1,400 acres. Homes run from two-bedroom garden condos to custom estates, and every owner joins the club.',
  meta: {
    title: 'Boca West Country Club Homes for Sale | Boca Raton, FL',
    description:
      'Homes and condos for sale at Boca West Country Club: live listings, recent sales, all 38 villages, four golf courses, required membership and condo checks.',
  },
  dateModified: '2026-12-12',
  reviewedLabel: 'December 2026',
  hero: {
    src: '/images/boca-west/golf-course-oaks-stock.jpg',
    width: 2400,
    height: 1800,
    alt: 'Golf green with mature trees, a stock photo that is not Boca West',
    caption: 'Stock photo for illustration. This is not Boca West.',
    credit: 'Photo by Tom Schaeffer on Unsplash',
  },
  quickFacts: [
    { label: 'Homes', value: 'About 3,500 in 38 villages' },
    { label: 'Golf', value: 'Four 18-hole courses' },
    { label: 'Membership', value: 'Required: Social at minimum' },
    { label: 'Location', value: 'Unincorporated county, Boca Raton address' },
  ],
  listings: {
    scope: BOCA_WEST_SCOPE,
    noun: 'homes',
    areaNote: 'Listings the MLS files under Boca West or one of its village names with a Boca Raton address. Neighboring communities are left out.',
    intro: 'Condos, villas, townhomes and houses currently listed inside Boca West, newest first. There is no minimum price on this search.',
  },
  searches: [
    { label: 'Condos', href: search(['condo']) },
    { label: 'Townhomes', href: search(['townhouse']) },
    { label: 'Single-family homes', href: search(['house']) },
  ],
  sold: {
    id: 'boca-west',
    name: 'Boca West',
    locations: BOCA_WEST_LOCATIONS,
    propertyTypes: [],
    fullSearchUrl: guideSearchUrl('Boca Raton', BOCA_WEST_LOCATIONS, { sold: true }),
  },
  soldNoun: 'homes',
  soldNote: 'Garden condos and custom estates sell in very different ranges. Compare within the village, building and floor plan.',
  sections: [
    {
      id: 'villages',
      nav: 'Villages',
      eyebrow: 'Village directory',
      title: 'The villages of Boca West',
      paragraphs: [
        'The master association’s directory names 38 villages. Several are run by more than one association, so its representative list counts 56 residential associations, and the club’s own material refers to 55 villages. Start by deciding between a condo, a townhome or villa, and a single-family house, then search within the villages that fit.',
      ],
      directory: {
        noun: 'village',
        entries: villageEntries('Boca Raton', BOCA_WEST_VILLAGES),
        note: 'Home counts are from county parcel records, using the master association’s unit count where two units are combined; years and ownership form are from county records. Styles and settings come from the on-site brokerage’s village pages; views vary by unit and lot. Some “townhome” villages are legally condominiums. Where no village search is linked, use the full Boca West search and check the address.',
      },
    },
    {
      id: 'golf',
      nav: 'Golf',
      eyebrow: 'The courses',
      title: 'Four courses, redesigned over time',
      paragraphs: [
        'The club credits its four courses to Arnold Palmer, Jim Fazio and Pete Dye. Golf on this land goes back to the late 1960s, when Arvida built it for guests of the Boca Raton hotel.',
      ],
      table: {
        label: 'Boca West golf courses',
        head: ['Course', 'Design', 'Note'],
        rows: [
          ['Palmer I', 'Arnold Palmer, 1997', 'Fry/Straka rebuild started in 2026. Ask whether it has reopened.'],
          ['Fazio II', 'Jim Fazio, 2005', 'Southeast side of the community'],
          ['Palmer III', 'Arnold Palmer, 1999', 'Central and northeast villages'],
          ['Dye IV', 'Pete Dye, 2006', 'Northwest villages'],
        ],
        note: 'Tee access and booking rules depend on membership category. The club also has a driving range and short-game area.',
      },
    },
    {
      id: 'amenities',
      nav: 'Amenities',
      eyebrow: 'Club life',
      title: 'Three clubhouses',
      paragraphs: [
        'The club spreads dining and activities across the main Country Club, the Lifestyle & Racquet Center and the Golf & Activities Center, which replaced an older clubhouse in a project announced in 2015.',
      ],
      points: [
        { title: 'Dining', text: 'Several restaurants and lounges across the three clubhouses, from casual to fine dining.' },
        { title: 'Spa and salon', text: 'Treatment rooms, nail salon and barber.' },
        { title: 'Fitness', text: 'A large fitness complex with classes and training.' },
        { title: 'Aquatics', text: 'Multiple pools.' },
        { title: 'Tennis and pickleball', text: 'Har-Tru tennis courts and an expanded pickleball complex opened in 2026. Ask for current court counts and booking rules.' },
        { title: 'Social', text: 'Hundreds of events a year, card and game rooms, arts classes, lectures and shops.' },
      ],
      links: [{ label: 'Boca West Country Club', href: 'https://www.bocawestcc.org/' }],
    },
    {
      id: 'membership',
      nav: 'Membership',
      eyebrow: 'Required with your home',
      title: 'How membership works',
      paragraphs: [
        'Membership is required to own in Boca West, with a sponsor, an application and approval by the club’s Board of Governors. Club membership materials describe Social as the required base, with Racquet and Golf added to it; confirm the current categories with the club.',
      ],
      points: [
        { title: 'Three separate obligations', text: 'The club, the master association and your village association each set their own terms. Read all three.' },
        { title: 'Timing', text: 'Ask whether club approval is needed before closing, and allow time for it in your contract dates.' },
        { title: 'Other homes and tenants', text: 'Ask how golf and racquet access applies if you keep another home nearby, and what a tenant may use.' },
        { title: 'When you sell', text: 'Ask what happens to your membership when you sell, and what, if anything, is refunded.' },
        { title: 'Ask for in writing', text: 'Current joining fee, dues, add-ons, cart or trail fees, any food and beverage minimum and any assessment.' },
      ],
      membershipCta: true,
      links: [{ label: 'Compare Palm Beach County country clubs', href: '/palm-beach-county-country-clubs' }],
    },
    {
      id: 'ownership',
      nav: 'Fees & condos',
      eyebrow: 'What you pay and follow',
      title: 'The club, the master association and your village',
      paragraphs: ['Expect separate bills. Owning the property, belonging to the club and belonging to the village association are three different things.'],
      points: [
        { title: 'Club', text: 'Joining fee and annual dues under the club’s by-laws.' },
        { title: 'Master association', text: 'Security, roads, landscaping, lakes and cable, a capital contribution at purchase, and architectural review.' },
        { title: 'Village association', text: 'Condo association or HOA dues, reserves, special assessments, rental and pet rules.' },
        { title: 'Condo inspections', text: 'Buildings of three or more habitable stories fall under Florida milestone inspection and structural reserve study rules. Ask for the reports and any assessment.' },
        { title: 'Insurance and reserves', text: 'Read the master policy, your own HO-6 quote, the budget and the reserve schedule before the document review period ends.' },
        { title: 'Daily details', text: 'Parking, guest passes, patios or screened porches and what you can see from them differ building by building.' },
      ],
      links: [
        { label: 'Florida condo buyer’s due-diligence checklist', href: '/florida-condo-buyers-due-diligence-checklist' },
        { label: 'Boca West Master Association', href: 'https://bocawestmaster.com/governance/' },
      ],
    },
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'Background',
      title: 'An Arvida country club that became member-owned',
      paragraphs: [
        'Arvida, which also controlled the Boca Raton hotel, built golf here in the late 1960s as a country club away from the beach, after helping bring a Turnpike interchange to Glades Road. It began developing the community in 1971 and the first condominiums opened in 1974. Most villas, townhomes and patio homes followed through the 1980s, and Akoya, a 10-story condo building, was added in 2019.',
        'Members have owned the club facilities since 1991 and elect a 15-member Board of Governors.',
      ],
    },
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'Community map',
      title: 'Where the villages sit',
      paragraphs: [
        'Boca West lies between Yamato Road and Glades Road, from the Turnpike east toward Jog Road, with entrances on Glades Road, Jog Road and Yamato Road.',
      ],
      map: true,
    },
    {
      id: 'due-diligence',
      nav: 'Buying',
      eyebrow: 'Before you buy',
      title: 'What to check on the home itself',
      points: [
        { title: 'Age and updates', text: 'Much of Boca West dates from the 1970s and 1980s. Ask about plumbing, electrical panel, roof, windows and air conditioning.' },
        { title: 'Flood zone', text: 'Check the FEMA flood zone for the address and ask your lender and insurer what they require.' },
        { title: 'Permits', text: 'Renovations in unincorporated Palm Beach County are permitted by the county, plus association approval.' },
        { title: 'Sun and shade', text: 'Patio exposure depends on which way the unit or home faces.' },
      ],
      links: [
        { label: 'Check sun and shade for an address', href: '/sun-shade?address=20583+Boca+West+Dr%2C+Boca+Raton&lat=26.37553&lng=-80.15686' },
      ],
    },
    {
      id: 'compare',
      nav: 'Compare',
      eyebrow: 'Also consider',
      title: 'Boca West and the other Boca Raton clubs',
      paragraphs: [
        'Choose Boca West for scale: four courses, three clubhouses and a wide range of condos and villas. Broken Sound has two courses and a non-golf category inside city limits. Woodfield is mostly larger single-family homes. Compare membership rules before you compare houses.',
      ],
      links: [
        { label: 'Broken Sound homes for sale', href: '/communities/broken-sound' },
        { label: 'Woodfield Country Club homes for sale', href: '/communities/woodfield-country-club' },
        { label: 'Royal Palm Yacht & Country Club homes for sale', href: '/communities/royal-palm-yacht-cc' },
      ],
    },
  ],
  sell: {
    title: 'Selling in Boca West',
    paragraphs: ['With dozens of villages, a buyer can find something close to your home quickly. Price and presentation have to reflect what yours does better.'],
    points: [
      { title: 'Village and building', text: 'Floor, plan, exposure and view, stated plainly.' },
      { title: 'Updates', text: 'Kitchen, baths, floors, windows and mechanicals with dates.' },
      { title: 'Association picture', text: 'Current dues, reserves, inspection reports and any approved assessment, ready before the first offer.' },
      { title: 'Membership', text: 'Current joining terms for a buyer and your own account in good standing.' },
      { title: 'Active competition', text: 'Buyers compare you with homes listed now in the same village, so price against them, not only past sales.' },
      { title: 'Why estimates miss', text: 'Automated values blend villages, floors and renovation levels that buyers treat as different homes.' },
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
    { q: 'Is membership mandatory at Boca West?', a: 'Yes. Anyone who takes title must hold at least a Social membership. Racquet and Golf memberships are optional add-ons.' },
    { q: 'Is Boca West inside the City of Boca Raton?', a: 'No. It has a Boca Raton mailing address but sits in unincorporated Palm Beach County.' },
    { q: 'Are there houses as well as condos?', a: 'Yes. Villages include garden and mid-rise condos, townhomes and villas, patio homes and custom single-family estates.' },
    { q: 'How many golf courses are there?', a: 'Four 18-hole courses, known as Palmer I, Fazio II, Palmer III and Dye IV.' },
    { q: 'Does buying a home include a golf membership?', a: 'No. Ownership requires Social membership. Golf is a separate add-on with its own fees and rules.' },
    { q: 'What should condo buyers ask for?', a: 'The budget, reserve study, any milestone inspection report, pending assessments, master insurance, and the leasing and pet rules.' },
  ],
  sources: [
    { label: 'Boca West Country Club', url: 'https://www.bocawestcc.org/' },
    { label: 'Boca West Country Club: experience and membership', url: 'https://www.bocawestcc.org/experience/' },
    { label: 'Boca West Master Association: governance', url: 'https://bocawestmaster.com/governance/' },
    { label: 'Boca West village pages (on-site brokerage)', url: 'https://bocawest.com/neighborhoods/' },
    { label: 'Boca Raton Historical Society', url: 'https://bocahistory.org/virtual-exhibition/those-were-the-days/' },
    { label: 'Fry/Straka golf course architects', url: 'https://www.frystraka.com/news/boca-west-2026-04-06' },
    { label: 'Florida Statutes 553.899: milestone inspections', url: 'https://www.flsenate.gov/Laws/Statutes/2025/553.899' },
    { label: 'Palm Beach County property and parcel records', url: 'https://www.pbcpao.gov/' },
  ],
  disclaimer:
    'DO Homes Group is not Boca West Country Club and does not sell memberships. Counts come from county records and the associations, retrieved December 2026. Membership terms, fees, rules and facilities change; confirm everything with the club and associations before you sign.',
  map: {
    description: 'Map of Boca West west of Boca Raton with its villages, clubhouse and entrances',
    caption: 'Approximate outline drawn around the recorded plats. Entrance positions are approximate. Tap a point for its name.',
    attribution: 'Palm Beach County parcel records',
    boundary: BOCA_WEST_BOUNDARY,
    points: [
      { label: 'Main clubhouse', detail: '20583 Boca West Drive', position: [-80.15686, 26.37553], showLabel: true },
      { label: 'Glades Road entrance', position: [-80.1588, 26.3715] },
      { label: 'Jog Road entrance', position: [-80.14768, 26.37948] },
      { label: 'Yamato Road entrance', position: [-80.1566, 26.3941] },
      ...BOCA_WEST_VILLAGE_POINTS,
    ],
  },
}
