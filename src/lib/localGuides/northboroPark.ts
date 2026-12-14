// Northboro Park, West Palm Beach (City district HD-06). Facts checked 2026-12-12
// against the National Register nomination (2007, ref. 07000059), the City's
// historic structures survey, City GIS and parcel records. Research notes:
// docs/historic-wpb/03-*.md. The nomination gives about 30 acres for its own
// boundary; the acreage here is measured from the City's line.

import { DISCLAIMER, DUE_DILIGENCE_LINKS, HUB_PATH, OLD_HOUSE_POINTS, READING, SHARED_SOURCES, districtRings, illustrativeHero, preservationSection, sellPoints } from './historicWpbShared.ts'
import type { LocalGuide } from './types.ts'

export const NORTHBORO_PARK: LocalGuide = {
  slug: 'northboro-park',
  name: 'Northboro Park',
  citySlug: 'west-palm-beach',
  cityName: 'West Palm Beach',
  locality: 'West Palm Beach',
  postalCode: '33407',
  eyebrow: 'West Palm Beach historic district',
  h1: 'Northboro Park Historic Homes for Sale in West Palm Beach',
  intro:
    'Northboro Park is the four blocks just north of Old Northwood, from 36th Street to 40th Street between Broadway and North Flagler Drive, a few hundred feet from the Intracoastal. Its Mission houses date from the 1920s land boom, and its vernacular and Minimal Traditional houses from a second wave of building around 1940. Spruce Avenue runs down the middle, and alleys run behind the houses.',
  meta: {
    title: 'Northboro Park Historic Homes for Sale | West Palm Beach',
    description:
      'Northboro Park historic homes for sale in West Palm Beach: 1920s Mission houses and 1940s cottages, district map, preservation rules, recent sales, buyer checks.',
  },
  dateModified: '2026-12-12',
  reviewedLabel: 'December 2026',
  hero: illustrativeHero('Northboro Park'),
  quickFacts: [
    { label: 'Setting', value: '36th to 40th Street, Broadway to North Flagler Drive' },
    { label: 'Built', value: 'Mostly 1923 to 1925 and 1938 to 1940; period of significance to 1956' },
    { label: 'Designation', value: 'Local historic district; National Register listing 2007' },
    { label: 'Home age', value: 'Median single-family year built: 1942 (94 houses)' },
  ],
  historicDistrict: 'HD-06',
  listings: {
    noun: 'homes',
    areaNote:
      'A home appears here only when its MLS map position falls inside the City’s Northboro Park district boundary. Many MLS listings call a wider area “Northwood”; homes in Old Northwood, Northwood Hills and other neighboring districts are not included, and neither are condos.',
    intro: 'Current single-family listings inside the Northboro Park district line, from the MLS feed. The district has under a hundred single-family houses, so there are only a few at a time.',
  },
  soldNoun: 'single-family homes',
  soldNote: 'The newest closed sales inside the district line, up to twelve, from the MLS feed. Year built, lot, a garage apartment and renovation quality move values more than the street does.',
  sections: [
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'How Northboro Park was built',
      title: 'Old Northwood’s northern edge',
      paragraphs: [
        'The National Register nomination calls Northboro Park “a natural northern expansion” of Old Northwood. Most of it is part of two Northwood plats, No. 3 and No. 6, laid out by the Pinewood Development Company, whose principals were G. W. Bingham, David F. Dunkle and Orrin Randolph. Pinewood bought the 400 Northwood acres in early 1921, sold lots by auction every two weeks with buses running buyers to a tent on the site, and sold out in three years instead of the ten it had expected.',
        'Three older or smaller plats fill in the rest. Elbridge Gale, an early homesteader on the west shore of Lake Worth, platted the Gale Lake Worth plat in 1892; it had no streets but set aside a parcel for a schoolhouse. Charles P. Metcalf, a carpenter whose family came to West Palm Beach in 1897, platted the Metcalf Subdivision in December 1923 and probably built its Metcalf Court houses as rentals. The Tucson Corporation added the eight-lot Tucson Addition in June 1939.',
        'Building came in two waves. Thirty-five of the contributing houses date from the 1923 to 1925 boom, only four from 1927 to 1937, and twenty-seven from 1938 to 1940. The nomination describes the residents as skilled workers and professionals: a chiropractor whose 1923 house on 36th Street is the oldest in the district, a florist, a plasterer, builders, a physician, a restaurateur, and John Youngblood, the county’s superintendent of public instruction from 1929 to 1935.',
      ],
    },
    {
      id: 'architecture',
      nav: 'Architecture',
      eyebrow: 'Architecture',
      title: 'Mission houses and 1940s cottages',
      paragraphs: [
        'Vernacular houses make up 24% of the contributing houses and Mission Revival 18%, the nomination counts. The more than thirty Mission houses were all built from 1923 to 1926, from plain vernacular houses with a shaped front parapet to more elaborate ones. The frame and masonry vernacular and Minimal Traditional houses mostly date from the late 1930s to the early 1950s. Most lots are 50 feet wide and 120 feet deep, and many houses have a garage behind.',
        'DaCamara and Chace, a firm formed in 1924 by two University of Cincinnati classmates, built houses here in the 1920s; the Tucson Corporation in the 1930s; and Didler Castiglioni, of a family of West Palm Beach plasterers and builders, nine houses in 1940 and 1941. The only house the nomination knows to be architect-designed is Frederick Seelman’s 1929 house on 37th Street.',
      ],
      points: [
        { title: 'Mission Revival', text: 'Stucco walls and a shaped parapet across the front, all from the 1923 to 1926 boom years.' },
        { title: 'Frame vernacular', text: 'Simple wood houses, some with bungalow rafter ends and brackets. Several have had their wood siding covered.' },
        { title: 'Masonry vernacular and Minimal Traditional', text: 'Stuccoed concrete block and modest Colonial Revival details, from the late 1930s into the 1950s.' },
      ],
    },
    {
      id: 'notable',
      nav: 'Landmarks',
      eyebrow: 'On the streets',
      title: 'The school and the church',
      paragraphs: [
        'The district’s only non-residential buildings date from 1925. The Northboro Elementary School building began that year as an eight-classroom private school built by the Northwood company on the schoolhouse parcel of Gale’s 1892 plat; DaCamara and Chace built it, and it was enlarged in 1926 and 1927 with more classrooms and a cafeteria for about 600 pupils. The Northwood Methodist Church is the district’s only Romanesque Revival building.',
        'Private homes are named here by street only. Look from the street.',
      ],
    },
    preservationSection(
      'Northboro Park',
      'Northboro Park is a locally designated historic district, and the local designation is what brings City review of exterior work. The 2007 National Register listing is a separate, honorary recognition.',
    ),
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'District map',
      title: 'Where Northboro Park starts and stops',
      paragraphs: [
        'The line on the map is the City’s local historic district, about 37 acres. Old Northwood adjoins it to the south along 36th Street, and the Broadway commercial strip lies to the west. A listing that says “Northwood” may be in any of several districts, or none, so check the address on the map.',
      ],
      map: true,
    },
    {
      id: 'positions',
      nav: 'Lots',
      eyebrow: 'Position and type',
      title: 'Three kinds of Northboro Park purchase',
      table: {
        label: 'How Northboro Park homes differ by type',
        head: ['Type', 'What you get', 'What to check'],
        rows: [
          ['1920s Mission house', 'The district’s boom-era character', 'Parapet and flat-roof drainage, stucco cracks, wiring and plumbing'],
          ['1940s frame or block cottage', 'A simpler house, often on the same size lot', 'Siding over original wood, window replacements and their approvals'],
          ['House near North Flagler Drive', 'Closest to the Intracoastal, a few hundred feet east of Flagler', 'Traffic on Flagler, and the specific lot’s drainage'],
        ],
        note: 'Median single-family lot: about 6,000 square feet, from county parcel records. 26 of 94 houses predate 1930 by the county’s year built.',
      },
    },
    {
      id: 'due-diligence',
      nav: 'Due diligence',
      eyebrow: 'Before you buy',
      title: 'Old house, careful inspection',
      paragraphs: [
        'All 94 single-family parcels map in FEMA Zone X, outside the high-risk flood zone, and only one house dates from 1990 or later. Most houses are more than 70 years old, so framing, roofs, wiring and plumbing deserve a close look.',
      ],
      points: OLD_HOUSE_POINTS,
      links: DUE_DILIGENCE_LINKS,
    },
    {
      id: 'compare',
      nav: 'Compare',
      eyebrow: 'Nearby historic districts',
      title: 'Northboro Park, Old Northwood and Northwood Hills',
      paragraphs: [
        'Old Northwood, just south, is larger and earlier on the whole, with more Mediterranean Revival houses and the alleys and garage apartments it is known for. Northwood Hills, to the west, is much larger and has more post-war houses. Northboro Park is a small, mostly single-family district with a later second wave of building. Compare the specific house, its lot and its designation status rather than the district name.',
      ],
      links: [
        { label: 'Old Northwood historic homes', href: '/communities/old-northwood' },
        { label: 'Northwood Hills historic homes', href: '/communities/northwood-hills' },
        { label: 'All West Palm Beach historic districts', href: HUB_PATH },
      ],
    },
  ],
  sell: {
    title: 'Selling a Northboro Park home',
    paragraphs: ['Pricing starts with sales of comparable age, type, lot and condition inside the district line. With few sales, Old Northwood is part of the comparison.'],
    points: sellPoints('Northboro Park'),
  },
  related: [
    { label: 'Historic West Palm Beach: all 19 City districts', href: HUB_PATH },
    { label: 'Old Northwood', href: '/communities/old-northwood' },
    { label: 'Northwood Hills', href: '/communities/northwood-hills' },
    { label: 'West Palm Beach homes and neighborhoods', href: '/communities/west-palm-beach' },
  ],
  reading: READING,
  faqs: [
    { q: 'Is Northboro Park part of Old Northwood?', a: 'It is a separate City historic district with its own boundary, just north of Old Northwood. It was built on Northwood plats by the same developer, which is why listings often call both “Northwood.”' },
    { q: 'Is every house in Northboro Park historic?', a: 'Most are. The 2007 nomination counted 174 of 185 buildings as contributing. The City’s survey records the status of each building; check the specific address.' },
    { q: 'Do I need approval to renovate?', a: 'Exterior work generally needs a Certificate of Appropriateness from the City. Interior work and paint color are not reviewed, though building permits still apply.' },
    { q: 'Is Northboro Park in a flood zone?', a: 'All 94 single-family parcels map in FEMA Zone X, outside the mapped high-risk zone. Zone X homes can still flood, so check the specific address.' },
    { q: 'Which schools serve Northboro Park?', a: 'School assignment depends on the address and can change. Use the School District of Palm Beach County lookup, linked in the schools section of this page.' },
  ],
  sources: [
    { label: 'National Register nomination, Northboro Park Historic District', url: 'https://npgallery.nps.gov/NRHP/GetAsset/NRHP/07000059_text' },
    { label: 'City GIS: historic structures survey', url: 'https://wpbgisportal.wpb.org/server/rest/services/Planning/Historic_Structures/FeatureServer/0' },
    ...SHARED_SOURCES,
  ],
  disclaimer: DISCLAIMER,
  map: {
    description: 'Map of the Northboro Park historic district boundary in West Palm Beach',
    caption: 'City of West Palm Beach local historic district boundary.',
    attribution: 'Boundary: City of West Palm Beach GIS',
    boundary: districtRings('HD-06'),
  },
}
