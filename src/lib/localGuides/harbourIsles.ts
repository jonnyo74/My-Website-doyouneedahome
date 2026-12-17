// Harbour Isles, Village of North Palm Beach. Facts checked 2026-12-12 against
// Palm Beach County's recorded plats and parcel layers (Plat Book 86, Page 111;
// subdivision 6843420823), FEMA's National Flood Hazard Layer (panel 12099C0379G,
// effective 2024-12-20), the USGS National Hydrography Dataset, the FHWA National
// Bridge Inventory and the Village's own pages. Research file:
// docs/harbour-isles-research.md.
//
// The MLS files the community as "Harbour Isles" (community and subdivision) under
// the mailing city West Palm Beach, while each row's own city reads North Palm
// Beach. Both names returned only Harbour Isles Place, Court and Way addresses,
// every one inside the plat line (6 active, 22 sold on 2026-12-12), and the plat
// line is kept as a filter so a stray row cannot show.

import type { AbacoaScope, ScopeLocation } from '../abacoaScopes.ts'
import { HARBOUR_ISLES_BOUNDARY } from './harbourIslesGeometry.ts'
import { guideSearchUrl } from './search.ts'
import type { LocalGuide } from './types.ts'

export const HARBOUR_ISLES_LOCATIONS: ScopeLocation[] = [
  { community: 'Harbour Isles', city: 'West Palm Beach', state: 'FL' },
  { subdivision: 'Harbour Isles', city: 'West Palm Beach', state: 'FL' },
]

export const HARBOUR_ISLES_SCOPE: AbacoaScope = {
  slug: 'harbour-isles',
  name: 'Harbour Isles',
  kind: 'hub',
  status: 'verified',
  cities: ['NORTH PALM BEACH', 'WEST PALM BEACH', 'PALM BEACH GARDENS'],
  area: 'North Palm Beach',
  locations: HARBOUR_ISLES_LOCATIONS,
  within: HARBOUR_ISLES_BOUNDARY,
  evidence: ['2026-12-12: 6 active and 22 sold rows, all on Harbour Isles Place, Court or Way and inside the plat line.'],
}

