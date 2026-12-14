// Boynton Gardens, unincorporated Palm Beach County (Boynton Beach mailing address).
// Renamed 2026-12-14 from the old "Boynton Beach Gardens" page, which John approved
// (301 in next.config.ts). Facts checked 2026-12-14 against Palm Beach County's
// recorded plats and parcel layers (Boynton Gardens Replat, Plat Book 77, Page 181;
// subdivision 0042452323) and FEMA's National Flood Hazard Layer. Research file:
// docs/boynton-gardens-research.md.
//
// The MLS name "Boynton Gardens" (community and subdivision, city Boynton Beach)
// returned no active and 8 sold rows on 2026-12-14, all on Boynton Gardens Drive or
// Way. The name also belongs to an older and much larger county plat (Plat Book 6,
// Page 32), so the plat line is kept as a filter.

import type { AbacoaScope, ScopeLocation } from '../abacoaScopes.ts'
import { BOYNTON_GARDENS_BOUNDARY } from './boyntonGardensGeometry.ts'
import { guideSearchUrl } from './search.ts'
import type { LocalGuide } from './types.ts'

export const BOYNTON_GARDENS_LOCATIONS: ScopeLocation[] = [
  { community: 'Boynton Gardens', city: 'Boynton Beach', state: 'FL' },
  { subdivision: 'Boynton Gardens', city: 'Boynton Beach', state: 'FL' },
]

export const BOYNTON_GARDENS_SCOPE: AbacoaScope = {
  slug: 'boynton-gardens',
  name: 'Boynton Gardens',
  kind: 'hub',
  status: 'verified',
  cities: ['BOYNTON BEACH'],
  area: 'Boynton Beach',
  locations: BOYNTON_GARDENS_LOCATIONS,
  within: BOYNTON_GARDENS_BOUNDARY,
  evidence: ['2026-12-14: no active rows; 8 sold rows, all on Boynton Gardens Drive or Way and inside the plat line.'],
}

