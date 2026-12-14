// Northwood Hills, West Palm Beach (City district HD-09). A local district with
// no National Register nomination of its own. Facts checked 2026-12-12: the Old
// Northwood and Northboro Park nominations (Pinewood's projects), the neighborhood
// association's history page (attributed in the copy, single source), the City's
// historic structures survey, City GIS and parcel records. Research notes:
// docs/historic-wpb/03-*.md. Left out on purpose: the association's "first mango
// grove in the United States" and the Prohibition stories, which no other source
// supports, and a designation year from the 2021 ordinance number on the City
// layer, which looks like an amendment rather than the original designation.

import { DISCLAIMER, DUE_DILIGENCE_LINKS, HUB_PATH, OLD_HOUSE_POINTS, READING, SHARED_SOURCES, districtRings, illustrativeHero, preservationSection, sellPoints } from './historicWpbShared.ts'
import type { LocalGuide } from './types.ts'

export const NORTHWOOD_HILLS: LocalGuide = {
  slug: 'northwood-hills',
  name: 'Northwood Hills',
  citySlug: 'west-palm-beach',
  cityName: 'West Palm Beach',
  locality: 'West Palm Beach',
  postalCode: '33407',
  eyebrow: 'West Palm Beach historic district',
  h1: 'Northwood Hills Historic Homes for Sale in West Palm Beach',
  intro:
    'Northwood Hills is the largest of West Palm Beach’s historic districts in the City’s building survey, with more than 550 single-family houses west of Old Northwood, from 29th Street north to 39th Court. It was the third Northwood development of the 1920s land boom, on high ground between Lake Mangonia and Lake Worth, and it filled in slowly, so boom-era Mission houses stand beside 1930s cottages and post-war homes.',
  meta: {
    title: 'Northwood Hills Historic Homes for Sale | West Palm Beach',
    description:
      'Northwood Hills historic homes for sale in West Palm Beach: 1920s Mission houses and post-war homes, district map, preservation rules, recent sales, buyer checks.',
  },
  dateModified: '2026-12-12',
  reviewedLabel: 'December 2026',
  hero: illustrativeHero('Northwood Hills'),
  quickFacts: [
    { label: 'Setting', value: 'West of Old Northwood, 29th Street to 39th Court' },
    { label: 'Began', value: 'Pinewood Development Company’s third Northwood project, 1920s' },
    { label: 'Designation', value: 'Local historic district, 2003' },
    { label: 'Home age', value: 'Median single-family year built: 1949 (566 houses)' },
  ],
  historicDistrict: 'HD-09',
  listings: {
    noun: 'homes',
    areaNote:
      'A home appears here only when its MLS map position falls inside the City’s Northwood Hills district boundary. Many MLS listings call a wider area “Northwood”; homes in Old Northwood, Northboro Park and other neighboring districts are not included, and neither are condos.',
    intro: 'Current single-family listings inside the Northwood Hills district line, from the MLS feed. This is the largest historic district, so it usually has more homes for sale than the others.',
  },
  soldNoun: 'single-family homes',
  soldNote: 'The newest closed sales inside the district line, up to twelve, from the MLS feed. A 1920s house and a 1950s house a block apart can sell very differently, so compare like with like.',
  sections: [
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'How Northwood Hills was built',
      title: 'The third Northwood development',
      paragraphs: [
        'Northwood Hills was the third development of the Pinewood Development Company, whose principals included David F. Dunkle, Orrin Randolph and G. W. Bingham. Pinewood bought 400 acres north of the city in 1921, sold every lot of its first Northwood plats by auction within three years, then sold out an industrial subdivision, Northwood Terminals, before starting Northwood Hills, the Northboro Park nomination records. The neighborhood association traces the ground itself to the ridge where the Rev. Elbridge Gale settled in 1884 and named his homestead Mangonia.',
        'The neighborhood association dates the first sales to 1924, at the height of the boom, and says the developers followed the contours of the ridge with curving streets instead of a strict grid. The 1926 and 1928 hurricanes and then the Depression slowed building to a trickle, the association says, and a new generation of houses followed after World War II. The City designated Northwood Hills a local historic district in 2003.',
      ],
    },
    {
      id: 'architecture',
      nav: 'Architecture',
      eyebrow: 'Architecture',
      title: 'Three building eras on one ridge',
      paragraphs: [
        'The City’s survey records 817 buildings here, the most of any historic district, and counts 666 as contributing. Mission Revival is the style it records most often, followed by masonry vernacular, Minimal Traditional, vernacular and Ranch. County parcel records show the three eras: 149 of 566 single-family houses predate 1930, and the median year built is 1949.',
      ],
      points: [
        { title: 'Mission Revival', text: 'Stucco walls and shaped parapets from the 1920s boom, the survey’s most common style here.' },
        { title: 'Depression-era cottages', text: 'A small number of houses from the 1930s, when building slowed.' },
        { title: 'Post-war masonry, Minimal Traditional and Ranch', text: 'Concrete block houses from the late 1940s and 1950s, many of them contributing in their own right.' },
      ],
    },
    preservationSection(
      'Northwood Hills',
      'Northwood Hills is a locally designated historic district, and the local designation is what brings City review of exterior work. Post-war houses can be contributing too, so check the survey record before you plan changes.',
    ),
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'District map',
      title: 'Where Northwood Hills starts and stops',
      paragraphs: [
        'The line on the map is the City’s local historic district, about 131 acres, west of Old Northwood and Northboro Park. Streets run from 29th Street north to 39th Court, with Greenwood, Eastview and Westview Avenues among the north-south streets. A listing that says “Northwood” may be in any of several districts, or none, so check the address on the map.',
      ],
      map: true,
    },
    {
      id: 'positions',
      nav: 'Lots',
      eyebrow: 'Position and type',
      title: 'Three kinds of Northwood Hills purchase',
      table: {
        label: 'How Northwood Hills homes differ by type',
        head: ['Type', 'What you get', 'What to check'],
        rows: [
          ['1920s Mission house', 'The district’s boom-era character', 'Parapet and flat-roof drainage, stucco cracks, wiring and plumbing'],
          ['Post-war block house', 'A simpler, later house, often contributing too', 'Window and roof replacements and whether they were approved'],
          ['Newer or rebuilt house', '23 single-family houses date from 1990 or later', 'Permits, City approvals and resale fit on the street'],
        ],
        note: 'Median single-family lot: about 5,500 square feet, from county parcel records.',
      },
    },
    {
      id: 'due-diligence',
      nav: 'Due diligence',
      eyebrow: 'Before you buy',
      title: 'Old house, careful inspection',
      paragraphs: [
        'All 566 single-family parcels map in FEMA Zone X, outside the mapped high-risk flood zone. That is not the same as no flood risk: Zone X homes can flood, so check drainage and elevation and get flood and wind quotes. Separately, inspect the house itself. Houses here range from about a century old to post-war: framing, roofs, wiring, plumbing and earlier repairs.',
      ],
      points: OLD_HOUSE_POINTS,
      links: DUE_DILIGENCE_LINKS,
    },
    {
      id: 'compare',
      nav: 'Compare',
      eyebrow: 'Nearby historic districts',
      title: 'Northwood Hills, Old Northwood and Northboro Park',
      paragraphs: [
        'All three were built on Pinewood’s Northwood plats. Old Northwood is the earliest and the most Mediterranean Revival, with alleys and garage apartments. Northboro Park is small, with boom-era Mission houses and a second wave around 1940. Northwood Hills is the largest and the most varied in age, with more post-war houses than either. Compare the specific house, its lot and its designation status rather than the district name.',
      ],
      links: [
        { label: 'Old Northwood historic homes', href: '/communities/old-northwood' },
        { label: 'Northboro Park historic homes', href: '/communities/northboro-park' },
        { label: 'All West Palm Beach historic districts', href: HUB_PATH },
      ],
    },
  ],
  sell: {
    title: 'Selling a Northwood Hills home',
    paragraphs: ['Pricing starts with sales of comparable age, type, lot and condition inside the district line. A boom-era house and a post-war house are different markets, even on the same street.'],
    points: sellPoints('Northwood Hills'),
  },
  related: [
    { label: 'Historic West Palm Beach: all 19 City districts', href: HUB_PATH },
    { label: 'Old Northwood', href: '/communities/old-northwood' },
    { label: 'Northboro Park', href: '/communities/northboro-park' },
    { label: 'West Palm Beach homes and neighborhoods', href: '/communities/west-palm-beach' },
  ],
  reading: READING,
  faqs: [
    { q: 'Is Northwood Hills part of Old Northwood?', a: 'No. It is a separate City historic district west of Old Northwood, built by the same developer, which is why listings often call both “Northwood.”' },
    { q: 'Is a 1950s house in Northwood Hills historic?', a: 'It can be. The City’s survey counts 666 contributing buildings here, many of them post-war. Check the status of the specific address before you plan work.' },
    { q: 'Do I need approval to renovate?', a: 'Exterior work generally needs a Certificate of Appropriateness from the City. Interior work and paint color are not reviewed, though building permits still apply.' },
    { q: 'Is Northwood Hills in a flood zone?', a: 'All 566 single-family parcels map in FEMA Zone X, outside the mapped high-risk zone. Zone X homes can still flood, so check the specific address.' },
    { q: 'Which schools serve Northwood Hills?', a: 'School assignment depends on the address and can change. Use the School District of Palm Beach County lookup, linked in the schools section of this page.' },
  ],
  sources: [
    { label: 'National Register nomination, Northboro Park Historic District (Pinewood’s developments)', url: 'https://npgallery.nps.gov/NRHP/GetAsset/NRHP/07000059_text' },
    { label: 'National Register nomination, Old Northwood Historic District', url: 'https://npgallery.nps.gov/NRHP/GetAsset/NRHP/94000368_text' },
    { label: 'Historic Northwood Hills neighborhood association, history', url: 'https://www.historicnorthwoodhills.org/about' },
    { label: 'City GIS: historic structures survey', url: 'https://wpbgisportal.wpb.org/server/rest/services/Planning/Historic_Structures/FeatureServer/0' },
    ...SHARED_SOURCES,
  ],
  disclaimer: DISCLAIMER,
  map: {
    description: 'Map of the Northwood Hills historic district boundary in West Palm Beach',
    caption: 'City of West Palm Beach local historic district boundary.',
    attribution: 'Boundary: City of West Palm Beach GIS',
    boundary: districtRings('HD-09'),
  },
}
