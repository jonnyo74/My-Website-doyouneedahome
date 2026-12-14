// West Northwood, West Palm Beach (City district HD-08). The smallest residential
// district: 18 single-family houses on one stretch of 36th Street, about 5 acres.
// No National Register nomination and no City history document was found online, so
// the page sticks to what the City layer, the City survey and county parcel records
// show. Its designation year comes from the City layer's ordinance file (2657-93).
// Left out on purpose: the Wikipedia line about 1925-27 houses for professionals,
// which no other source supports.

import { DISCLAIMER, DUE_DILIGENCE_LINKS, HUB_PATH, OLD_HOUSE_POINTS, READING, SHARED_SOURCES, districtRings, illustrativeHero, preservationSection, sellPoints } from './historicWpbShared.ts'
import type { LocalGuide } from './types.ts'

export const WEST_NORTHWOOD: LocalGuide = {
  slug: 'west-northwood',
  name: 'West Northwood',
  citySlug: 'west-palm-beach',
  cityName: 'West Palm Beach',
  locality: 'West Palm Beach',
  postalCode: '33407',
  eyebrow: 'West Palm Beach historic district',
  h1: 'West Northwood Historic Homes for Sale in West Palm Beach',
  intro:
    'West Northwood is the smallest residential historic district in West Palm Beach: 18 single-family houses on a short stretch of 36th Street just west of Broadway, between Northwood Hills and the Broadway commercial strip. The oldest date from 1925, and Mission Revival is the style the City’s survey records most often.',
  meta: {
    title: 'West Northwood Historic Homes for Sale | West Palm Beach',
    description:
      'West Northwood historic homes for sale in West Palm Beach: 18 houses on 36th Street, 1920s Mission houses among them, district map, preservation rules and buyer checks.',
  },
  dateModified: '2026-12-12',
  reviewedLabel: 'December 2026',
  hero: illustrativeHero('West Northwood'),
  quickFacts: [
    { label: 'Setting', value: '36th Street, just west of Broadway' },
    { label: 'Size', value: '18 single-family houses, about 5 acres' },
    { label: 'Designation', value: 'Local historic district, 1993' },
    { label: 'Home age', value: 'Oldest 1925; 8 of 18 houses predate 1930' },
  ],
  historicDistrict: 'HD-08',
  listings: {
    noun: 'homes',
    areaNote:
      'A home appears here only when its MLS map position falls inside the City’s West Northwood district boundary. Homes in Northwood Hills, Old Northwood and Northboro Park are not included; see their pages.',
    intro: 'Current single-family listings inside the West Northwood district line, from the MLS feed. With 18 houses, most of the time there is nothing for sale; the neighboring Northwood districts usually have more.',
  },
  soldNoun: 'single-family homes',
  soldNote: 'Closed sales inside the district line, up to twelve, from the MLS feed. With so few houses, sales are rare; nearby Northwood Hills sales are the usual comparison.',
  sections: [
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'The district',
      title: 'One street, designated in 1993',
      paragraphs: [
        'The City designated West Northwood a local historic district in 1993, under Ordinance 2657-93, the City’s historic district layer shows. It is a short stretch of 36th Street on the west side of Broadway, beside Northwood Hills, the largest of the Northwood districts. County parcel records date eight of its 18 houses to 1925 to 1929, and the rest to the decades after; the newest dates from 1989.',
        'For the designation report and the history behind the boundary, ask the City’s historic preservation office.',
      ],
    },
    {
      id: 'architecture',
      nav: 'Architecture',
      eyebrow: 'Architecture',
      title: 'Mission houses on one block',
      paragraphs: [
        'The City’s survey records 35 buildings in the district, houses and outbuildings together, and counts 20 as contributing. Mission Revival is the style it records most often, 12 times, followed by vernacular. The median single-family lot is about 6,100 square feet.',
      ],
      points: [
        { title: 'Mission Revival', text: 'Stucco walls and shaped parapets from the 1920s.' },
        { title: 'Vernacular', text: 'Simpler houses of frame or block from later decades.' },
      ],
    },
    preservationSection(
      'West Northwood',
      'West Northwood is a locally designated historic district, and the local designation is what brings City review of exterior work. It has no National Register listing.',
    ),
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'District map',
      title: 'Where West Northwood starts and stops',
      paragraphs: [
        'The line on the map is the City’s local historic district, about 5 acres along 36th Street. Northwood Hills adjoins it to the west, and Old Northwood and Northboro Park lie across Broadway. A listing that says “Northwood” may be in any of these, so check the address on the map.',
      ],
      map: true,
    },
    {
      id: 'due-diligence',
      nav: 'Due diligence',
      eyebrow: 'Before you buy',
      title: 'Old house, careful inspection',
      paragraphs: [
        'All 18 single-family parcels map in FEMA Zone X, outside the high-risk flood zone. Eight houses are close to a century old, so framing, roofs, wiring and plumbing deserve a close look.',
      ],
      points: OLD_HOUSE_POINTS,
      links: DUE_DILIGENCE_LINKS,
    },
    {
      id: 'compare',
      nav: 'Compare',
      eyebrow: 'Nearby historic districts',
      title: 'West Northwood and its neighbors',
      paragraphs: [
        'West Northwood is one street; Northwood Hills, next door, has more than 550 houses of mixed ages, and Old Northwood and Northboro Park, across Broadway, are mostly 1920s. If you like the street, widen the search to those districts. Compare the specific house, its lot and its designation status rather than the district name.',
      ],
      links: [
        { label: 'Northwood Hills historic homes', href: '/communities/northwood-hills' },
        { label: 'Old Northwood historic homes', href: '/communities/old-northwood' },
        { label: 'Northboro Park historic homes', href: '/communities/northboro-park' },
        { label: 'All West Palm Beach historic districts', href: HUB_PATH },
      ],
    },
  ],
  sell: {
    title: 'Selling a West Northwood home',
    paragraphs: ['With so few sales on the street, pricing starts with comparable houses in Northwood Hills and Old Northwood, adjusted for age, lot and condition.'],
    points: sellPoints('West Northwood'),
  },
  related: [
    { label: 'Historic West Palm Beach: all 19 City districts', href: HUB_PATH },
    { label: 'Northwood Hills', href: '/communities/northwood-hills' },
    { label: 'Old Northwood', href: '/communities/old-northwood' },
    { label: 'West Palm Beach homes and neighborhoods', href: '/communities/west-palm-beach' },
  ],
  reading: READING,
  faqs: [
    { q: 'Is West Northwood part of Old Northwood?', a: 'No. It is a separate City historic district on 36th Street, west of Broadway. Old Northwood lies across Broadway to the east.' },
    { q: 'Why are there so few listings?', a: 'The district has only 18 single-family houses, so a sale is rare. The page shows only homes inside the City’s line; nearby Northwood districts usually have more for sale.' },
    { q: 'Do I need approval to renovate?', a: 'Exterior work generally needs a Certificate of Appropriateness from the City. Interior work and paint color are not reviewed, though building permits still apply.' },
    { q: 'Is West Northwood in a flood zone?', a: 'All 18 single-family parcels map in FEMA Zone X, outside the mapped high-risk zone. Zone X homes can still flood, so check the specific address.' },
    { q: 'Which schools serve West Northwood?', a: 'School assignment depends on the address and can change. Use the School District of Palm Beach County lookup, linked in the schools section of this page.' },
  ],
  sources: [
    { label: 'City GIS: historic structures survey', url: 'https://wpbgisportal.wpb.org/server/rest/services/Planning/Historic_Structures/FeatureServer/0' },
    ...SHARED_SOURCES,
  ],
  disclaimer: DISCLAIMER,
  map: {
    description: 'Map of the West Northwood historic district boundary in West Palm Beach',
    caption: 'City of West Palm Beach local historic district boundary.',
    attribution: 'Boundary: City of West Palm Beach GIS',
    boundary: districtRings('HD-08'),
  },
}