export const HARBOUR_ISLES: LocalGuide = {
  slug: 'harbour-isles',
  name: 'Harbour Isles',
  citySlug: 'north-palm-beach',
  cityName: 'North Palm Beach',
  locality: 'North Palm Beach',
  postalCode: '33410',
  eyebrow: 'North Palm Beach waterfront homes',
  h1: 'Harbour Isles Homes for Sale in North Palm Beach',
  intro:
    'In Harbour Isles, the water is usually right out back. This North Palm Beach neighborhood has 98 single-family homes, built from 2000 to 2004 along its own canals, which meet the North Palm Beach Waterway at the northeast corner. Nearly every lot backs onto water.',
  meta: {
    title: 'Harbour Isles North Palm Beach Homes for Sale | Guide',
    description:
      'Harbour Isles homes for sale in North Palm Beach: 98 canal-front houses built 2000 to 2004, boating route and bridges, flood zones, the HOA and recent sales.',
  },
  dateModified: '2026-12-17',
  reviewedLabel: 'December 2026',
  hero: {
    src: '/images/harbour-isles/harbour-isles-aerial.jpg',
    width: 2000,
    height: 1140,
    alt: 'Aerial photograph of Harbour Isles in North Palm Beach: houses on curving canals, with the North Palm Beach Waterway along the east edge',
    caption: 'Harbour Isles from above, with the Village golf course to the east.',
    credit: 'Aerial: Palm Beach County, 2023',
  },
  quickFacts: [
    { label: 'Homes', value: '98 single-family, plus 1 vacant lot' },
    { label: 'Built', value: '2000 to 2004' },
    { label: 'Lots', value: 'About 0.25 to 0.9 acre' },
    { label: 'Municipality', value: 'Village of North Palm Beach' },
  ],
  listings: {
    scope: HARBOUR_ISLES_SCOPE,
    noun: 'homes',
    areaNote:
      'These are MLS listings inside Harbour Isles. The MLS may show West Palm Beach as the city, but the homes are in the Village of North Palm Beach.',
    intro: 'Homes currently listed in Harbour Isles. With 98 houses, there may be only a few for sale at a time, or none.',
  },
  searches: [
    { label: 'All Harbour Isles homes for sale', href: guideSearchUrl('North Palm Beach', HARBOUR_ISLES_LOCATIONS) },
  ],
  sold: {
    id: 'harbour-isles',
    name: 'Harbour Isles',
    locations: HARBOUR_ISLES_LOCATIONS,
    propertyTypes: [],
    within: HARBOUR_ISLES_BOUNDARY,
    fullSearchUrl: guideSearchUrl('North Palm Beach', HARBOUR_ISLES_LOCATIONS, { sold: true }),
  },
  soldNoun: 'homes',
  soldNote: 'Compare lots on the same kind of water. A lot on the open waterway, one on an inside canal and the one lot without water frontage are different purchases.',
  sections: [
    {
      id: 'homes',
      nav: 'The homes',
      eyebrow: 'The neighborhood',
      title: '98 houses built around the water',
      paragraphs: [
        'Picture a small neighborhood of three streets, Harbour Isles Place, Court and Way, winding between canals. About a third of its roughly 76 acres is water, so water is a big part of the daily picture.',
        'The houses went up in a short window, mostly in 2001 and 2002, with the last finished in 2004. They are close in age, so ask about roofs, air conditioners and seawalls on every home you tour. Those big-ticket items can come due around the same time.',
      ],
      table: {
        label: 'Harbour Isles street by street',
        head: ['Street', 'Homes', 'Setting'],
        rows: [
          ['Harbour Isles Place', '55, plus the vacant lot at 861', 'Canal and waterway lots'],
          ['Harbour Isles Court', '28', 'Canal lots, with the east side on the North Palm Beach Waterway'],
          ['Harbour Isles Way', '15', 'Canal lots near the entrance'],
        ],
        note: 'Lots run from about 0.25 to 0.9 acre, with most near 0.3 acre.',
      },
      panels: [
        {
          title: 'Plat and county records',
          paragraphs: [
            'The whole neighborhood is one plat, Harbour Isles, recorded at Plat Book 86, Page 111. County records show 98 single-family homes and one vacant lot on about 76 acres.',
            'Year built on the county roll: three in 2000, 41 in 2001, 35 in 2002, 11 in 2003 and 8 in 2004. Street counts and lot sizes are from Palm Beach County Property Appraiser parcel data, December 2026.',
          ],
        },
      ],
    },
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'How it came together',
      title: 'From first lots to finished neighborhood',
      paragraphs: [
        'Lots were already selling by mid-2000. One lot on Harbour Isles Place shows a sale that July for $525,000, and by 2006 the same property, now with a house on it, sold for $2.6 million. By 2004 the last homes were done.',
        'Who looks after what has a history too. The canals, wetland and landscaped areas went to the homeowners association in 2001. The streets did not: since 2016 they have belonged to the Northern Palm Beach County Improvement District, a public special district.',
      ],
      panels: [
        {
          title: 'Deed history',
          paragraphs: ['The wetland, landscape and canal tracts were deeded to the Homeowners Association of Harbour Isles in July 2001. The roadway tract was deeded to the improvement district in 2016. The association also holds the entrance parcel at 700 Harbour Isles Drive.'],
        },
      ],
    },
    {
      id: 'water',
      nav: 'Boating',
      eyebrow: 'On the water',
      title: 'Canals to the Intracoastal',
      paragraphs: [
        'You can leave the neighborhood canals at the northeast corner, into the North Palm Beach Waterway, and keep going to the Intracoastal. The federal bridge inventory shows no road bridge between that corner and the Intracoastal channel.',
        'What you pass next depends on where you are headed. South to the Lake Worth Inlet, you go by the US-1 drawbridge and then the fixed Blue Heron Bridge, at about 65 feet. North, the first crossings are the PGA Boulevard drawbridges.',
      ],
      table: {
        label: 'Bridges near Harbour Isles',
        head: ['Bridge', 'Type', 'Listed clearance'],
        rows: [
          ['US-1 over the Intracoastal', 'Drawbridge', 'About 25 ft, closed'],
          ['PGA Boulevard over the Intracoastal', 'Drawbridge', 'About 20 to 21 ft, closed'],
          ['Blue Heron Bridge (A1A) over the Intracoastal', 'Fixed', 'About 65 ft'],
        ],
        note: 'Clearance changes with the tide.',
      },
      points: [
        { title: 'Ask the association', text: 'Does any crossing inside the community limit height? What are the rules on boat size, lifts and docking?' },
        { title: 'Check the lot', text: 'Ask about dock and seawall condition and permits, water depth at the dock at low tide, and how far you are from the open waterway.' },
        { title: 'One lot is dry', text: 'Of the 99 lots, 98 touch water on county maps. 700 Harbour Isles Way is the exception.' },
      ],
      panels: [
        {
          title: 'Map and bridge data',
          paragraphs: ['The canal connection comes from the USGS National Hydrography Dataset. The FHWA National Bridge Inventory covers public road bridges only and lists US-1 at 7.6 m, PGA Boulevard at 6.2 to 6.4 m and Blue Heron at 19.8 m of navigation clearance.'],
        },
      ],
    },
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'Location',
      title: 'Where Harbour Isles sits',
      paragraphs: ['Prosperity Farms Road and the Village Community Center are on the west side, Sanctuary Cove is to the north and the North Palm Beach Waterway runs along the east. The outline on the map is the neighborhood’s recorded plat.'],
      map: true,
    },
    {
      id: 'flood',
      nav: 'Flood and insurance',
      eyebrow: 'Read before you offer',
      title: 'Flood zones, insurance and the house itself',
      paragraphs: [
        'Living on the water means doing your insurance homework early. FEMA puts most Harbour Isles lots partly or wholly in Zone AE, a higher-risk coastal flood zone. Some sit mostly in the moderate-risk shaded X zone.',
        'The zone for a lot is not the rating for the house. Insurers and lenders look at where the building sits and how high its floor is, so ask the seller for the elevation certificate right away.',
      ],
      points: [
        { title: 'Elevation certificate', text: 'It shows how high the floor sits compared with expected flood water, which shapes the flood premium.' },
        { title: 'Wind mitigation', text: 'A current report on roof shape, roof-to-wall connections and impact-rated windows and doors.' },
        { title: 'Roof and systems', text: 'Ask for the roof’s age and permit, and the age of the air conditioning and water heater.' },
        { title: 'Seawall and dock', text: 'Seawall condition and repairs, and whether the dock and lift were permitted.' },
      ],
      panels: [
        {
          title: 'FEMA map details',
          paragraphs: ['Panel 12099C0379G, effective December 20, 2024. The AE areas mostly carry a base flood elevation of 7 feet, and a few lots on the northeast edge reach the 8-foot zone.'],
        },
      ],
      links: [
        { label: 'Palm Beach County home insurance rates', href: '/blog/palm-beach-county-home-insurance-rates-2026' },
        { label: 'FEMA flood map for an address', href: 'https://msc.fema.gov/portal/search' },
      ],
    },
    {
      id: 'association',
      nav: 'Association',
      eyebrow: 'Ownership',
      title: 'The Homeowners Association of Harbour Isles',
      paragraphs: [
        'The Homeowners Association of Harbour Isles owns the canals and the wetland and landscaped areas. Its documents set out what owners can build and how the canals are used.',
        'Before an offer, ask for the declaration, bylaws, rules and budget, this year’s assessment and any special assessment, and what needs association approval when a home sells or is renovated.',
      ],
    },
    {
      id: 'village',
      nav: 'The Village',
      eyebrow: 'Living here',
      title: 'Everyday life in North Palm Beach',
      paragraphs: [
        'Harbour Isles is part of the Village of North Palm Beach, which has its own police and fire rescue, a library on Anchorage Drive and a Village-owned golf course and country club on US-1 about half a mile away. The Village Community Center at 1200 Prosperity Farms Road is right next door.',
        'US-1 is about half a mile east and I-95 at PGA Boulevard about two miles off. For the beach, Ocean Reef Park on Singer Island is about 3.4 miles and Juno Beach Park about 4.3 miles. Those are straight-line distances, so try the drive at the hour you would make it.',
      ],
      links: [
        { label: 'Village of North Palm Beach', href: 'https://www.village-npb.org/' },
        { label: 'North Palm Beach Country Club', href: 'https://www.village-npb.org/543/Country-Club' },
        { label: 'Village parks and recreation', href: 'https://www.village-npb.org/191/Parks-Recreation' },
        { label: 'What it is like living in North Palm Beach', href: '/blog/what-its-really-like-living-in-north-palm-beach-florida' },
      ],
    },
  ],
  sell: {
    title: 'Selling a Harbour Isles home',
    paragraphs: [
      'Buyers here look closely at the few recent sales in the neighborhood, and the water behind your home makes a big difference. Having your paperwork ready helps them line up insurance and say yes.',
    ],
    points: [
      { title: 'Water and dock', text: 'Frontage, dock and lift, water depth at low tide and the route to the Intracoastal.' },
      { title: 'Documents', text: 'Elevation certificate, wind mitigation report, permits for the roof, dock and seawall, and the association’s documents.' },
      { title: 'Updates', text: 'Roof, impact windows and doors, air conditioning, kitchen and baths, with dates.' },
      { title: 'Comparable sales', text: 'Harbour Isles sales, adjusted for water frontage, lot size and condition.' },
    ],
  },
  related: [
    { label: 'North Palm Beach homes and condos', href: '/communities/north-palm-beach' },
    { label: 'Frenchman’s Creek', href: '/communities/frenchmans-creek', note: 'Waterfront club community in Palm Beach Gardens' },
    { label: 'Admirals Cove', href: '/communities/admirals-cove', note: 'Waterfront club community in Jupiter' },
  ],
  reading: [
    { label: 'Best neighborhoods in North Palm Beach', href: '/blog/best-neighborhoods-in-north-palm-beach-florida' },
    { label: 'Cost of living in North Palm Beach', href: '/blog/cost-of-living-in-north-palm-beach-florida' },
    { label: 'Pros and cons of living in North Palm Beach', href: '/blog/pros-and-cons-of-living-in-north-palm-beach-florida' },
  ],
  faqs: [
    { q: 'How many homes are in Harbour Isles?', a: 'County records show 98 single-family homes and one vacant lot. The homes were built from 2000 to 2004.' },
    { q: 'Is Harbour Isles in North Palm Beach or West Palm Beach?', a: 'It is inside the Village of North Palm Beach. The MLS and some mailing addresses use West Palm Beach or Palm Beach Gardens because the ZIP code, 33410, crosses town lines.' },
    { q: 'Do the homes have water access?', a: 'County maps put 98 of the 99 lots against water, mostly on the community’s own canals, which join the North Palm Beach Waterway. Check dock rights, depth and the route for the specific lot.' },
    { q: 'Are there fixed bridges between Harbour Isles and the ocean?', a: 'The federal bridge inventory lists no road bridge between the community and the Intracoastal. Heading south to the Lake Worth Inlet means passing the fixed Blue Heron Bridge, listed at about 65 feet; the closest crossings north are drawbridges. Check every span on your route against your boat’s height.' },
    { q: 'What flood zone is Harbour Isles in?', a: 'Most lots are mapped partly or wholly in FEMA Zone AE, with some in the shaded X zone. The rating for a home depends on its elevation certificate, so ask for it early.' },
    { q: 'Is there a homeowners association?', a: 'Yes. The Homeowners Association of Harbour Isles, Inc. owns the canals and common areas. Ask for its declaration, rules, budget and current assessment before you make an offer.' },
  ],
  sources: [
    { label: 'Palm Beach County recorded plats: Harbour Isles, Plat Book 86, Page 111', url: 'https://services1.arcgis.com/ZWOoUZbtaYePLlPw/ArcGIS/rest/services/Plats/FeatureServer/0' },
    { label: 'Palm Beach County parcels and property details', url: 'https://services1.arcgis.com/ZWOoUZbtaYePLlPw/ArcGIS/rest/services/Parcels_and_Property_Details_WebMercator/FeatureServer/0' },
    { label: 'Palm Beach County Property Appraiser', url: 'https://pbcpao.gov/' },
    { label: 'FEMA National Flood Hazard Layer', url: 'https://hazards.fema.gov/arcgis/rest/services/public/NFHL/MapServer' },
    { label: 'USGS National Hydrography Dataset', url: 'https://hydro.nationalmap.gov/arcgis/rest/services/nhd/MapServer' },
    { label: 'FHWA National Bridge Inventory', url: 'https://services.arcgis.com/xOi1kZaI0eWDREZv/arcgis/rest/services/NTAD_National_Bridge_Inventory/FeatureServer/0' },
    { label: 'Village of North Palm Beach', url: 'https://www.village-npb.org/' },
  ],
  disclaimer:
    'Counts, years, lot sizes, flood zones and bridge data are from public records retrieved December 2026. Distances are straight line. Association rules, assessments and dock rights are set by the association and recorded documents; review them for the home you are considering.',
  map: {
    description: 'Map of the Harbour Isles plat boundary in North Palm Beach',
    caption: 'The outline is the recorded Harbour Isles plat.',
    attribution: 'Boundary: Palm Beach County recorded plats',
    boundary: [HARBOUR_ISLES_BOUNDARY],
  },
}
