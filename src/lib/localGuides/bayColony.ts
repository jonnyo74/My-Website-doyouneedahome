// Bay Colony, Juno Beach. Facts checked 2026-12-12 against Palm Beach County
// Property Appraiser unit records and address points and Florida DBPR filings.
// Amenities come from current listing descriptions and are worded that way. The
// marina photos are John Oliver's; the buildings and docks match current listing
// photography. Every provider row was on Bay Colony Drive North or South.

import type { AbacoaScope, ScopeLocation } from '../abacoaScopes.ts'
import { BAY_COLONY_POINTS } from './bayColonyPoints.ts'
import { guideSearchUrl } from './search.ts'
import type { LocalGuide } from './types.ts'

const place = (key: 'community' | 'subdivision', name: string): ScopeLocation => ({ [key]: name, city: 'Juno Beach', state: 'FL' })

export const BAY_COLONY_LOCATIONS: ScopeLocation[] = [
  place('community', 'Bay Colony'),
  place('subdivision', 'Bay Colony'),
  place('subdivision', 'Bay Colony Condo'),
  place('subdivision', 'North Bay Colony Condo'),
  place('subdivision', 'Juno Bay Colony Condo'),
]

export const BAY_COLONY_SCOPE: AbacoaScope = {
  slug: 'bay-colony',
  name: 'Bay Colony',
  kind: 'hub',
  status: 'verified',
  cities: ['JUNO BEACH'],
  area: 'Juno Beach',
  locations: BAY_COLONY_LOCATIONS,
  evidence: ['2026-12-12: every active and sold row was on Bay Colony Drive; Fort Lauderdale and West Palm Beach places with the same name are excluded by the city pin.'],
}

const marina = (n: string, alt: string): LocalGuide['hero'] => ({
  src: `/images/bay-colony/bay-colony-marina-${n}.webp`,
  width: 1600,
  height: 1200,
  alt,
  credit: 'Photo by John Oliver',
})

