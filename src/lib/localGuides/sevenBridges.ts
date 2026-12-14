// Seven Bridges, unincorporated Palm Beach County (Delray Beach mailing address).
// Facts checked 2026-12-12; the record of every source is
// docs/batch-3/seven-bridges-research.md, and the plan list is
// docs/batch-3/seven-bridges-models.json.
//
// LISTING SCOPE (verified 2026-12-12): the MLS files Seven Bridges under the
// community "Seven Bridges" (plus "7 Bridges" and other variants) and, where the
// community field is blank, under the recorded plat names "Hyder Agr Pud Pl n".
// Every location is pinned to the Delray Beach mailing city: Boca Bridges, the
// GL community to the south, is recorded as "Hyder Agr Pud South Plat ..." with
// a Boca Raton address, and The Bridges across Lyons Road uses its own "Bridges"
// plat names. Of 13 active and 106 sold rows returned, all but two fell inside
// the county outline; those two are Seven Bridges street addresses whose MLS
// map pin sits miles away, so this scope does not filter by map position.

import type { AbacoaScope, ScopeLocation } from '../abacoaScopes.ts'
import { guideSearchUrl } from './search.ts'
import { SEVEN_BRIDGES_MODELS } from './sevenBridgesModels.ts'
import type { LngLat, LocalGuide } from './types.ts'

const at = (key: 'community' | 'subdivision', name: string): ScopeLocation => ({ [key]: name, city: 'Delray Beach', state: 'FL' })

export const SEVEN_BRIDGES_LOCATIONS: ScopeLocation[] = [
  at('community', 'Seven Bridges'),
  at('subdivision', 'Seven Bridges'),
  at('community', '7 Bridges'),
  ...['Hyder Agr Pud Pl 1', 'Hyder Agr Pud Pl 2', 'Hyder Agr Pud Pl 3', 'Hyder Agr Pud Pl 4 Repl', 'Hyder Agr Pud Pl 5', 'Hyder Agr Pud Pl 6', 'Hyder Agr Pud Pl 7', 'Hyder Agr Pud Pl 8'].map((n) =>
    at('subdivision', n),
  ),
]

/** Union of the HYDER AGR PUD PL 1-9 parcels, simplified (Palm Beach County parcel layer, 2026-12-12). About 417 acres. */
export const SEVEN_BRIDGES_BOUNDARY: LngLat[] = [
  [-80.20385, 26.43687], [-80.1959, 26.43695], [-80.19588, 26.43509], [-80.19795, 26.43503], [-80.19794, 26.43321],
  [-80.19889, 26.4332], [-80.19895, 26.43315], [-80.19894, 26.43147], [-80.19888, 26.4314], [-80.18778, 26.43151],
  [-80.18771, 26.42515], [-80.18788, 26.42502], [-80.18787, 26.42422], [-80.1877, 26.42414], [-80.1877, 26.42403],
  [-80.20369, 26.42396], [-80.20385, 26.43687],
]

export const SEVEN_BRIDGES_SCOPE: AbacoaScope = {
  slug: 'seven-bridges',
  name: 'Seven Bridges',
  kind: 'hub',
  status: 'verified',
  cities: ['DELRAY BEACH'],
  area: 'Delray Beach',
  prefixes: ['SEVEN BRIDGES'],
  locations: SEVEN_BRIDGES_LOCATIONS,
  evidence: [
    '2026-12-12: 13 active rows returned, all inside the county outline of the Hyder AGR PUD plats 1 to 9.',
    '2026-12-12: 104 of 106 sold rows inside the outline; the other two are Seven Bridges addresses (Corvino Court, Cabernet Drive) with a misplaced MLS map pin, so no position filter is applied.',
    'Boca Bridges (Hyder Agr Pud South Plat, Boca Raton) and The Bridges (Bridges Pl, across Lyons Road) are not in any location.',
  ],
}

const CLUBHOUSE: LngLat = [-80.1998, 26.4281]
const search = (propertyTypes: string[]) => guideSearchUrl('Delray Beach', SEVEN_BRIDGES_LOCATIONS, { propertyTypes })
const fmt = (n: number) => n.toLocaleString('en-US')

