// Jupiter Yacht Club, Town of Jupiter: five condominium buildings and a slip
// condominium on the east shore of the Intracoastal, just west of US-1 and south
// of Indiantown Road. Facts checked 2026-12-12; the record of every source is
// docs/batch-3/jupiter-yacht-club-research.md. Building data, in a shape a future
// per-building page can reuse, is in ./jupiterYachtClubBuildings.ts.
//
// LISTING SCOPE (verified 2026-12-12): the community and subdivision "Jupiter
// Yacht Club" plus every building condominium name the MLS uses, pinned to the
// Jupiter mailing city and kept to a box around the five buildings. 3 active
// and 15 sold rows returned, all at 340, 400, 500, 600 or 700 S US Highway 1. A
// ZIP 33477 condo sweep found no other Jupiter Yacht Club unit; the Jupiter Bay
// condominiums across US-1 fall inside the box but are not in any location.
// The marina's slips are not in the MLS feed.

import type { AbacoaScope, ScopeLocation } from '../abacoaScopes.ts'
import { JYC_BUILDINGS, JYC_MARINA, JYC_MASTER, JYC_TOTALS } from './jupiterYachtClubBuildings.ts'
import { guideSearchUrl } from './search.ts'
import type { GuideDirectoryEntry, LngLat, LocalGuide } from './types.ts'

const at = (key: 'community' | 'subdivision', name: string): ScopeLocation => ({ [key]: name, city: 'Jupiter', state: 'FL' })

export const JYC_LOCATIONS: ScopeLocation[] = [
  at('community', 'Jupiter Yacht Club'),
  at('subdivision', 'Jupiter Yacht Club'),
  ...[
    'Jupiter Yacht Club Condo - The Point', 'Pointe At Jupiter Yacht Club Condo', 'Pointe At Jupiter Yacht Club',
    'Mariner At Jupiter Yacht Club Condoiu', 'Mariner At Jupiter Yacht Club Condo', 'Mariner At Jupiter Yacht Club',
    'Admiral At Jupiter Yacht Club Condo', 'Admiral At Jupiter Yacht Club',
    'Commodore-Anchorage At Jupiter Yacht Club Condominium', 'Commodore-Anchorage At Jupiter Yacht Club',
    'Commodore At Jupiter Yacht Club', 'Anchorage At Jupiter Yacht Club',
  ].map((n) => at('subdivision', n)),
]

/** A box around the five buildings, wide enough for MLS pins placed on the US-1 address. */
export const JYC_WITHIN: LngLat[] = [[-80.0818, 26.9266], [-80.0774, 26.9266], [-80.0774, 26.9312], [-80.0818, 26.9312], [-80.0818, 26.9266]]

export const JYC_SCOPE: AbacoaScope = {
  slug: 'jupiter-yacht-club',
  name: 'Jupiter Yacht Club',
  kind: 'hub',
  status: 'verified',
  cities: ['JUPITER'],
  area: 'Jupiter',
  prefixes: ['JUPITER YACHT CLUB'],
  propertyTypes: ['condo'],
  locations: JYC_LOCATIONS,
  within: JYC_WITHIN,
  evidence: [
    '2026-12-12: 3 active and 15 sold rows returned, every one at 340, 400, 500, 600 or 700 S US Highway 1.',
    '2026-12-12: a ZIP 33477 condo sweep (147 active, 599 sold rows) found no Jupiter Yacht Club unit the scope missed. Jupiter Bay (353 S US Highway 1) is inside the box but not in any location.',
    'Slips are separate condominium units and are not in the MLS feed ("Jupiter Yacht Club Marina" returns nothing).',
  ],
}

const fmt = (n: number) => n.toLocaleString('en-US')
const sunShade = (address: string, [lng, lat]: LngLat) =>
  `/sun-shade?address=${encodeURIComponent(address).replace(/%20/g, '+')}&lat=${lat.toFixed(5)}&lng=${lng.toFixed(5)}`

const buildingEntries: GuideDirectoryEntry[] = JYC_BUILDINGS.map((b) => ({
  name: `${b.name} · ${b.address.split(',')[0]}`,
  type: b.nameSource === 'recorded' ? 'Own association' : 'Shared association (600 and 700)',
  details: b.notes[0],
  facts: [
    { label: 'Homes', value: b.commercialUnits ? `${b.residentialUnits} plus ${b.commercialUnits} commercial` : String(b.residentialUnits) },
    { label: 'Built', value: String(b.yearBuilt) },
    { label: 'Floors', value: String(b.floors) },
    { label: 'Living area', value: `${fmt(b.livingSqft.min)} to ${fmt(b.livingSqft.max)} sq ft` },
    { label: 'Flood zone', value: b.floodZone },
    { label: '30-year milestone', value: b.milestone30 },
  ],
  ...(b.photos[0] && { photo: b.photos[0] }),
}))