export const BAY_COLONY: LocalGuide = {
  slug: 'bay-colony',
  name: 'Bay Colony',
  citySlug: 'juno-beach',
  cityName: 'Juno Beach',
  locality: 'Juno Beach',
  postalCode: '33408',
  eyebrow: 'Juno Beach Intracoastal condominiums',
  h1: 'Bay Colony Condos for Sale in Juno Beach',
  intro:
    'Bay Colony is a group of condominiums on Bay Colony Drive beside the Intracoastal Waterway, with a marina at the center. It is really three residential condominiums built across three decades, plus a marina made up of separately owned slips. Which building you buy decides your floor plan, your association, which inspections apply and whether a boat slip is part of the deal.',
  meta: {
    title: 'Bay Colony Juno Beach Condos for Sale | Marina & Buyer Guide',
    description:
      'Condos for sale at Bay Colony in Juno Beach: original, North and Juno Bay buildings compared, boat slip ownership, inspections, flood zones and recent sales.',
  },
  dateModified: '2026-12-12',
  reviewedLabel: 'December 2026',
  hero: {
    src: '/images/bay-colony/bay-colony-hero.webp',
    width: 1600,
    height: 1067,
    alt: 'Bay Colony marina with boats on lifts and four-story condominium buildings behind, Juno Beach',
    credit: 'Photo by John Oliver',
  },
  quickFacts: [
    { label: 'Homes', value: '172 condominiums' },
    { label: 'Built', value: '1987 to 2016, in three condominiums' },
    { label: 'Marina', value: 'Separately owned slips; not every home has one' },
    { label: 'To the Juno Beach Pier', value: 'About 2.3 miles, straight line' },
  ],
  listings: {
    scope: BAY_COLONY_SCOPE,
    noun: 'condos',
    areaNote: 'These listings cover Bay Colony, North Bay Colony and Juno Bay Colony in Juno Beach.',
    intro: 'Condos currently listed across all three Bay Colony condominiums. Check the address against the building table below, and read each listing for what it says about a slip.',
  },
  sold: {
    id: 'bay-colony',
    name: 'Bay Colony',
    locations: BAY_COLONY_LOCATIONS,
    propertyTypes: [],
    fullSearchUrl: guideSearchUrl('Juno Beach', BAY_COLONY_LOCATIONS, { sold: true }),
  },
  soldNoun: 'condos',
  soldNote: 'Sale prices here are not comparable until you know the building, the view and whether a slip was included.',
  sections: [
    {
      id: 'buildings',
      nav: 'Buildings',
      eyebrow: 'Which Bay Colony',
      title: 'Three condominiums, one name',
      table: {
        label: 'Bay Colony condominiums compared',
        head: ['Condominium', 'Addresses on Bay Colony Drive', 'Homes', 'Built', 'Layouts'],
        rows: [
          ['Bay Colony (original)', '111–144 and 511–545 North', '36', '1987–88', '2 and 3 bedrooms, about 1,200 to 1,800 sq ft'],
          ['North Bay Colony', '211–244 North', '17', '1995', '2 and 3 bedrooms, about 1,200 to 1,540 sq ft'],
          ['Juno Bay Colony', '311–444 North and 611–1044 South', '119', '2014–16', '2 and 3 bedrooms, about 1,260 to 1,840 sq ft'],
        ],
        note: 'Square footage varies by unit. Listings show covered or carport parking rather than garages, so confirm which spaces come with the home.',
      },
    },
    {
      id: 'marina',
      nav: 'Marina',
      eyebrow: 'Boating',
      title: 'Boat slips are their own question',
      paragraphs: [
        'The Bay Colony Marina Condominium has 19 slips, each owned separately, and they have sold on their own. Some condos also have their own slip or lift on record. Many do not. Never assume a condo includes one.',
      ],
      photos: [
        marina('1', 'Boats on lifts at the Bay Colony marina with a lawn in the foreground'),
        marina('2', 'Paved walkway and palm beside the Bay Colony docks'),
        marina('4', 'Center-console boat raised on a lift at Bay Colony'),
      ],
      points: [
        { title: 'What comes with the condo', text: 'Is the slip a deeded parcel, assigned to the unit, rented, or not included at all? Get it in the contract and title work.' },
        { title: 'Who may own or use it', text: 'Ask whether slip owners must be residents and how a slip can be sold or leased.' },
        { title: 'Size and lift', text: 'Confirm maximum length and beam, lift capacity, lift ownership and repair responsibility.' },
        { title: 'Route to the ocean', text: 'Check every bridge between the slip and the inlet you plan to use against your boat’s height. The route north to Jupiter Inlet passes the Donald Ross Road drawbridge.' },
        { title: 'Condition and cost', text: 'Ask about dock and seawall inspections, marina dues and any planned work.' },
      ],
    },
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'Building map',
      title: 'North and South Bay Colony Drive',
      paragraphs: ['Markers are grouped by address block. Tap one to see which condominium it belongs to. Water, marina, pool and parking outlooks differ from unit to unit within the same building.'],
      map: true,
    },
    {
      id: 'due-diligence',
      nav: 'Due diligence',
      eyebrow: 'Condo due diligence',
      title: 'Building height changes the paperwork',
      paragraphs: [
        'The residential buildings are listed as four stories. Florida requires a structural inspection, called a milestone inspection, and a reserve study for condo buildings with three or more habitable stories, so confirm the count for your building with the association. Ask for both reports and any repair plan that followed.',
      ],
      panels: [
        {
          title: 'Inspection and reserve study deadlines',
          paragraphs: [
            'The laws count habitable stories as defined by the Florida Building Code. Where a building qualifies, the milestone inspection is due by December 31 of the year it turns 30, measured from its certificate of occupancy (a local agency may require it at 25 years), then every 10 years.',
            'The structural integrity reserve study is a separate requirement, repeated at least every 10 years. Associations that existed by July 2022 generally had to complete it by December 31, 2025, or by the end of 2026 at the latest when paired with a milestone inspection.',
          ],
        },
      ],
      points: [
        { title: 'Association documents', text: 'Declaration, rules, budget, reserves, minutes and the approval application.' },
        { title: 'Assessments', text: 'Levied, approved or being discussed, including anything for the docks or seawall.' },
        { title: 'Insurance and flood', text: 'Master policy and wind deductible. FEMA maps put some Juno Bay buildings in higher-risk Zone AE; most others are outside the high-risk zones.' },
        { title: 'Leasing and pets', text: 'Rules differ between the condominiums. Read the ones for your building before relying on a listing.' },
        { title: 'Amenities', text: 'Listings describe a pool, spa, clubhouse, fitness room, tennis, pickleball and bocce. Confirm which your building may use, and how entry is controlled.' },
        { title: 'Balcony exposure', text: 'Morning or afternoon sun changes how usable a balcony is.' },
      ],
      links: [
        { label: 'Florida condo due diligence checklist', href: '/florida-condo-buyers-due-diligence-checklist' },
        { label: 'Check sun and shade for a building', href: '/sun-shade?address=Bay+Colony+Drive%2C+Juno+Beach&lat=26.86095&lng=-80.06416' },
      ],
    },
    {
      id: 'lifestyle',
      nav: 'Lifestyle',
      eyebrow: 'Living here',
      title: 'Intracoastal living, a short drive to the beach',
      paragraphs: [
        'The beach is a drive or a bike ride rather than a doorstep: Loggerhead Marinelife Center is about 1.7 miles and the Juno Beach Pier about 2.3 miles, both straight line.',
      ],
      links: [
        { label: 'What it is like living in Juno Beach', href: '/blog/what-its-really-like-living-in-juno-beach-florida' },
        { label: 'Where to eat and drink in Juno Beach', href: '/blog/best-places-to-eat-drink-hang-out-in-juno-beach-florida' },
      ],
    },
  ],
  sell: {
    title: 'Selling at Bay Colony',
    paragraphs: ['Your competition is often another unit in the same condominium, so the details that set yours apart need to be clear.'],
    points: [
      { title: 'Say what comes with it', text: 'Slip, lift and parking, with the documents to back it.' },
      { title: 'Inspection and reserves', text: 'Have the milestone report, reserve study and assessment status ready.' },
      { title: 'The view', text: 'Photograph the actual outlook from the balcony at the right time of day.' },
      { title: 'Updates', text: 'Impact glass, air conditioning, kitchen and baths, with dates.' },
    ],
  },
  related: [
    { label: 'Juno Beach homes and condos', href: '/communities/juno-beach' },
    { label: 'Sea Oats in Juno Beach', href: '/communities/sea-oats', note: 'Low-rise condos near the dunes' },
  ],
  reading: [
    { label: 'Best neighborhoods in Juno Beach', href: '/blog/best-neighborhoods-in-juno-beach-florida' },
    { label: 'Juno Beach compared with nearby towns', href: '/blog/juno-beach-vs-nearby-cities' },
  ],
  faqs: [
    { q: 'Does every Bay Colony condo come with a boat slip?', a: 'No. Slips are separately owned or go with particular units. Confirm what comes with each listing.' },
    { q: 'How are the three Bay Colony condominiums different?', a: 'The original buildings date to 1987–88, North Bay Colony to 1995 and Juno Bay Colony to 2014–16. Each has its own documents and rules.' },
    { q: 'Do the milestone inspection rules apply?', a: 'They apply to condominium buildings of three or more habitable stories. These are described as four-story buildings, but confirm the habitable-story count, inspection status and reserve study for the specific building with its association.' },
    { q: 'Is Bay Colony oceanfront?', a: 'No. It is on the Intracoastal side of Juno Beach.' },
    { q: 'Are pets or rentals allowed?', a: 'Rules vary by building and change. Read the current documents for the condominium you are buying into.' },
  ],
  sources: [
    { label: 'Palm Beach County Property Appraiser unit records', url: 'https://pbcpao.gov/' },
    { label: 'Florida DBPR condominium filings', url: 'https://www2.myfloridalicense.com/sto/file_download/extracts/condo_PB.csv' },
    { label: 'Florida Statutes 553.899, milestone inspections', url: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899' },
    { label: 'Florida Statutes 718.112, reserve studies', url: 'https://www.flsenate.gov/Laws/Statutes/2026/718.112' },
  ],
  disclaimer:
    'Counts, sizes, slip records and flood mapping are from public records retrieved December 2026. Amenities, rules, assessments and marina terms are set by the associations and change; verify them for the specific home and slip.',
  map: {
    description: 'Map of Bay Colony address blocks on Bay Colony Drive North and South in Juno Beach',
    caption: 'Tap a marker for the condominium at that address block.',
    attribution: 'Building positions: Palm Beach County address points',
    boundary: [],
    points: BAY_COLONY_POINTS,
  },
}
