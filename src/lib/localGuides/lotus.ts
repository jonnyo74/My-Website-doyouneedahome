// Lotus (the original GL Homes community), unincorporated Palm Beach County with
// a Boca Raton address. Facts checked 2026-12-12; the record of every source is
// docs/batch-2/lotus-research.md. Lotus Palm and Lotus Edge are separate
// communities and never belong in this scope.
//
// LISTING SCOPE (verified 2026-12-12): the MLS files these homes under "Lotus"
// and under spellings of the Bridges Mizner plat name, many cut off partway.
// All 10 active and 126 recent sold listings returned were original Lotus homes.
// Never add "Bridges Mizner Pud" on its own (that reaches The Bridges in Delray
// Beach) and never drop the Boca Raton city pin.

import type { AbacoaScope, ScopeLocation } from '../abacoaScopes.ts'
import { YLOPO_ALIASES } from '../ylopoAliases.ts'
import { LOTUS_BOUNDARY } from './lotusGeometry.ts'
import { LOTUS_MODELS } from './lotusModels.ts'
import { guideSearchUrl } from './search.ts'
import type { GuidePhoto, LocalGuide } from './types.ts'

const at = (key: 'community' | 'subdivision', name: string): ScopeLocation => ({ [key]: name, city: 'Boca Raton', state: 'FL' })

export const LOTUS_LOCATIONS: ScopeLocation[] = [
  at('community', 'Lotus'),
  at('subdivision', 'Lotus'),
  ...[
    ...YLOPO_ALIASES.Lotus,
    'Bridges Mizner Pud Bridges South Pl Six',
    'Bridges Mizner Pud Bridges South Plat Two',
  ].map((n) => at('subdivision', n)),
]

export const LOTUS_SCOPE: AbacoaScope = {
  slug: 'lotus',
  name: 'Lotus',
  kind: 'hub',
  status: 'verified',
  cities: ['BOCA RATON'],
  area: 'Boca Raton',
  locations: LOTUS_LOCATIONS,
  evidence: ['2026-12-12: 10 active and 126 recent sold listings returned, all on original Lotus parcels.'],
}

const photo = (file: string, alt: string, portrait = false): GuidePhoto => ({
  src: `/images/lotus/${file}.jpg`,
  width: portrait ? 1200 : file === 'lotus-pickleball-courts' ? 1600 : 2048,
  height: portrait ? 1600 : file === 'lotus-pickleball-courts' ? 1200 : 1536,
  alt,
  credit: 'Photo by John Oliver',
})

