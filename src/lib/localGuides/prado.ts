// The Prado at Pennock Preserve: unincorporated Martin County with a Jupiter
// mailing address. Not The Prado condominium at 600 S Dixie in West Palm Beach,
// which CondoWPB covers. Facts checked 2026-12-12 against Martin County property
// records and GIS, the recorded declaration and the manager's association page.
// Photos are John Oliver's, taken at a builder model home in January 2019.

import type { AbacoaScope, ScopeLocation } from '../abacoaScopes.ts'
import { PRADO_BOUNDARY, PRADO_STREETS } from './pradoGeometry.ts'
import { guideSearchUrl } from './search.ts'
import type { LocalGuide } from './types.ts'

const place = (key: 'community' | 'subdivision', name: string): ScopeLocation => ({ [key]: name, city: 'Jupiter', state: 'FL' })

export const PRADO_LOCATIONS: ScopeLocation[] = [
  place('community', 'Prado'),
  place('subdivision', 'Prado'),
  place('subdivision', 'Pennock Preserve (Aka Prado)'),
  // Not a typo: the provider's own location list carries this cut-off form of the
  // name. It matched no listing on 2026-12-12 and is kept in case one is filed under it.
  place('subdivision', 'Pennock Preserve (Aka Pra'),
]

export const PRADO_SCOPE: AbacoaScope = {
  slug: 'prado',
  name: 'the Prado',
  kind: 'hub',
  status: 'verified',
  cities: ['JUPITER'],
  area: 'Jupiter',
  locations: PRADO_LOCATIONS,
  propertyTypes: ['house'],
  evidence: ['2026-12-12: every active and sold row was on a Pennock Preserve street; the West Palm Beach Prado condominium is excluded by the city pin.'],
}

