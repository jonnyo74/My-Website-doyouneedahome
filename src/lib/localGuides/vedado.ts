// Vedado-Hillcrest, West Palm Beach (City district HD-15). Facts checked 2026-12-12
// against the National Register nomination (Vedado Historic District, 2010, ref.
// 10000821, including the state historic preservation office's letter on the
// Hillcrest removals), the City's historic structures survey, City GIS and parcel
// records. Research notes: docs/historic-wpb/04-*.md. The nomination's 80-acre figure
// does not match the City line (about 40 acres); only the City figure is used.

import { DISCLAIMER, DUE_DILIGENCE_LINKS, HUB_PATH, OLD_HOUSE_POINTS, READING, SHARED_SOURCES, districtRings, illustrativeHero, preservationSection, sellPoints } from './historicWpbShared.ts'
import { PBI_NOISE_ZONES } from '../historicWpb/pbiNoise.ts'
import type { LocalGuide } from './types.ts'

export const VEDADO: LocalGuide = {
  slug: 'vedado',
  name: 'Vedado-Hillcrest',
  citySlug: 'west-palm-beach',
  cityName: 'West Palm Beach',
  locality: 'West Palm Beach',
  postalCode: '33405',
  eyebrow: 'West Palm Beach historic district',
  h1: 'Vedado Historic Homes for Sale in West Palm Beach',
  intro:
    'Vedado, just north of Southern Boulevard and west of Parker Avenue, was laid out in 1924 as “A Residential Park”: curving Paseo streets with Spanish names, a park at the center and no sidewalks. A handful of houses went up in the land boom; most of the neighborhood was built after World War II. The City’s district, Vedado-Hillcrest, also took in the remains of the neighboring Hillcrest subdivision.',
  meta: {
    title: 'Vedado Historic Homes for Sale | West Palm Beach',
    description:
      'Vedado historic homes for sale in West Palm Beach: 1950s Ranch and Minimal Traditional houses around a 1924 park, district map, preservation rules, recent sales.',
  },
  dateModified: '2026-12-12',
  reviewedLabel: 'December 2026',
  hero: illustrativeHero('Vedado-Hillcrest'),
  quickFacts: [
    { label: 'Setting', value: 'North of Southern Boulevard, west of Parker Avenue' },
    { label: 'Built', value: 'Platted 1924; a few houses 1925 to 1926, most 1946 to 1956' },
    { label: 'Designation', value: 'Local historic district 2007; National Register 2010' },
    { label: 'Home age', value: 'Median single-family year built: 1950 (137 houses)' },
  ],
  historicDistrict: 'HD-15',
  listings: {
    noun: 'homes',
    areaNote:
      'A home appears here only when its MLS map position falls inside the City’s Vedado-Hillcrest district boundary. Homes in nearby neighborhoods outside the line are not included, and neither are condos.',
    intro: 'Current single-family listings inside the Vedado-Hillcrest district line, from the MLS feed. With under 150 houses, there are only a few at a time, and some weeks none.',
  },
  soldNoun: 'single-family homes',
  soldNote: 'The newest closed sales inside the district line, up to twelve, from the MLS feed. Lot size, updates and position on the park move values more than age here.',
  sections: [
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'How Vedado was built',
      title: '“A Residential Park”',
      paragraphs: [
        'Alida Bell sold the land in 1924 to Clarence J. Ohmer for $67,500, on the understanding that it would be divided into lots, the National Register nomination records. Ohmer and his partners formed the Suburban Developers Company that June, and in November 1924 it platted the Vedado subdivision. The Palm Beach Post advertised it as “A Residential Park.” Instead of the usual grid, the plan oriented its lots toward a park at the center, gave the streets Spanish names and left out sidewalks, which is why the nomination calls Vedado the first suburban neighborhood in West Palm Beach.',
        'The first houses went up in 1925 and 1926, and then building stopped until after World War II. Eighty-seven percent of the buildings date from after the war, the nomination counts, with 1952 the busiest year. Many residents worked at Morrison Field, now Palm Beach International Airport, or in the trades. The City designated the Vedado-Hillcrest district in 2007, and the National Register listed Vedado in 2010. By then, the state historic preservation office noted, nearly all of the houses in the adjoining Hillcrest neighborhood had been removed because of airport noise.',
      ],
    },
    {
      id: 'architecture',
      nav: 'Architecture',
      eyebrow: 'Architecture',
      title: 'Post-war Ranch houses and a few from the boom',
      paragraphs: [
        'Most houses are one-story Ranch and Minimal Traditional houses of concrete block, many with a carport or attached garage. A few boom-era Mission, Mediterranean Revival and Spanish Colonial houses remain from 1925 and 1926. The City’s survey records 228 buildings, 129 of them contributing, and lists Ranch far more often than any other style. Lots in the original plat are about 69 to 75 feet wide and 100 feet deep.',
      ],
      points: [
        { title: 'Ranch and Minimal Ranch', text: 'Long, low one-story houses with broad roofs and attached carports, from the late 1940s and 1950s.' },
        { title: 'Minimal Traditional', text: 'Small block houses with simple gable roofs, the other main post-war type.' },
        { title: 'Boom-era Mission and Mediterranean Revival', text: 'A small number of stucco houses from 1925 and 1926, the oldest in the neighborhood.' },
      ],
    },
    {
      id: 'notable',
      nav: 'The park',
      eyebrow: 'On the streets',
      title: 'Vedado Park',
      paragraphs: [
        'Vedado Park was dedicated in the 1924 plat and counts as a contributing site in its own right; its community center was added around 2000. The nomination calls the park the core of the neighborhood. Private homes are named here by street only. Look from the street.',
      ],
    },
    preservationSection(
      'Vedado-Hillcrest',
      'Vedado-Hillcrest is a locally designated historic district, and the local designation is what brings City review of exterior work. Post-war houses are contributing here, so check the survey record before planning changes to a 1950s house.',
    ),
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'District map',
      title: 'Where Vedado-Hillcrest starts and stops',
      paragraphs: [
        'The line on the map is the City’s local historic district, about 40 acres, north of Southern Boulevard and west of Parker Avenue. President Donald J. Trump International Airport (DJT, formerly Palm Beach International) lies to the west, across Interstate 95. Check the address on the map rather than relying on a listing’s neighborhood name.',
      ],
      map: true,
    },
    {
      id: 'positions',
      nav: 'Lots',
      eyebrow: 'Position and type',
      title: 'Three kinds of Vedado purchase',
      table: {
        label: 'How Vedado homes differ by type',
        head: ['Type', 'What you get', 'What to check'],
        rows: [
          ['1950s Ranch or Minimal Traditional', 'The district’s typical house, on a wider lot', 'Roof, windows, and earlier additions and their approvals'],
          ['1920s boom-era house', 'One of the few original Spanish-influenced houses', 'Flat-roof drainage, stucco cracks, wiring and plumbing'],
          ['House facing the park or near Southern', 'Park frontage, or closer to the main road', 'Traffic on Southern Boulevard and Parker Avenue, and aircraft noise'],
        ],
        note: 'Median single-family lot: about 7,000 square feet, from county parcel records.',
      },
    },
    {
      id: 'due-diligence',
      nav: 'Due diligence',
      eyebrow: 'Before you buy',
      title: 'Airport neighbor, older house',
      paragraphs: [
        'All 137 single-family parcels map in FEMA Zone X, outside the high-risk flood zone. The airport is next door. On our tracing of the airport’s map of modeled 2024 noise, the center of about 100 of the 137 single-family parcels falls inside the DNL 60 contour, and none inside DNL 65; parcels near the line could fall either side of it. DNL is the FAA’s yearly day-night average sound level: a year of modeled aircraft noise, with flights from 10 p.m. to 7 a.m. counted 10 decibels louder. It is not how loud any one plane is, and aircraft can be heard outside the lines. The FAA treats homes below DNL 65 as compatible, which is a land-use standard and not a promise of quiet. Spend time in the house at different hours. Most houses are about 70 years old: check the roof, wiring, plumbing and earlier repairs.',
      ],
      points: OLD_HOUSE_POINTS,
      links: [...DUE_DILIGENCE_LINKS, { label: 'Airport noise office: flight tracks and noise questions', href: 'https://www.pbia.org/noise/' }],
    },
    {
      id: 'compare',
      nav: 'Compare',
      eyebrow: 'Nearby historic districts',
      title: 'Vedado, Belair and Central Park',
      paragraphs: [
        'Vedado is the city’s historic district for post-war houses: most contributing buildings date from 1946 to 1956, where Belair and Central Park, east toward the water, are mostly older. Compare the specific house, its lot and its designation status rather than the district name.',
      ],
      links: [
        { label: 'Belair historic homes', href: '/communities/belair' },
        { label: 'Central Park historic homes', href: '/communities/central-park-west-palm-beach' },
        { label: 'All West Palm Beach historic districts', href: HUB_PATH },
      ],
    },
  ],
  sell: {
    title: 'Selling a Vedado home',
    paragraphs: ['Pricing starts with sales of comparable age, type, lot and condition inside the district line. With few sales, nearby post-war neighborhoods are part of the comparison.'],
    points: sellPoints('Vedado'),
  },
  related: [
    { label: 'Historic West Palm Beach: all 19 City districts', href: HUB_PATH },
    { label: 'Belair', href: '/communities/belair' },
    { label: 'Central Park', href: '/communities/central-park-west-palm-beach' },
    { label: 'West Palm Beach homes and neighborhoods', href: '/communities/west-palm-beach' },
  ],
  reading: READING,
  faqs: [
    { q: 'Can a 1950s house be historic?', a: 'Yes. In Vedado the post-war houses are the main reason the district is listed: the nomination’s second period of significance runs from 1946 to 1956. Check the specific address in the City’s survey.' },
    { q: 'What happened to Hillcrest?', a: 'Nearly all of the houses in the adjoining Hillcrest neighborhood were removed because of airport noise, the state historic preservation office noted in correspondence filed with the 2010 nomination. The City district keeps the Hillcrest name.' },
    { q: 'Do I need approval to renovate?', a: 'Exterior work generally needs a Certificate of Appropriateness from the City. Interior work and paint color are not reviewed, though building permits still apply.' },
    { q: 'How loud is the airport in Vedado?', a: 'No map says how loud it is at one house. On our tracing of the airport’s modeled 2024 contours, about 100 of 137 single-family parcels have their center inside DNL 60 and none inside DNL 65. Visit at different times of day.' },
    { q: 'Is Vedado in a flood zone?', a: 'All 137 single-family parcels map in FEMA Zone X, outside the mapped high-risk zone. Zone X homes can still flood, so check the specific address.' },
    { q: 'Which schools serve Vedado?', a: 'School assignment depends on the address and can change. Use the School District of Palm Beach County lookup, linked in the schools section of this page.' },
  ],
  sources: [
    { label: 'National Register nomination, Vedado Historic District', url: 'https://npgallery.nps.gov/NRHP/GetAsset/NRHP/10000821_text' },
    { label: 'City GIS: historic structures survey', url: 'https://wpbgisportal.wpb.org/server/rest/services/Planning/Historic_Structures/FeatureServer/0' },
    { label: 'Palm Beach County Department of Airports, PBI 2024 DNL noise contours (Citizens Committee on Airport Noise, April 23, 2026)', url: 'https://assets.simpleviewinc.com/simpleview/image/upload/v1/clients/pbi/PBI_CCAN_Noise_04232026_a23ce143-315c-4c73-9746-db29ded2bb2b.pdf' },
    ...SHARED_SOURCES,
  ],
  disclaimer: DISCLAIMER,
  map: {
    description: 'Map of the Vedado-Hillcrest historic district boundary in West Palm Beach',
    caption: 'City of West Palm Beach local historic district boundary. Shaded: airport noise contours traced from the airport’s 2024 map, approximate; check a specific address with the airport’s noise office.',
    attribution: 'Boundary: City of West Palm Beach GIS · Noise contours: Palm Beach County Department of Airports, 2024 (traced)',
    boundary: districtRings('HD-15'),
    zones: PBI_NOISE_ZONES,
  },
}
