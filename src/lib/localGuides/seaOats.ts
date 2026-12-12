// Sea Oats, Juno Beach. Facts checked 2026-12-12 against Palm Beach County
// Property Appraiser unit records, Florida DBPR condominium filings and the
// association websites (Condo I, Condo Two, Property Owners' Association; rules
// revised 2025-05-29). The provider names return only Sea Oats Drive addresses.
// Sold rows carry no dependable sub-type, so no property type filter is applied.

import type { AbacoaScope, ScopeLocation } from '../abacoaScopes.ts'
import { SEA_OATS_POINTS } from './seaOatsPoints.ts'
import { guideSearchUrl } from './search.ts'
import type { LocalGuide } from './types.ts'

export const SEA_OATS_LOCATIONS: ScopeLocation[] = [
  { community: 'Sea Oats', city: 'Juno Beach', state: 'FL' },
  { subdivision: 'Sea Oats Of Juno Beach Condo', city: 'Juno Beach', state: 'FL' },
]

export const SEA_OATS_SCOPE: AbacoaScope = {
  slug: 'sea-oats',
  name: 'Sea Oats',
  kind: 'hub',
  status: 'verified',
  cities: ['JUNO BEACH'],
  area: 'Juno Beach',
  locations: SEA_OATS_LOCATIONS,
  evidence: ['2026-12-12: every active and sold row was on Sea Oats Drive.'],
}