export const JUPITER_YACHT_CLUB: LocalGuide = {
  slug: 'jupiter-yacht-club',
  name: 'Jupiter Yacht Club',
  citySlug: 'jupiter',
  cityName: 'Jupiter',
  locality: 'Jupiter',
  postalCode: '33477',
  eyebrow: 'Waterfront condominiums · Town of Jupiter',
  h1: 'Jupiter Yacht Club Condos for Sale',
  intro:
    'At Jupiter Yacht Club you can live above the boats. Five six-story condo buildings hold 150 homes around a private 79-slip marina on the Intracoastal, on the Jupiter Riverwalk, just west of US-1 and south of Indiantown Road. One thing to know up front: boat slips are sold separately from the homes.',
  meta: {
    title: 'Jupiter Yacht Club Condos for Sale | Jupiter, FL',
    description:
      'Jupiter Yacht Club condos for sale: live listings, recent sales, the five buildings compared, the 79-slip marina, bridges, condo inspections and a buyer checklist.',
  },
  dateModified: '2026-12-17',
  reviewedLabel: 'December 2026',
  inquiryTypes: ['condo-checklist', 'boat-fit'],
  hero: {
    src: '/images/jupiter/IMG_6972.webp',
    width: 2400,
    height: 1800,
    alt: 'Sportfishing boats and cruisers in their slips at the Jupiter Yacht Club marina, with a six-story Mediterranean-style condominium building behind palms',
    caption: 'The Jupiter Yacht Club marina, September 2026.',
    credit: 'John Oliver, DO Homes Group',
  },
  quickFacts: [
    { label: 'Homes', value: `${JYC_TOTALS.homes} condominiums in ${JYC_TOTALS.buildings} buildings` },
    { label: 'Built', value: '2002 to 2005, six floors each' },
    { label: 'Marina', value: `${JYC_TOTALS.slips} slips, each its own condominium unit` },
    { label: 'Living area', value: '1,990 to 3,969 sq ft' },
  ],
  listings: {
    scope: JYC_SCOPE,
    noun: 'condos',
    areaNote:
      'These are homes in the five Jupiter Yacht Club buildings, 340 to 700 S US Highway 1. Neighbors such as Jupiter Bay are not included, and boat slips do not show in this feed.',
    intro: 'Condos currently listed in the five Jupiter Yacht Club buildings, newest first. There is no minimum price on this search.',
  },
  sold: {
    id: 'jupiter-yacht-club',
    name: 'Jupiter Yacht Club',
    locations: JYC_LOCATIONS,
    propertyTypes: [],
    within: JYC_WITHIN,
    pages: 1,
    fullSearchUrl: guideSearchUrl('Jupiter', JYC_LOCATIONS, { sold: true }),
  },
  soldNoun: 'condos',
  soldNote: 'Floor, view and size move prices most. Start by comparing a home with others in the same building, in the same spot on the floor.',
  sections: [
    {
      id: 'buildings',
      nav: 'Buildings',
      eyebrow: 'The buildings',
      title: 'The five Jupiter Yacht Club buildings',
      paragraphs: [
        'Picture coming home to masts and fishing towers outside, and a brick promenade that runs along the water. The five buildings sit around the marina, so which one you choose changes what you see from the balcony.',
        'There are four residential associations for the five buildings. The Pointe, the Mariner and the Admiral each have their own. The 600 and 700 buildings, often called the Commodore and the Anchorage, share one. A master association also looks after the roads and common areas.',
      ],
      directory: {
        noun: 'building',
        typeLabel: 'association',
        entries: buildingEntries,
        note: 'Commodore (600) and Anchorage (700) are marketing names for what is officially one condominium, so go by the address.',
      },
      panels: [
        {
          title: 'How the condominiums are recorded',
          points: [
            ...JYC_BUILDINGS.map((b) => ({ title: b.address.split(',')[0], text: `${b.recordedCondo}.` })),
            { title: 'Master association', text: 'Owns the roads, common areas and submerged land. The marina is a fifth condominium, made up of slips only.' },
            { title: 'Sources', text: 'Unit counts, years built and living area come from the 2026 county tax roll, and floor counts from unit numbering. The names Commodore and Anchorage come from brokerage materials; the county and the state record one Commodore-Anchorage condominium.' },
          ],
        },
      ],
      inquiry: { type: 'private-showing', label: 'Request a Private Showing' },
    },
    {
      id: 'compare',
      nav: 'Compare',
      eyebrow: 'Side by side',
      title: 'Building comparison',
      table: {
        label: 'Jupiter Yacht Club buildings compared',
        head: ['', ...JYC_BUILDINGS.map((b) => b.name)],
        rows: [
          ['Address', ...JYC_BUILDINGS.map((b) => b.address.split(',')[0])],
          ['Homes', ...JYC_BUILDINGS.map((b) => String(b.residentialUnits))],
          ['Year built', ...JYC_BUILDINGS.map((b) => String(b.yearBuilt))],
          ['Living area, sq ft', ...JYC_BUILDINGS.map((b) => `${fmt(b.livingSqft.min)} to ${fmt(b.livingSqft.max)}`)],
          ['Median size, sq ft', ...JYC_BUILDINGS.map((b) => fmt(b.livingSqft.median))],
          ['Association', ...JYC_BUILDINGS.map((b) => (b.nameSource === 'recorded' ? 'Its own' : 'Shared, 600 and 700'))],
          ['30-year milestone due', ...JYC_BUILDINGS.map((b) => b.milestone30)],
        ],
        note: 'The milestone dates are estimates from the year built. Ask the Town of Jupiter Building Department for the date that applies to each building.',
      },
      panels: [
        {
          title: 'How the milestone dates are figured',
          paragraphs: ['The dates run from the year built on the tax roll. The statute counts from the certificate of occupancy, and the building official may require the inspection at 25 years instead of 30.'],
          points: JYC_BUILDINGS.map((b) => ({ title: `${b.name} association website rule`, text: b.websiteRule })),
        },
      ],
    },
    {
      id: 'sun',
      nav: 'Sun & view',
      eyebrow: 'Light and outlook',
      title: 'Check the sun for each building',
      paragraphs: [
        'The water is to the west and US-1 is to the east. A west-facing balcony gets the sunset over the water, and the hottest afternoon sun with it. An east-facing one is shaded in the afternoon. What you actually see depends on the floor and where the home sits in the building. Our Sun & Shade tool lets you check a building at the time of year you will be there.',
      ],
      links: JYC_BUILDINGS.map((b) => ({ label: `Sun & Shade: ${b.name}, ${b.address.split(',')[0]}`, href: sunShade(b.address, b.centroid) })),
    },
    {
      id: 'marina',
      nav: 'Marina',
      eyebrow: 'The slips',
      title: 'Keeping a boat here',
      paragraphs: [
        `If you boat, this is the part to read closely. The marina has ${JYC_MARINA.slips} slips, and it is its own condominium with its own association. Buying a home does not include a slip. You buy or rent one from a slip owner, as a separate deal.`,
      ],
      points: [
        { title: 'Separate purchase', text: 'A slip has its own deed, closing and dues. Ask a seller whether one is offered with the home, and price it on its own.' },
        { title: 'Will your boat fit', text: 'Slips vary a lot. Ask for the length, width, depth at low tide and any size limit for the exact slip before you buy a boat for it.' },
        { title: 'Approval', text: 'The marina association approves boats when a slip is sold or rented. Ask for its rules, including whether anyone may live aboard.' },
        { title: 'Visitors', text: 'The Riverwalk runs along the marina, with free public parking and public day slips for visiting boats. Expect people strolling by.' },
      ],
      panels: [
        {
          title: 'Marina records and slip count',
          paragraphs: [
            'The recorded name is the Jupiter Yacht Club Marina Condominium, and each slip is a separate condominium unit with its own county parcel number.',
            'The Town of Jupiter’s Riverwalk page describes an 89-slip marina; the county roll and the marina association both show 79.',
          ],
        },
      ],
      photos: JYC_MARINA.photos.slice(0, 4),
      inquiry: { type: 'boat-fit', label: 'Find a Home and Slip That Fit Your Boat' },
    },
    {
      id: 'boating',
      nav: 'Bridges',
      eyebrow: 'Route to the ocean',
      title: 'Two drawbridges to Jupiter Inlet',
      paragraphs: [
        'Heading for the ocean, you run about two miles north to Jupiter Inlet and pass under two drawbridges. If your boat fits under them closed, you just go. If it is taller, you wait for an opening.',
      ],
      table: {
        label: 'Bridges between Jupiter Yacht Club and Jupiter Inlet',
        head: ['Bridge', 'Closed clearance', 'Openings'],
        rows: [
          ['Indiantown Road', '35 ft at center', 'On the hour and half hour'],
          ['US-1 (Jupiter Federal bridge)', 'About 38 ft at center', 'On signal'],
        ],
        note: 'Check the clearance on the water before you pass. Bridgetenders monitor VHF channel 16.',
      },
      points: [
        { title: 'Respect the inlet', text: 'NOAA calls Jupiter Inlet dangerous and particularly hazardous, with strong currents and breaking seas, worst on an outgoing tide with an east wind. Learn it before you run it.' },
        { title: 'Your boat’s height', text: 'A boat under 35 ft can pass both bridges closed. Taller boats wait for openings at Indiantown Road.' },
      ],
      panels: [
        {
          title: 'Bridge references',
          paragraphs: [
            'Indiantown Road is at ICW mile 1006.2 and opens under 33 CFR 117.261. US-1 is at ICW mile 1004.8 and opens on signal under 33 CFR 117.5.',
            'Clearances are from NOAA Coast Pilot 4, December 2026 edition. FDOT describes the rebuilt US-1 bridge, accepted in December 2025, as up to 42 ft; use the chart figure of about 38 ft.',
          ],
        },
      ],
      links: [
        { label: 'NOAA Coast Pilot 4, chapter 12', href: 'https://nauticalcharts.noaa.gov/publications/coast-pilot/files/cp4/CPB4_C12_WEB.pdf' },
        { label: 'Communities with kayak launches', href: '/communities-with-kayak-launches' },
      ],
    },
    {
      id: 'condo-law',
      nav: 'Condo law',
      eyebrow: 'Before you buy',
      title: 'Inspections, reserves and dues',
      paragraphs: [
        'Florida tightened its condo rules after 2022, and all five buildings are tall enough to be covered. In plain terms, buildings need periodic structural inspections and associations need a plan to pay for big repairs. Results are not published, so ask each association for its inspection status and latest reserve study before you make an offer.',
      ],
      points: [
        { title: 'Milestone inspection', text: 'A structural check due when a building turns 30, then every 10 years. Estimated from the year built, that is 2032 for the Pointe, 2033 for the Mariner and Admiral, and 2035 for the 600 and 700 buildings. The Town can require it at 25 years.' },
        { title: 'Reserve study', text: 'A look at what the big structural items will cost and how the money is being saved. Ask for it and for the funding plan.' },
        { title: 'Two layers of dues', text: 'Each home pays its building association and the master association. A slip adds the marina association.' },
        { title: 'Insurance', text: 'The building’s policy and your own unit policy cover different things. Ask for the building’s coverage pages and its elevation certificate.' },
      ],
      panels: [
        {
          title: 'The state requirements in detail',
          points: [
            { title: 'Milestone inspection', text: 'Due by December 31 of the year a building turns 30, counted from its certificate of occupancy, then every 10 years. The local building official may require it at 25 years instead.' },
            { title: 'Structural integrity reserve study', text: 'Each residential association that existed on July 1, 2022 had to complete one by December 31, 2025, and file a completion statement with the state within 45 days.' },
            { title: 'Association website', text: 'Associations with 25 or more units must post their official documents online. That covers the Pointe and the Commodore-Anchorage condominium.' },
            { title: 'State account', text: 'Every condominium association had to open an online account with the state by October 1, 2025.' },
          ],
        },
      ],
      inquiry: { type: 'condo-checklist', label: 'Request the Condo Buyer Checklist' },
      links: [
        { label: 'Florida condo buyer’s due-diligence checklist', href: '/florida-condo-buyers-due-diligence-checklist' },
        { label: 'Section 553.899, Florida Statutes (milestone inspections)', href: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899' },
        { label: 'Section 718.112, Florida Statutes (reserve studies)', href: 'https://www.flsenate.gov/Laws/Statutes/2026/718.112' },
      ],
    },
    {
      id: 'documents',
      nav: 'Checklist',
      eyebrow: 'Ask before you sign',
      title: 'Documents to request for a Jupiter Yacht Club condo',
      points: [
        { title: 'Declaration and rules', text: 'For the building condominium and the master association: declaration, bylaws, rules and amendments, including pet and rental rules.' },
        { title: 'Budget and reserves', text: 'Current budget, reserve schedule, the structural integrity reserve study and any special assessment adopted or proposed.' },
        { title: 'Inspections', text: 'Any milestone inspection report, and the Town’s required date for the building.' },
        { title: 'Minutes', text: 'A year of board minutes, which show repairs, disputes and insurance changes before they reach the budget.' },
        { title: 'Insurance', text: 'Master policy declarations, flood coverage and the building’s elevation certificate.' },
        { title: 'Slip, if any', text: 'The slip deed, the marina declaration and rules, dues and the slip’s dimensions.' },
      ],
      note: 'Have a pet, or plan to rent the home out? Listing sites disagree, so read the building’s own rules.',
    },
    {
      id: 'flood',
      nav: 'Flood',
      eyebrow: 'Storm and flood',
      title: 'Flood zone and evacuation',
      points: [
        { title: 'Flood zone', text: 'All five buildings are in FEMA zone AE, a higher-risk flood zone.' },
        { title: 'Evacuation', text: 'Palm Beach County hurricane evacuation zone B, so plan on where you would go.' },
        { title: 'What it means', text: 'Lenders may require flood insurance on the building. Ask the association what flood coverage it carries and what your unit policy must add.' },
      ],
      panels: [{ title: 'Flood map reference', paragraphs: ['FEMA panel 12099C0187G, effective December 20, 2024: zone AE, base flood elevation 6 ft NAVD88.'] }],
    },
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'How it started',
      title: 'How Jupiter Yacht Club came together',
      paragraphs: [
        'Jupiter Yacht Club took shape in a few busy years. The master association was formed in 1998. The Pointe and the marina came first in 2002, the Mariner and the Admiral followed in 2003, and the 600 and 700 buildings finished things off in 2005.',
        'Land was also set aside for public access, recreation and conservation, some of it owned by the Town of Jupiter. That is why the Riverwalk runs right through the community, with a pedestrian and bicycle bridge reaching the southern tip of the marina.',
      ],
      panels: [
        {
          title: 'Plats and filings',
          paragraphs: [`The land is platted as Jupiter Yacht Club (Plat Book 94, page 49) and Jupiter Yacht Club Plat No. 1 (Plat Book 106, page 161). The master association was incorporated in May 1998 (${JYC_MASTER.documentNumber}).`],
        },
      ],
      table: {
        label: 'Jupiter Yacht Club timeline',
        head: ['Year', 'What happened'],
        rows: [
          ['1998', 'Master association formed'],
          ['2002', 'The Pointe and the marina'],
          ['2003', 'The Mariner and the Admiral'],
          ['2005', 'The 600 and 700 buildings'],
        ],
        note: 'Palm Beach County tax roll and Florida Division of Corporations records.',
      },
      photos: JYC_MARINA.photos.slice(4),
    },
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'Site map',
      title: 'Where the buildings sit',
      paragraphs: [
        'From north to south you have the Pointe, the Mariner, the Admiral, then the 600 and 700 buildings, all between the Intracoastal and US-1. The marina basin sits between the Pointe and the Mariner, and Harbourside Place is across Indiantown Road to the north.',
      ],
      map: true,
      links: [{ label: 'Jupiter Riverwalk guide', href: '/blog/jupiter-riverwalk-florida' }],
    },
  ],
  sell: {
    title: 'Selling a Jupiter Yacht Club condo',
    paragraphs: ['Buyers will compare your home with the ones above and below it, then ask how healthy the association is. We help you have both answers ready.'],
    points: [
      { title: 'Building and view', text: 'Name the building, floor and direction, and show off the view from the balcony.' },
      { title: 'Association health', text: 'Have the reserve study, budget, inspection status and any assessment ready before you list.' },
      { title: 'Slip', text: 'If you own a slip, decide whether to sell it with the home or on its own, and price it separately.' },
      { title: 'Updates', text: 'Kitchen, baths, flooring and impact glass, with dates and permits.' },
      { title: 'Comparable sales', text: 'Use sales in the same building first. Automated estimates mix in other US-1 condominiums.' },
    ],
  },
  related: [
    { label: 'Jupiter homes and neighborhoods', href: '/communities/jupiter' },
    { label: 'Jupiter Inlet Colony homes', href: '/communities/jupiter-inlet-colony' },
    { label: 'Palm Beach County market report', href: '/palm-beach-county-market-report' },
  ],
  reading: [
    { label: 'Florida condo buyer’s due-diligence checklist', href: '/florida-condo-buyers-due-diligence-checklist' },
    { label: 'The Jupiter Riverwalk', href: '/blog/jupiter-riverwalk-florida' },
  ],
  faqs: [
    { q: 'Does a Jupiter Yacht Club condo come with a boat slip?', a: 'No. The 79 slips are separate condominium units with their own deeds and association. A slip is bought or rented on its own.' },
    { q: 'How many buildings and homes are there?', a: 'Five buildings with 150 homes: the Pointe (48), the Mariner (23), the Admiral (23) and the 600 and 700 buildings (22 and 34), which share one association.' },
    { q: 'Is Jupiter Yacht Club east or west of US-1?', a: 'West. The buildings sit between US-1 and the Intracoastal, just south of Indiantown Road.' },
    { q: 'How tall are the bridges between the marina and the inlet?', a: 'Indiantown Road is 35 ft closed and opens on the hour and half hour. The US-1 bridge is about 38 ft closed, per NOAA, and opens on signal.' },
    { q: 'When are the milestone inspections due?', a: 'Under the 30-year rule, about 2032 for the Pointe, 2033 for the Mariner and Admiral and 2035 for the 600 and 700 buildings, estimated from the year built. The Town can require them at 25 years, so ask each association.' },
    { q: 'Are pets and rentals allowed?', a: 'Each building sets its own rules, and listing sites disagree. Read the declaration and rules for the building.' },
  ],
  sources: [
    { label: 'Palm Beach County parcel records (Property Appraiser layer, county open data)', url: 'https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/Parcels_and_Property_Details_WebMercator/FeatureServer/0' },
    { label: 'Palm Beach County recorded plats: Jupiter Yacht Club, PB 94/49 and PB 106/161', url: 'https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/Plats/FeatureServer/0' },
    { label: 'Florida Division of Corporations (Sunbiz): association filings', url: 'https://search.sunbiz.org/Inquiry/CorporationSearch/ByName' },
    { label: 'Town of Jupiter: Riverwalk', url: 'https://jupiter.fl.us/index.aspx?NID=234' },
    { label: 'NOAA Coast Pilot 4, chapter 12 (December 2026)', url: 'https://nauticalcharts.noaa.gov/publications/coast-pilot/files/cp4/CPB4_C12_WEB.pdf' },
    { label: 'Drawbridge operating rules, 33 CFR 117.261', url: 'https://www.ecfr.gov/current/title-33/chapter-I/subchapter-J/part-117/subpart-B/section-117.261' },
    { label: 'FDOT: US-1 Jupiter bridge replacement', url: 'https://www.fdot.gov/projects/jupiterus1bridge/about' },
    { label: 'Section 553.899, Florida Statutes (2026)', url: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899' },
    { label: 'Section 718.112, Florida Statutes (2026)', url: 'https://www.flsenate.gov/Laws/Statutes/2026/718.112' },
    { label: 'FEMA National Flood Hazard Layer, panel 12099C0187G (effective December 20, 2024)', url: 'https://msc.fema.gov/portal/home' },
  ],
  disclaimer:
    'DO Homes Group is not affiliated with the Jupiter Yacht Club associations or the marina. Counts come from Palm Beach County and State of Florida records, retrieved December 2026. Inspection dates shown are estimates from the tax roll; confirm every date, rule, fee and slip detail with the associations and the Town of Jupiter before you sign.',
  map: {
    description: 'Map of the five Jupiter Yacht Club buildings between the Intracoastal Waterway and US-1, south of Indiantown Road',
    caption: 'Building outlines from FEMA building footprints (2017 imagery). Tap a building for its name and address.',
    attribution: 'FEMA/ORNL USA Structures; Palm Beach County parcel records',
    boundary: JYC_BUILDINGS.map((b) => b.footprint),
    points: [
      ...JYC_BUILDINGS.map((b) => ({ label: b.name, detail: b.address.split(',')[0], position: b.centroid, showLabel: true })),
      { label: 'Marina basin', detail: `${JYC_MARINA.slips} slips`, position: [-80.0802, 26.92975] as LngLat },
    ],
  },
}
