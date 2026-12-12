// Northwood Harbor, West Palm Beach (City district HD-02). A local district with no
// National Register nomination. Facts checked 2026-12-12 against the City's draft
// district document (November 1, 2007, read from the copy the City posted), the City's
// historic structures survey, City GIS and parcel records. The City document names no
// developer, plat or architect, so none is given here.

import { DISCLAIMER, DUE_DILIGENCE_LINKS, HUB_PATH, OLD_HOUSE_POINTS, READING, SHARED_SOURCES, districtRings, illustrativeHero, preservationSection, sellPoints } from './historicWpbShared.ts'
import type { LocalGuide } from './types.ts'

export const NORTHWOOD_HARBOR: LocalGuide = {
  slug: 'northwood-harbor',
  name: 'Northwood Harbor',
  citySlug: 'west-palm-beach',
  cityName: 'West Palm Beach',
  locality: 'West Palm Beach',
  postalCode: '33407',
  eyebrow: 'West Palm Beach historic district',
  h1: 'Northwood Harbor Historic Homes for Sale in West Palm Beach',
  intro:
    'Northwood Harbor runs from 44th Street north to 59th Street, between North Flagler Drive and the Broadway commercial strip, near the Intracoastal. Its first houses were mostly winter homes; after World War II it became a year-round neighborhood, so 1920s Mission houses share the streets with post-war bungalows, Minimal Traditional and Ranch houses.',
  meta: {
    title: 'Northwood Harbor Historic Homes for Sale | West Palm Beach',
    description:
      'Northwood Harbor historic homes for sale in West Palm Beach: 1920s Mission houses and post-war cottages, district map, preservation rules, recent sales.',
  },
  dateModified: '2026-12-12',
  reviewedLabel: 'December 2026',
  hero: illustrativeHero('Northwood Harbor'),
  quickFacts: [
    { label: 'Setting', value: '44th to 59th Street, North Flagler Drive to Broadway' },
    { label: 'Built', value: 'Period of significance 1925 to 1956' },
    { label: 'Designation', value: 'City local historic district' },
    { label: 'Home age', value: 'Median single-family year built: 1949 (250 houses)' },
  ],
  historicDistrict: 'HD-02',
  listings: {
    noun: 'homes',
    areaNote:
      'A home appears here only when its MLS map position falls inside the City’s Northwood Harbor district boundary. Condos and apartments along the waterfront east of Flagler Drive are outside the line and not included.',
    intro: 'Current single-family listings inside the Northwood Harbor district line, from the MLS feed.',
  },
  soldNoun: 'single-family homes',
  soldNote: 'The newest closed sales inside the district line, up to twelve, from the MLS feed. Distance to Flagler Drive, lot size and the house’s era all move values here.',
  sections: [
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'How Northwood Harbor was built',
      title: 'Winter homes that became a neighborhood',
      paragraphs: [
        'Northwood Harbor grew later than the historic districts closer to downtown, the City’s 2007 district document says. Most of the houses built before World War II were vacation homes; after the war it became a year-round residential area, and building continued into the 1950s. It is a City local historic district; the 2007 document, a draft, gives designation in 2006 and a period of significance from 1925 to 1956. County parcel records date 69 of its 250 single-family houses to before 1930, and the median year built is 1949.',
        'The City document points to one feature unique to the district: the wide, boulevard-like median along 54th Street. Streets are relatively wide, and small multifamily buildings sit mainly along Flagler Drive, with taller waterfront buildings just outside the district to the east.',
      ],
    },
    {
      id: 'architecture',
      nav: 'Architecture',
      eyebrow: 'Architecture',
      title: 'Mission houses first, post-war cottages after',
      paragraphs: [
        'The City document lists Mission Revival and vernacular as the early styles, and Minimal Traditional, Modern and Minimal Modern, Ranch, Art Moderne and bungalows after the war. The pre-war Mission and Mediterranean Revival houses are often larger and taller than the later ones; most houses are one story, often around 1,600 square feet. The City’s survey records 540 buildings, 367 of them contributing, with Minimal Traditional the style it lists most often, followed by frame vernacular, bungalow and Ranch.',
      ],
      points: [
        { title: 'Mission Revival', text: 'Stucco walls and shaped parapets from the 1920s, the oldest and often largest houses.' },
        { title: 'Bungalow and frame vernacular', text: 'Wood houses with porches and exposed rafters.' },
        { title: 'Minimal Traditional and Ranch', text: 'Post-war block houses, the most common type, many of them contributing.' },
      ],
    },
    preservationSection(
      'Northwood Harbor',
      'Northwood Harbor is a locally designated historic district, and the local designation is what brings City review of exterior work. It has no National Register listing.',
    ),
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'District map',
      title: 'Where Northwood Harbor starts and stops',
      paragraphs: [
        'The line on the map is the City’s local historic district, about 75 acres, from 44th Street to 59th Street between North Flagler Drive and the commercial lots on Broadway. Spruce Avenue runs through it. A listing that says “Northwood” may be in any of several districts, or none, so check the address on the map.',
      ],
      map: true,
    },
    {
      id: 'positions',
      nav: 'Lots',
      eyebrow: 'Position and type',
      title: 'Three kinds of Northwood Harbor purchase',
      table: {
        label: 'How Northwood Harbor homes differ by type',
        head: ['Type', 'What you get', 'What to check'],
        rows: [
          ['House on or near Flagler Drive', 'Closest to the Intracoastal', 'Traffic on Flagler, flood zone of the specific lot, and storm exposure'],
          ['1920s Mission house', 'The district’s oldest and often largest houses', 'Flat-roof drainage, stucco cracks, wiring and plumbing'],
          ['Post-war cottage', 'A smaller one-story house, often contributing', 'Window and roof replacements and whether they were approved'],
        ],
        note: 'Median single-family lot: about 5,250 square feet, from county parcel records.',
      },
    },
    {
      id: 'due-diligence',
      nav: 'Due diligence',
      eyebrow: 'Before you buy',
      title: 'Near the water, older house',
      paragraphs: [
        'Of 250 single-family parcels, 217 map in FEMA Zone X, 31 in the shaded Zone X (moderate risk) and 2 in Zone AE, the high-risk zone. Check the zone, elevation and insurance for the specific house, and inspect framing, roofs, wiring and plumbing.',
      ],
      points: OLD_HOUSE_POINTS,
      links: DUE_DILIGENCE_LINKS,
    },
    {
      id: 'compare',
      nav: 'Compare',
      eyebrow: 'Nearby historic districts',
      title: 'Northwood Harbor and the other Northwood districts',
      paragraphs: [
        'Old Northwood and Northboro Park, to the south, were built mostly in the 1920s boom. Northwood Harbor filled in later and has more post-war houses, and it sits closer to the water along Flagler Drive. Compare the specific house, its lot and its designation status rather than the district name.',
      ],
      links: [
        { label: 'Northboro Park historic homes', href: '/communities/northboro-park' },
        { label: 'Old Northwood historic homes', href: '/communities/old-northwood' },
        { label: 'All West Palm Beach historic districts', href: HUB_PATH },
      ],
    },
  ],
  sell: {
    title: 'Selling a Northwood Harbor home',
    paragraphs: ['Pricing starts with sales of comparable age, type, lot and condition inside the district line. Houses near Flagler Drive and houses near Broadway are different markets.'],
    points: sellPoints('Northwood Harbor'),
  },
  related: [
    { label: 'Historic West Palm Beach: all 19 City districts', href: HUB_PATH },
    { label: 'Northboro Park', href: '/communities/northboro-park' },
    { label: 'Old Northwood', href: '/communities/old-northwood' },
    { label: 'West Palm Beach homes and neighborhoods', href: '/communities/west-palm-beach' },
  ],
  reading: READING,
  faqs: [
    { q: 'Is Northwood Harbor part of Old Northwood?', a: 'No. It is a separate City historic district farther north, from 44th to 59th Street.' },
    { q: 'Are condos on the waterfront included?', a: 'No. The multifamily buildings on the water east of the district are outside the City’s line.' },
    { q: 'Do I need approval to renovate?', a: 'Exterior work generally needs a Certificate of Appropriateness from the City. Interior work and paint color are not reviewed, though building permits still apply.' },
    { q: 'Is Northwood Harbor in a flood zone?', a: 'Most single-family parcels map in Zone X; 31 are in the shaded Zone X and 2 in Zone AE. Zone X homes can still flood; check the specific address.' },
    { q: 'Which schools serve Northwood Harbor?', a: 'School assignment depends on the address and can change. Use the School District of Palm Beach County lookup, linked in the schools section of this page.' },
  ],
  sources: [
    { label: 'City of West Palm Beach, Northwood Harbor Historic District (draft, November 1, 2007)', url: 'https://www.yumpu.com/en/document/view/29170799/northwood-harbor-historic-district-city-of-west-palm-beach' },
    { label: 'City GIS: historic structures survey', url: 'https://wpbgisportal.wpb.org/server/rest/services/Planning/Historic_Structures/FeatureServer/0' },
    ...SHARED_SOURCES,
  ],
  disclaimer: DISCLAIMER,
  map: {
    description: 'Map of the Northwood Harbor historic district boundary in West Palm Beach',
    caption: 'City of West Palm Beach local historic district boundary.',
    attribution: 'Boundary: City of West Palm Beach GIS',
    boundary: districtRings('HD-02'),
  },
}
