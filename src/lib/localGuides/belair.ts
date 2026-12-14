// Belair, West Palm Beach (City district HD-03). A local district with no
// National Register nomination of its own. History checked 2026-12-12 against the
// Florida Heritage marker for the district (marker 1196, 2022), which is the only
// written history found; it is attributed to the marker in the copy. Ordinance
// 2658-93 (City GIS) agrees with the marker's 1993 designation. Building figures
// from the City's historic structures survey, parcel and flood figures from the
// statewide cadastral and FEMA layers. Research notes: docs/historic-wpb/04-*.md.

import { DISCLAIMER, DUE_DILIGENCE_LINKS, HUB_PATH, OLD_HOUSE_POINTS, READING, SHARED_SOURCES, districtRings, illustrativeHero, preservationSection, sellPoints } from './historicWpbShared.ts'
import type { LocalGuide } from './types.ts'

export const BELAIR: LocalGuide = {
  slug: 'belair',
  name: 'Belair',
  citySlug: 'west-palm-beach',
  cityName: 'West Palm Beach',
  locality: 'West Palm Beach',
  postalCode: '33405',
  eyebrow: 'West Palm Beach historic district',
  h1: 'Belair Historic Homes for Sale in West Palm Beach',
  intro:
    'Belair is two streets, Plymouth Road and Pilgrim Road, running from South Dixie Highway toward the lake south of Southern Boulevard. It was platted in 1923 on land that had been a pineapple plantation, built up with Mission and Mediterranean Revival houses until the Depression stopped sales, and filled in after the war. At about 21 acres it is one of the City’s smallest historic districts.',
  meta: {
    title: 'Belair Historic Homes for Sale | West Palm Beach',
    description:
      'Belair historic homes for sale in West Palm Beach: 1923 Mission and Mediterranean Revival houses, district map, preservation rules, recent sales and buyer checks.',
  },
  dateModified: '2026-12-12',
  reviewedLabel: 'December 2026',
  hero: illustrativeHero('Belair'),
  quickFacts: [
    { label: 'Setting', value: 'Plymouth Road and Pilgrim Road, South Dixie Highway to South Flagler Drive' },
    { label: 'Platted', value: 'June 1923' },
    { label: 'Designation', value: 'Local historic district, 1993' },
    { label: 'Home age', value: 'Median single-family year built: 1950 (70 houses)' },
  ],
  historicDistrict: 'HD-03',
  listings: {
    noun: 'homes',
    areaNote:
      'A home appears here only when its MLS map position falls inside the City’s Belair district boundary. Homes on nearby streets outside the line are not included, and neither are condos.',
    intro: 'Current single-family listings inside the Belair district line, from the MLS feed. With about seventy houses on two streets, there are only a handful at a time.',
  },
  soldNoun: 'single-family homes',
  soldNote: 'The newest closed sales inside the district line, up to twelve, from the MLS feed. Position on the street, toward the lake or toward Dixie Highway, matters as much as the house.',
  sections: [
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'How Belair was built',
      title: 'From pineapple plantation to 1923 plat',
      paragraphs: [
        'The state historical marker at the end of Plymouth Road tells the story. The land was part of an 1885 homestead grant to James Woods Davidson. In 1895 Col. John Huntington Jones sold it to an Englishman, Richard Hone, who built the first house there and ran a pineapple plantation; after his death the land changed hands several times.',
        'William and Sophie Ohlhaber bought it in 1923 and filed the Belair plat that June, and the first house in the new subdivision was built for their family. Houses went up through the 1920s and early 1930s, until the Depression left many lots unsold. The City designated Belair a local historic district in 1993.',
      ],
    },
    {
      id: 'architecture',
      nav: 'Architecture',
      eyebrow: 'Architecture',
      title: 'Boom-era houses and post-war infill',
      paragraphs: [
        'The marker names Mediterranean Revival, Mission Revival and wood-frame and masonry vernacular houses, all residential. The City’s survey records 136 buildings and counts 88 as contributing, and Mission Revival is the style it records most often. County parcel records show how the lots filled: 26 of 70 single-family houses predate 1930, and the median year built is 1950, after the empty Depression lots were built on.',
      ],
      points: [
        { title: 'Mission Revival', text: 'Stucco walls, shaped parapets and arched openings from the 1920s.' },
        { title: 'Mediterranean Revival', text: 'Clay tile roofs, stucco walls and arched windows, from the 1920s boom.' },
        { title: 'Post-war houses', text: 'Built on lots left empty in the 1930s. Some are contributing and some are not; the survey records each one.' },
      ],
    },
    preservationSection(
      'Belair',
      'Belair is a locally designated historic district, and the local designation is what brings City review of exterior work.',
    ),
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'District map',
      title: 'Where Belair starts and stops',
      paragraphs: [
        'The line on the map is the City’s local historic district, about 21 acres around Plymouth Road and Pilgrim Road. Houses on the neighboring streets are outside it, even when a listing calls them “Belair area,” so check the address on the map.',
      ],
      map: true,
    },
    {
      id: 'positions',
      nav: 'Lots',
      eyebrow: 'Position and type',
      title: 'Three kinds of Belair purchase',
      table: {
        label: 'How Belair homes differ by type',
        head: ['Type', 'What you get', 'What to check'],
        rows: [
          ['1920s Mission or Mediterranean house', 'The district’s original character', 'Roof and parapet drainage, stucco cracks, wiring and plumbing'],
          ['Post-war house', 'A later house on a lot left empty in the Depression', 'Whether the City counts it as contributing, and what that allows'],
          ['House at the lake end', 'Closest to South Flagler Drive and the water', 'The specific flood zone, and wind and flood insurance quotes'],
        ],
        note: 'Median single-family lot: about 6,000 square feet, from county parcel records.',
      },
    },
    {
      id: 'due-diligence',
      nav: 'Due diligence',
      eyebrow: 'Before you buy',
      title: 'Check the flood zone first',
      paragraphs: [
        'Of 70 single-family parcels, 59 map in FEMA Zone X, 10 in the shaded Zone X (the 0.2% annual chance area) and 1 in Zone AE, a high-risk zone. Flood insurance is generally required there when the loan is federally backed or federally regulated, and a lender may require it in other zones too. Look up the specific address before you make an offer, and have an older house inspected closely.',
      ],
      points: OLD_HOUSE_POINTS,
      links: DUE_DILIGENCE_LINKS,
    },
    {
      id: 'compare',
      nav: 'Compare',
      eyebrow: 'Nearby historic districts',
      title: 'Belair and the south-end districts',
      paragraphs: [
        'Central Park, north of Southern Boulevard, is a little larger and older, with more frame houses, duplexes and garage apartments. El Cid, further north along the lake, is known for its Mediterranean Revival houses. Belair is the smallest of the three and mostly single-family: county records class 70 of its 87 parcels that way. Compare the specific house, its lot and its flood zone rather than the district name.',
      ],
      links: [
        { label: 'Central Park historic homes', href: '/communities/central-park-west-palm-beach' },
        { label: 'El Cid historic homes', href: '/communities/el-cid' },
        { label: 'All West Palm Beach historic districts', href: HUB_PATH },
      ],
    },
  ],
  sell: {
    title: 'Selling a Belair home',
    paragraphs: ['Pricing starts with sales of comparable age, type, lot and position inside the district line. With so few sales, nearby lakeside districts are part of the comparison.'],
    points: sellPoints('Belair'),
  },
  related: [
    { label: 'Historic West Palm Beach: all 19 City districts', href: HUB_PATH },
    { label: 'Central Park', href: '/communities/central-park-west-palm-beach' },
    { label: 'El Cid', href: '/communities/el-cid' },
    { label: 'West Palm Beach homes and neighborhoods', href: '/communities/west-palm-beach' },
  ],
  reading: READING,
  faqs: [
    { q: 'Which streets are in Belair?', a: 'Plymouth Road and Pilgrim Road, between South Dixie Highway and South Flagler Drive, plus a few lots on South Olive Avenue. The map on this page shows the line.' },
    { q: 'Is every house in Belair historic?', a: 'No. The City’s survey counts 88 contributing buildings, and many post-war houses were built on lots left empty in the Depression. Check the status of the specific address before you plan work.' },
    { q: 'Do I need approval to renovate?', a: 'Exterior work generally needs a Certificate of Appropriateness from the City. Interior work and paint color are not reviewed, though building permits still apply.' },
    { q: 'Is Belair in a flood zone?', a: 'Mostly not. Of 70 single-family parcels, 1 maps in the high-risk Zone AE and 10 in the shaded 0.2% annual chance zone. Zone X homes can still flood; check the FEMA map for the address.' },
    { q: 'Which schools serve Belair?', a: 'School assignment depends on the address and can change. Use the School District of Palm Beach County lookup, linked in the schools section of this page.' },
  ],
  sources: [
    { label: 'Florida Historical Marker, Belair Historic District', url: 'https://markers.flheritage.com/home/details/1196' },
    { label: 'City GIS: historic structures survey', url: 'https://wpbgisportal.wpb.org/server/rest/services/Planning/Historic_Structures/FeatureServer/0' },
    ...SHARED_SOURCES,
  ],
  disclaimer: DISCLAIMER,
  map: {
    description: 'Map of the Belair historic district boundary in West Palm Beach',
    caption: 'City of West Palm Beach local historic district boundary.',
    attribution: 'Boundary: City of West Palm Beach GIS',
    boundary: districtRings('HD-03'),
  },
}