export const LOTUS: LocalGuide = {
  slug: 'lotus',
  factsBelowListings: true,
  name: 'Lotus',
  citySlug: 'boca-raton',
  cityName: 'Boca Raton',
  locality: 'Boca Raton',
  postalCode: '33496',
  eyebrow: 'Guard-gated GL Homes community · West Boca Raton',
  h1: 'Lotus Boca Raton Homes for Sale',
  intro:
    'Lotus is a guard-gated community of 804 single-family homes on Lyons Road in west Boca Raton, built by GL Homes from 2018 to 2024 around a resort-style clubhouse. It has no golf course and no golf membership. It is a separate community from Lotus Palm and Lotus Edge.',
  meta: {
    title: 'Lotus Boca Raton Homes for Sale | GL Homes Resales',
    description:
      'Lotus Boca Raton homes for sale: live listings and recent sales, all 16 GL Homes models, amenities, HOA rules, and how Lotus differs from Lotus Palm and Lotus Edge.',
  },
  dateModified: '2026-12-12',
  reviewedLabel: 'December 2026',
  hero: {
    src: '/images/lotus/lotus-resort-pool.jpg',
    width: 2048,
    height: 1536,
    alt: 'The resort pool and clubhouse at Lotus in west Boca Raton, with loungers and cabanas',
    caption: 'The resort pool and clubhouse at Lotus.',
    credit: 'Photo by John Oliver',
  },
  quickFacts: [
    { label: 'Homes', value: '804 single-family, one and two stories' },
    { label: 'Built', value: '2018 to 2024, by GL Homes' },
    { label: 'Gate', value: 'Manned 24 hours' },
    { label: 'Golf', value: 'None' },
  ],
  listings: {
    scope: LOTUS_SCOPE,
    noun: 'homes',
    areaNote: 'Listings filed under Lotus or its recorded plat names with a Boca Raton address. Lotus Palm and Lotus Edge are not included.',
    intro: 'Homes currently listed in the original Lotus, newest first. There is no minimum price on this search.',
  },
  searches: [
    { label: 'All Lotus homes for sale', href: guideSearchUrl('Boca Raton', LOTUS_LOCATIONS, {}) },
  ],
  sold: {
    id: 'lotus',
    name: 'Lotus',
    locations: LOTUS_LOCATIONS,
    propertyTypes: [],
    fullSearchUrl: guideSearchUrl('Boca Raton', LOTUS_LOCATIONS, { sold: true }),
  },
  soldNoun: 'homes',
  soldNote: 'Model, lake or interior lot, pool and finishes move prices a long way. Compare the same plan where you can.',
  sections: [
    {
      id: 'three-communities',
      nav: 'Lotus vs Palm vs Edge',
      eyebrow: 'Know which one you are buying',
      title: 'Lotus, Lotus Palm and Lotus Edge are three different communities',
      paragraphs: [
        'GL Homes used the Lotus name three times. Each has its own gate, clubhouse and homeowners association, and a home in one gives no access to the others. The listings and sales on this page are the original Lotus only.',
      ],
      table: {
        label: 'Lotus, Lotus Palm and Lotus Edge compared',
        head: ['', 'Lotus', 'Lotus Palm', 'Lotus Edge'],
        rows: [
          ['Homes', '804', '525', 'About 650 planned'],
          ['Built', '2018 to 2024', '2023 to 2025', 'From 2024'],
          ['Clubhouse', 'Its own, opened by 2022', 'Its own', 'Its own, opened in 2026; the builder states 39,000 total sq ft'],
          ['How you buy', 'Resale', 'Resale; check GL Homes for any builder homes', 'Check GL Homes for builder availability, or resale'],
        ],
        note: 'Home counts for Lotus and Lotus Palm are county parcel records; the Lotus Edge count and clubhouse size come from published marketing.',
      },
      links: [
        { label: 'GL Homes: Lotus Edge', href: 'https://www.glhomes.com/lotus-edge/' },
        { label: 'New construction communities we follow', href: '/new-communities' },
      ],
    },
    {
      id: 'models',
      nav: 'Models',
      eyebrow: 'Fiji and Bali collections',
      title: 'The 16 Lotus floor plans',
      paragraphs: [
        'The Fiji collection has ten plans and the Bali collection six. Bali homes generally have three-car garages or more. Select and Premium are exterior elevation names, not sizes. Builder options and later owner changes mean two homes of one model can differ, so verify the home itself.',
      ],
      table: {
        label: 'Original Lotus floor plans',
        head: ['Model', 'Collection', 'Beds', 'Baths', 'Living sq ft', 'Garage', 'Stories', 'Elevations', 'Flex space'],
        rows: LOTUS_MODELS.map((m) => [
          m.name, m.collection, m.beds, m.baths, m.livingSqft.toLocaleString('en-US'), `${m.garage}-car`, String(m.stories), m.elevations, m.options ?? '—',
        ]),
        note: 'Builder plan figures as reproduced by brokerage floor-plan pages, checked December 2026. Total area under roof runs about 2,675 to 5,299 sq ft in Fiji and 3,736 to 6,736 in Bali. County lot widths are mostly about 50 or 62 feet; model availability by lot varies. Ask for the plan and survey for any home you are considering.',
      },
    },
    {
      id: 'features',
      nav: 'Luxury features',
      eyebrow: 'Seen firsthand',
      title: 'What a well-equipped lake-front Lotus home can include',
      paragraphs: [
        'These come from a lake-front Sumatra in the Bali collection that our team has marketed. They are not standard on every home, and this home is not offered here; its own page shows its current status.',
      ],
      points: [
        { title: 'Water behind the pool', text: 'A lake-front homesite with open water beyond an oversized custom saltwater pool, heated, on a marble deck.' },
        { title: 'Outdoor living', text: 'Nearly 36 feet of covered patio and a cabana bath that opens to the pool deck.' },
        { title: 'Suites', text: 'Five bedrooms, each with its own bath, with the primary suite on the first floor.' },
        { title: 'Storm and power', text: 'Impact glass throughout and a whole-house standby generator.' },
        { title: 'Garage and finishes', text: 'Three-car garage with epoxy floors, central vacuum, quartz kitchen with cabinets to the ceiling.' },
        { title: 'Rooms that flex', text: 'Media room, loft, mirrored gym and den, without giving up a bedroom.' },
      ],
      links: [{ label: 'See the 8804 Skyward Street feature page', href: '/listings/8804-skyward-street' }],
    },
    {
      id: 'amenities',
      nav: 'Amenities',
      eyebrow: 'The clubhouse',
      title: 'What the association runs',
      points: [
        { title: 'Pools', text: 'Resort pool with cabanas, lap pool, spa and water play area.' },
        { title: 'Racquets', text: 'Seven lighted clay tennis courts, one hard court and six pickleball courts.' },
        { title: 'Indoor', text: 'Fitness center, air-conditioned indoor sports court, game room, card room, lounge and children’s playroom.' },
        { title: 'Dining', text: 'Luna Bistro by the pool. Meals are billed separately from the association fee.' },
        { title: 'Outdoors', text: 'Basketball, a party pavilion and a shaded playground.' },
        { title: 'Social', text: 'A social director runs a monthly calendar of classes and events.' },
      ],
      photos: [
        photo('lotus-clubhouse-exterior', 'Lotus clubhouse seen from the drive with royal palms'),
        photo('lotus-pool-deck', 'Rows of loungers and shade cabanas on the Lotus pool deck'),
        photo('lotus-indoor-sports-court', 'The indoor sports court at Lotus'),
        photo('lotus-fitness-cardio', 'Cardio machines along the window wall of the Lotus fitness center'),
        photo('lotus-pickleball-courts', 'Blue hard courts at Lotus seen from the pavilion'),
        photo('lotus-clay-court', 'A clay tennis court at Lotus', true),
        photo('lotus-kids-playroom', 'Indoor children’s playroom with a soft-play frame at Lotus'),
        photo('lotus-club-sign', 'Club Lotus sign outside the clubhouse', true),
        photo('lotus-entrance-monument', 'Entrance monument and water feature for Lotus on Lyons Road'),
      ],
    },
    {
      id: 'association',
      nav: 'HOA',
      eyebrow: 'Fees and rules',
      title: 'What the association covers and asks',
      paragraphs: [
        'Lotus has a mandatory homeowners association. There is no golf or club membership to buy. Assessments are billed quarterly, so compare the whole monthly cost, not the headline figure.',
      ],
      points: [
        { title: 'Included', text: 'Manned gate, common areas, clubhouse, social programming and lawn care for each home: mowing, trimming, weeding, fertilizing, pest spraying and mulching. Replacing dead sod, trees and shrubs is the owner’s cost, as are the roof and driveway.' },
        { title: 'At closing', text: 'The buyer pays a capital contribution of two quarterly assessments.' },
        { title: 'Approval', text: 'Every sale and lease needs an application and a certificate of approval.' },
        { title: 'Exterior changes', text: 'The architectural committee approves them, including pools and screens.' },
        { title: 'Leasing and pets', text: 'The recorded rules set a seven-month minimum lease, one lease in any 12 months, whole home only. Household pets are allowed; pit bull types, Rottweilers, Presa Canarios and dogs classed as dangerous are not. Check for later amendments.' },
        { title: 'Documents', text: 'Read the declaration, rules, budget, reserves and any special assessment during your inspection period.' },
      ],
      links: [{ label: 'Lotus association management page', href: 'https://www.grsmgt.com/association/lotus-hoa/' }],
    },
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'Community map',
      title: 'Plats, gate and clubhouse',
      paragraphs: ['Lotus runs east from Lyons Road toward Florida’s Turnpike, north of Clint Moore Road. The gate is just inside the Lyons Road entrance and the clubhouse is toward the east end. Delray Marketplace is a few minutes north.'],
      map: true,
      table: {
        label: 'Lotus recorded plats',
        head: ['Bridges South plat', 'Homes', 'Some of its streets'],
        rows: [
          ['One', '184', 'Rainstream Rd, Skyward St, Aquavera Way'],
          ['Two', '28', 'Pagoda Palms Dr, Rainstream Rd'],
          ['Three', '116', 'Apple Falls Ln, Sea Blossom Way'],
          ['Four', '0', 'Entry road and clubhouse tract'],
          ['Five', '119', 'Wandering Wave Ave, Dream Falls St'],
          ['Six', '205', 'Sparkling River Rd, Oceanus Dr'],
          ['Six, Replat 1', '5', 'Sparkling River Rd'],
          ['Seven', '147', 'Rainbow Falls Trl, Watersprite Lakes Rd'],
        ],
        note: 'County parcel counts: 804 homes. Lake and interior position varies lot by lot; check the survey.',
      },
    },
    {
      id: 'buying',
      nav: 'Buying',
      eyebrow: 'Resale or new',
      title: 'What to weigh before you buy a Lotus resale',
      paragraphs: [
        'A new build lets you choose the lot and finishes and comes with a builder warranty, but you wait, and landscaping, window coverings and a pool often cost extra. A resale is finished, usually landscaped, and lets you see the view and neighbors first.',
      ],
      points: [
        { title: 'Warranty', text: 'Ask what remains of the builder warranty and whether it transfers.' },
        { title: 'Lot and view', text: 'Lake and interior lots differ in price. Stand in the back yard before you price the view.' },
        { title: 'Exposure', text: 'Which way the pool faces decides afternoon sun and shade.' },
        { title: 'Pool', text: 'Check the permit, equipment age, heater, safety barrier and any enclosure.' },
        { title: 'Hurricane and insurance', text: 'Confirm impact openings, get a wind-mitigation report and price insurance early.' },
        { title: 'Inspection', text: 'A young home still needs a full inspection, including roof, drainage and air conditioning.' },
      ],
      links: [
        { label: 'Check sun and shade for an address', href: '/sun-shade?address=Lotus%2C+Boca+Raton&lat=26.4200&lng=-80.1800' },
        { label: 'Seven Bridges homes, another GL Homes community nearby', href: '/communities/seven-bridges' },
      ],
    },
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'Background',
      title: 'The Bridges South plats',
      paragraphs: [
        'GL Homes opened Lotus model sales around the start of 2019 on land platted as Bridges South within the Bridges Mizner planned development, which is why so many listings carry that name. Construction ran through 2024. Lotus sits in unincorporated Palm Beach County, so county rules and permits apply, not the City of Boca Raton’s.',
      ],
    },
  ],
  sell: {
    title: 'Selling in Lotus',
    paragraphs: ['Your buyer is comparing your home with other resales and with the builder. An automated estimate reads square footage and little else.'],
    points: [
      { title: 'Model and collection', text: 'Name the plan, elevation and options, and show the floor plan.' },
      { title: 'Homesite', text: 'Lake or interior, lot size and which way the back faces.' },
      { title: 'Upgrades', text: 'Pool, summer kitchen, generator, impact glass, floors, closets and garage, with dates and permits.' },
      { title: 'Builder competition', text: 'Price against what a buyer would spend to add the same things to a new home.' },
      { title: 'Comparable sales', text: 'Pull sales by address and plat, not by the word Lotus, which misses homes filed under plat names.' },
      { title: 'Active competition', text: 'Study the listings above that share your model or lot type.' },
    ],
  },
  related: [
    { label: 'Boca Raton homes and neighborhoods', href: '/communities/boca-raton' },
    { label: 'Palm Beach County market report', href: '/palm-beach-county-market-report' },
    { label: 'What is your home worth', href: '/value' },
  ],
  reading: [
    { label: 'Best neighborhoods in Boca Raton', href: '/blog/best-neighborhoods-in-boca-raton-florida' },
    { label: 'Palm Beach County and Treasure Coast relocation guide', href: '/palm-beach-county-treasure-coast-relocation-guide' },
  ],
  faqs: [
    { q: 'Does Lotus have a golf course?', a: 'No. Lotus is built around its clubhouse, pools, indoor sports court, tennis and pickleball. There is no golf membership.' },
    { q: 'Is Lotus a 55+ community?', a: 'No. It is not age-restricted.' },
    { q: 'Is Lotus the same as Lotus Palm or Lotus Edge?', a: 'No. They are three separate GL Homes communities with their own gates, clubhouses and associations.' },
    { q: 'Why does a search for “Lotus” miss some homes?', a: 'Many listings carry the recorded plat name, Bridges Mizner PUD Bridges South, sometimes cut off partway. The search on this page includes the spellings we have found.' },
    { q: 'What does the HOA fee cover?', a: 'The gate, common areas, clubhouse, social programming and lawn maintenance for each home. Buyers also pay a capital contribution at closing. Confirm current amounts with the association.' },
    { q: 'Can I rent out a Lotus home?', a: 'Yes, with association approval. The recorded rules require a lease of at least seven months and allow one lease in any 12 months.' },
    { q: 'Is Lotus inside the City of Boca Raton?', a: 'No. It is in unincorporated Palm Beach County with a Boca Raton mailing address.' },
  ],
  sources: [
    { label: 'Palm Beach County property and parcel records', url: 'https://www.pbcpao.gov/' },
    { label: 'GRS Community Management: Lotus association', url: 'https://www.grsmgt.com/association/lotus-hoa/' },
    { label: 'Lotus association documents and rules', url: 'https://www.grsmgt.com/association/lotus-hoa/association-documents/' },
    { label: 'Lotus floor plans, Premier Living', url: 'https://www.premierlivingfl.com/community/lotus' },
    { label: 'GL Homes: Lotus Edge', url: 'https://www.glhomes.com/lotus-edge/' },
  ],
  disclaimer:
    'DO Homes Group is not GL Homes or the Lotus association. Facts were retrieved December 2026. Plans, amenities, fees and rules change; confirm them for the home with the association and the county before you sign.',
  map: {
    description: 'Map of the original Lotus community in west Boca Raton with its gate and clubhouse',
    caption: 'Outline drawn around the eight recorded Bridges South plats. Gate and clubhouse positions are approximate.',
    attribution: 'Palm Beach County parcel records',
    boundary: LOTUS_BOUNDARY,
    points: [
      { label: 'Gatehouse', detail: 'Lyons Road entrance', position: [-80.1851, 26.4205], showLabel: true },
      { label: 'Clubhouse', detail: '8190 Paradise Bay Avenue', position: [-80.1735, 26.42], showLabel: true },
    ],
  },
}
