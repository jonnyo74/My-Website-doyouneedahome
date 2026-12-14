// Grandview Heights, West Palm Beach (City district HD-01). Facts checked 2026-12-12
// against the National Register nominations for the district (1999) and the Old
// West Palm Beach National Guard Armory (1992), the state historical marker, City
// GIS and parcel records. Research notes: docs/historic-wpb/02-*.md. The
// nomination's printed acreage is wrong (see the notes), so the acreage here is
// measured from the City's own boundary.

import { DISCLAIMER, DUE_DILIGENCE_LINKS, HUB_PATH, OLD_HOUSE_POINTS, READING, SHARED_SOURCES, districtRings, illustrativeHero, preservationSection, sellPoints } from './historicWpbShared.ts'
import type { LocalGuide } from './types.ts'

export const GRANDVIEW_HEIGHTS: LocalGuide = {
  slug: 'grandview-heights',
  name: 'Grandview Heights',
  citySlug: 'west-palm-beach',
  cityName: 'West Palm Beach',
  locality: 'West Palm Beach',
  postalCode: '33401',
  eyebrow: 'West Palm Beach historic district',
  h1: 'Grandview Heights Historic Homes for Sale in West Palm Beach',
  intro:
    'Grandview Heights grew from plats of 1912 and 1920 a few blocks south of downtown West Palm Beach, between Howard Park and the Florida East Coast tracks. Frame cottages, Craftsman bungalows and Mission houses from 1914 to 1926 line M, N, O and P Streets and the avenues that cross them, and duplexes and garage apartments are common. Each house is its own case: age, designation status and renovation history all matter.',
  meta: {
    title: 'Grandview Heights Historic Homes for Sale | West Palm Beach',
    description:
      'Homes for sale in Grandview Heights, West Palm Beach: 1914 to 1926 bungalows and Mission houses, the district map, preservation rules, recent sales and buyer checks.',
  },
  dateModified: '2026-12-12',
  reviewedLabel: 'December 2026',
  hero: illustrativeHero('Grandview Heights'),
  quickFacts: [
    { label: 'Setting', value: 'M Street south to Park Place, Howard Park east to the FEC tracks' },
    { label: 'Platted', value: '1912 and 1920; over 90% of contributing buildings from 1914 to 1926' },
    { label: 'Designation', value: 'Local historic district; National Register listing 1999' },
    { label: 'Home age', value: 'Median single-family year built: 1930 (141 houses)' },
  ],
  historicDistrict: 'HD-01',
  listings: {
    noun: 'homes',
    areaNote:
      'A home appears here only when its MLS map position falls inside the City’s Grandview Heights district boundary. Homes in Flamingo Park and other neighboring districts are not included, and neither are condos.',
    intro: 'Current single-family listings inside the Grandview Heights district line, from the MLS feed. This is a small district, so there may be only a few at a time.',
  },
  soldNoun: 'single-family homes',
  soldNote: 'The newest closed sales inside the district line, up to twelve, from the MLS feed. Lot size, a second unit, year built and renovation quality move values more than the street name does.',
  sections: [
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'How Grandview Heights was built',
      title: 'Three plats on high ground',
      paragraphs: [
        'The district is made of three plats. The Palm Beach Heights Company of Clarence Edsall and Emil D. Anthony filed the Palm Beach Heights Addition in July 1912. Moss and Heisler, brokers and contractors, filed their addition that September and gave Florida Avenue its median. About twenty houses stood on Florida, Georgia, N, O and P Streets by 1918.',
        'Developers and road builders A. O. Greynolds and M. B. Monroe then bought a 35-acre pineapple field from Thomas Watson in November 1919, sold part of it to winter resident John C. Gregory, and ran the sales for his Grandview Heights plat, filed January 28, 1920. More than 100 lots sold at the opening sale for $350 to $1,500. The “Heights” refers to the unusually high ground.',
        'City directories show mostly working people: sheet metal workers, grocers, carpenters, cashiers, salesmen and accountants. Better-known residents included Henry Stephen Harvey, architect and mayor; Ralph B. Wagner, president of the Palm Beach Gas Company; city treasurer Wallace D. Bradford; and builder Cornelius J. Meerdink. A tea room, a maternity home and a plumber worked from Georgia Avenue, and a grocery, a filling station and a drugstore from Lake Avenue.',
      ],
    },
    {
      id: 'architecture',
      nav: 'Architecture',
      eyebrow: 'Architecture',
      title: 'Frame cottages, bungalows and Mission houses',
      paragraphs: [
        'Most houses are frame vernacular, often with Craftsman details. Mission accounts for more than 20% and Craftsman bungalows for about 15%, the nomination counts. There is also masonry vernacular, American Foursquare, Colonial and Dutch Colonial Revival, Monterey and Minimal Traditional. Only four contributing buildings are Mediterranean Revival, and three of those were moved here in the 1980s from the demolished Hillcrest neighborhood.',
        'Builders are known from permits and newspapers rather than from an architect of record. The Stiles C. Hall Building Company bought 24 lots in May 1923 and built Mission bungalows on New Jersey Avenue.',
      ],
      points: [
        { title: 'Frame vernacular', text: 'Wood-frame houses with simple gable roofs, wood siding and front porches. The district’s most common type.' },
        { title: 'Craftsman bungalow', text: 'Low-pitched roofs, wide eaves, exposed rafter tails and deep porches on tapered posts.' },
        { title: 'Mission', text: 'Stucco walls and shaped parapets, from the 1920s boom years.' },
      ],
    },
    {
      id: 'change',
      nav: 'What changed',
      eyebrow: 'Later years',
      title: 'Smaller than it was',
      paragraphs: [
        'Building slowed after 1926, with some houses and apartments added in the 1930s and 1940s. Later, the part of the neighborhood north of M and N Streets, and the Palm Beach Heights land beyond it, was cleared. The sources disagree on why: the nomination ties the clearance to a road project that was never finished, and the neighborhood association to a downtown redevelopment plan.',
        'Residents organized in the 1990s and pursued the National Register nomination, listed in 1999 with 268 contributing and 95 noncontributing buildings.',
      ],
    },
    preservationSection(
      'Grandview Heights',
      'Grandview Heights is a locally designated historic district, and the local designation is what brings City review of exterior work. The 1999 National Register listing is a separate, honorary recognition.',
    ),
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'District map',
      title: 'Where Grandview Heights starts and stops',
      paragraphs: [
        'The line on the map is the City’s local historic district, about 47 acres. Flamingo Park adjoins it to the south and Howard Park lies to the west. A listing that says “near Grandview” may be outside the line, so check the address on the map.',
      ],
      map: true,
    },
    {
      id: 'positions',
      nav: 'Lots',
      eyebrow: 'Position and type',
      title: 'Three kinds of Grandview Heights purchase',
      table: {
        label: 'How Grandview Heights homes differ by type',
        head: ['Type', 'What you get', 'What to check'],
        rows: [
          ['Bungalow or frame cottage', 'The district’s character on a small lot', 'Wood condition, porch framing, foundation piers and wiring'],
          ['House with a duplex or garage apartment', 'Rental income or room for family. County records class 93 of the 271 parcels as small multifamily', 'How the second unit was permitted, and whether it can be rented'],
          ['Newer or heavily rebuilt house', 'Modern systems and layouts; 29 single-family houses date from 1990 or later', 'Permits, City approvals and resale fit on the street'],
        ],
        note: 'Median single-family lot: about 5,300 square feet, from county parcel records.',
      },
    },
    {
      id: 'due-diligence',
      nav: 'Due diligence',
      eyebrow: 'Before you buy',
      title: 'Old house, careful inspection',
      paragraphs: [
        'Of 141 single-family houses with a county year built, 62 predate 1930. All 141 parcels map in FEMA Zone X, outside the high-risk flood zone. Wood-frame houses this old need a close look at framing, porches and termites.',
      ],
      points: OLD_HOUSE_POINTS,
      links: DUE_DILIGENCE_LINKS,
    },
    {
      id: 'lifestyle',
      nav: 'Living here',
      eyebrow: 'Living here',
      title: 'Howard Park and the Armory',
      paragraphs: [
        'Howard Park forms the district’s western edge. The neighborhood was laid out near the City Terminals and Turning Basin on what is now park land; the terminal docks were destroyed in the 1920s. At the park’s south end, next to the district, the 1939 National Guard Armory at 1703 South Lake Avenue, an Art Moderne building designed by William Manley King and built with WPA funds, has housed the Armory Art Center since 1986.',
      ],
    },
    {
      id: 'compare',
      nav: 'Compare',
      eyebrow: 'Nearby historic districts',
      title: 'Grandview Heights and Flamingo Park',
      paragraphs: [
        'Flamingo Park, just south, came a few years later and leans toward Mission Revival on somewhat larger lots. Grandview Heights is older, mostly frame, and more mixed, with more duplexes and small apartment buildings. Compare the specific house, its lot and its designation status rather than the district name.',
      ],
      links: [
        { label: 'Flamingo Park historic homes', href: '/communities/flamingo-park' },
        { label: 'All West Palm Beach historic districts', href: HUB_PATH },
      ],
    },
  ],
  sell: {
    title: 'Selling a Grandview Heights home',
    paragraphs: ['Pricing starts with sales of comparable age, type, lot and condition inside the district line.'],
    points: sellPoints('Grandview Heights'),
  },
  related: [
    { label: 'Historic West Palm Beach: all 19 City districts', href: HUB_PATH },
    { label: 'Flamingo Park', href: '/communities/flamingo-park' },
    { label: 'Mango Promenade', href: '/communities/mango-promenade' },
    { label: 'West Palm Beach homes and neighborhoods', href: '/communities/west-palm-beach' },
  ],
  reading: READING,
  faqs: [
    { q: 'Is every house in Grandview Heights historic?', a: 'No. The 1999 nomination counted 268 contributing and 95 noncontributing buildings, and newer houses have been built since. The City’s records show the status of a given address.' },
    { q: 'Do I need approval to renovate?', a: 'Exterior work generally needs a Certificate of Appropriateness from the City. Interior work and paint color are not reviewed, though building permits still apply.' },
    { q: 'Can I rent out a garage apartment?', a: 'It depends on how the unit was permitted and on current zoning. Check City permit and zoning records for the address before you count on rental income.' },
    { q: 'Is Grandview Heights in a flood zone?', a: 'All 141 single-family parcels map in FEMA Zone X, outside the mapped high-risk zone. Zone X homes can still flood, so check the specific address.' },
    { q: 'Is the Armory Art Center in Grandview Heights?', a: 'It is next to it, at the south end of Howard Park on South Lake Avenue, not inside the district line.' },
    { q: 'Which schools serve Grandview Heights?', a: 'School assignment depends on the address and can change. Use the School District of Palm Beach County lookup, linked in the schools section of this page.' },
  ],
  sources: [
    { label: 'National Register nomination, Grandview Heights Historic District', url: 'https://npgallery.nps.gov/NRHP/GetAsset/NRHP/99000795_text' },
    { label: 'National Register nomination, Old West Palm Beach National Guard Armory', url: 'https://npgallery.nps.gov/NRHP/GetAsset/NRHP/92000142_text' },
    { label: 'Florida Historical Marker, Grandview Heights Historic District', url: 'https://markers.flheritage.com/home/details/573' },
    { label: 'Grandview Heights neighborhood association, history', url: 'https://www.grandviewheights.net/history' },
    ...SHARED_SOURCES,
  ],
  disclaimer: DISCLAIMER,
  map: {
    description: 'Map of the Grandview Heights historic district boundary in West Palm Beach',
    caption: 'City of West Palm Beach local historic district boundary.',
    attribution: 'Boundary: City of West Palm Beach GIS',
    boundary: districtRings('HD-01'),
  },
}