export const BOYNTON_GARDENS: LocalGuide = {
  slug: 'boynton-gardens',
  name: 'Boynton Gardens',
  citySlug: 'boynton-beach',
  cityName: 'Boynton Beach',
  locality: 'Boynton Beach',
  postalCode: '33437',
  eyebrow: 'Boynton Beach townhouses',
  h1: 'Boynton Gardens Townhouses for Sale in Boynton Beach',
  intro:
    'Boynton Gardens is a small community of 38 townhouses and 7 single-family homes on the north side of West Boynton Beach Boulevard, built from 1998 to 2002. It sits in unincorporated Palm Beach County, not inside the City of Boynton Beach, although its mailing address says Boynton Beach.',
  meta: {
    title: 'Boynton Gardens Townhouses for Sale | Boynton Beach Guide',
    description:
      'Boynton Gardens townhouses and homes for sale in Boynton Beach: 45 homes built 1998 to 2002, unincorporated county, private streets, flood zone and recent sales.',
  },
  dateModified: '2026-12-14',
  reviewedLabel: 'December 2026',
  hero: {
    src: '/images/boynton-gardens/boynton-gardens-aerial.jpg',
    width: 2000,
    height: 1140,
    alt: 'Aerial photograph of the Boynton Gardens townhouses and single-family homes on the north side of West Boynton Beach Boulevard',
    caption: 'Boynton Gardens from above, with West Boynton Beach Boulevard along the south edge.',
    credit: 'Aerial: Palm Beach County, 2026',
  },
  quickFacts: [
    { label: 'Homes', value: '38 townhouses, 7 single-family' },
    { label: 'Built', value: '1998 to 2002' },
    { label: 'Jurisdiction', value: 'Unincorporated Palm Beach County' },
    { label: 'Flood zone', value: 'FEMA Zone X, minimal hazard' },
  ],
  listings: {
    scope: BOYNTON_GARDENS_SCOPE,
    noun: 'homes',
    areaNote:
      'These are listings the MLS files under Boynton Gardens, kept to the recorded plat line so homes from the older plat of the same name do not appear.',
    intro: 'Homes currently listed in Boynton Gardens. With 45 homes, many months pass with none for sale; ask us to tell you when one lists.',
  },
  searches: [
    { label: 'All Boynton Gardens homes for sale', href: guideSearchUrl('Boynton Beach', BOYNTON_GARDENS_LOCATIONS) },
  ],
  sold: {
    id: 'boynton-gardens',
    name: 'Boynton Gardens',
    locations: BOYNTON_GARDENS_LOCATIONS,
    propertyTypes: [],
    within: BOYNTON_GARDENS_BOUNDARY,
    fullSearchUrl: guideSearchUrl('Boynton Beach', BOYNTON_GARDENS_LOCATIONS, { sold: true }),
  },
  soldNoun: 'homes',
  soldNote: 'Compare like with like: an end-unit townhouse, an interior townhouse and one of the seven detached houses on Boynton Gardens Lane each sell differently.',
  sections: [
    {
      id: 'homes',
      nav: 'The homes',
      eyebrow: 'What is here',
      title: '45 homes on one recorded plat',
      paragraphs: [
        'The community is one plat, Boynton Gardens Replat, recorded at Plat Book 77, Page 181. County records show 38 townhouses on Boynton Gardens Drive and Boynton Gardens Way and 7 detached single-family homes on Boynton Gardens Lane.',
        'Six townhouses date from 1998. The rest of the community, including all seven houses, was built in 2001 and 2002. Most homes are owner-occupied: 36 of the 45 carry a homestead exemption.',
      ],
      table: {
        label: 'Boynton Gardens in county records',
        head: ['Home type', 'Street', 'Homes', 'Built', 'Typical lot'],
        rows: [
          ['Townhouse', 'Boynton Gardens Drive', '30', '1998 to 2002', 'About 2,000 sq ft'],
          ['Townhouse', 'Boynton Gardens Way', '8', '1998 to 2002', 'About 2,000 sq ft'],
          ['Single-family', 'Boynton Gardens Lane', '7', '2001', 'About 6,100 sq ft'],
        ],
        note: 'Lot sizes are the county’s acreage converted to square feet; end units and corner lots are larger. Palm Beach County Property Appraiser parcel data, December 2026.',
      },
    },
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'How it came together',
      title: 'An old plat name on a 2000s community',
      paragraphs: [
        'The name is older than the homes. It comes from an earlier county plat, Boynton Gardens, in Plat Book 6, Page 32, whose numbered tracts still appear in the legal descriptions of land nearby. This community was recorded as Boynton Gardens Replat.',
        'Building ran from 1998 to 2002, and in November 2002 the streets, parking, water management, recreation and landscape tracts were deeded to the Boynton Gardens Homeowners Association.',
      ],
    },
    {
      id: 'association',
      nav: 'Association',
      eyebrow: 'Governance',
      title: 'Private streets and a homeowners association',
      paragraphs: [
        'County records show the Boynton Gardens Homeowners Association as owner of the streets, a parking tract, the water management tract, a recreation area at 5549 Boynton Gardens Drive and the open space and landscape tracts. The streets are private, so their upkeep runs through the association’s budget rather than the county’s.',
        'Before an offer, ask for the declaration, bylaws, rules and budget, the current assessment and any special assessment, what exterior items (roofs, paint, landscaping) the association handles on the townhouses, and its rules on leasing, pets and vehicles.',
      ],
    },
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'The plat',
      title: 'Where Boynton Gardens sits',
      paragraphs: ['The outline is the recorded plat, on the north side of West Boynton Beach Boulevard, about half a mile west of Military Trail, straight line.'],
      map: true,
    },
    {
      id: 'jurisdiction',
      nav: 'County, not city',
      eyebrow: 'Read before you offer',
      title: 'What “unincorporated” means here',
      paragraphs: [
        'Boynton Gardens is outside the City of Boynton Beach. Every parcel’s control number begins with 00, the county’s code for unincorporated land. Zoning, building permits and code enforcement go through Palm Beach County, and the Palm Beach County Sheriff’s Office patrols the area.',
        'Taxes follow the county’s unincorporated rates rather than the city’s, so check the current bill for the address on the Tax Collector’s site rather than estimating from a city home.',
      ],
      points: [
        { title: 'Flood zone', text: 'FEMA’s map (panel 12099C0770F, effective October 5, 2017) puts the whole plat in Zone X, minimal flood hazard. Federal rules do not require flood insurance for a mortgage there, though a lender may ask for it and it can still be bought.' },
        { title: 'Wind and roof', text: 'For homes built from 1998 to 2002, ask for roof age and permit, and a wind mitigation report, which affects the insurance premium.' },
        { title: 'Shared walls', text: 'On a townhouse, ask what the association insures and maintains and what the owner does.' },
      ],
      links: [
        { label: 'Palm Beach County home insurance rates', href: '/blog/palm-beach-county-home-insurance-rates-2026' },
        { label: 'Palm Beach County Tax Collector', href: 'https://www.pbctax.gov/' },
        { label: 'Palm Beach County Planning, Zoning and Building', href: 'https://discover.pbcgov.org/pzb/' },
      ],
    },
    {
      id: 'area',
      nav: 'Around it',
      eyebrow: 'Living here',
      title: 'On West Boynton Beach Boulevard',
      paragraphs: [
        'The community fronts West Boynton Beach Boulevard, one of the main east–west roads through west Boynton, with Military Trail about half a mile east, straight line. Drive the route to work and to the beach at the hour you would use it.',
      ],
      links: [
        { label: 'What it is like living in Boynton Beach', href: '/blog/what-its-really-like-living-in-boynton-beach-florida' },
        { label: 'Cost of living in Boynton Beach', href: '/blog/cost-of-living-in-boynton-beach-florida' },
      ],
    },
  ],
  sell: {
    title: 'Selling a Boynton Gardens home',
    paragraphs: [
      'With 45 homes and only a few sales a year, buyers lean on the handful of recent closings here. Clear paperwork and a well-presented home make the comparison easy.',
    ],
    points: [
      { title: 'Position', text: 'End unit or interior, what the patio backs onto, and parking.' },
      { title: 'Documents', text: 'Association budget, assessment status, rules and approval steps, and the wind mitigation report.' },
      { title: 'Updates', text: 'Roof, impact windows and doors, air conditioning, kitchen and baths, with dates.' },
      { title: 'Comparable sales', text: 'Sales from this plat first, then nearby townhouse communities.' },
    ],
  },
  related: [
    { label: 'Boynton Beach homes and condos', href: '/communities/boynton-beach' },
  ],
  reading: [
    { label: 'Best neighborhoods in Boynton Beach', href: '/blog/best-neighborhoods-in-boynton-beach-florida' },
    { label: 'Pros and cons of living in Boynton Beach', href: '/blog/pros-and-cons-of-living-in-boynton-beach-florida' },
    { label: 'Boynton Beach vs nearby cities', href: '/blog/boynton-beach-vs-nearby-cities' },
  ],
  faqs: [
    { q: 'Is Boynton Gardens in the City of Boynton Beach?', a: 'No. It is in unincorporated Palm Beach County with a Boynton Beach mailing address, so zoning, permits and law enforcement run through the county.' },
    { q: 'How many homes are in Boynton Gardens?', a: 'County records show 45: 38 townhouses on Boynton Gardens Drive and Way, and 7 single-family homes on Boynton Gardens Lane.' },
    { q: 'When were the homes built?', a: 'From 1998 to 2002. Six townhouses date from 1998 and the rest of the community from 2001 and 2002.' },
    { q: 'Is there a homeowners association?', a: 'Yes. The Boynton Gardens Homeowners Association owns the private streets and the parking, water management and recreation tracts. Ask for its budget, rules and current assessment before you make an offer.' },
    { q: 'What flood zone is Boynton Gardens in?', a: 'FEMA maps the whole plat in Zone X, minimal flood hazard, on panel 12099C0770F effective October 5, 2017.' },
    { q: 'Is this the old Boynton Beach Gardens page?', a: 'Yes. That page now points here. The recorded community is Boynton Gardens; there is no subdivision called Boynton Beach Gardens.' },
  ],
  sources: [
    { label: 'Palm Beach County recorded plats: Boynton Gardens Replat, Plat Book 77, Page 181', url: 'https://services1.arcgis.com/ZWOoUZbtaYePLlPw/ArcGIS/rest/services/Plats/FeatureServer/0' },
    { label: 'Palm Beach County parcels and property details', url: 'https://services1.arcgis.com/ZWOoUZbtaYePLlPw/ArcGIS/rest/services/Parcels_and_Property_Details_WebMercator/FeatureServer/0' },
    { label: 'Palm Beach County Property Appraiser', url: 'https://pbcpao.gov/' },
    { label: 'FEMA National Flood Hazard Layer', url: 'https://hazards.fema.gov/arcgis/rest/services/public/NFHL/MapServer' },
  ],
  disclaimer:
    'Counts, years, lot sizes and flood zone are from public records retrieved December 2026. Distances are straight line. Association rules and assessments are set by the association and its recorded documents; review them for the home you are considering.',
  map: {
    description: 'Map of the Boynton Gardens plat boundary on West Boynton Beach Boulevard',
    caption: 'The outline is the recorded Boynton Gardens Replat.',
    attribution: 'Boundary: Palm Beach County recorded plats',
    boundary: [BOYNTON_GARDENS_BOUNDARY],
  },
}
