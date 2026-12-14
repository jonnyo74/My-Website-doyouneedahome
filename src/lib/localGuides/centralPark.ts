// Central Park, West Palm Beach (City district HD-04). Facts checked 2026-12-12
// against the National Register nomination (1999, ref. 99000898), the City's
// historic structures survey, City GIS and parcel records. Research notes:
// docs/historic-wpb/01-*.md and 04-*.md. The nomination's acreage (about 24)
// covers its own boundary; the acreage here is measured from the City's line.

import { DISCLAIMER, DUE_DILIGENCE_LINKS, HUB_PATH, OLD_HOUSE_POINTS, READING, SHARED_SOURCES, districtRings, illustrativeHero, preservationSection, sellPoints } from './historicWpbShared.ts'
import { PBI_NOISE_ZONES } from '../historicWpb/pbiNoise.ts'
import type { LocalGuide } from './types.ts'

export const CENTRAL_PARK: LocalGuide = {
  slug: 'central-park-west-palm-beach',
  name: 'Central Park',
  citySlug: 'west-palm-beach',
  cityName: 'West Palm Beach',
  locality: 'West Palm Beach',
  postalCode: '33405',
  eyebrow: 'West Palm Beach historic district',
  h1: 'Central Park Historic Homes for Sale in West Palm Beach',
  intro:
    'Central Park began in 1918 as the Estates of South Palm Beach, a New York developer’s suburb a mile south of the West Palm Beach city line. Today it is a small City historic district between South Dixie Highway and Washington Road, just south of Prospect Park: Mission houses, frame bungalows, garage apartments and duplexes from the 1920s to the 1940s on Walton Boulevard, Conniston Road, Lakeland Drive and the short streets between them.',
  meta: {
    title: 'Central Park Historic Homes for Sale | West Palm Beach',
    description:
      'Central Park historic homes for sale in West Palm Beach: 1920s Mission houses and bungalows, district map, preservation rules, recent sales and buyer checks.',
  },
  dateModified: '2026-12-12',
  reviewedLabel: 'December 2026',
  hero: illustrativeHero('Central Park'),
  quickFacts: [
    { label: 'Setting', value: 'South of Prospect Park, between South Dixie Highway and Washington Road' },
    { label: 'Began', value: 'Estates of South Palm Beach, dedicated January 1918; Central Park name from 1922' },
    { label: 'Designation', value: 'Local historic district; National Register listing 1999' },
    { label: 'Home age', value: 'Median single-family year built: 1931 (91 houses)' },
  ],
  historicDistrict: 'HD-04',
  listings: {
    noun: 'homes',
    areaNote:
      'A home appears here only when its MLS map position falls inside the City’s Central Park district boundary. Homes in Prospect Park, El Cid and other neighboring districts are not included, and neither are condos.',
    intro: 'Current single-family listings inside the Central Park district line, from the MLS feed. The district has fewer than a hundred single-family houses, so there are often only a few at a time.',
  },
  soldNoun: 'single-family homes',
  soldNote: 'The newest closed sales inside the district line, up to twelve, from the MLS feed. Sales here are few, so a single sale says little about the next one.',
  sections: [
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'How Central Park was built',
      title: 'The Estates of South Palm Beach',
      paragraphs: [
        'On December 6, 1917, the Palm Beach Post announced that Associated Realty Investors of New York had bought 125 acres running from the Florida East Coast tracks to the lake, a mile south of the city limits. The company’s president, Alfred H. Wagg, a former president of the New York Association of Real Estate Boards, called it the Estates of South Palm Beach and promised paved roads, street lights, a water system, a clubhouse and a pier.',
        'The estates were dedicated on January 15, 1918. About 2,500 people came by car and by boat from the city dock, the mayor spoke, and at least nineteen lots sold at the auction. Builder Stiles C. Hall bought lots and started houses at once, and the nomination reports a local claim that more houses went up there in the first year than in any other subdivision in the Palm Beaches.',
        'A 1920 plat added Walton Boulevard, and Addition No. 2 followed in 1921, when Wagg sold his brokerage to the J. B. McDonald Company. In April 1922 Wagg’s new company opened the section that gave the district its name: Central Park, with Central Drive and the south side of Lake Drive, now Washington Road. By 1926 South Palm Beach was simply part of West Palm Beach.',
      ],
    },
    {
      id: 'architecture',
      nav: 'Architecture',
      eyebrow: 'Architecture',
      title: 'Mission houses, bungalows and garage apartments',
      paragraphs: [
        'More than 60% of the contributing buildings went up between 1921 and 1929. Another fifth date from just before or during World War II, and the rest from 1946 to 1949, when duplexes, quadriplexes and small apartment buildings filled the remaining lots. Mission is the most common style, with more than 40 examples in the nomination, followed by frame and masonry vernacular. There are Craftsman bungalows, Minimal Traditional and American Foursquare houses, three Monterey houses and International Style buildings.',
        'Builders rather than architects of record shaped the streets: Stiles C. Hall, Newlon and Stephens, Dr. Clarence K. Vliet’s building company, and Fred L. Paddock, who built six frame and stucco houses on Lytton Court in 1925. Many houses have their original garage or garage apartment behind.',
      ],
      points: [
        { title: 'Mission', text: 'Flat roofs behind shaped or stepped parapets, rough stucco and arched porches. The district’s most common style.' },
        { title: 'Frame vernacular', text: 'Wood siding, gable or hip roofs and front porches, some with Craftsman rafter tails and braces.' },
        { title: 'Garage apartments and duplexes', text: 'Outbuildings and small multi-unit buildings are part of the district’s historic fabric, not later additions.' },
      ],
    },
    {
      id: 'notable',
      nav: 'Notable',
      eyebrow: 'On the streets',
      title: 'Buildings the nomination singles out',
      paragraphs: [
        'All of these are private homes. Look from the street.',
      ],
      points: [
        { title: 'Walton Boulevard, 1929', text: 'The nomination’s high-style Mission example: a central three-story tower, a pecky cypress entry door framed in glazed tile, a wrought iron balcony and a clay tile roof, with a matching garage apartment.' },
        { title: 'Central Drive, 1927', text: 'A one-story Mission house with a shaped parapet and an arched colonnade porch across the front.' },
        { title: 'Conniston Road, 1941', text: 'An International Style quadriplex with a C-shaped plan, smooth stucco and steel jalousie windows wrapping the corners under flat concrete canopies.' },
        { title: 'Washington Road, 1923', text: 'A wood-frame Dutch Colonial Revival house with a front-facing gambrel roof, the nomination’s one example of the style here.' },
      ],
    },
    preservationSection(
      'Central Park',
      'Central Park is a locally designated historic district, and the local designation is what brings City review of exterior work. The 1999 National Register listing is a separate, honorary recognition.',
    ),
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'District map',
      title: 'Where Central Park starts and stops',
      paragraphs: [
        'The line on the map is the City’s local historic district, about 33 acres. Prospect Park and Southland Park adjoin it to the north, the Southern Boulevard commercial strip lies to the south and the South Dixie Highway strip to the west. The 1918 Estates of South Palm Beach covered far more ground than the district does, so a listing that says “South Palm Beach” or “near Central Park” may be well outside the line.',
      ],
      map: true,
    },
    {
      id: 'positions',
      nav: 'Lots',
      eyebrow: 'Position and type',
      title: 'Three kinds of Central Park purchase',
      table: {
        label: 'How Central Park homes differ by type',
        head: ['Type', 'What you get', 'What to check'],
        rows: [
          ['1920s Mission or frame house', 'The district’s character on a small lot', 'Parapet and flat-roof drainage, wood condition, wiring and plumbing'],
          ['House with a garage apartment', 'A second unit behind the main house', 'How the unit was permitted, and whether it can be rented'],
          ['Duplex or small multi-unit building', 'County records class 76 of the district’s 175 parcels as small multifamily', 'Unit permits, insurance for an older multi-unit building, and the rent history'],
        ],
        note: 'Median single-family lot: about 5,100 square feet, from county parcel records.',
      },
    },
    {
      id: 'due-diligence',
      nav: 'Due diligence',
      eyebrow: 'Before you buy',
      title: 'Check the flood zone first',
      paragraphs: [
        'Of 91 single-family houses with a county year built, 41 predate 1930 and only one dates from 1990 or later. Flood zones vary across this small district: 46 single-family parcels map in FEMA Zone X, 41 in the shaded Zone X (the 0.2% annual chance area) and 4 in Zone AE, a high-risk zone, where flood insurance is generally required with a federally backed or regulated loan. Look up the specific address before you make an offer.',
        'Aircraft on the line of the airport’s main runway pass just north of the district. On our tracing of the airport’s map of modeled 2024 noise, the DNL 60 contour reaches only Central Park’s northern edge. DNL is the FAA’s yearly day-night average sound level: a year of modeled aircraft noise, with flights from 10 p.m. to 7 a.m. counted 10 decibels louder. It is not how loud any one plane is, and aircraft can be heard outside the lines. The FAA treats homes below DNL 65 as compatible, which is a land-use standard and not a promise of quiet.',
      ],
      points: OLD_HOUSE_POINTS,
      links: [...DUE_DILIGENCE_LINKS, { label: 'Airport noise office: flight tracks and noise questions', href: 'https://www.pbia.org/noise/' }],
    },
    {
      id: 'compare',
      nav: 'Compare',
      eyebrow: 'Nearby historic districts',
      title: 'Central Park, Prospect Park and El Cid',
      paragraphs: [
        'Prospect Park and Southland Park, just north, are larger and have more single-family houses on bigger lots. El Cid, to the north along the lake, is known for its Mediterranean Revival houses. Central Park is the smallest of the three, with a higher share of duplexes and garage apartments. Compare the specific house, its lot and its flood zone rather than the district name.',
      ],
      links: [
        { label: 'Prospect Park and Southland Park historic homes', href: '/communities/prospect-park-southland-park' },
        { label: 'El Cid historic homes', href: '/communities/el-cid' },
        { label: 'All West Palm Beach historic districts', href: HUB_PATH },
      ],
    },
  ],
  sell: {
    title: 'Selling a Central Park home',
    paragraphs: ['Pricing starts with sales of comparable age, type, lot and condition inside the district line. With so few sales, nearby districts are part of the comparison.'],
    points: sellPoints('Central Park'),
  },
  related: [
    { label: 'Historic West Palm Beach: all 19 City districts', href: HUB_PATH },
    { label: 'Prospect Park and Southland Park', href: '/communities/prospect-park-southland-park' },
    { label: 'El Cid', href: '/communities/el-cid' },
    { label: 'West Palm Beach homes and neighborhoods', href: '/communities/west-palm-beach' },
  ],
  reading: READING,
  faqs: [
    { q: 'Is Central Park the same as the Estates of South Palm Beach?', a: 'The district grew out of it. The Estates of South Palm Beach was a 125-acre development begun in 1918; Central Park was the name given to one section of it in 1922, and the City’s historic district covers only part of the original estates.' },
    { q: 'Is every house in Central Park historic?', a: 'No. The nomination counted 155 contributing buildings, and the City’s survey records each building’s status. Check the specific address before you plan work.' },
    { q: 'Do I need approval to renovate?', a: 'Exterior work generally needs a Certificate of Appropriateness from the City. Interior work and paint color are not reviewed, though building permits still apply.' },
    { q: 'Is Central Park in a flood zone?', a: 'Part of it. Of 91 single-family parcels, 4 map in the high-risk Zone AE and 41 in the shaded 0.2% annual chance zone. Zone X homes can still flood; check the FEMA map for the address.' },
    { q: 'Can I rent out a garage apartment?', a: 'It depends on how the unit was permitted and on current zoning. Check City permit and zoning records for the address before you count on rental income.' },
    { q: 'Which schools serve Central Park?', a: 'School assignment depends on the address and can change. Use the School District of Palm Beach County lookup, linked in the schools section of this page.' },
  ],
  sources: [
    { label: 'National Register nomination, Central Park Historic District', url: 'https://npgallery.nps.gov/NRHP/GetAsset/NRHP/99000898_text' },
    { label: 'City GIS: historic structures survey', url: 'https://wpbgisportal.wpb.org/server/rest/services/Planning/Historic_Structures/FeatureServer/0' },
    { label: 'Palm Beach County Department of Airports, PBI 2024 DNL noise contours (Citizens Committee on Airport Noise, April 23, 2026)', url: 'https://assets.simpleviewinc.com/simpleview/image/upload/v1/clients/pbi/PBI_CCAN_Noise_04232026_a23ce143-315c-4c73-9746-db29ded2bb2b.pdf' },
    ...SHARED_SOURCES,
  ],
  disclaimer: DISCLAIMER,
  map: {
    description: 'Map of the Central Park historic district boundary in West Palm Beach',
    caption: 'City of West Palm Beach local historic district boundary. Shaded: airport noise contours traced from the airport’s 2024 map, approximate; check a specific address with the airport’s noise office.',
    attribution: 'Boundary: City of West Palm Beach GIS · Noise contours: Palm Beach County Department of Airports, 2024 (traced)',
    boundary: districtRings('HD-04'),
    zones: PBI_NOISE_ZONES,
  },
}
