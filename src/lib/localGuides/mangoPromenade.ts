// Mango Promenade, West Palm Beach (City district HD-14). Facts checked 2026-12-12
// against the National Register nomination (1999), City GIS and parcel records.
// Research notes: docs/historic-wpb/01-*.md and 04-*.md. Nearly everything here
// rests on the one nomination; the "first area designed for cars" story from a
// realty blog is left out. No date is given for the walkway itself (the
// nomination text gives two). Private houses are named by street only.

import { DISCLAIMER, DUE_DILIGENCE_LINKS, HUB_PATH, OLD_HOUSE_POINTS, READING, SHARED_SOURCES, districtRings, illustrativeHero, preservationSection, sellPoints } from './historicWpbShared.ts'
import type { LocalGuide } from './types.ts'

export const MANGO_PROMENADE: LocalGuide = {
  slug: 'mango-promenade',
  name: 'Mango Promenade',
  citySlug: 'west-palm-beach',
  cityName: 'West Palm Beach',
  locality: 'West Palm Beach',
  postalCode: '33401',
  eyebrow: 'West Palm Beach historic district',
  h1: 'Mango Promenade Historic Homes for Sale in West Palm Beach',
  intro:
    'Mango Promenade is one of West Palm Beach’s smallest historic districts, just east of South Dixie Highway between El Cid and the Norton Museum of Art. Its early plats put houses facing pedestrian walkways instead of streets, and the 1999 nomination found American Foursquares and frame houses from the 1910s and 1920s along them. With fewer than fifty single-family houses, a listing here is uncommon.',
  meta: {
    title: 'Mango Promenade Historic Homes for Sale | West Palm Beach',
    description:
      'Homes for sale in Mango Promenade, West Palm Beach: 1910s and 1920s houses on pedestrian walkways, the district map, preservation rules and what to check.',
  },
  dateModified: '2026-12-12',
  reviewedLabel: 'December 2026',
  hero: illustrativeHero('Mango Promenade'),
  quickFacts: [
    { label: 'Setting', value: 'East of South Dixie Highway, just north of El Cid' },
    { label: 'Platted', value: '1913 to 1936, in seven small plats' },
    { label: 'Designation', value: 'Local historic district; National Register listing 1999' },
    { label: 'Home age', value: 'Median single-family year built: 1923 (46 houses)' },
  ],
  historicDistrict: 'HD-14',
  listings: {
    noun: 'homes',
    areaNote:
      'A home appears here only when its MLS map position falls inside the City’s Mango Promenade district boundary. Homes in El Cid, Flamingo Park and the rest of the city are not included, and neither are condos.',
    intro: 'Current single-family listings inside the Mango Promenade district line, from the MLS feed. With so few houses in the district, there may be none at times.',
  },
  soldNoun: 'single-family homes',
  soldNote: 'The newest closed sales inside the district line, up to twelve, from the MLS feed. Sales here are few, so a single sale says little about the next one.',
  sections: [
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'How Mango Promenade was built',
      title: 'Walkways instead of streets',
      paragraphs: [
        'The land was part of Benjamin Lanehart’s homestead, and by 1907 waterfront estates stood along this stretch of the lake. Seven small plats followed. Bror J. Carlberg filed Carlberg Court in November 1913 and an addition in March 1914. The Delavan Lodge Addition of Frederick M. and Sophia Delavan, with Bertha Falkenstein, is the plat the nomination credits with the Mango Promenade walkway, and Victoria and Sophia Drives are named for Sophia Delavan. Cranesnest Park (1917), Croton Park (1919), Mattham’s Park (1924), which added the narrower Orange Court walkway, and the 1936 Baldwin-Nichols plat on Queens Court completed it.',
        'On the walkways, houses face a shared path and garages sit at the rear. The nomination calls the neighborhood one of the city’s earliest upper-middle-class suburbs and says no later West Palm Beach suburb copied the plan.',
        'The district’s small city park, Flamingo Park, was an African American cemetery from 1902 to 1921, with about 100 burials, the nomination records. It later became a playground and is counted as a contributing site.',
      ],
    },
    {
      id: 'architecture',
      nav: 'Architecture',
      eyebrow: 'Architecture',
      title: 'Foursquares and frame vernacular',
      paragraphs: [
        'American Foursquare and frame vernacular houses predominate, the 1999 nomination records, with Craftsman bungalows, Colonial Revival and masonry vernacular houses, three Mission houses, two Monterey houses, a Dutch Colonial on Wildermere Road and a single Mediterranean Revival residence. A house on Vallette Way is the district’s only brick Foursquare. The nomination also counts two Mediterranean Revival commercial buildings.',
        'At listing the district had 125 contributing and 15 noncontributing buildings. The nomination notes the alterations it found: replacement windows, vinyl siding and enclosed porches.',
      ],
      points: [
        { title: 'American Foursquare', text: 'A square, two-story house with a hipped roof, often a dormer, and a full-width front porch.' },
        { title: 'Frame vernacular', text: 'Wood-frame houses with simple roofs, wood siding and front porches.' },
        { title: 'Craftsman bungalow', text: 'Low-pitched roofs, wide eaves and deep porches on tapered posts.' },
      ],
    },
    preservationSection(
      'Mango Promenade',
      'Mango Promenade is a locally designated historic district, and the local designation is what brings City review of exterior work. On a frame house, that includes siding and porch changes, the kinds of alterations the nomination noted. The 1999 National Register listing is a separate, honorary recognition.',
    ),
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'District map',
      title: 'Where Mango Promenade starts and stops',
      paragraphs: [
        'The line on the map is the City’s local historic district, about 24 acres. El Cid adjoins it to the south, Flamingo Park lies across South Dixie Highway to the west, and the Norton Museum of Art sits just north of the line. Of the district’s 108 parcels, only 46 are single-family homes; most of the rest are small apartment buildings and commercial parcels.',
      ],
      map: true,
    },
    {
      id: 'positions',
      nav: 'Lots',
      eyebrow: 'Position and type',
      title: 'Three kinds of Mango Promenade purchase',
      table: {
        label: 'How Mango Promenade homes differ by position',
        head: ['Type', 'What you get', 'What to check'],
        rows: [
          ['House on a walkway', 'The district’s defining plan: a front door on a shared path', 'Parking and garage access from the rear, deliveries, and walkway lighting'],
          ['House on a street', 'Conventional car access', 'Lot size, designation status and traffic'],
          ['Duplex or small apartment building', 'Rental income in a small historic district. County records class 27 parcels as small multifamily', 'Permits for each unit and City approvals for past work'],
        ],
        note: 'Median single-family lot: about 5,000 square feet, from county parcel records.',
      },
    },
    {
      id: 'due-diligence',
      nav: 'Due diligence',
      eyebrow: 'Before you buy',
      title: 'Houses from the 1910s and 1920s',
      paragraphs: [
        'Of the 46 single-family houses, 33 have a county year built before 1930, and the oldest record is 1910. All 46 parcels map in FEMA Zone X, outside the high-risk flood zone. Wood-frame houses this old need a close look at framing, porches, siding and termites.',
      ],
      points: OLD_HOUSE_POINTS,
      links: DUE_DILIGENCE_LINKS,
    },
    {
      id: 'compare',
      nav: 'Compare',
      eyebrow: 'Nearby historic districts',
      title: 'Mango Promenade, El Cid and Flamingo Park',
      paragraphs: [
        'El Cid, directly south, has larger lots and more Mediterranean Revival houses, running to Flagler Drive. Flamingo Park, across Dixie Highway, is a 1920s Mission Revival neighborhood. Mango Promenade is older and smaller than both, with frame houses from the 1910s. Because listings here are rare, it makes sense to watch all three.',
      ],
      links: [
        { label: 'El Cid historic homes', href: '/communities/el-cid' },
        { label: 'Flamingo Park historic homes', href: '/communities/flamingo-park' },
        { label: 'All West Palm Beach historic districts', href: HUB_PATH },
      ],
    },
  ],
  sell: {
    title: 'Selling a Mango Promenade home',
    paragraphs: ['With so few sales inside the district, pricing leans on comparable houses of the same age and type in El Cid, Flamingo Park and Grandview Heights, adjusted for lot and condition.'],
    points: sellPoints('Mango Promenade'),
  },
  related: [
    { label: 'Historic West Palm Beach: all 19 City districts', href: HUB_PATH },
    { label: 'El Cid', href: '/communities/el-cid' },
    { label: 'Flamingo Park', href: '/communities/flamingo-park' },
    { label: 'Grandview Heights', href: '/communities/grandview-heights' },
  ],
  reading: READING,
  faqs: [
    { q: 'What is the Mango Promenade itself?', a: 'A pedestrian walkway laid out in the Delavan Lodge Addition, one of the district’s early plats, with houses facing it and garages at the rear. A second, narrower walkway, Orange Court, came with a 1924 plat.' },
    { q: 'Is every house in Mango Promenade historic?', a: 'No. The 1999 nomination counted 125 contributing and 15 noncontributing buildings. The City’s records show the status of a given address.' },
    { q: 'Do I need approval to renovate?', a: 'Exterior work generally needs a Certificate of Appropriateness from the City, including siding, porches and windows. Interior work and paint color are not reviewed, though building permits still apply.' },
    { q: 'Is Mango Promenade in a flood zone?', a: 'All 46 single-family parcels map in FEMA Zone X, outside the mapped high-risk zone. Zone X homes can still flood, so check the specific address.' },
    { q: 'Why are there so few listings?', a: 'The district has only 46 single-family houses. Ask us to watch it for you, along with El Cid and Flamingo Park next door.' },
    { q: 'Which schools serve Mango Promenade?', a: 'School assignment depends on the address and can change. Use the School District of Palm Beach County lookup, linked in the schools section of this page.' },
  ],
  sources: [
    { label: 'National Register nomination, Mango Promenade Historic District', url: 'https://npgallery.nps.gov/NRHP/GetAsset/NRHP/99000801_text' },
    ...SHARED_SOURCES,
  ],
  disclaimer: DISCLAIMER,
  map: {
    description: 'Map of the Mango Promenade historic district boundary in West Palm Beach, with the Norton Museum of Art marked',
    caption: 'City of West Palm Beach local historic district boundary.',
    attribution: 'Boundary: City of West Palm Beach GIS',
    boundary: districtRings('HD-14'),
    points: [{ label: 'Norton Museum of Art', detail: '1450 S Dixie Highway', position: [-80.05387, 26.7008], showLabel: true }],
  },
}
