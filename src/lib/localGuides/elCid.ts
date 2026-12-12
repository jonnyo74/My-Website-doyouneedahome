// El Cid, West Palm Beach. Facts checked 2026-12-12 against the National Register
// nomination, City of West Palm Beach historic preservation pages and GIS, and
// parcel records. Listing names checked against live rows the same day. The district takes in
// parts of differently named plats, so the search names several and both the
// active cards and the sold rows are filtered to the city's district line.

import type { AbacoaScope, ScopeLocation } from '../abacoaScopes.ts'
import { EL_CID_BOUNDARY } from './elCidBoundary.ts'
import { guideSearchUrl } from './search.ts'
import type { LocalGuide } from './types.ts'

const place = (key: 'neighborhood' | 'subdivision', name: string): ScopeLocation => ({ [key]: name, city: 'West Palm Beach', state: 'FL' })

export const EL_CID_LOCATIONS: ScopeLocation[] = [
  place('neighborhood', 'El Cid'),
  place('subdivision', 'El Cid'),
  place('subdivision', 'El Cid Park Add'),
  place('subdivision', 'El Cid West Palm Beach'),
  place('subdivision', 'El Cid Second Add'),
  place('subdivision', 'El Cid North Add'),
  // Other plats that sit partly inside the district line. Rows outside it are hidden.
  place('subdivision', 'Lafayette Park'),
  place('subdivision', 'Pershing Park Lake Add'),
  place('subdivision', 'Aravale'),
  place('subdivision', 'Almeria'),
  place('subdivision', 'Sunshine Park'),
  // The MLS files a few in-district homes under this census label.
  place('subdivision', 'Census County Division'),
]

export const EL_CID_SCOPE: AbacoaScope = {
  slug: 'el-cid',
  name: 'El Cid',
  kind: 'hub',
  status: 'verified',
  cities: ['WEST PALM BEACH'],
  area: 'West Palm Beach',
  locations: EL_CID_LOCATIONS,
  propertyTypes: ['house'],
  within: EL_CID_BOUNDARY,
  evidence: [
    '2026-12-12: compared with every single-family listing in ZIPs 33401 and 33405 falling inside the district line.',
    'Sunshine Park and "Census County Division" rows are searched too; the district line removes the ones outside it. 230 Pershing Way is filed under the census label.',
  ],
}

