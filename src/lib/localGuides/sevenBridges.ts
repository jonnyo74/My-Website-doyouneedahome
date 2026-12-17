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
    'Seven Bridges is a GL Homes community of 701 single-family homes west of Delray Beach, set among lakes between Lyons Road and State Road 7. Daily life centers on a large clubhouse with pools, tennis and pickleball, and there is no golf course. The homes were built from 2015 to 2020. The address says Delray Beach, but the county, not the city, is in charge here.',
  meta: {
    title: 'Seven Bridges Homes for Sale | Delray Beach GL Homes',
    description:
      'Seven Bridges Delray Beach homes for sale: live listings, recent sales, all 33 GL floor plans, clubhouse, HOA, map and how it differs from The Bridges and Lotus.',
  },
  dateModified: '2026-12-17',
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
      'These are Delray Beach listings the MLS files under Seven Bridges or its county plat names. The Bridges, Boca Bridges and the Lotus communities are left out.',
    intro: 'Homes for sale in Seven Bridges right now, newest first, at every price.',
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
        'Here is an easy mix-up to avoid. GL Homes built several communities along Lyons Road with similar names, and they even reuse the same collection names.',
        'The Bridges is right across Lyons Road, and its entry road meets Lyons at the same intersection as Seven Bridges. Boca Bridges is directly south, shares the State Road 7 entry road and has a Boca Raton address. Each one is its own community with its own homeowners association. The listings on this page are Seven Bridges only.',
      ],
      table: {
        label: 'Seven Bridges and nearby GL Homes communities',
        head: ['', 'Seven Bridges', 'The Bridges', 'Boca Bridges', 'Lotus', 'Lotus Palm', 'Lotus Edge'],
        rows: [
          ['Where', 'West of Lyons Rd, east of SR 7', 'East of Lyons Rd, opposite Seven Bridges', 'Directly south of Seven Bridges', 'East of Lyons Rd, south of The Bridges', 'West Boca', 'West Boca'],
          ['Mailing city', 'Delray Beach', 'Delray Beach', 'Boca Raton', 'Boca Raton', 'Boca Raton', 'Boca Raton'],
          ['Homes', '701', '591', '504', '804', '525', 'About 650 planned'],
          ['Built', '2015 to 2020', '2012 to 2016', '2016 to 2023', '2018 to 2024', '2023 to 2025', 'From 2024'],
        ],
        note: 'A model name such as Somerset or Coronado turns up in more than one of these communities, so it does not tell you which one a listing is in. Check the address.',
      },
      panels: [
        {
          title: 'How the county records each community',
          paragraphs: ['Home counts and build years are from county parcel records, December 2026. The Lotus Edge count is a planned figure.'],
          points: [
            { title: 'Seven Bridges', text: 'Hyder AGR PUD Pl 1 to 9.' },
            { title: 'The Bridges', text: 'Bridges Pl 1 to 8.' },
            { title: 'Boca Bridges', text: 'Hyder AGR PUD South Plat.' },
            { title: 'Lotus', text: 'Bridges Mizner PUD.' },
            { title: 'Lotus Palm', text: 'Boca Raton Golf Course PUD.' },
            { title: 'Lotus Edge', text: 'Johns West PUD.' },
          ],
        },
      ],
      links: [{ label: 'Lotus homes for sale', href: '/communities/lotus' }],
    },
    {
      id: 'models',
      nav: 'Floor plans',
      eyebrow: 'Atlantic, Pacific, Coastal and Empire',
      title: 'The 33 Seven Bridges floor plans',
      paragraphs: [
        'There is a lot of range here, from a one-story home under 2,500 square feet to a two-story home close to 7,900. GL Homes offered 33 plans in four collections. The Empire collection holds the biggest ones, most with four-car garages.',
        'Two homes with the same plan can still feel different. The first buyers chose optional rooms, and owners have made changes since.',
      ],
      table: {
        label: 'Seven Bridges GL Homes floor plans',
        head: ['Plan', 'Collection', 'Beds', 'Baths', 'Living sq ft', 'Total sq ft', 'Garage', 'Stories', 'Offered', 'Rooms and options'],
        rows: SEVEN_BRIDGES_MODELS.map((m) => [
          m.name, m.collection, String(m.beds), m.baths, fmt(m.livingSqft), fmt(m.totalSqft), `${m.garage}-car`, String(m.stories), m.offered, m.rooms ?? '—',
        ]),
        note: 'Sizes are GL Homes’ own plan figures. Living area means air-conditioned space, measured from the outside of the exterior walls.',
      },
      points: [
        { title: 'Most common sizes', text: 'Many homes are close in size to the Summit, Somerset, Vizcaya, Anabelle, Colonnade Grande and Palazzo plans, with 62 homes at the Anabelle’s size alone. County records do not name the plan, so confirm it for any home you like.' },
        { title: 'One story', text: 'If you want to skip the stairs, county records show 207 one-story homes, from the 2,450 sq ft Summit up to the Empire collection’s Versailles, Windsor and Belvedere.' },
        { title: 'Largest homes', text: 'The Palazzo and Vanderbilt run past 7,500 sq ft of living area. County records show 52 homes at that size or larger.' },
        { title: 'Lot widths', text: 'A typical lot is about 55 feet wide in the zero-lot-line sections and 78 to 100 feet in the estate sections. Ask for the survey.' },
      ],
      panels: [
        {
          title: 'About these plan figures',
          paragraphs: [
            'The plan details come from GL Homes’ Seven Bridges pages as archived in May 2014 and May 2016. GL launched the community in 2014 with 21 plans and offered 29 by 2016; across both lineups there are 33 plan numbers. Published model counts vary: brokers quote 28 and a 2016 newspaper report 27.',
            'Common sizes are matched from county living areas, and lot widths are medians measured from county parcels.',
          ],
        },
      ],
      inquiry: { type: 'collection-comparison', label: 'Compare the Home Collections' },
    },
    {
      id: 'homes',
      nav: 'Sections',
      eyebrow: 'Where the plans sit',
      title: 'Two kinds of lot',
      paragraphs: [
        'As you drive around, you will notice two layouts. 429 of the 701 homes are zero-lot-line. That means the house sits right on one side line of the lot, which leaves a usable side yard on the other side.',
        'The rest sit on wider estate lots. If more room between neighbors matters to you, ask us which streets to look at before you tour.',
      ],
      panels: [
        {
          title: 'Homes by recorded plat, with streets and years',
          paragraphs: ['The county records eight residential plats. Every home in Plats 4 Replat, 5 and 8 is on a wider estate lot. Plat 4, Plat 3 Replat and Plat 9 hold the clubhouse, lakes and common areas. Source: Palm Beach County parcel and plat records, December 2026.'],
          points: [
            { title: 'Hyder AGR PUD Pl 1', text: '130 homes, built 2015 to 2017. Pavilion Way, Moriset Ct, Pierre Cir, Tropez Ln.' },
            { title: 'Hyder AGR PUD Pl 2', text: '16 homes, built 2015 to 2020. Picardy Way.' },
            { title: 'Hyder AGR PUD Pl 3', text: '157 homes, built 2015 to 2019. Eden Roc Ct, Labelle Ct, Fleur De Lis Way, Moritz Way, Germaine Dr.' },
            { title: 'Hyder AGR PUD Pl 4 Replat', text: '40 homes, built 2017 to 2019. Matisse Dr, Balenciaga Ct.' },
            { title: 'Hyder AGR PUD Pl 5', text: '60 homes, built 2016 to 2020. Strasbourg Ln, Montpellier Dr, Cannes St.' },
            { title: 'Hyder AGR PUD Pl 6', text: '119 homes, built 2016 to 2019. Pantheon Pass, Vitrail Ln.' },
            { title: 'Hyder AGR PUD Pl 7', text: '126 homes, built 2017 to 2019. Cabernet Dr, Bozzano Dr, Corvino Ct.' },
            { title: 'Hyder AGR PUD Pl 8', text: '53 homes, built 2018 to 2019. Rennes Ln, Couture Ct.' },
          ],
        },
      ],
    },
    {
      id: 'amenities',
      nav: 'Amenities',
      eyebrow: 'The clubhouse',
      title: 'Life around the clubhouse',
      paragraphs: [
        'The clubhouse is the heart of the neighborhood. Picture a morning on the courts, an afternoon at the pool and the kids running through the water play area, all without leaving the gates. It sits on a nine-acre site off Cabernet Drive and belongs to the homeowners association.',
      ],
      points: [
        { title: 'Tennis', text: 'Twelve Har-Tru clay courts and one hard court.' },
        { title: 'Pickleball', text: 'Courts added in 2025, according to county records. Ask how many and how to book one.' },
        { title: 'Pools', text: 'A resort pool, a lap pool, a spa and a children’s water play area.' },
        { title: 'Indoor', text: 'GL built a fitness center, group fitness studio, indoor sports court, card and game rooms and a children’s room. Ask what each is used for today.' },
        { title: 'Outdoors', text: 'A full basketball court, playground, open field and party pavilion.' },
        { title: 'Dining', text: 'GL opened a restaurant in the clubhouse. Ask who runs it now and how it is billed.' },
      ],
      panels: [
        {
          title: 'Clubhouse size and sources',
          paragraphs: ['County records show about 26,900 sq ft in the main building plus a 2,300 sq ft second building; GL marketed it at 27,000 sq ft in 2014 and 30,000 in 2019. The tennis court count is as marketed and as seen on the 2023 county aerial.'],
        },
      ],
      note: 'There is no golf course, and no club membership beyond the homeowners association.',
    },
    {
      id: 'hoa',
      nav: 'HOA',
      eyebrow: 'Rules and costs',
      title: 'The homeowners association',
      paragraphs: [
        'The Seven Bridges Homeowners Association owns the clubhouse and common areas, and a professional management company runs things day to day. Owners took over from GL Homes on August 1, 2020. There is no separate club to join.',
        'Before you fall for a house, find out what it costs to own it and what the rules allow. These are good questions to start with.',
      ],
      points: [
        { title: 'Ask for', text: 'The declaration and amendments, the current budget, rules, and any approved or proposed special assessment.' },
        { title: 'Capital contribution', text: 'Ask whether a contribution is due at closing and how much, in writing.' },
        { title: 'Leasing', text: 'Ask for the minimum lease term, how often a home may be leased, and the tenant approval process.' },
        { title: 'Approval', text: 'Ask whether buyers are approved by the association and how long it takes.' },
        { title: 'Exterior changes', text: 'Pools, screens, generators and landscaping need the association’s architectural approval first; county permits come after.' },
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
        'Not long ago this was farmland. An aerial photo from 2011 still shows fields where the streets are now. GL Homes started selling in early 2014, built the homes from 2015 to 2020 and handed the association to the owners in August 2020.',
        'The land is part of Palm Beach County’s Agricultural Reserve. The plan here keeps at least 60 percent of its land as preserve and allows building on no more than 40 percent. The preserve is elsewhere in the Reserve, so the lakes and green space inside the gates are not part of it.',
      ],
      table: {
        label: 'Seven Bridges timeline',
        head: ['Date', 'What happened'],
        rows: [
          ['February 2006', 'The county rezones the land for a planned community'],
          ['2011', 'Aerial photos still show farm fields'],
          ['February 2014', 'GL Homes announces Seven Bridges with 21 floor plans'],
          ['2015 to 2020', 'Homes built'],
          ['July 2017', 'Last full county approval of the plan'],
          ['August 2020', 'Owners take over the association from GL Homes'],
        ],
      },
      panels: [
        {
          title: 'Planning records and timeline sources',
          paragraphs: [
            'Seven Bridges is the development area of the Hyder AGR-PUD, a 60/40 planned development. The county rezoned the land for it in February 2006 and amended the plan several times through July 2017. Preserve parcels include wetlands held by the South Florida Water Management District. The same planned development also holds Boca Bridges, which is why the county’s 1,205-unit approval covers both communities.',
            'Timeline sources: Palm Beach County zoning staff report (2006 and 2017), county aerial photography (2011), GL Homes press release (2014), Property Appraiser (years built) and the association manager (2020 turnover).',
          ],
        },
      ],
    },
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'Community map',
      title: 'Where Seven Bridges sits',
      paragraphs: [
        'Seven Bridges fills the block between Lyons Road on the east and State Road 7 (US 441) on the west, about a mile south of Atlantic Avenue. The main entrance is on Lyons Road at Beaujolais Avenue. A second entrance comes in from State Road 7 on Cabernet Drive, past the turn for Boca Bridges.',
      ],
      map: true,
    },
    {
      id: 'due-diligence',
      nav: 'Buying',
      eyebrow: 'Before you buy',
      title: 'What to check before you buy',
      points: [
        { title: 'County, not city', text: 'Despite the Delray Beach address, Palm Beach County handles permits, zoning and code enforcement, and there is no city property tax on the bill.' },
        { title: 'Plan and options', text: 'Check the plan, the options the first buyer chose and any later additions against the permits and survey.' },
        { title: 'Builder warranty', text: 'The homes date from 2015 to 2020, so GL’s structural warranty periods may have run out. Ask what remains and whether any claim is open.' },
        { title: 'Flood zone', text: 'The whole community is mapped in FEMA Zone X, minimal flood hazard. Your lender and insurer still decide address by address.' },
        { title: 'Lake lots', text: 'Many homes back onto the lakes. Ask about lake-bank maintenance and what the association allows on the bank.' },
        { title: 'Sun and shade', text: 'Which way the home faces decides how much sun your pool and patio get.' },
      ],
      links: [
        { label: 'Check sun and shade for a Seven Bridges address', href: '/sun-shade?address=Seven+Bridges%2C+Delray+Beach&lat=26.4281&lng=-80.1998' },
        { label: 'Every community guide we publish', href: '/communities' },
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
    { q: 'Is Seven Bridges in the City of Delray Beach?', a: 'No. It has a Delray Beach mailing address, but it is outside the city limits, in unincorporated Palm Beach County. The county handles permits and zoning.' },
    { q: 'How many homes are in Seven Bridges?', a: 'County records show 701 single-family homes, built from 2015 to 2020.' },
    { q: 'Is Seven Bridges the same as The Bridges or Boca Bridges?', a: 'No. All three were built by GL Homes, but each is a separate community with its own homeowners association. The Bridges is across Lyons Road; Boca Bridges is directly south.' },
    { q: 'Does Seven Bridges have a golf course?', a: 'No. Its amenities are the clubhouse, pools, tennis, pickleball and sports courts.' },
    { q: 'Is Seven Bridges in the Agricultural Reserve?', a: 'Yes. The homes are the built part of a plan that keeps at least 60 percent of its land as preserve. That preserved land is elsewhere in the Reserve.' },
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
    caption: 'The outline follows the county’s records for the community. Entrance positions are approximate. Tap a point for its name.',
    attribution: 'Palm Beach County parcel and plat records; points from the county aerial',
    boundary: [SEVEN_BRIDGES_BOUNDARY],
    points: [
      { label: 'Clubhouse', detail: '16701 Cabernet Drive', position: CLUBHOUSE, showLabel: true },
      { label: 'Lyons Road entrance', detail: 'Beaujolais Avenue', position: [-80.1891, 26.4278], showLabel: true },
      { label: 'State Road 7 entrance', detail: 'Cabernet Drive', position: [-80.2001, 26.4244] },
    ],
  },
}
