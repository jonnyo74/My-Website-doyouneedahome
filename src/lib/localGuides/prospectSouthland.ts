// Prospect Park / Southland Park, West Palm Beach (City district HD-11). Facts
// checked 2026-12-12 against the National Register nomination (listed 2011), City
// GIS, the City's historic structures survey and parcel records. Research notes:
// docs/historic-wpb/02-*.md. Left out on purpose: a local designation year (seen
// only in secondary sources) and which three parks Krantz dedicated (the
// nomination does not say). Krantz's own house is private: named by street only.

import { DISCLAIMER, DUE_DILIGENCE_LINKS, HUB_PATH, OLD_HOUSE_POINTS, READING, SHARED_SOURCES, districtRings, illustrativeHero, preservationSection, sellPoints } from './historicWpbShared.ts'
import { PBI_NOISE_ZONES } from '../historicWpb/pbiNoise.ts'
import type { LocalGuide } from './types.ts'

export const PROSPECT_SOUTHLAND: LocalGuide = {
  slug: 'prospect-park-southland-park',
  name: 'Prospect Park / Southland Park',
  citySlug: 'west-palm-beach',
  cityName: 'West Palm Beach',
  locality: 'West Palm Beach',
  postalCode: '33405',
  eyebrow: 'West Palm Beach historic district',
  h1: 'Prospect Park and Southland Park Historic Homes for Sale in West Palm Beach',
  intro:
    'Prospect Park and Southland Park make up one historic district south of El Cid, between South Dixie Highway and the Lake Worth Lagoon from Monceaux Road to Monroe Drive. Its developer copied a Brooklyn subdivision, curving streets with English names around a central park, and the houses run from 1920s Mission and Mediterranean Revival to Monterey and early modern designs. Lots run larger here than in Flamingo Park or Grandview Heights, and flood zone varies by block.',
  meta: {
    title: 'Prospect Park & Southland Park Homes for Sale | West Palm Beach',
    description:
      'Homes for sale in the Prospect Park/Southland Park historic district, West Palm Beach: 1920s to 1940s houses, the district map, flood zones, rules and recent sales.',
  },
  dateModified: '2026-12-12',
  reviewedLabel: 'December 2026',
  hero: illustrativeHero('Prospect Park or Southland Park'),
  quickFacts: [
    { label: 'Setting', value: 'Monceaux Road to Monroe Drive, South Dixie Highway east to the lagoon' },
    { label: 'Laid out', value: '1920 to 1937, in stages' },
    { label: 'Designation', value: 'Local historic district; National Register listing 2011' },
    { label: 'Home age', value: 'Median single-family year built: 1940 (323 houses)' },
  ],
  historicDistrict: 'HD-11',
  listings: {
    noun: 'homes',
    areaNote:
      'These are homes inside the City’s Prospect Park/Southland Park district line, based on where each listing sits on the map. Homes in El Cid, Central Park and the rest of the South End are not shown here, and neither are condos.',
    intro: 'Single-family homes for sale in Prospect Park and Southland Park right now.',
  },
  soldNoun: 'single-family homes',
  soldNote: 'Up to twelve of the latest sales inside the district line. Lot size, flood zone, closeness to the water, year built and the quality of the renovation all affect value here.',
  sections: [
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'How the district was built',
      title: 'A Brooklyn plan on a Florida homestead',
      paragraphs: [
        'The land was part of Elizabeth Wilder Moore’s homestead, which ran from the lake back to today’s Dixie Highway. The district then filled in piece by piece: Prospect Park/Southland Park in 1920, Southland Park in 1923, each with later additions, Monceaux in 1926 and El Cid Court in 1937.',
        'Hubert F. Krantz, born in Germany in 1863, in Florida from 1894 and a resident of Brooklyn, developed Prospect Park with George W. Carr laying it out. He borrowed the design of a Brooklyn subdivision of the same name, with its curving streets and English street names, and gave the neighborhood its own water and electrical systems, a pier on Lake Worth, benches, street lights and landscaping from his Royal Palm Nursery in Boynton Beach. Krantz built his own house on Argyle Road at a cost of $50,000. Southland Park was developed by the Heights Land Company.',
        'Building came in waves. Only six surviving buildings date from 1930 to 1934, compared with about 56 from 1934 to 1940 and 31 from 1945 to 1948.',
      ],
    },
    {
      id: 'architecture',
      nav: 'Architecture',
      eyebrow: 'Architecture',
      title: 'Boom-era revival to early modern',
      paragraphs: [
        'You will find simple frame and masonry vernacular houses, Mission from the 1920s only, Mediterranean Revival mostly from the 1920s, Craftsman bungalows, American Foursquares, Colonial and Dutch Colonial Revival, Monterey houses from the late 1930s and early 1940s, Art Moderne and International Style. A 1933 International Style house on Monroe Drive is among the early modern examples. Mission Revival and Mediterranean Revival are the two most common styles.',
        'When it joined the National Register in 2011, the district had 410 contributing buildings (ones that add to its historic character), four contributing sites and 182 noncontributing buildings. Ranch houses and other postwar homes are scattered through it.',
      ],
      points: [
        { title: 'Mediterranean Revival', text: 'Barrel tile, arched openings and stucco, mostly from the 1920s. Some of the most elaborate examples are on Marlborough Road.' },
        { title: 'Monterey', text: 'Two stories with a long second-floor balcony, from the late 1930s and early 1940s.' },
        { title: 'Early modern', text: 'International Style and Art Moderne: flat roofs, smooth walls and corner windows, from the 1930s and 1940s.' },
      ],
    },
    {
      id: 'parks',
      nav: 'Parks',
      eyebrow: 'Layout',
      title: 'Curving roads around a park',
      paragraphs: [
        'Most of the district is a grid, but the streets curve around Marlborough, Westminster and Vincent Roads with Prospect Park at the center. The district has four parks: George S. Petty, Monceaux, Prospect Park/Southland Park and Westminster. Three were designed into the neighborhood and dedicated to the city by Krantz.',
      ],
    },
    preservationSection(
      'Prospect Park / Southland Park',
      'The district is locally designated, and the local designation is what brings City review of exterior work. The 2011 National Register listing is a separate, honorary recognition.',
    ),
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'District map',
      title: 'Where the district starts and stops',
      paragraphs: [
        'The map shows the City’s local historic district, about 113 acres. El Cid adjoins it to the north and Central Park to the south. Listings often say “South End” or “near El Cid,” so check the address on the map.',
      ],
      map: true,
    },
    {
      id: 'positions',
      nav: 'Lots',
      eyebrow: 'Position and type',
      title: 'Four kinds of purchase here',
      table: {
        label: 'How Prospect Park and Southland Park homes differ by position and type',
        head: ['Type', 'What you get', 'What to check'],
        rows: [
          ['Blocks toward the lagoon', 'Closer to Flagler Drive and the water', 'Flood zone and base flood elevation, elevation certificate, insurance'],
          ['Curving streets around the park', 'The Brooklyn-style plan and park frontage', 'Lot shape, park activity, designation status'],
          ['1920s revival house', 'Period character on a larger lot', 'Roof, stucco, windows, plumbing and City approvals'],
          ['Postwar or newer house', 'Simpler or modern layouts', 'Elevation, how it was approved, and fit with the street'],
        ],
        note: 'A typical (median) single-family lot is about 8,050 square feet.',
      },
    },
    {
      id: 'due-diligence',
      nav: 'Due diligence',
      eyebrow: 'Before you buy',
      title: 'Flood zone first, then the house',
      paragraphs: [
        'Flood mapping matters more here than in most historic districts. Of 324 single-family lots, 96 are in FEMA Zone AE, a high-risk zone, with base flood elevations of 7 or 8 feet. Another 111 are in the moderate-risk shaded Zone X and 117 in Zone X. Ask for an elevation certificate and an insurance quote early. Of 323 houses, 123 were built before 1930.',
        'Aircraft noise is the other check. The line of the airport’s main east-west runway, extended east, passes over the southern part of the district. We traced the airport’s map of modeled 2024 noise over the district. By that tracing, about 200 of the 324 single-family lots, in the southern blocks, have their center inside the DNL 60 line, and none inside DNL 65. Lots near a line could fall on either side of it.',
        'DNL is the FAA’s yearly day-night average sound level: a year of modeled aircraft noise, with flights from 10 p.m. to 7 a.m. counted 10 decibels louder. It is not how loud any one plane is, and aircraft can be heard outside the lines. The FAA treats homes below DNL 65 as compatible, which is a land-use standard and not a promise of quiet. These are not measurements at any property. Visit at different times of day.',
      ],
      points: OLD_HOUSE_POINTS,
      links: [...DUE_DILIGENCE_LINKS, { label: 'Airport noise office: flight tracks and noise questions', href: 'https://www.pbia.org/noise/' }],
    },
    {
      id: 'compare',
      nav: 'Compare',
      eyebrow: 'Nearby historic districts',
      title: 'Prospect Park, El Cid and Central Park',
      paragraphs: [
        'El Cid, just north, has a larger share of 1920s Mediterranean Revival houses. Central Park, to the south, leans toward Mission. Prospect Park and Southland Park mix the 1920s with more late-1930s and 1940s houses on larger lots. Compare the specific house, its lot, flood zone and designation status rather than the district name.',
      ],
      links: [
        { label: 'El Cid historic homes', href: '/communities/el-cid' },
        { label: 'All West Palm Beach historic districts', href: HUB_PATH },
      ],
    },
  ],
  sell: {
    title: 'Selling a Prospect Park or Southland Park home',
    paragraphs: ['Pricing starts with sales of comparable age, lot, flood zone and condition inside the district line. Have the elevation certificate ready: buyers will ask.'],
    points: sellPoints('Prospect Park'),
  },
  related: [
    { label: 'Historic West Palm Beach: all 19 City districts', href: HUB_PATH },
    { label: 'El Cid', href: '/communities/el-cid' },
    { label: 'Mango Promenade', href: '/communities/mango-promenade' },
    { label: 'West Palm Beach homes and neighborhoods', href: '/communities/west-palm-beach' },
  ],
  reading: READING,
  faqs: [
    { q: 'Are Prospect Park and Southland Park separate neighborhoods?', a: 'They started as separate subdivisions, but the City and the National Register treat them as one historic district, along with Monceaux and El Cid Court.' },
    { q: 'Is every house in the district historic?', a: 'No. When it joined the National Register, the district had 410 contributing and 182 noncontributing buildings. The City’s records show the status of a given address.' },
    { q: 'Is the district in a flood zone?', a: 'Parts of it are. Of 324 single-family lots, 96 are in FEMA Zone AE and the rest in Zone X or shaded Zone X. Check each address and ask for an elevation certificate.' },
    { q: 'Is the district under the airport’s flight path?', a: 'The southern part is near it. By our tracing of the airport’s map of modeled 2024 noise, about 200 of 324 single-family lots have their center inside the DNL 60 line and none inside DNL 65. These are estimates, not measurements at a property.' },
    { q: 'Do I need approval to renovate?', a: 'Exterior work generally needs a Certificate of Appropriateness from the City. Interior work and paint color are not reviewed, though building permits still apply.' },
    { q: 'Where did the name Prospect Park come from?', a: 'Developer Hubert F. Krantz, a Brooklyn resident, borrowed the design of a Brooklyn subdivision of the same name.' },
    { q: 'Which schools serve the district?', a: 'School assignment depends on the address and can change. Use the School District of Palm Beach County lookup, linked in the schools section of this page.' },
  ],
  sources: [
    { label: 'National Register nomination, Prospect Park/Southland Park Historic District', url: 'https://npgallery.nps.gov/NRHP/GetAsset/NRHP/11000181_text' },
    { label: 'Palm Beach County Department of Airports, PBI 2024 DNL noise contours (Citizens Committee on Airport Noise, April 23, 2026)', url: 'https://assets.simpleviewinc.com/simpleview/image/upload/v1/clients/pbi/PBI_CCAN_Noise_04232026_a23ce143-315c-4c73-9746-db29ded2bb2b.pdf' },
    ...SHARED_SOURCES,
  ],
  disclaimer: DISCLAIMER,
  map: {
    description: 'Map of the Prospect Park/Southland Park historic district boundary in West Palm Beach',
    caption: 'City of West Palm Beach local historic district boundary. Shaded: airport noise contours traced from the airport’s 2024 map, approximate; check a specific address with the airport’s noise office.',
    attribution: 'Boundary: City of West Palm Beach GIS · Noise contours: Palm Beach County Department of Airports, 2024 (traced)',
    boundary: districtRings('HD-11'),
    zones: PBI_NOISE_ZONES,
  },
}
