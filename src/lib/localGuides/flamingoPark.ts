// Flamingo Park, West Palm Beach (City district HD-12). Facts checked 2026-12-12
// against the National Register nominations for the district (2000), the Clifton
// Rice House (1996) and the Alfred J. Comeau House (2000), the state historical
// marker, City GIS and parcel records. Research notes: docs/historic-wpb/02-*.md.
// Private historic houses are named by street only, never by house number.

import { DISCLAIMER, DUE_DILIGENCE_LINKS, HUB_PATH, OLD_HOUSE_POINTS, READING, SHARED_SOURCES, districtRings, illustrativeHero, preservationSection, sellPoints } from './historicWpbShared.ts'
import type { LocalGuide } from './types.ts'

export const FLAMINGO_PARK: LocalGuide = {
  slug: 'flamingo-park',
  name: 'Flamingo Park',
  citySlug: 'west-palm-beach',
  cityName: 'West Palm Beach',
  locality: 'West Palm Beach',
  postalCode: '33401',
  eyebrow: 'West Palm Beach historic district',
  h1: 'Flamingo Park Historic Homes for Sale in West Palm Beach',
  intro:
    'Flamingo Park sits on a sandy ridge just southwest of downtown West Palm Beach, between Parker Avenue and the Florida East Coast tracks. Most of its houses went up in the land boom of 1924 to 1926, and Mission Revival is the street style: flat roofs behind shaped parapets, stucco walls and arched porches. What a house is worth, and what you can do to it, depends on the individual property.',
  meta: {
    title: 'Flamingo Park Historic Homes for Sale | West Palm Beach Guide',
    description:
      'Homes for sale in Flamingo Park, West Palm Beach: 1920s Mission Revival houses, the district map, preservation rules, recent sales and what to check before you buy.',
  },
  dateModified: '2026-12-12',
  reviewedLabel: 'December 2026',
  hero: illustrativeHero('Flamingo Park'),
  quickFacts: [
    { label: 'Setting', value: 'Parker Avenue east to Georgia Avenue and the FEC tracks, Park Place south to Avon Road' },
    { label: 'Platted', value: 'May 1921; most houses built 1924 to 1926' },
    { label: 'Designation', value: 'Local historic district; National Register listing 2000' },
    { label: 'Home age', value: 'Median single-family year built: 1935 (294 houses)' },
  ],
  historicDistrict: 'HD-12',
  listings: {
    noun: 'homes',
    areaNote:
      'A home appears here only when its MLS map position falls inside the City’s Flamingo Park district boundary. Homes in Sunshine Park, Grandview Heights and other neighboring districts are not included, and neither are condos.',
    intro: 'Current single-family listings inside the Flamingo Park district line, from the MLS feed. Inventory in one district can be thin and changes quickly.',
  },
  soldNoun: 'single-family homes',
  soldNote: 'The newest closed sales inside the district line, up to twelve, from the MLS feed. A price says little on its own here: lot, position on the ridge, year built, designation status and renovation quality move values from one block to the next.',
  sections: [
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'How Flamingo Park was built',
      title: 'A ridge-top subdivision that waited for the boom',
      paragraphs: [
        'In April 1921 businessman M. E. Gruber, a city councilman and later mayor, bought a tract of roughly 120 acres and soon resold it to the Royal Palm Realty Company. The working name High Ridge Park gave way to Flamingo Park, and the plat was filed on May 17, 1921. Lots sold slowly. By late 1922 the unsold lots were back with Gruber, who auctioned them in January 1923.',
        'Then the boom arrived: more than forty houses in 1924, about three times that many in 1925 and about thirty in 1926, the National Register nomination records. No houses went up from 1930 to 1933 or during the war years of 1942 to 1945, which is why the district reads so strongly as one period.',
        'The original deed restrictions limited ownership to white buyers and set a $5,000 minimum house value. Those restrictions are no longer valid.',
      ],
    },
    {
      id: 'architecture',
      nav: 'Architecture',
      eyebrow: 'Architecture',
      title: 'Mission Revival, street after street',
      paragraphs: [
        'The nomination puts Mission Revival at about 70% of the district’s historic buildings, more than 150 houses. Twenty-seven Mediterranean Revival houses date from 1924 to 1926. Frame and masonry vernacular houses and Minimal Traditional houses from the late 1930s and 1940s fill in the rest, with a few bungalows, two Monterey houses on Claremore Drive from 1940 and one Colonial Revival.',
        'Architects and builders for most houses are not recorded. The Alfred J. Comeau House on Flamingo Drive, designed by Harvey and Clarke and built about 1924 by E. B. Walton Sr., was described in its 2000 nomination as the only known architect-designed private house in Flamingo Park.',
      ],
      points: [
        { title: 'Mission Revival', text: 'Flat roofs hidden behind shaped parapets, stucco walls and arched porch openings.' },
        { title: 'Mediterranean Revival', text: 'Barrel tile roofs, arched windows and doors, wrought iron and courtyards. All 27 in the district date from the boom years.' },
        { title: 'Vernacular and Minimal Traditional', text: 'Modest frame and masonry houses, many from the late 1930s and 1940s, plainer in detail than the boom-era houses.' },
      ],
    },
    {
      id: 'notable',
      nav: 'Notable houses',
      eyebrow: 'Documented houses',
      title: 'Two houses listed on their own',
      paragraphs: [
        'The Clifton Rice House on Claremore Drive was built in 1927, with a third story added in 1929, and was listed on the National Register in 1996. Rice was a Harvard-trained engineer who stayed in West Palm Beach in 1919, worked as a contractor and real estate broker, and from 1923 imported Cuban and Spanish tile. He lived in the house from 1927 until his death.',
        'Its nomination names Addison Mizner among Rice’s business associates and points to Mizner-type details in the house: a keyhole window of a kind used in Mizner houses, Mizner cast-stone columns in the courtyard, and a living-room fireplace copied from one at Mizner’s La Fontana in Palm Beach. It does not credit Mizner with the design; the house’s architect is not recorded.',
        'The Alfred J. Comeau House on Flamingo Drive was listed in 2000. Comeau, who came from Nova Scotia in 1911, built the downtown Comeau Building, completed in 1926. Both houses are private residences; view them from the street.',
      ],
    },
    preservationSection(
      'Flamingo Park',
      'Flamingo Park is a locally designated historic district, and the local designation is what brings City review of exterior work. The 2000 National Register listing is a separate, honorary recognition.',
    ),
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'District map',
      title: 'Where Flamingo Park starts and stops',
      paragraphs: [
        'The line on the map is the City’s local historic district, about 103 acres. Grandview Heights adjoins it to the north and Sunshine Park, a separate City district, to the southeast. A listing that says “Flamingo Park area” may sit outside the line, so check the address on the map.',
      ],
      map: true,
    },
    {
      id: 'positions',
      nav: 'Lots',
      eyebrow: 'Position and type',
      title: 'Four kinds of Flamingo Park purchase',
      table: {
        label: 'How Flamingo Park homes differ by type and position',
        head: ['Type', 'What you get', 'What to check'],
        rows: [
          ['Ridge blocks between Parker and Georgia', 'Houses set above the street behind low retaining walls, as the nomination describes', 'Retaining wall condition, steps and drainage, driveway grade'],
          ['Mission Revival house', 'The district’s defining style', 'Flat-roof condition and drainage, parapet cracks, window history'],
          ['House with a duplex or garage apartment', 'Rental income or space for family. County records class 123 of the 430 parcels as small multifamily', 'How the second unit was permitted, and whether it can be rented'],
          ['Newer or heavily renovated house', 'Modern systems and layouts', 'Permits, City approvals and an elevation certificate'],
        ],
        note: 'Median single-family lot: about 6,260 square feet, from county parcel records.',
      },
    },
    {
      id: 'due-diligence',
      nav: 'Due diligence',
      eyebrow: 'Before you buy',
      title: 'Old house, careful inspection',
      paragraphs: [
        'Of 294 single-family houses with a county year built, 127 predate 1930 and only 15 date from 1990 or later. Flood mapping is mostly favorable: 286 of those parcels map in FEMA Zone X and 8 in Zone AE. Check the parcel you are buying all the same.',
      ],
      points: OLD_HOUSE_POINTS,
      links: DUE_DILIGENCE_LINKS,
    },
    {
      id: 'compare',
      nav: 'Compare',
      eyebrow: 'Nearby historic districts',
      title: 'Flamingo Park, Grandview Heights and El Cid',
      paragraphs: [
        'Grandview Heights, just north, is older and plainer: frame vernacular houses and bungalows from 1914 to 1926 on smaller lots, with more duplexes. El Cid, east across Dixie Highway, runs to Flagler Drive and the Intracoastal with larger Mediterranean Revival houses and larger lots. Compare the specific house, its lot and its designation status rather than the district name.',
      ],
      links: [
        { label: 'Grandview Heights historic homes', href: '/communities/grandview-heights' },
        { label: 'El Cid historic homes', href: '/communities/el-cid' },
        { label: 'All West Palm Beach historic districts', href: HUB_PATH },
      ],
    },
  ],
  sell: {
    title: 'Selling a Flamingo Park home',
    paragraphs: ['Pricing starts with sales of comparable age, style, position and condition inside the district line, not a citywide average.'],
    points: sellPoints('Flamingo Park'),
  },
  related: [
    { label: 'Historic West Palm Beach: all 19 City districts', href: HUB_PATH },
    { label: 'Grandview Heights', href: '/communities/grandview-heights' },
    { label: 'Mango Promenade', href: '/communities/mango-promenade' },
    { label: 'El Cid', href: '/communities/el-cid' },
    { label: 'West Palm Beach homes and neighborhoods', href: '/communities/west-palm-beach' },
  ],
  reading: READING,
  faqs: [
    { q: 'Is every house in Flamingo Park historic?', a: 'No. The district has contributing buildings, noncontributing buildings and newer homes. The City’s records show which is which for a given address.' },
    { q: 'Do I need approval to renovate?', a: 'Exterior work generally needs a Certificate of Appropriateness from the City. Interior work and paint color are not reviewed, though building permits still apply.' },
    { q: 'Did Addison Mizner design houses in Flamingo Park?', a: 'No source we found says so. The Clifton Rice House on Claremore Drive has Mizner-type details and its owner counted Mizner among his business associates, but its architect is not recorded.' },
    { q: 'Is Flamingo Park in a flood zone?', a: 'Mostly not. Of 294 single-family parcels, 286 map in FEMA Zone X and 8 in Zone AE. Zone X homes can still flood; check the specific address.' },
    { q: 'Where does Flamingo Park end?', a: 'Roughly Parker Avenue on the west, Georgia Avenue, Florida Avenue and the FEC tracks on the east, Park Place on the north, and Avon Road and Claremore Drive on the south. The map on this page shows the City’s exact line.' },
    { q: 'Which schools serve Flamingo Park?', a: 'School assignment depends on the address and can change. Use the School District of Palm Beach County lookup, linked in the schools section of this page.' },
  ],
  sources: [
    { label: 'National Register nomination, Flamingo Park Historic Residential District', url: 'https://npgallery.nps.gov/GetAsset/5decc109-b642-48c6-ad34-1cbf9fceda66' },
    { label: 'National Register nomination, Clifton Rice House', url: 'https://npgallery.nps.gov/NRHP/GetAsset/NRHP/96000466_text' },
    { label: 'National Register nomination, Alfred J. Comeau House', url: 'https://npgallery.nps.gov/NRHP/GetAsset/NRHP/00000238_text' },
    { label: 'Florida Historical Marker, Flamingo Park Historic District', url: 'https://markers.flheritage.com/home/details/571' },
    ...SHARED_SOURCES,
  ],
  disclaimer: DISCLAIMER,
  map: {
    description: 'Map of the Flamingo Park historic district boundary in West Palm Beach',
    caption: 'City of West Palm Beach local historic district boundary.',
    attribution: 'Boundary: City of West Palm Beach GIS',
    boundary: districtRings('HD-12'),
  },
}