export const PRADO: LocalGuide = {
  slug: 'prado',
  name: 'The Prado',
  citySlug: 'jupiter',
  cityName: 'Jupiter',
  locality: 'Jupiter',
  postalCode: '33458',
  eyebrow: 'Pennock Preserve · Martin County',
  h1: 'Prado at Pennock Preserve Homes for Sale',
  intro:
    'The Prado at Pennock Preserve is a gated community of 127 single-family homes on large homesites among lakes, wetlands and preserve. It carries a Jupiter mailing address but sits in unincorporated Martin County, which changes your tax bill, permitting office and school zones. It is not The Prado condominium in downtown West Palm Beach.',
  meta: {
    title: 'Prado at Pennock Preserve Homes for Sale | Jupiter, Martin County',
    description:
      'Homes for sale at the Prado at Pennock Preserve: 127 estate homes with a Jupiter address in Martin County. Lot sizes, pools, HOA duties, flood zone and recent sales.',
  },
  dateModified: '2026-12-12',
  reviewedLabel: 'December 2026',
  hero: {
    src: '/images/prado/prado-hero.webp',
    width: 1600,
    height: 1067,
    alt: 'Pool with raised spa overlooking a lake and homes at a Prado model home in Pennock Preserve',
    caption: 'A model home at the Prado, photographed January 2019.',
    credit: 'Photo by John Oliver',
  },
  quickFacts: [
    { label: 'Homes', value: '127 single-family homes' },
    { label: 'Homesites', value: '0.50 to 1.70 acres, median about 0.73' },
    { label: 'Built', value: 'Mostly 2014 to 2022' },
    { label: 'County', value: 'Martin (Jupiter mailing address)' },
  ],
  listings: {
    scope: PRADO_SCOPE,
    noun: 'homes',
    areaNote: 'These are single-family listings the MLS files under Prado or Pennock Preserve with a Jupiter address.',
    intro: 'Homes currently listed in Pennock Preserve. With 127 homes, only a few are usually for sale at once, so set an alert if the right one is not here yet.',
  },
  sold: {
    id: 'prado',
    name: 'the Prado',
    locations: PRADO_LOCATIONS,
    propertyTypes: ['house'],
    fullSearchUrl: guideSearchUrl('Jupiter', PRADO_LOCATIONS, { propertyTypes: ['house'], sold: true }),
  },
  soldNoun: 'single-family homes',
  soldNote: 'Homes here range widely in size, so compare on living area, lot, outlook and pool, not on price alone.',
  sections: [
    {
      id: 'homes',
      nav: 'Homes',
      eyebrow: 'The houses',
      title: 'Large homes on large lots',
      paragraphs: [
        'County records show finished areas from about 2,660 to 7,240 square feet, with a median near 5,000. There are 79 one-story and 48 two-story homes, and 119 of the 127 have pools. Standard Pacific of Florida developed the community; CalAtlantic and Lennar followed as successors, so you will see more than one builder name attached to it.',
        'Lakes, marsh and preserve tracts are platted into the community, but not every lot faces them. Stand in the back yard before you decide what the view is worth.',
      ],
      photos: [
        { src: '/images/prado/prado-pool-lawn.webp', width: 1600, height: 1200, alt: 'Pool and spa with lounge chairs beside a Prado model home, preserve beyond', caption: 'Model home pool, January 2019', credit: 'Photo by John Oliver' },
        { src: '/images/prado/prado-model-kitchen.webp', width: 1600, height: 1200, alt: 'Open kitchen with island and dining area in a Prado model home', caption: 'Model home kitchen with builder-model finishes, January 2019', credit: 'Photo by John Oliver' },
        { src: '/images/prado/prado-entry-tower.webp', width: 1200, height: 1600, alt: 'Tile-roofed entry tower and landscaped walk of a Mediterranean-style Prado model home', caption: 'Model home entry, January 2019', credit: 'Photo by John Oliver' },
      ],
    },
    {
      id: 'association',
      nav: 'HOA',
      eyebrow: 'Ownership',
      title: 'What the association covers, and what it does not',
      paragraphs: [
        'The Pennock Preserve Property Owners’ Association, managed by GRS Community Management, maintains the common areas: the private roads, entry gate and features, lakes, surface water system and preserves. The gate is unattended. There is no community pool, clubhouse or fitness center; if you want those, plan on your own pool and a gym or club nearby.',
      ],
      points: [
        { title: 'Your lot is yours to keep', text: 'Owners maintain their own lawns and landscaping, so budget for yard, pool and exterior care on a lot of this size.' },
        { title: 'Leasing', text: 'The declaration allows whole-home leases with association approval, no more than two in 12 months.' },
        { title: 'Water and pools', text: 'No swimming or boating in the lakes and no above-ground pools. Up to three pets.' },
        { title: 'Fees and transfer costs', text: 'Ask for the current assessment, any transfer or capital fee and the approval timeline before you write an offer.' },
      ],
      links: [
        { label: 'Association management page', href: 'https://www.grsmgt.com/association/pennock-preserve-property-owners-association-inc/' },
      ],
    },
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'Community map',
      title: 'Where Pennock Preserve sits',
      paragraphs: [
        'The community is reached from Island Way. Its streets are Red Root Way, Hidden Bridge Court, Grassy Hollow Trail, Gallberry Drive, Old Plantation Circle, Pennock Trail and Water Grass Drive.',
      ],
      map: true,
    },
    {
      id: 'due-diligence',
      nav: 'Due diligence',
      eyebrow: 'Before you buy',
      title: 'County, flood, insurance and schools',
      points: [
        { title: 'Martin County', text: 'Permits, property taxes and homestead filings go through Martin County, not Palm Beach County.' },
        { title: 'Flood', text: 'The county’s FEMA layer shows the lots in Zone X, minimal flood hazard. Lenders and insurers still make their own determination.' },
        { title: 'Insurance', text: 'Roof, impact openings and age of systems drive the quote. The oldest homes are now past ten years.' },
        { title: 'Schools', text: 'Martin County school zones apply. Confirm the assignment for the address and school year with the district.' },
        { title: 'Lot and preserve edges', text: 'Read the survey for preserve, wetland and lake maintenance easements before planning a fence, pool or addition.' },
        { title: 'Sun and shade', text: 'Lanai and pool exposure vary by which side of the street you are on.' },
      ],
      links: [
        { label: 'Check sun and shade for an address', href: '/sun-shade?address=Pennock+Preserve%2C+Jupiter&lat=26.96362&lng=-80.14601' },
        { label: 'Martin County property search', href: 'https://www.pamartinfl.gov/app/search/real-property' },
        { label: 'Martin County school attendance boundaries', href: 'https://www.martinschools.org/page/attendance-boundaries' },
      ],
    },
    {
      id: 'compare',
      nav: 'Compare',
      eyebrow: 'Also consider',
      title: 'Pennock Preserve against its alternatives',
      paragraphs: [
        'Choose Pennock Preserve for lot size and house size behind a gate without a club or shared amenities to pay for. If you want a clubhouse and community pool in a newer Jupiter neighborhood, look at Sonoma Isles, where homesites are smaller and shared facilities come with the fees. Also in Martin County with a Jupiter address, Bridgewater is worth comparing if you want a newer estate home on a large lot.',
      ],
      links: [
        { label: 'Sonoma Isles homes for sale', href: '/communities/sonoma-isles' },
        { label: 'Recent Bridgewater sales', href: guideSearchUrl('Jupiter', [place('community', 'Bridgewater')], { sold: true }), note: 'MLS search, Martin County' },
        { label: 'Looking for The Prado condo in West Palm Beach?', href: 'https://www.condowpb.com/buildings/the-prado', note: 'On our sister site, CondoWPB' },
      ],
    },
  ],
  sell: {
    title: 'Selling a Pennock Preserve home',
    paragraphs: ['Buyers at this size compare few homes very carefully, so the specifics of yours need to be easy to see.'],
    points: [
      { title: 'Lot and outlook', text: 'Acreage, lake or preserve edge, and privacy, shown on the survey and in photography.' },
      { title: 'Outdoor living', text: 'Pool, spa, summer kitchen and covered area, with equipment ages.' },
      { title: 'Plan and upgrades', text: 'Builder plan name, original options and later improvements with permits.' },
      { title: 'County clarity', text: 'State early that the home is in Martin County, so taxes and schools do not surprise a buyer mid-contract.' },
    ],
  },
  related: [
    { label: 'Jupiter homes and neighborhoods', href: '/communities/jupiter' },
    { label: 'Sonoma Isles in Jupiter', href: '/communities/sonoma-isles' },
  ],
  reading: [
    { label: 'Living in Jupiter', href: '/blog/what-its-really-like-living-in-jupiter-florida' },
    { label: 'Best neighborhoods in Jupiter', href: '/blog/best-neighborhoods-in-jupiter-florida' },
    { label: 'Cost of living in Jupiter', href: '/blog/cost-of-living-in-jupiter-florida' },
  ],
  faqs: [
    { q: 'Is the Prado in Jupiter or Martin County?', a: 'Both, in a sense. The mailing address is Jupiter, and the property is in unincorporated Martin County.' },
    { q: 'Is there a clubhouse or community pool?', a: 'No. Common areas are the roads, gate, sidewalks, lakes and preserves. Most homes have their own pool.' },
    { q: 'How big are the lots?', a: 'From half an acre to about 1.7 acres, with a median near 0.73 acre.' },
    { q: 'Is it the same as The Prado condo?', a: 'No. The Prado condominium at 600 South Dixie Highway in West Palm Beach is a separate property.' },
    { q: 'Can I rent my home out?', a: 'Whole-home leases are allowed with association approval, no more than two in a 12-month period.' },
  ],
  sources: [
    { label: 'Martin County Property Appraiser', url: 'https://www.pamartinfl.gov/app/search/real-property' },
    { label: 'Martin County GIS', url: 'https://geoweb.martin.fl.us/arcgis/rest/services' },
    { label: 'Pennock Preserve Property Owners’ Association (GRS)', url: 'https://www.grsmgt.com/association/pennock-preserve-property-owners-association-inc/' },
    { label: 'Pennock Preserve declaration', url: 'https://www.grsmgt.com/wp-content/uploads/2022/04/PENNOCK-PRESERVE-Declaration-OCR.pdf' },
  ],
  disclaimer:
    'Counts, sizes and flood mapping come from county records retrieved December 2026. Association rules and assessments change; review current documents, survey and title for the home you are considering.',
  map: {
    description: 'Map of the Pennock Preserve plat outline and streets in Martin County near Jupiter',
    caption: 'Approximate outline of the recorded plats, with community streets.',
    attribution: 'Martin County GIS; Grassy Hollow from OpenStreetMap',
    boundary: PRADO_BOUNDARY,
    lines: PRADO_STREETS,
  },
}