export const EL_CID: LocalGuide = {
  slug: 'el-cid',
  name: 'El Cid',
  citySlug: 'west-palm-beach',
  cityName: 'West Palm Beach',
  locality: 'West Palm Beach',
  postalCode: '33401',
  eyebrow: 'West Palm Beach historic district',
  h1: 'El Cid Historic Homes for Sale in West Palm Beach',
  intro:
    'El Cid is a 1920s neighborhood between South Dixie Highway and Flagler Drive, just south of downtown West Palm Beach. Mediterranean Revival houses, Mission parapets and Monterey balconies sit on walkable streets with Spanish names. Much of what matters when you buy here depends on the individual house: when it was built, whether the city counts it as contributing to the district, and how well it has been renovated.',
  meta: {
    title: 'El Cid Historic Homes for Sale | West Palm Beach Buyer Guide',
    description:
      'Homes for sale in El Cid, West Palm Beach: 1920s architecture, historic district rules, Certificates of Appropriateness, flood zones, recent sales and seller guidance.',
  },
  dateModified: '2026-12-12',
  reviewedLabel: 'December 2026',
  hero: {
    src: '/images/el-cid/el-cid-wpb-home.webp',
    width: 1600,
    height: 1000,
    alt: 'White stucco Mediterranean Revival house with a barrel-tile entry roof and red ti plants in West Palm Beach',
    // John places this in El Cid or Flamingo Park, so the caption stays at city level.
    caption: 'A Mediterranean Revival home in West Palm Beach, December 2020.',
    credit: 'Photo by John Oliver',
  },
  quickFacts: [
    { label: 'Setting', value: 'South of downtown, Dixie Highway to Flagler Drive' },
    { label: 'Platted', value: '1920s, by the Phipps family’s Palm Beach Company and others' },
    { label: 'Designation', value: 'Local historic district; National Register listing 1995' },
    { label: 'Home age', value: 'Median single-family year built: 1940' },
  ],
  listings: {
    scope: EL_CID_SCOPE,
    noun: 'homes',
    areaNote: 'These are single-family listings inside the El Cid historic district line, found under El Cid and the other plat names used there. The MLS does not file every home consistently, so a few may be missing, and the full search link can include homes just outside the line.',
    intro: 'Current single-family listings in El Cid, straight from the MLS. Inventory in a neighborhood this small changes quickly and can be very thin.',
  },
  searches: [
    { label: 'Search every El Cid property type', href: guideSearchUrl('West Palm Beach', EL_CID_LOCATIONS), note: 'Includes duplexes and other small multifamily when listed' },
  ],
  sold: {
    id: 'el-cid',
    name: 'El Cid',
    locations: EL_CID_LOCATIONS,
    propertyTypes: ['house'],
    within: EL_CID_BOUNDARY,
    fullSearchUrl: guideSearchUrl('West Palm Beach', EL_CID_LOCATIONS, { propertyTypes: ['house'], sold: true }),
  },
  soldNoun: 'single-family homes',
  soldNote: 'A sale price alone says little here. Lot size, position, year built, designation status and renovation quality move values from one block to the next.',
  sections: [
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'How El Cid was built',
      title: 'A 1920s boom neighborhood that held together',
      paragraphs: [
        'Before there were streets here there were farms. Benjamin Lanehart arrived in December 1875, later filed on land that became much of El Cid and grew pineapples commercially. Elizabeth Wilder Moore, a widow who arrived in 1874, homesteaded the southern end. Pineapple growing on the tract had died out by about 1910.',
        'In the Florida land boom John S. Phipps, whose father had been Andrew Carnegie’s partner, assembled the old fields. The family’s Palm Beach Company platted El Cid, filed in 1922, then El Cid Second and El Cid Park, keeping existing citrus and mango trees. Most houses went up between 1923 and 1926. The name honors the medieval Spanish hero Rodrigo Díaz de Vivar.',
        'The district takes in more than the plats named El Cid. Parts of Pershing Park, Lafayette Park, Sunshine Park and the Almeria addition sit inside the same line, which is why an address can belong to the historic district while the deed names a different subdivision. The National Register gives the period of significance as 1921 to 1945.',
      ],
    },
    {
      id: 'architecture',
      nav: 'Architecture',
      eyebrow: 'Architecture',
      title: 'What the houses look like',
      paragraphs: [
        'Mediterranean Revival leads: the 1995 National Register survey counted 113 of 281 contributing buildings in that style. The firm of Harvey and Clarke designed at least 15 houses here, and Maurice Fatio, Marion Sims Wyeth, Belford Shoumate and William Manly King also worked in the district. Builders Vincent S. Hall and E. B. Walton are each credited with 14 houses.',
        'Addison Mizner arrived in Palm Beach in 1918, and his work helped make the Mediterranean look fashionable across the county. His workshops, Mizner Industries, founded in 1919, turned out roof and floor tile, furniture, wrought iron and cast stone, some of it made in West Palm Beach. That influence is not the same as authorship: ask for documentation before relying on any listing that calls an El Cid house a Mizner design.',
        'South Florida builders of the period framed and floored houses with Dade County pine, the local name for South Florida slash pine (Pinus elliottii var. densa), a dense, resin-rich wood. Pecky cypress turns up in ceilings and doors. Old pine can still rot when wet and termites can still eat it, so ask what survives in the specific house and have it inspected.',
      ],
      table: {
        label: 'Documented architecture in the El Cid district',
        head: ['Address', 'Built', 'Style', 'Architect'],
        rows: [
          ['253 Barcelona Road (Norton house)', '1920s, remade 1935', 'Monterey', 'Marion Sims Wyeth (remodel)'],
          ['259 Barcelona Road', '1925', 'Mediterranean Revival', 'Harvey and Clarke'],
          ['315 Almeria Road (El Cid Apartments)', '1926', 'Apartment building', 'William Manly King'],
          ['204 Valencia Road', '1936', 'Monterey', 'Maurice Fatio'],
          ['2421 South Flagler Drive', '1936', 'Colonial Revival', 'Maurice Fatio'],
          ['2111 South Flagler Drive', '1938', 'Moderne', 'Maurice Fatio'],
          ['2631 South Flagler Drive', '1937', 'Moderne', 'Belford Shoumate'],
        ],
      },
      note: 'As recorded in the 1995 National Register nomination. These are largely private properties: view them from the street, and check what has changed since.',
      points: [
        { title: 'Mediterranean Revival', text: 'Stucco walls, barrel tile roofs, arched openings, wrought iron and courtyards.' },
        { title: 'Mission', text: 'Shaped parapets, simpler stucco surfaces and covered entries.' },
        { title: 'Monterey and Colonial Revival', text: 'Second-floor balconies, symmetrical fronts and wood detailing.' },
        { title: 'Vernacular, Moderne and later', text: 'Modest frame and masonry houses, many from the late 1930s, a few streamlined Moderne designs, and newer construction on rebuilt lots.' },
      ],
    },
    {
      id: 'nortons',
      nav: 'Nortons',
      eyebrow: 'People of El Cid',
      title: 'The Nortons and Barcelona Road',
      paragraphs: [
        'Ralph H. Norton, a Chicago steel executive and art collector, bought 253 Barcelona Road in 1935 and had Marion Sims Wyeth remake the 1920s house in the Monterey style. Norton and his first wife, Elizabeth Calhoun Norton, founded the Norton Gallery and School of Art in 1941.',
        'Ann Weaver, a sculptor, became the school’s first sculpture instructor in 1942 and married Norton in 1948. Wyeth designed her studio. She set up the nonprofit for the sculpture gardens in 1977 and died in 1982. The house was listed on the National Register on its own in 1990, and the gardens around it can be visited today.',
      ],
      links: [{ label: 'Ann Norton Sculpture Gardens', href: 'https://ansg.org/' }],
    },
    {
      id: 'district',
      nav: 'Preservation',
      eyebrow: 'Historic preservation',
      title: 'What designation asks of an owner',
      paragraphs: [
        'El Cid is a locally designated historic district, and that local designation is what carries review. The National Register listing is a separate, honorary recognition with its own boundary, from Flamingo Drive to Dyer Road.',
        'Exterior work generally needs a Certificate of Appropriateness from the city before a permit. Minor items can be approved by staff; larger changes go to the Historic Preservation Board. The city does not review interiors, paint color or landscaping, but fences, walls, decks and sheds are reviewed.',
      ],
      points: [
        { title: 'Contributing or noncontributing', text: 'Contributing buildings keep the character the district was designated for and get closer review. Noncontributing ones have more latitude. Look up the specific address before you plan anything.' },
        { title: 'Windows and doors', text: 'The city asks owners to repair original wood windows where possible. Where replacement is justified, impact-rated aluminum is commonly approved and vinyl generally is not.' },
        { title: 'Roofs', text: 'Tile roofs are expected to be replaced in kind. Metal is not considered suitable on Spanish styles.' },
        { title: 'Additions and new construction', text: 'Both are possible. Scale, placement and materials are reviewed, and new construction usually needs board approval.' },
        { title: 'Demolition', text: 'Demolition of a contributing building is generally not supported, and the board can delay a demolition while alternatives are considered.' },
        { title: 'Tax exemption', text: 'The city offers a historic property tax exemption on the added value of qualifying improvements for 10 years. Apply for preconstruction approval before work starts.' },
      ],
      note: 'Rules differ by property and change over time. Confirm with the city’s Historic Preservation staff before you rely on any of this for a specific house.',
      links: [
        { label: 'City of West Palm Beach historic preservation', href: 'https://www.wpb.org/Departments/Development-Services/Planning-Division/Historic-Preservation' },
        { label: 'City preservation FAQs', href: 'https://www.wpb.org/Departments/Development-Services/Planning-Division/Historic-Preservation/Historic-Preservation-FAQs' },
      ],
    },
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'District map',
      title: 'Where El Cid starts and stops',
      paragraphs: [
        'The line on the map is the city’s local historic district, about 83 acres. A listing that says "El Cid area" or "steps from El Cid" may sit outside it. No lot in the district reaches the water: Flagler Drive runs between the easternmost homes and the Intracoastal.',
      ],
      map: true,
    },
    {
      id: 'positions',
      nav: 'Lots',
      eyebrow: 'Position matters',
      title: 'Four kinds of El Cid purchase',
      table: {
        label: 'How El Cid homes differ by position and condition',
        head: ['Type', 'What you get', 'What to check'],
        rows: [
          ['On Flagler Drive', 'Open views across the road to the Intracoastal', 'Flood zone, road noise, window exposure, and that dockage does not come with the lot'],
          ['Interior streets', 'Quieter blocks and the most consistent historic streetscape', 'Lot size, off-street parking, designation status'],
          ['Renovated historic house', 'Period character with newer systems', 'Permits and city approvals for the work, roof age, impact openings'],
          ['Newer construction', 'Modern layouts and ceiling heights', 'Elevation certificate, how it was approved, and resale fit on the street'],
        ],
      },
    },
    {
      id: 'due-diligence',
      nav: 'Due diligence',
      eyebrow: 'Before you buy',
      title: 'Old house, careful inspection',
      paragraphs: [
        'About half of the district’s single-family homes with a recorded year predate 1940. County year-built figures can be wrong for houses this old, so check them against permits and the city’s survey records.',
      ],
      points: [
        { title: 'Plumbing and electrical', text: 'Ask what has been replaced and when. Cast iron drains and old wiring affect both safety and insurability.' },
        { title: 'Foundation, wood and termites', text: 'Order a wood-destroying organism inspection and have an inspector look at floors, framing and drainage.' },
        { title: 'Flood', text: 'Most district parcels map outside FEMA’s high-risk zone, but some, mainly toward the water, are in Zone AE. Check the parcel and ask for an elevation certificate.' },
        { title: 'Insurance', text: 'Get a quote during your inspection period. Roof age, wiring and openings drive both price and availability.' },
        { title: 'Permits', text: 'Search city permit history for additions, windows and roofs, and ask whether a Certificate of Appropriateness was issued.' },
        { title: 'Sun and shade', text: 'Pool decks and courtyards behave very differently by orientation.' },
      ],
      links: [
        { label: 'Check sun and shade for an address', href: '/sun-shade' },
        { label: 'FEMA flood map lookup', href: 'https://msc.fema.gov/portal/search' },
      ],
    },
    {
      id: 'lifestyle',
      nav: 'Lifestyle',
      eyebrow: 'Living here',
      title: 'Close to the waterfront and downtown',
      paragraphs: [
        'The Ann Norton Sculpture Gardens are inside the district on Barcelona Road, with seasonal opening days. The Norton Museum of Art is about half a mile north, CityPlace and the Kravis Center a little over a mile, the Brightline station under two miles, and Palm Beach International Airport a little over two miles. Distances are straight line.',
        'Flagler Drive gives you a long waterfront route on foot or by bike, and the bridges to Palm Beach are a short ride north.',
      ],
      links: [
        { label: 'Ann Norton Sculpture Gardens visitor information', href: 'https://ansg.org/visit/' },
        { label: 'Living in West Palm Beach', href: '/blog/what-its-really-like-living-in-west-palm-beach-florida' },
      ],
    },
    {
      id: 'compare',
      nav: 'Compare',
      eyebrow: 'Nearby historic districts',
      title: 'El Cid, Flamingo Park and Grandview Heights',
      paragraphs: [
        'Buyers who like El Cid often look at Flamingo Park and Grandview Heights, two other West Palm Beach historic districts west of Dixie Highway. Both have 1920s houses and city review of exterior work. El Cid sits on the Intracoastal side of Dixie; the other two sit inland, closer to Parker Avenue and the Howard Park area. Compare the specific house, its lot and its designation status rather than the district name.',
      ],
      links: [{ label: 'Historic West Palm Beach: every district on one map', href: '/communities/historic-west-palm-beach' }],
    },
  ],
  sell: {
    title: 'Selling an El Cid home',
    paragraphs: [
      'Buyers for a historic house read the details. Pricing starts with sales of comparable age, position and condition, not a neighborhood average.',
    ],
    points: [
      { title: 'Architecture', text: 'Document the style, original features and architect if known.' },
      { title: 'Renovation record', text: 'Gather permits, city approvals, roof and system dates before listing.' },
      { title: 'Position', text: 'Flagler frontage, corner lots and interior blocks each draw different buyers.' },
      { title: 'Condition', text: 'A pre-listing inspection and insurance four-point report reduce surprises during the buyer’s inspection period.' },
    ],
  },
  related: [
    { label: 'Historic West Palm Beach homes and districts', href: '/communities/historic-west-palm-beach' },
    { label: 'West Palm Beach homes and neighborhoods', href: '/communities/west-palm-beach' },
    { label: 'El Cid condo and neighborhood notes on CondoWPB', href: 'https://www.condowpb.com/neighborhoods/el-cid', note: 'Our sister site' },
  ],
  reading: [
    { label: 'Best neighborhoods in West Palm Beach', href: '/blog/best-neighborhoods-in-west-palm-beach-florida' },
    { label: 'Cost of living in West Palm Beach', href: '/blog/cost-of-living-in-west-palm-beach-florida' },
    { label: 'Pros and cons of living in West Palm Beach', href: '/blog/pros-and-cons-of-living-in-west-palm-beach-florida' },
  ],
  faqs: [
    { q: 'Is every house in El Cid historic?', a: 'No. The district has contributing buildings, noncontributing buildings and newer homes. The city’s records show which is which for a given address.' },
    { q: 'Do I need approval to renovate?', a: 'Exterior work generally needs a Certificate of Appropriateness. Interior work and paint color are not reviewed, though building permits still apply.' },
    { q: 'Can I replace the windows?', a: 'Often, with the right product. The city favors repairing original wood windows, and where replacement is justified it commonly approves impact-rated aluminum. Ask staff before ordering.' },
    { q: 'Are there waterfront homes with docks in El Cid?', a: 'No lot in the district reaches the water. Homes on Flagler Drive look across the road to the Intracoastal.' },
    { q: 'Is El Cid in a flood zone?', a: 'Parts of it are. Most parcels map outside the high-risk zone and some are in Zone AE, so check each address.' },
    { q: 'Which schools serve El Cid?', a: 'School assignment depends on the address and can change. Use the School District of Palm Beach County lookup, linked in the schools section of this page.' },
  ],
  sources: [
    { label: 'National Register of Historic Places nomination, El Cid Historic District', url: 'https://npgallery.nps.gov/pdfhost/docs/NRHP/Text/95001064.pdf' },
    { label: 'National Register nomination, Norton House', url: 'https://npgallery.nps.gov/NRHP/GetAsset/NRHP/90001106_text' },
    { label: 'Historical Society of Palm Beach County: the great architects', url: 'https://education.pbchistory.org/land-boom-bust/the-great-architects/' },
    { label: 'City of West Palm Beach Historic Preservation', url: 'https://www.wpb.org/Departments/Development-Services/Planning-Division/Historic-Preservation' },
    { label: 'City GIS: historic district boundaries', url: 'https://wpbgisportal.wpb.org/server/rest/services/Planning/HistoricDistrict/FeatureServer/0' },
    { label: 'City code, historic preservation', url: 'http://westpalmbeach.elaws.us/code/coor_ch94_artiii_sec94-49' },
    { label: 'FEMA National Flood Hazard Layer', url: 'https://hazards.fema.gov/arcgis/rest/services/public/NFHL/MapServer/28' },
    { label: 'Ann Norton Sculpture Gardens', url: 'https://ansg.org/visit/' },
    { label: 'USDA Forest Service: slash pine, including Dade County pine', url: 'https://research.fs.usda.gov/feis/species-reviews/pinell' },
  ],
  disclaimer:
    'Parcel counts, ages and flood mapping come from public records retrieved December 2026 and describe the district, not any one property. Verify designation, permitted work, flood zone, insurance and school assignment for the address you are considering.',
  map: {
    description: 'Map of the El Cid historic district boundary in West Palm Beach, with the Ann Norton Sculpture Gardens and Norton Museum of Art marked',
    caption: 'City of West Palm Beach local historic district boundary.',
    attribution: 'Boundary: City of West Palm Beach GIS',
    boundary: [EL_CID_BOUNDARY],
    points: [
      { label: 'Ann Norton Sculpture Gardens', detail: '253 Barcelona Road', position: [-80.0513, 26.69524], showLabel: true },
      { label: 'Norton Museum of Art', detail: '1450 S Dixie Highway', position: [-80.05387, 26.7008], showLabel: true },
    ],
  },
}
