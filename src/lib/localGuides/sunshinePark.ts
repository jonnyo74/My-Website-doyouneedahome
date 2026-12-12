// Sunshine Park, West Palm Beach (City district HD-18). A local district with no
// National Register nomination of its own. Facts checked 2026-12-12 against the
// marker text the City Commission approved on May 12, 2025 (Resolution 108-25),
// the Commission agenda of April 1, 2024 (Karl Riddle House, Ordinance 5092-24),
// the Clifton Rice House and Flamingo Park nominations, the City's historic
// structures survey, City GIS and parcel records. Research notes:
// docs/historic-wpb/04-*.md. The developer is attributed source by source because
// the nominations disagree.

import { DISCLAIMER, DUE_DILIGENCE_LINKS, HUB_PATH, OLD_HOUSE_POINTS, READING, SHARED_SOURCES, districtRings, illustrativeHero, preservationSection, sellPoints } from './historicWpbShared.ts'
import type { LocalGuide } from './types.ts'

export const SUNSHINE_PARK: LocalGuide = {
  slug: 'sunshine-park',
  name: 'Sunshine Park',
  citySlug: 'west-palm-beach',
  cityName: 'West Palm Beach',
  locality: 'West Palm Beach',
  postalCode: '33401',
  eyebrow: 'West Palm Beach historic district',
  h1: 'Sunshine Park Historic Homes for Sale in West Palm Beach',
  intro:
    'Sunshine Park sits on the eastern side of Flamingo Park, along Westwood, Sunset, Avon, Upland and Ardmore Roads, with a strip of shops and galleries on Florida Avenue. It was laid out in 1920, and most of its houses went up before 1930: Mission houses first, then bungalows, Mediterranean Revival and Foursquare houses. The City made it a historic district of its own.',
  meta: {
    title: 'Sunshine Park Historic Homes for Sale | West Palm Beach',
    description:
      'Sunshine Park historic homes for sale in West Palm Beach: 1920s Mission houses beside Flamingo Park, district map, preservation rules, recent sales, buyer checks.',
  },
  dateModified: '2026-12-12',
  reviewedLabel: 'December 2026',
  hero: illustrativeHero('Sunshine Park'),
  quickFacts: [
    { label: 'Setting', value: 'East side of Flamingo Park, Westwood Road to Ardmore Road' },
    { label: 'Began', value: '1920' },
    { label: 'Designation', value: 'Local historic district; not individually listed on the National Register' },
    { label: 'Home age', value: 'Median single-family year built: 1928 (115 houses)' },
  ],
  historicDistrict: 'HD-18',
  listings: {
    noun: 'homes',
    areaNote:
      'A home appears here only when its MLS map position falls inside the City’s Sunshine Park district boundary. Homes in Flamingo Park and other neighboring districts are not included, and neither are condos.',
    intro: 'Current single-family listings inside the Sunshine Park district line, from the MLS feed. The district has about 115 single-family houses, so there are only a few at a time.',
  },
  soldNoun: 'single-family homes',
  soldNote: 'The newest closed sales inside the district line, up to twelve, from the MLS feed. Flamingo Park sales next door are a useful second comparison.',
  sections: [
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'How Sunshine Park was built',
      title: 'The 1920 addition beside Flamingo Park',
      paragraphs: [
        'Sunshine Park began as one of two boom-era additions on the ridge southwest of downtown. The National Register nomination for the Clifton Rice House describes Flamingo Park as developed in two parts, Sunshine Park in 1920 and Flamingo Park in 1921, both projects of M. E. Gruber’s Gruber-Carlberg Company; another nomination credits a different firm with the Flamingo Park plat, so the sources do not settle who did what. The Flamingo Park nomination calls Sunshine Park the area near its eastern edge.',
        'The marker text the City Commission approved in May 2025 gives the rest. The original subdivision had 56 houses along Westwood, Sunset and Avon Roads, in the Mission style common across South Florida during the 1920 to 1926 boom. By World War II there were 168, with Craftsman, Mediterranean Revival and American Foursquare houses on Georgia Avenue and Westwood, Upland and Ardmore Roads. Florida Avenue was the business side, and today it has an art gallery section.',
      ],
    },
    {
      id: 'architecture',
      nav: 'Architecture',
      eyebrow: 'Architecture',
      title: 'Mission houses first',
      paragraphs: [
        'The City’s survey records 232 buildings in the district and counts 188 as contributing, the same figure the approved marker gives. Mission Revival is the style the survey records most often, followed by frame vernacular, Minimal Traditional and bungalows; a share of the survey records have no style entered yet. County parcel records put 78 of 115 single-family houses before 1930 and only 11 after 1990, so most of the district dates from the boom.',
      ],
      points: [
        { title: 'Mission', text: 'Stucco walls, flat roofs behind shaped parapets and arched porches. The district’s original style.' },
        { title: 'Craftsman and bungalow', text: 'Low-pitched roofs, wide eaves and deep front porches.' },
        { title: 'Mediterranean Revival and Foursquare', text: 'Added by World War II along Georgia Avenue and Westwood, Upland and Ardmore Roads, the approved marker text says.' },
      ],
    },
    {
      id: 'notable',
      nav: 'Notable',
      eyebrow: 'On the streets',
      title: 'A house that moved here',
      paragraphs: [
        'The Karl Riddle House, a two-story 1925 Mediterranean Revival house designed by Lester Geisler for the city’s first city manager, was built in the Hillcrest neighborhood and later used as a City health clinic. In 2022 the Historic Preservation Board approved moving it to Ardmore Road in Sunshine Park, on condition that it be designated again at its new site, and in 2024 the City Commission took up that designation. It is a private home: look from the street.',
      ],
    },
    preservationSection(
      'Sunshine Park',
      'Sunshine Park is a locally designated historic district, and the local designation is what brings City review of exterior work.',
    ),
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'District map',
      title: 'Where Sunshine Park starts and stops',
      paragraphs: [
        'The line on the map is the City’s local historic district, about 30 acres. Flamingo Park adjoins it, and some streets, Upland Road among them, run through both districts. A listing that says “Flamingo Park” may be in Sunshine Park, or the other way round, so check the address on the map.',
      ],
      map: true,
    },
    {
      id: 'positions',
      nav: 'Lots',
      eyebrow: 'Position and type',
      title: 'Three kinds of Sunshine Park purchase',
      table: {
        label: 'How Sunshine Park homes differ by type',
        head: ['Type', 'What you get', 'What to check'],
        rows: [
          ['1920s Mission house', 'The district’s original character', 'Parapet and flat-roof drainage, stucco cracks, wiring and plumbing'],
          ['Bungalow or frame house', 'Porches and wood detail on a modest lot', 'Wood condition, porch framing, foundation piers and termites'],
          ['House near Florida Avenue', 'A short walk to the shops and galleries', 'Noise, parking and the zoning of the lots next door'],
        ],
        note: 'Median single-family lot: about 5,000 square feet, from county parcel records.',
      },
    },
    {
      id: 'due-diligence',
      nav: 'Due diligence',
      eyebrow: 'Before you buy',
      title: 'Old house, careful inspection',
      paragraphs: [
        'All 115 single-family parcels map in FEMA Zone X, outside the high-risk flood zone. With most houses nearly a century old, the house itself is the main question: framing, roof, wiring, plumbing and earlier repairs.',
      ],
      points: OLD_HOUSE_POINTS,
      links: DUE_DILIGENCE_LINKS,
    },
    {
      id: 'compare',
      nav: 'Compare',
      eyebrow: 'Nearby historic districts',
      title: 'Sunshine Park and Flamingo Park',
      paragraphs: [
        'The two grew up together and share streets and styles. Flamingo Park is the larger district, about three times the size, with more Mediterranean Revival houses and a pocket of high-risk flood zone at its edge. Sunshine Park is smaller, slightly older on average, and has the Florida Avenue shops at its door. Compare the specific house, its lot and its designation status rather than the district name.',
      ],
      links: [
        { label: 'Flamingo Park historic homes', href: '/communities/flamingo-park' },
        { label: 'Grandview Heights historic homes', href: '/communities/grandview-heights' },
        { label: 'All West Palm Beach historic districts', href: HUB_PATH },
      ],
    },
  ],
  sell: {
    title: 'Selling a Sunshine Park home',
    paragraphs: ['Pricing starts with sales of comparable age, type, lot and condition inside the district line, with Flamingo Park sales as a second check.'],
    points: sellPoints('Sunshine Park'),
  },
  related: [
    { label: 'Historic West Palm Beach: all 19 City districts', href: HUB_PATH },
    { label: 'Flamingo Park', href: '/communities/flamingo-park' },
    { label: 'Grandview Heights', href: '/communities/grandview-heights' },
    { label: 'West Palm Beach homes and neighborhoods', href: '/communities/west-palm-beach' },
  ],
  reading: READING,
  faqs: [
    { q: 'Is Sunshine Park part of Flamingo Park?', a: 'It began as one of the two additions that made up the Flamingo Park area, but today it is a separate City historic district with its own boundary. The map on this page shows the line.' },
    { q: 'Is Sunshine Park on the National Register?', a: 'Not as a district of its own. It is a local historic district, and the local designation is what brings City review of exterior work.' },
    { q: 'Is every house in Sunshine Park historic?', a: 'Most are. The City’s survey counts 188 contributing buildings. Check the status of the specific address before you plan work.' },
    { q: 'Do I need approval to renovate?', a: 'Exterior work generally needs a Certificate of Appropriateness from the City. Interior work and paint color are not reviewed, though building permits still apply.' },
    { q: 'Is Sunshine Park in a flood zone?', a: 'All 115 single-family parcels map in FEMA Zone X, outside the mapped high-risk zone. Zone X homes can still flood, so check the specific address.' },
    { q: 'Which schools serve Sunshine Park?', a: 'School assignment depends on the address and can change. Use the School District of Palm Beach County lookup, linked in the schools section of this page.' },
  ],
  sources: [
    { label: 'City Commission agenda, May 12, 2025: Resolution 108-25 and the Sunshine Park marker text', url: 'https://www.wpb.org/files/assets/city/v/1/city-clerk/documents/agendas/2025-pass-fail-agendas-pfa/2025-05-may-pfa/pf_city-commission-agenda_05_12_25.pdf' },
    { label: 'City Commission agenda, April 1, 2024: Karl Riddle House designation', url: 'https://www.wpb.org/files/assets/city/v/1/city-clerk/documents/agendas/2024-pass-fail-agendas/pf-city-commission-agenda-_04_01_24-p.pdf' },
    { label: 'National Register nomination, Clifton Rice House', url: 'https://npgallery.nps.gov/NRHP/GetAsset/NRHP/96000466_text' },
    { label: 'National Register nomination, Flamingo Park Historic Residential District', url: 'https://npgallery.nps.gov/GetAsset/5decc109-b642-48c6-ad34-1cbf9fceda66' },
    { label: 'City GIS: historic structures survey', url: 'https://wpbgisportal.wpb.org/server/rest/services/Planning/Historic_Structures/FeatureServer/0' },
    ...SHARED_SOURCES,
  ],
  disclaimer: DISCLAIMER,
  map: {
    description: 'Map of the Sunshine Park historic district boundary in West Palm Beach',
    caption: 'City of West Palm Beach local historic district boundary.',
    attribution: 'Boundary: City of West Palm Beach GIS',
    boundary: districtRings('HD-18'),
  },
}