export const SEVEN_BRIDGES: LocalGuide = {
  slug: 'seven-bridges',
  name: 'Seven Bridges',
  citySlug: 'delray-beach',
  cityName: 'Delray Beach',
  locality: 'Delray Beach',
  postalCode: '33446',
  eyebrow: 'GL Homes community · Unincorporated Palm Beach County',
  h1: 'Seven Bridges Delray Beach Homes for Sale',
  intro:
    'Seven Bridges is a GL Homes community of 701 single-family homes built from 2015 to 2020 between Lyons Road and State Road 7, west of Delray Beach. It has a Delray Beach address but sits in unincorporated Palm Beach County, inside the Agricultural Reserve. There is a large clubhouse and no golf course.',
  meta: {
    title: 'Seven Bridges Homes for Sale | Delray Beach GL Homes',
    description:
      'Seven Bridges Delray Beach homes for sale: live listings, recent sales, all 33 GL floor plans, clubhouse, HOA, map and how it differs from The Bridges and Lotus.',
  },
  dateModified: '2026-12-12',
  reviewedLabel: 'December 2026',
  hero: {
    src: '/images/seven-bridges/seven-bridges-aerial.jpg',
    width: 2000,
    height: 1140,
    alt: 'Aerial view of Seven Bridges: rows of single-family homes on peninsulas between lakes, the main boulevard crossing the water, and the clubhouse with tennis courts and pools at left',
    caption: 'Seven Bridges from above: the clubhouse and courts at left, with homes on fingers of land between the lakes.',
    credit: 'Aerial: Palm Beach County, 2023',
  },
  quickFacts: [
    { label: 'Homes', value: '701 single-family, built 2015 to 2020' },
    { label: 'Floor plans', value: '33 GL Homes plans in four collections' },
    { label: 'Jurisdiction', value: 'Unincorporated Palm Beach County' },
    { label: 'Golf', value: 'None; tennis, pickleball and a large clubhouse' },
  ],
  listings: {
    scope: SEVEN_BRIDGES_SCOPE,
    noun: 'homes',
    areaNote:
      'Listings the MLS files under Seven Bridges or its recorded Hyder AGR PUD plat names with a Delray Beach address. The Bridges, Boca Bridges and the Lotus communities are left out.',
    intro: 'Homes currently listed inside Seven Bridges, newest first. There is no minimum price on this search.',
  },
  searches: [{ label: 'Single-family homes', href: search(['house']) }],
  sold: {
    id: 'seven-bridges',
    name: 'Seven Bridges',
    locations: SEVEN_BRIDGES_LOCATIONS,
    propertyTypes: [],
    pages: 2,
    fullSearchUrl: guideSearchUrl('Delray Beach', SEVEN_BRIDGES_LOCATIONS, { sold: true }),
  },
  soldNoun: 'homes',
  soldNote: 'A one-story Summit and a two-story Palazzo are different markets. Compare sales of the same plan, or the same size and lot, first.',
  sections: [
    {
      id: 'compare-bridges',
      nav: 'Which Bridges?',
      eyebrow: 'Know which one you are buying',
      title: 'Seven Bridges, The Bridges, Boca Bridges and the Lotus communities',
      paragraphs: [
        'GL Homes built several communities along Lyons Road with similar names and the same collection names. The Bridges sits directly across Lyons Road, and its entry road meets Lyons at the same intersection as Seven Bridges. Boca Bridges is directly south, shares the State Road 7 entry road, and has a Boca Raton address. Each is a separate community with its own homeowners association. The listings on this page are Seven Bridges only.',
      ],
      table: {
        label: 'Seven Bridges and nearby GL Homes communities',
        head: ['', 'Seven Bridges', 'The Bridges', 'Boca Bridges', 'Lotus', 'Lotus Palm', 'Lotus Edge'],
        rows: [
          ['Where', 'West of Lyons Rd, east of SR 7', 'East of Lyons Rd, opposite Seven Bridges', 'Directly south of Seven Bridges', 'East of Lyons Rd, south of The Bridges', 'West Boca', 'West Boca'],
          ['Mailing city', 'Delray Beach', 'Delray Beach', 'Boca Raton', 'Boca Raton', 'Boca Raton', 'Boca Raton'],
          ['Recorded as', 'Hyder AGR PUD Pl 1 to 9', 'Bridges Pl 1 to 8', 'Hyder AGR PUD South Plat', 'Bridges Mizner PUD', 'Boca Raton Golf Course PUD', 'Johns West PUD'],
          ['Homes', '701', '591', '504', '804', '525', 'About 650 planned'],
          ['Built', '2015 to 2020', '2012 to 2016', '2016 to 2023', '2018 to 2024', '2023 to 2025', 'From 2024'],
        ],
        note: 'County parcel counts and years, December 2026; Lotus Edge is a planned figure. Model names such as Somerset or Coronado appear in more than one of these communities, so a model name in a listing does not prove which community it is in. Check the address.',
      },
      links: [{ label: 'Lotus homes for sale', href: '/communities/lotus' }],
    },
    {
      id: 'models',
      nav: 'Floor plans',
      eyebrow: 'Atlantic, Pacific, Coastal and Empire',
      title: 'The 33 Seven Bridges floor plans',
      paragraphs: [
        'GL launched Seven Bridges in 2014 with 21 plans and offered 29 by 2016; across both lineups it sold 33 plan numbers in four collections. The Empire collection holds the largest plans, most with four-car garages. Two homes of the same plan can differ: buyers chose optional rooms, and owners have changed homes since.',
      ],
      table: {
        label: 'Seven Bridges GL Homes floor plans',
        head: ['Plan', 'Collection', 'Beds', 'Baths', 'Living sq ft', 'Total sq ft', 'Garage', 'Stories', 'Offered', 'Rooms and options'],
        rows: SEVEN_BRIDGES_MODELS.map((m) => [
          m.name, m.collection, String(m.beds), m.baths, fmt(m.livingSqft), fmt(m.totalSqft), `${m.garage}-car`, String(m.stories), m.offered, m.rooms ?? '—',
        ]),
        note: 'GL Homes plan figures from the builder’s Seven Bridges pages as archived in May 2014 and May 2016. Living area is GL’s air-conditioned figure, measured from the outside of exterior walls. Brokers quote 28 models and a 2016 newspaper report 27; the archived builder page lists 29 at once.',
      },
      points: [
        { title: 'Most common sizes', text: 'County living areas cluster near the Summit, Somerset, Vizcaya, Anabelle, Colonnade Grande and Palazzo sizes; 62 homes sit at the Anabelle’s size alone. The county does not record plan names, so confirm the plan for any home.' },
        { title: 'One story', text: 'County records show 207 one-story homes, from the 2,450 sq ft Summit to the Empire collection’s Versailles, Windsor and Belvedere.' },
        { title: 'Largest homes', text: 'The Palazzo and Vanderbilt run past 7,500 sq ft of living area; county records show 52 homes at that size or larger.' },
        { title: 'Lot widths', text: 'Measured from county parcels, median lots run about 55 feet wide in the zero-lot-line sections and 78 to 100 feet in the estate sections. Ask for the survey.' },
      ],
      inquiry: { type: 'collection-comparison', label: 'Compare the Home Collections' },
    },
    {
      id: 'homes',
      nav: 'Sections',
      eyebrow: 'Where the plans sit',
      title: 'Eight plats, two kinds of lot',
      paragraphs: [
        'The county records Seven Bridges as eight residential plats. In 429 of the 701 homes the county building type is zero-lot-line: the house sits on one side line of the lot, giving a usable side yard on the other. The rest, including every home in Plats 4 Replat, 5 and 8, are on wider estate lots.',
      ],
      table: {
        label: 'Seven Bridges homes by recorded plat',
        head: ['Plat', 'Homes', 'Main streets', 'Built'],
        rows: [
          ['Hyder AGR PUD Pl 1', '130', 'Pavilion Way, Moriset Ct, Pierre Cir, Tropez Ln', '2015 to 2017'],
          ['Hyder AGR PUD Pl 2', '16', 'Picardy Way', '2015 to 2020'],
          ['Hyder AGR PUD Pl 3', '157', 'Eden Roc Ct, Labelle Ct, Fleur De Lis Way, Moritz Way, Germaine Dr', '2015 to 2019'],
          ['Hyder AGR PUD Pl 4 Replat', '40', 'Matisse Dr, Balenciaga Ct', '2017 to 2019'],
          ['Hyder AGR PUD Pl 5', '60', 'Strasbourg Ln, Montpellier Dr, Cannes St', '2016 to 2020'],
          ['Hyder AGR PUD Pl 6', '119', 'Pantheon Pass, Vitrail Ln', '2016 to 2019'],
          ['Hyder AGR PUD Pl 7', '126', 'Cabernet Dr, Bozzano Dr, Corvino Ct', '2017 to 2019'],
          ['Hyder AGR PUD Pl 8', '53', 'Rennes Ln, Couture Ct', '2018 to 2019'],
        ],
        note: 'Palm Beach County parcel and plat records, December 2026. Plat 4, Plat 3 Replat and Plat 9 hold the clubhouse, lakes and common areas.',
      },
    },
    {
      id: 'amenities',
      nav: 'Amenities',
      eyebrow: 'The clubhouse',
      title: 'What the association runs',
      paragraphs: [
        'The clubhouse sits on a nine-acre tract off Cabernet Drive. County records show about 26,900 sq ft in the main building plus a 2,300 sq ft second building; GL marketed it at 27,000 sq ft in 2014 and 30,000 in 2019.',
      ],
      points: [
        { title: 'Tennis', text: 'Twelve Har-Tru courts and one hard court, as marketed and as seen on the 2023 county aerial.' },
        { title: 'Pickleball', text: 'Courts added in 2025 according to county records. Ask how many and how they are booked.' },
        { title: 'Pools', text: 'A resort pool, a lap pool, a spa and a children’s water play area.' },
        { title: 'Indoor', text: 'GL built a fitness center, group fitness studio, indoor sports court, card and game rooms and a children’s room. Ask what each is used for today.' },
        { title: 'Outdoors', text: 'A full basketball court, playground, open field and party pavilion.' },
        { title: 'Dining', text: 'GL opened a restaurant in the clubhouse. Ask who runs it now and how it is billed.' },
      ],
      note: 'There is no golf course, and no club membership beyond the homeowners association.',
    },
    {
      id: 'hoa',
      nav: 'HOA',
      eyebrow: 'Rules and costs',
      title: 'The homeowners association',
      paragraphs: [
        'Seven Bridges Homeowners Association, Inc. owns the clubhouse and common tracts and took over from GL Homes on August 1, 2020. A professional management company runs it. There is no separate club to join.',
      ],
      points: [
        { title: 'Ask for', text: 'The declaration and amendments, the current budget, rules, and any approved or proposed special assessment.' },
        { title: 'Capital contribution', text: 'Ask whether a contribution is due at closing and how much, in writing.' },
        { title: 'Leasing', text: 'Ask for the minimum lease term, how often a home may be leased, and the tenant approval process.' },
        { title: 'Approval', text: 'Ask whether buyers are approved by the association and how long it takes.' },
        { title: 'Exterior changes', text: 'Pools, screens, generators and landscaping need architectural approval; county permits come after.' },
        { title: 'Gate', text: 'Guardhouses sit at the Lyons Road entrance and on Cabernet Drive from State Road 7. Ask how each is staffed.' },
      ],
      inquiry: { type: 'ownership-costs', label: 'Request Current Ownership Costs' },
    },
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'Background',
      title: 'From farmland to a GL Homes community',
      paragraphs: [
        'Seven Bridges sits inside Palm Beach County’s Agricultural Reserve. It is the development area of the Hyder AGR-PUD, a 60/40 planned development: at least 60 percent of the land in the plan is kept as preserve and at most 40 percent may be built on. The preserve parcels are elsewhere in the Reserve, including wetlands held by the South Florida Water Management District. The lakes and open space inside the gates are not the preserve.',
        'The county rezoned the land for the planned development in February 2006 and amended the plan several times through July 2017. The county’s 2011 aerial still shows the land as farm fields. GL Homes began sales in early 2014 and built the homes from 2015 to 2020, and the owners took over the association in August 2020. The same planned development also holds Boca Bridges, which is why the county’s 1,205-unit approval covers both communities.',
      ],
      table: {
        label: 'Seven Bridges timeline',
        head: ['Date', 'Event', 'Source'],
        rows: [
          ['February 2006', 'Land rezoned to AGR-PUD', 'Palm Beach County zoning staff report'],
          ['2011', 'County aerial shows farm fields', 'Palm Beach County aerial photography'],
          ['February 2014', 'GL Homes announces Seven Bridges with 21 floor plans', 'GL Homes press release'],
          ['2015 to 2020', 'Homes built', 'Palm Beach County Property Appraiser'],
          ['July 2017', 'Last full county approval of the plan', 'Palm Beach County zoning staff report'],
          ['August 2020', 'Owners take over the association from GL Homes', 'Association manager'],
        ],
      },
    },
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'Community map',
      title: 'Where Seven Bridges sits',
      paragraphs: [
        'Seven Bridges fills the block between Lyons Road on the east and State Road 7 (US 441) on the west, about a mile south of Atlantic Avenue. The main entrance is on Lyons Road at Beaujolais Avenue; a second entrance comes in from State Road 7 on Cabernet Drive, past the turn for Boca Bridges.',
      ],
      map: true,
    },
    {
      id: 'due-diligence',
      nav: 'Buying',
      eyebrow: 'Before you buy',
      title: 'What to check before you buy',
      points: [
        { title: 'County, not city', text: 'Despite the Delray Beach address, permits, zoning and code enforcement are Palm Beach County’s, and there is no city millage on the tax bill.' },
        { title: 'Plan and options', text: 'Confirm the plan, the options the first buyer chose and any later additions against permits and the survey.' },
        { title: 'Builder warranty', text: 'Homes date from 2015 to 2020, so GL’s structural warranty periods may have run out. Ask what remains and whether any claim is open.' },
        { title: 'Flood zone', text: 'The whole community maps to FEMA Zone X, minimal flood hazard. Your lender and insurer still decide per address.' },
        { title: 'Lake lots', text: 'Many homes back onto the lakes. Ask about lake-bank maintenance and what the association allows on the bank.' },
        { title: 'Sun and shade', text: 'Pool and lanai exposure depend on which way the home faces.' },
      ],
      links: [
        { label: 'Check sun and shade for a Seven Bridges address', href: '/sun-shade?address=Seven+Bridges%2C+Delray+Beach&lat=26.4281&lng=-80.1998' },
        { label: 'New construction communities we follow', href: '/new-communities' },
      ],
    },
  ],
  sell: {
    title: 'Selling in Seven Bridges',
    paragraphs: ['Buyers here compare your home with the same plan elsewhere in the community, and often with The Bridges and Lotus. Make the plan, the lot and the upgrades easy to see.'],
    points: [
      { title: 'Plan and options', text: 'Name the GL plan and list the options built in, such as a club room, extra bedroom or four-car garage.' },
      { title: 'Lot', text: 'Lake frontage, lot width and lanai exposure, shown in photography and on a survey.' },
      { title: 'Upgrades', text: 'Pool, summer kitchen, impact glass, generator and finishes, with permits.' },
      { title: 'Association facts', text: 'Have the current dues, any capital contribution and any assessment ready.' },
      { title: 'Comparable sales', text: 'Use sales of the same plan in Seven Bridges first. Automated estimates often mix in The Bridges and Boca Bridges.' },
    ],
  },
  related: [
    { label: 'Delray Beach homes and neighborhoods', href: '/communities/delray-beach' },
    { label: 'Lotus homes for sale', href: '/communities/lotus' },
    { label: 'Palm Beach County market report', href: '/palm-beach-county-market-report' },
  ],
  reading: [
    { label: 'Palm Beach County and Treasure Coast relocation guide', href: '/palm-beach-county-treasure-coast-relocation-guide' },
  ],
  faqs: [
    { q: 'Is Seven Bridges in the City of Delray Beach?', a: 'No. It has a Delray Beach mailing address, but it is in unincorporated Palm Beach County, so the county handles permits and zoning.' },
    { q: 'How many homes are in Seven Bridges?', a: 'County records show 701 single-family homes, built from 2015 to 2020.' },
    { q: 'Is Seven Bridges the same as The Bridges or Boca Bridges?', a: 'No. All three were built by GL Homes, but each is a separate community with its own homeowners association. The Bridges is across Lyons Road; Boca Bridges is directly south.' },
    { q: 'Does Seven Bridges have a golf course?', a: 'No. Its amenities are the clubhouse, pools, tennis, pickleball and sports courts.' },
    { q: 'Is Seven Bridges in the Agricultural Reserve?', a: 'Yes. It is the development area of a 60/40 planned development in the Reserve; the preserved land is elsewhere.' },
    { q: 'Is there a club membership on top of the HOA?', a: 'No. The amenities belong to the homeowners association.' },
  ],
  sources: [
    { label: 'Palm Beach County zoning staff report, Hyder AGR-PUD (DOA-2022-00203), October 2023', url: 'https://discover.pbcgov.org/pzb/zoning/Hearings-Meetings-ZC/06-DOA-2022-00203%20Hyder%20AGR%20PUD.pdf' },
    { label: 'Palm Beach County parcel records (Property Appraiser)', url: 'https://pbcpao.gov/' },
    { label: 'Palm Beach County recorded plats (county open data)', url: 'https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/Plats/FeatureServer/0' },
    { label: 'Palm Beach County Agricultural Reserve map (county open data)', url: 'https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/Agricultural_Reserve_Map_PBC/FeatureServer/0' },
    { label: 'FEMA National Flood Hazard Layer, panel 12099C0965F (effective October 5, 2017)', url: 'https://msc.fema.gov/portal/home' },
    { label: 'GL Homes Seven Bridges floor plans, archived May 2016 (builder website)', url: 'https://web.archive.org/web/20160523195421/http://www.glhomes.com/seven-bridges/new-homes/atlantic' },
    { label: 'GL Homes Seven Bridges announcement, February 2014', url: 'https://www.prweb.com/releases/2014/02/prweb11549038.htm' },
    { label: 'Palm Beach County Planning, Zoning and Building', url: 'https://discover.pbc.gov/pzb/building/Pages/default.aspx' },
  ],
  disclaimer:
    'DO Homes Group is not GL Homes or the Seven Bridges Homeowners Association. Counts come from Palm Beach County records, retrieved December 2026; floor plan figures are the builder’s published figures. Association rules, fees and amenities change; confirm everything with the association before you sign.',
  map: {
    description: 'Map of Seven Bridges between Lyons Road and State Road 7 with its outline, clubhouse and two entrances',
    caption: 'Outline drawn around the recorded Hyder AGR PUD plats 1 to 9. Entrance positions are approximate. Tap a point for its name.',
    attribution: 'Palm Beach County parcel and plat records; points from the county aerial',
    boundary: [SEVEN_BRIDGES_BOUNDARY],
    points: [
      { label: 'Clubhouse', detail: '16701 Cabernet Drive', position: CLUBHOUSE, showLabel: true },
      { label: 'Lyons Road entrance', detail: 'Beaujolais Avenue', position: [-80.1891, 26.4278], showLabel: true },
      { label: 'State Road 7 entrance', detail: 'Cabernet Drive', position: [-80.2001, 26.4244] },
    ],
  },
}
