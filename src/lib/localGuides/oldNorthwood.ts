// Old Northwood, West Palm Beach (City district HD-07). Facts checked 2026-12-12
// against the National Register nominations for Old Northwood (1994) and Northboro
// Park (2007), City GIS and parcel records. Research notes: docs/historic-wpb/03-*.md.
// Left out on purpose: the "first local district" claim and a local designation
// year (not confirmed by an ordinance), Gustav Maass (not in the nomination), and
// the officers' exact titles at Pinewood (the two nominations disagree).

import { DISCLAIMER, DUE_DILIGENCE_LINKS, HUB_PATH, OLD_HOUSE_POINTS, READING, SHARED_SOURCES, districtRings, illustrativeHero, preservationSection, sellPoints } from './historicWpbShared.ts'
import type { LocalGuide } from './types.ts'

export const OLD_NORTHWOOD: LocalGuide = {
  slug: 'old-northwood',
  name: 'Old Northwood',
  citySlug: 'west-palm-beach',
  cityName: 'West Palm Beach',
  locality: 'West Palm Beach',
  postalCode: '33407',
  eyebrow: 'West Palm Beach historic district',
  h1: 'Old Northwood Historic Homes for Sale in West Palm Beach',
  intro:
    'Old Northwood is a 1920s neighborhood north of downtown West Palm Beach, between Broadway and North Dixie Highway from 26th Street to 35th Street. Its blocks were sold at auction in the boom, built up with Mediterranean Revival and Mission houses, and laid out with an alley behind every lot, where many homes still have a garage apartment. Designation status and renovation history matter house by house.',
  meta: {
    title: 'Old Northwood Historic Homes for Sale | West Palm Beach',
    description:
      'Homes for sale in Old Northwood, West Palm Beach: 1920s Mediterranean Revival houses, alleys and garage apartments, the district map, preservation rules and sales.',
  },
  dateModified: '2026-12-12',
  reviewedLabel: 'December 2026',
  hero: illustrativeHero('Old Northwood'),
  quickFacts: [
    { label: 'Setting', value: '26th Street to 35th Street, Broadway to North Dixie Highway' },
    { label: 'Built', value: 'Lots sold from 1921; almost 100 homes by September 1924' },
    { label: 'Designation', value: 'Local historic district; National Register listing 1994' },
    { label: 'Home age', value: 'About half of 313 single-family houses predate 1930' },
  ],
  historicDistrict: 'HD-07',
  listings: {
    noun: 'homes',
    areaNote:
      'A home appears here only when its MLS map position falls inside the City’s Old Northwood district boundary. Many MLS listings call a wider area “Northwood”; homes in Northboro Park, Northwood Hills and other neighboring districts are not included, and neither are condos.',
    intro: 'Current single-family listings inside the Old Northwood district line, from the MLS feed. Inventory in one district changes quickly.',
  },
  soldNoun: 'single-family homes',
  soldNote: 'The newest closed sales inside the district line, up to twelve, from the MLS feed. A garage apartment, lot position and renovation quality move values from one house to the next.',
  sections: [
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'How Old Northwood was built',
      title: 'From Mangonia to a boom-time auction',
      paragraphs: [
        'The Rev. Elbridge Gale came to the west shore of Lake Worth in 1884 and named his 160-acre homestead Mangonia. In early 1921 the Pinewood Development Company, whose principals included David F. Dunkle, Orrin Randolph and G. W. Bingham, bought 400 acres that took in Gale’s land. At Gale’s request, the lot with his mango tree was sold back to him.',
        'Clearing began in September 1921. Lots went at five to the acre, and 125 had sold by November. Pinewood advertised concrete curbs and sidewalks, city water and gas, electric lights, streets “rocked, rolled and oiled,” and a location a mile and a half from Clematis Street. Sales were by auction, and the Northboro Park nomination records that every lot sold within three years against an expected ten. Almost 100 homes stood by September 1924.',
        'The district is made of the first three Northwood plats, filed from November 1921 to April 1923, plus part of an older plat. Early residents included attorney Sidney Catts Jr., son of the governor; Anders Anderson of a dredging company, who served as school board president; F. M. Brannan, the city’s streets and parks superintendent; and florist David Moses.',
      ],
    },
    {
      id: 'architecture',
      nav: 'Architecture',
      eyebrow: 'Architecture',
      title: 'Mediterranean Revival, Mission and the alley',
      paragraphs: [
        'The 1994 nomination counted 126 Mediterranean Revival houses, about 35% of the district, counting Mission variants among them, plus about 50 vernacular houses, nine bungalows, six Colonial Revival houses and one Neoclassical house from 1922. The only Art Moderne building is the 1930s fire station at 3601 North Dixie Highway, the district’s one non-residential building.',
        'Every block was laid out east to west with a 14-foot alley down the middle, used for deliveries and trash and as a second entrance. Lots are mostly 50 by 125 feet. Many houses were built with a garage and an apartment above it on the alley.',
      ],
      points: [
        { title: 'John Volk', text: 'The Craig-Stevens-Volk Company built five speculative Mediterranean Revival houses on 32nd Street in 1925, probably Volk’s earliest Florida work. He opened his own Palm Beach practice in 1927.' },
        { title: 'William Manley King', text: 'Consulting architect to the Northwood Construction Company. Many houses probably follow his designs, but the nomination documents only one, on 34th Street.' },
        { title: 'Theodore B. Eissfeldt', text: 'Designed and built David Dunkle’s house on 30th Street and several others on 30th, 33rd and 34th Streets.' },
        { title: 'Builders', text: 'More than 50 contractors built at least one house, among them Cliff Ewing, DaCamara and Chace, J. C. Paty, Newlon and Stephens, and C. J. Trevail. Most houses were probably built on speculation.' },
      ],
    },
    {
      id: 'change',
      nav: 'What changed',
      eyebrow: 'Later years',
      title: 'Motel row, decline and revival',
      paragraphs: [
        'The neighborhood stayed stable into the 1950s. Broadway then became a motel row, until Interstate 95, opened around 1970, drew the motels away, and the area declined through the 1970s and 1980s. Residents formed a neighborhood association in the late 1980s, the Broadway entrances to the neighborhood were closed in December 1992, and the district was listed on the National Register in 1994 with 320 contributing and 115 noncontributing buildings.',
      ],
    },
    preservationSection(
      'Old Northwood',
      'Old Northwood is a locally designated historic district, and the local designation is what brings City review of exterior work, including work on alley garages and garage apartments. The 1994 National Register listing is a separate, honorary recognition.',
    ),
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'District map',
      title: 'Where Old Northwood starts and stops',
      paragraphs: [
        'The line on the map is the City’s local historic district, about 81 acres. Northboro Park, a separate district, continues north from 36th Street, and the Northwood Road commercial district lies just south. Real estate listings often use “Northwood” for all of it, so check the address on the map.',
      ],
      map: true,
    },
    {
      id: 'positions',
      nav: 'Lots',
      eyebrow: 'Position and type',
      title: 'Four kinds of Old Northwood purchase',
      table: {
        label: 'How Old Northwood homes differ by type and position',
        head: ['Type', 'What you get', 'What to check'],
        rows: [
          ['House with a garage apartment', 'A second unit on the alley, the neighborhood’s signature', 'How the unit was permitted, its condition, and whether it can be rented'],
          ['Mediterranean Revival house', 'Barrel tile, arches and the boom-era look', 'Roof age, stucco cracks, window history and City approvals'],
          ['Vernacular or bungalow', 'A smaller, simpler house on the same lot size', 'Wood condition, wiring and plumbing'],
          ['Blocks near Broadway or Dixie Highway', 'Edges of the district, next to commercial corridors', 'Traffic, noise and what is planned on the corridor'],
        ],
        note: 'Median single-family lot: about 6,700 square feet, from county parcel records.',
      },
    },
    {
      id: 'due-diligence',
      nav: 'Due diligence',
      eyebrow: 'Before you buy',
      title: 'Old house, careful inspection',
      paragraphs: [
        'Of 313 single-family houses with a county year built, 152 predate 1930 and only 10 date from 1990 or later. All 314 single-family parcels map in FEMA Zone X, outside the high-risk flood zone. Inspect the garage apartment as carefully as the main house.',
      ],
      points: OLD_HOUSE_POINTS,
      links: DUE_DILIGENCE_LINKS,
    },
    {
      id: 'compare',
      nav: 'Compare',
      eyebrow: 'Nearby historic districts',
      title: 'Old Northwood and its neighbors',
      paragraphs: [
        'Northboro Park, north of 36th Street, takes in parts of Pinewood’s Northwood plats, and its nomination calls it a natural northern expansion of Old Northwood, with more vernacular and Mission houses. Northwood Hills, to the west, was another Pinewood development. In the south end of the city, El Cid and Flamingo Park offer houses from the same boom. Compare the specific house, its lot and its designation status rather than the district name.',
      ],
      links: [
        { label: 'All West Palm Beach historic districts', href: HUB_PATH },
        { label: 'El Cid historic homes', href: '/communities/el-cid' },
        { label: 'Flamingo Park historic homes', href: '/communities/flamingo-park' },
      ],
    },
  ],
  sell: {
    title: 'Selling an Old Northwood home',
    paragraphs: ['Pricing starts with sales of comparable age, style, lot and condition inside the district line. Buyers ask early about a garage apartment and how it was permitted.'],
    points: sellPoints('Old Northwood'),
  },
  related: [
    { label: 'Historic West Palm Beach: all 19 City districts', href: HUB_PATH },
    { label: 'West Palm Beach homes and neighborhoods', href: '/communities/west-palm-beach' },
    { label: 'Flamingo Park', href: '/communities/flamingo-park' },
  ],
  reading: READING,
  faqs: [
    { q: 'Is Old Northwood the same as Northwood Village?', a: 'No. Old Northwood is a residential historic district from 26th to 35th Street. The Northwood Road commercial district is a separate City district just south of it.' },
    { q: 'Is every house in Old Northwood historic?', a: 'No. The 1994 nomination counted 320 contributing and 115 noncontributing buildings. The City’s records show the status of a given address.' },
    { q: 'Can I rent out the garage apartment?', a: 'It depends on how the unit was permitted and on current zoning. Check City permit and zoning records for the address before you count on rental income.' },
    { q: 'Do I need approval to renovate?', a: 'Exterior work generally needs a Certificate of Appropriateness from the City, and that includes alley garages. Interior work and paint color are not reviewed, though building permits still apply.' },
    { q: 'Is Old Northwood in a flood zone?', a: 'All 314 single-family parcels map in FEMA Zone X, outside the mapped high-risk zone. Zone X homes can still flood, so check the specific address.' },
    { q: 'Which schools serve Old Northwood?', a: 'School assignment depends on the address and can change. Use the School District of Palm Beach County lookup, linked in the schools section of this page.' },
  ],
  sources: [
    { label: 'National Register nomination, Old Northwood Historic District', url: 'https://npgallery.nps.gov/NRHP/GetAsset/NRHP/94000368_text' },
    { label: 'National Register nomination, Northboro Park Historic District', url: 'https://npgallery.nps.gov/NRHP/GetAsset/NRHP/07000059_text' },
    ...SHARED_SOURCES,
  ],
  disclaimer: DISCLAIMER,
  map: {
    description: 'Map of the Old Northwood historic district boundary in West Palm Beach',
    caption: 'City of West Palm Beach local historic district boundary.',
    attribution: 'Boundary: City of West Palm Beach GIS',
    boundary: districtRings('HD-07'),
  },
}