export const SEA_OATS: LocalGuide = {
  slug: 'sea-oats',
  name: 'Sea Oats',
  citySlug: 'juno-beach',
  cityName: 'Juno Beach',
  locality: 'Juno Beach',
  postalCode: '33408',
  eyebrow: 'Juno Beach condominiums',
  h1: 'Sea Oats Condos and Villas for Sale in Juno Beach',
  intro:
    'Sea Oats is a low-rise community of two-story condominium buildings and villas around a lake on Sea Oats Drive, next to Juno Dunes Natural Area and a short walk from Loggerhead Marinelife Center. There are 214 homes built between 1984 and 1988, run by two condominium associations under one property owners’ association.',
  meta: {
    title: 'Sea Oats Juno Beach Condos for Sale | Buyer Guide',
    description:
      'Condos and villas for sale at Sea Oats in Juno Beach: 214 low-rise homes near the beach, Condo I and Condo Two explained, leasing and pet rules, recent sales.',
  },
  dateModified: '2026-12-12',
  reviewedLabel: 'December 2026',
  hero: {
    src: '/images/juno-beach/dune-crossover-hero.webp',
    width: 2048,
    height: 1152,
    alt: 'Wooden dune crossover lined with sea grape leading to the Atlantic in Juno Beach',
    caption: 'A Juno Beach dune crossover, near Sea Oats. This is not a Sea Oats property photo.',
    credit: 'Photo by John Oliver',
  },
  quickFacts: [
    { label: 'Homes', value: '214 in 35 two-story buildings' },
    { label: 'Built', value: '1984 to 1988' },
    { label: 'Associations', value: 'Condo I, Condo Two and a master POA' },
    { label: 'To Loggerhead', value: 'About 0.3 mile, straight line' },
  ],
  listings: {
    scope: SEA_OATS_SCOPE,
    noun: 'condos',
    areaNote: 'These are listings the MLS files under Sea Oats in Juno Beach, covering both condominium associations.',
    intro: 'Condos and villas currently listed at Sea Oats. In a community this size there may be only one or two at a time, or none.',
  },
  sold: {
    id: 'sea-oats',
    name: 'Sea Oats',
    locations: SEA_OATS_LOCATIONS,
    propertyTypes: [],
    fullSearchUrl: guideSearchUrl('Juno Beach', SEA_OATS_LOCATIONS, { sold: true }),
  },
  soldNoun: 'condos and villas',
  soldNote: 'Compare within the same association and floor plan where you can. A villa and a second-floor apartment are different purchases.',
  sections: [
    {
      id: 'structure',
      nav: 'Associations',
      eyebrow: 'How it is organized',
      title: 'Two condominiums, one master association',
      paragraphs: [
        'Every owner belongs to the Sea Oats Property Owners’ Association, which covers the shared grounds and clubhouse, and also to the condominium association for their building. Budgets, dues, reserves and building rules are set by the condominium, so two homes on the same street can carry different costs.',
      ],
      table: {
        label: 'Sea Oats by condominium',
        head: ['Group', 'Addresses', 'Homes', 'Layouts in county records'],
        rows: [
          ['Condo I: nine two-story buildings', '101–104 and 201–205 Sea Oats Drive', '72', '2 and 3 bedrooms, about 1,260 to 1,750 sq ft'],
          ['Condo Two: nine two-story buildings', '301–303 and 401–406 Sea Oats Drive', '72', '2 and 3 bedrooms, about 1,260 to 1,750 sq ft'],
          ['Condo Two: pool villas', '501–509, 601–603 and 701–705 Sea Oats Drive', '70', 'Mostly 2 and 3 bedrooms, about 1,280 to 1,670 sq ft'],
        ],
        note: 'Square footage is the county’s figure and varies by unit. Condo I describes a one-car garage plus an open space for its homes. The villas are a group name; only some have private pools.',
      },
    },
    {
      id: 'amenities',
      nav: 'Amenities',
      eyebrow: 'Shared amenities',
      title: 'Pool, clubhouse, courts and lake',
      paragraphs: [
        'The associations describe a community pool, a clubhouse at 800 Sea Oats Drive, courts including tennis, and the lake the buildings look onto. Listings often mention pickleball and a heated pool; check what is open and how courts are booked.',
        'The water here is a lake. Sea Oats is not on a canal or the Intracoastal and homes do not come with boat docks, and the property owners’ association restricts boats and trailers.',
      ],
    },
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'Building map',
      title: 'Where each building sits',
      paragraphs: ['Tap a marker for the building number and which association it belongs to. Position changes what you see: lake, preserve edge, parking court or neighboring building.'],
      map: true,
    },
    {
      id: 'rules',
      nav: 'Rules',
      eyebrow: 'Read before you offer',
      title: 'Leasing and pet rules',
      paragraphs: ['These are the headline rules in the property owners’ association documents revised in May 2025. Condominium rules apply on top, and boards amend them.'],
      points: [
        { title: 'New owners and leasing', text: 'An amendment recorded May 13, 2025 bars leasing for two years after an owner takes title; the rules booklet gives the date as May 19. Some transfers are exempt, including to immediate family, by inheritance and to or from an estate-planning trust. If a lease is already running when you buy, the tenant may finish it, up to one year, and the two years start when it ends.' },
        { title: 'Lease length', text: 'Leases run at least three months, no more than once in a 12-month period.' },
        { title: 'Pets', text: 'One dog of 30 pounds or less, or one cat. Condo I also allows a small bird.' },
        { title: 'Get it in writing', text: 'Ask for the current declaration, bylaws, rules and approval application before you write an offer, especially if you plan to rent.' },
      ],
    },
    {
      id: 'due-diligence',
      nav: 'Due diligence',
      eyebrow: 'Condo due diligence',
      title: 'What to ask for on a 1980s building',
      paragraphs: [
        'The buildings are two stories, so Florida’s milestone inspection and structural integrity reserve study rules, which apply to buildings of three or more habitable stories, generally do not reach them. That makes the association’s own planning more important to read.',
      ],
      points: [
        { title: 'Budget and reserves', text: 'For both associations: what is set aside for roofs, paving, the pool and painting.' },
        { title: 'Special assessments', text: 'Anything levied, approved or under discussion, and who pays it at closing.' },
        { title: 'Insurance', text: 'What the master policy covers, its wind deductible, and what your own HO-6 policy needs to carry.' },
        { title: 'Roof, windows and pipes', text: 'Roof age for your building, whether openings are impact rated, and any plumbing history.' },
        { title: 'Flood', text: 'Buildings here map outside FEMA’s high-risk zones, some in the shaded moderate-risk zone. Check your building and ask about flood coverage.' },
        { title: 'Access', text: 'Ask how entry, gate or guest access works today.' },
      ],
      links: [
        { label: 'Florida condo due diligence checklist', href: '/florida-condo-buyers-due-diligence-checklist' },
        { label: 'Check sun and shade for a building', href: '/sun-shade?address=Sea+Oats+Drive%2C+Juno+Beach&lat=26.88369&lng=-80.06094' },
      ],
    },
    {
      id: 'lifestyle',
      nav: 'Lifestyle',
      eyebrow: 'Living here',
      title: 'Dunes on one side, the beach a walk away',
      paragraphs: [
        'Juno Dunes Natural Area adjoins the community. Loggerhead Marinelife Center is about 0.3 mile away and the Juno Beach Pier about 0.7 mile, both straight line, so walk the actual route from the building you are considering.',
      ],
      links: [
        { label: 'What it is like living in Juno Beach', href: '/blog/what-its-really-like-living-in-juno-beach-florida' },
        { label: 'Things to do in Juno Beach', href: '/blog/best-things-to-do-in-juno-beach-florida' },
        { label: 'Loggerhead Marinelife Center', href: 'https://marinelife.org/' },
      ],
    },
  ],
  sell: {
    title: 'Selling a Sea Oats condo',
    paragraphs: ['Buyers compare a handful of recent sales in the same community, so presentation and paperwork carry weight.'],
    points: [
      { title: 'Documents ready', text: 'Current budgets, reserve figures, assessment status and rules for both associations.' },
      { title: 'Updates listed', text: 'Impact windows, kitchen, baths, air conditioning and water heater, with dates.' },
      { title: 'Position', text: 'Lake or preserve outlook, first or second floor, garage and villa layouts each matter.' },
      { title: 'Leasing rule', text: 'The two-year leasing wait narrows the investor pool, so price and market to people who will use the home.' },
    ],
  },
  related: [
    { label: 'Juno Beach homes and condos', href: '/communities/juno-beach' },
    { label: 'Bay Colony in Juno Beach', href: '/communities/bay-colony', note: 'Intracoastal condos with a marina' },
  ],
  reading: [
    { label: 'Best neighborhoods in Juno Beach', href: '/blog/best-neighborhoods-in-juno-beach-florida' },
    { label: 'Cost of living in Juno Beach', href: '/blog/cost-of-living-in-juno-beach-florida' },
  ],
  faqs: [
    { q: 'Is Sea Oats on the water with boat docks?', a: 'It is built around a lake. It is not a canal-front community and homes do not include boat docks.' },
    { q: 'How many homes are there?', a: 'County records show 214 homes in 35 two-story buildings, built from 1984 to 1988.' },
    { q: 'Can I rent out a Sea Oats condo?', a: 'Under an amendment recorded in May 2025, an owner who takes title after it cannot lease for two years, with limited exemptions. Leases run at least three months, once in a 12-month period. Confirm how the rules apply to the home before you buy.' },
    { q: 'Are dogs allowed?', a: 'One dog of 30 pounds or less, or one cat, under the property owners’ association rules.' },
    { q: 'What is the difference between Condo I and Condo Two?', a: 'They are separate condominium associations with their own budgets and rules. Both belong to the Sea Oats Property Owners’ Association.' },
  ],
  sources: [
    { label: 'Palm Beach County Property Appraiser unit records', url: 'https://pbcpao.gov/' },
    { label: 'Sea Oats Condominium I', url: 'https://seaoatscondo1.com/frequently-asked-questions.html' },
    { label: 'Sea Oats Condo Two', url: 'https://seaoatscondotwo.com/frequently-asked-questions.html' },
    { label: 'Sea Oats Property Owners’ Association documents', url: 'https://seaoats.net/documents' },
    { label: 'Florida DBPR condominium filings', url: 'https://www2.myfloridalicense.com/sto/file_download/extracts/condo_PB.csv' },
  ],
  disclaimer:
    'Counts and sizes are from public records retrieved December 2026. Rules, dues, assessments and amenities are set by the associations and change; review current documents for the home you are considering.',
  map: {
    description: 'Map of Sea Oats buildings and clubhouse on Sea Oats Drive in Juno Beach',
    caption: 'Each marker is a building; tap for its association.',
    attribution: 'Building positions: Palm Beach County address points',
    boundary: [],
    points: SEA_OATS_POINTS,
  },
}
