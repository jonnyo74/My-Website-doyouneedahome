// Historic Northwest, West Palm Beach (City district HD-05). Facts checked 2026-12-12
// against the National Register nomination (1991, listed 1992, ref. 91002005), the
// Historical Society of Palm Beach County's Styx and African American communities
// pages, the City's historic structures survey, City GIS and parcel records. Research
// notes: docs/historic-wpb/03-*.md, section 6. The City's district line (about 127
// acres) runs north past Twelfth Street to Palm Beach Lakes Boulevard; the National
// Register district (about 70 acres) is the part south of Eleventh Street. Left out on
// purpose: the "Flagler burned the Styx" story (not documented), the "2,000 residents"
// figure for the Styx (disputed), per-person claims about who stayed at the Mickens
// House, and house numbers for private homes.

import { DISCLAIMER, DUE_DILIGENCE_LINKS, HUB_PATH, OLD_HOUSE_POINTS, READING, SHARED_SOURCES, districtRings, illustrativeHero, preservationSection, sellPoints } from './historicWpbShared.ts'
import type { LocalGuide } from './types.ts'

export const HISTORIC_NORTHWEST: LocalGuide = {
  slug: 'historic-northwest',
  name: 'Historic Northwest',
  citySlug: 'west-palm-beach',
  cityName: 'West Palm Beach',
  locality: 'West Palm Beach',
  postalCode: '33401',
  eyebrow: 'West Palm Beach historic district',
  h1: 'Historic Northwest Homes for Sale in West Palm Beach',
  intro:
    'Historic Northwest, between Tamarind and Rosemary Avenues north of downtown, was the center of Black life in West Palm Beach for the first half of the twentieth century. Its churches, frame houses and shotgun rows were built mostly by Black builders, and in 1992 it became the first historic district in the city listed on the National Register. Today century-old houses stand beside new ones built on lots left empty by demolitions.',
  meta: {
    title: 'Historic Northwest Homes for Sale | West Palm Beach',
    description:
      'Historic Northwest homes for sale in West Palm Beach: frame houses, shotgun rows and new infill, the district’s history, map, preservation rules and recent sales.',
  },
  dateModified: '2026-12-12',
  reviewedLabel: 'December 2026',
  hero: illustrativeHero('Historic Northwest'),
  quickFacts: [
    { label: 'Setting', value: 'Tamarind to Rosemary Avenue, north of downtown to Palm Beach Lakes Boulevard' },
    { label: 'Built', value: 'Historic core 1915 to 1941; new houses since the 1990s' },
    { label: 'Designation', value: 'National Register 1992, the city’s first; local district' },
    { label: 'Home age', value: '174 single-family houses; 42 predate 1930, 61 date from 1990 or later' },
  ],
  historicDistrict: 'HD-05',
  listings: {
    noun: 'homes',
    areaNote:
      'A home appears here only when its MLS map position falls inside the City’s Historic Northwest district boundary. Listings elsewhere in the wider Northwest area and the CRA district are not included, and neither are condos.',
    intro: 'Current single-family listings inside the Historic Northwest district line, from the MLS feed. Expect a mix of older houses and new construction.',
  },
  soldNote: 'The newest closed sales inside the district line, up to twelve, from the MLS feed. A new house and a 1920s frame house on the same block are different markets, so compare like with like.',
  soldNoun: 'single-family homes',
  sections: [
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'How the Northwest was built',
      title: 'A city within a city',
      paragraphs: [
        'Willie Melton, credited as the first Black settler in what is now Palm Beach County, arrived in 1885, the 1991 National Register nomination records. Many of the Black pioneers who followed came from the Deep South and the Bahamas, worked on farms or in the new resort trade, and lived in a settlement called the Styx on the Palm Beach side of Lake Worth. The nomination says Flagler moved the Styx across the lake in 1894. The Historical Society of Palm Beach County describes a slower removal: white landowners served eviction notices on Styx tenants in 1904, the Bradley brothers bought land there in 1910, and the remaining residents were told to leave in 1912.',
        'In West Palm Beach, the settlement grew up north of town and west of the railroad, near Tamarind Avenue and First Street, and spread north during the 1910s. Its two plats, the Clow Addition (recorded in 1896 and 1902) and the Freshwater Addition (1914), make up the National Register district. By 1915, the nomination says, the Northwest Neighborhood was the center of the city’s Black community, with its own churches, schools, clubs and businesses, most of it Black-owned and built by Black builders: Simeon Mather, R. A. Smith, J. B. Woodside, Alfred Williams and Samuel O. Major. Hazel Augustus, whom the nomination calls the city’s first Black architect, designed many of its buildings until his death in 1925.',
        'In November 1929 the City Commission made segregation law: an ordinance set the limits of the Black district, from the alley north of Clematis to 23rd Street and from the railroad to Clear Lake, and barred Black residents from living or doing business outside it except as live-in domestic workers. The Historical Society quotes the Palm Beach Post calling it an arrangement already “generally in force.” It was repealed in 1960. Afterward, the nomination says, many families moved to other neighborhoods, and road widenings and demolitions cut into the old district.',
      ],
    },
    {
      id: 'architecture',
      nav: 'Architecture',
      eyebrow: 'Architecture',
      title: 'Frame houses, shotgun rows and eight churches',
      paragraphs: [
        'Frame vernacular houses of one or two stories, built from 1915 to 1941, are the district’s main type: gable or hip roofs, a porch across the front, clapboard or stucco walls, set on concrete block or brick piers. Many had no plumbing when built, and some still show the outside pipes added later. Shotgun houses, one room wide with rooms opening off a hall, once stood in long rows; the nomination points to rows on Douglass Avenue and Seventh Street. Mission style, common elsewhere in the city, is rare here.',
        'The City’s survey records 527 buildings in the local district and counts 233 as contributing; masonry vernacular, vernacular and frame vernacular are the styles it records most often. In 1991 the nomination already noted many vacant lots after demolitions. County parcel records now show 61 of 174 single-family houses built in 1990 or later.',
      ],
      points: [
        { title: 'Frame vernacular', text: 'Wood houses on piers with a full-width porch, the district’s signature type.' },
        { title: 'Shotgun houses', text: 'Narrow one-story houses in rows, once common across the neighborhood.' },
        { title: 'Bungalows and masonry vernacular', text: 'Low-pitched roofs with exposed rafters, and stuccoed block duplexes and apartments.' },
      ],
    },
    {
      id: 'notable',
      nav: 'Landmarks',
      eyebrow: 'On the streets',
      title: 'Landmarks of the Northwest',
      paragraphs: [
        'The Mickens House on Fourth Street, a two-story frame house built in 1917 for Dr. Alice Frederick Mickens and her family, was listed on the National Register on its own in 1985. Dr. Mickens was a civic leader and a friend of Mary McLeod Bethune. Because there were very few hotels for Black travelers, the nomination says, the family hosted many of the Black leaders who visited the city.',
        'Robert Saunders built the Sunset Cocktail Lounge and Ballroom on Eighth Street in 1933; the nomination says it presented Cab Calloway and Fats Waller and was the community’s entertainment center through the 1950s. Tabernacle Missionary Baptist Church, built in 1925, is the district’s only Romanesque Revival building, and Payne Chapel A.M.E. Church, designed by Hazel Augustus, is one of four Gothic Revival churches.',
        'Private homes are named here by street only. Look from the street.',
      ],
    },
    preservationSection(
      'Historic Northwest',
      'Historic Northwest is a locally designated historic district, and the local designation is what brings City review of exterior work, including new houses on vacant lots. The 1992 National Register listing is a separate, honorary recognition.',
    ),
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'District map',
      title: 'Where Historic Northwest starts and stops',
      paragraphs: [
        'The line on the map is the City’s local historic district, about 127 acres, running north to Palm Beach Lakes Boulevard between Tamarind and Rosemary Avenues. The National Register district is the older part, Third Street to Eleventh Street, about 70 acres; Twelfth Street divides the old Northwest from the Freshwater area to the north. The City’s Community Redevelopment Agency uses the name for a wider area, so check the address on the map.',
      ],
      map: true,
    },
    {
      id: 'positions',
      nav: 'Lots',
      eyebrow: 'Position and type',
      title: 'Three kinds of Historic Northwest purchase',
      table: {
        label: 'How Historic Northwest homes differ by type',
        head: ['Type', 'What you get', 'What to check'],
        rows: [
          ['Historic frame house', 'The district’s character, often with a front porch', 'Piers and framing, termite history, wiring and plumbing'],
          ['New infill house', 'A modern house on a historic street', 'Permits, City approvals, and how it compares to nearby sales'],
          ['Duplex or small multifamily', '156 parcels are coded small multifamily', 'Rental history, permits and zoning for the use'],
        ],
        note: 'Median single-family lot: about 6,500 square feet, from county parcel records. 99 parcels in the district are coded vacant.',
      },
    },
    {
      id: 'due-diligence',
      nav: 'Due diligence',
      eyebrow: 'Before you buy',
      title: 'Old house, careful inspection',
      paragraphs: [
        'All 174 single-family parcels map in FEMA Zone X, outside the high-risk flood zone. Many of the older houses are wood frame on piers, so the inspection should cover the piers, framing, roof, wiring and plumbing, and any earlier repairs.',
      ],
      points: OLD_HOUSE_POINTS,
      links: DUE_DILIGENCE_LINKS,
    },
    {
      id: 'compare',
      nav: 'Compare',
      eyebrow: 'Nearby historic districts',
      title: 'Historic Northwest and its neighbors',
      paragraphs: [
        'Historic Northwest is unlike the city’s other residential districts: its history is that of the segregated Black community, its houses are mostly frame vernacular rather than Mission or Mediterranean Revival, and new houses make up a large share. Grandview Heights, south of downtown, is the nearest district of comparable age. Compare the specific house, its lot and its designation status rather than the district name.',
      ],
      links: [
        { label: 'Grandview Heights historic homes', href: '/communities/grandview-heights' },
        { label: 'All West Palm Beach historic districts', href: HUB_PATH },
      ],
    },
  ],
  sell: {
    title: 'Selling a Historic Northwest home',
    paragraphs: ['Pricing starts with sales of comparable age, type, lot and condition inside the district line. New construction and older houses sell differently here, so they are priced from different comparisons.'],
    points: sellPoints('Historic Northwest'),
  },
  related: [
    { label: 'Historic West Palm Beach: all 19 City districts', href: HUB_PATH },
    { label: 'Grandview Heights', href: '/communities/grandview-heights' },
    { label: 'West Palm Beach homes and neighborhoods', href: '/communities/west-palm-beach' },
  ],
  reading: READING,
  faqs: [
    { q: 'Is Historic Northwest on the National Register?', a: 'Yes. The Northwest Historic District was listed in January 1992, the first historic district in West Palm Beach to be listed. The City’s local district is larger than the National Register district.' },
    { q: 'Can I build a new house on a vacant lot?', a: 'New houses go through City historic review for design. Ask the City’s historic preservation office about the specific lot before you buy.' },
    { q: 'Do I need approval to renovate?', a: 'Exterior work generally needs a Certificate of Appropriateness from the City. Interior work and paint color are not reviewed, though building permits still apply.' },
    { q: 'Is Historic Northwest in a flood zone?', a: 'All 174 single-family parcels map in FEMA Zone X, outside the mapped high-risk zone. Zone X homes can still flood, so check the specific address.' },
    { q: 'Which schools serve Historic Northwest?', a: 'School assignment depends on the address and can change. Use the School District of Palm Beach County lookup, linked in the schools section of this page.' },
  ],
  sources: [
    { label: 'National Register nomination, Northwest Historic District', url: 'https://npgallery.nps.gov/NRHP/GetAsset/NRHP/91002005_text' },
    { label: 'Historical Society of Palm Beach County, The Styx: Removal', url: 'https://education.pbchistory.org/flagler-era/the-styx-removal/' },
    { label: 'Historical Society of Palm Beach County, African American Communities', url: 'https://education.pbchistory.org/land-boom-bust/african-american-communities/' },
    { label: 'City GIS: historic structures survey', url: 'https://wpbgisportal.wpb.org/server/rest/services/Planning/Historic_Structures/FeatureServer/0' },
    ...SHARED_SOURCES,
  ],
  disclaimer: DISCLAIMER,
  map: {
    description: 'Map of the Historic Northwest district boundary in West Palm Beach',
    caption: 'City of West Palm Beach local historic district boundary.',
    attribution: 'Boundary: City of West Palm Beach GIS',
    boundary: districtRings('HD-05'),
  },
}
