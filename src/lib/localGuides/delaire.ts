// Delaire Country Club, City of Delray Beach. Facts checked 2026-12-12; the record
// of every source is docs/batch-3/delaire-research.md. No membership fee figure
// appears here or on the page (country club playbook). The club's own site is
// named as a source but never linked (lib/outbound.ts).
//
// LISTING SCOPE (verified 2026-12-12): the MLS files Delaire under the community
// "Delaire Country Club" (with typo variants such as "DELAIRE COUNTY CLUB") and,
// where the community field is blank, under the three recorded plat names. Every
// returned row, 3 active and 52 sold, fell inside the county outline of the
// three plats. A ZIP 33445 sweep found no other active home inside the outline.
// "Del Aire" text is not used: Pines of Delray has a Del Aire Ct, and Bocaire
// is the next community south.

import type { AbacoaScope, ScopeLocation } from '../abacoaScopes.ts'
import { guideSearchUrl } from './search.ts'
import type { LngLat, LocalGuide } from './types.ts'

const at = (key: 'community' | 'subdivision', name: string): ScopeLocation => ({ [key]: name, city: 'Delray Beach', state: 'FL' })

export const DELAIRE_LOCATIONS: ScopeLocation[] = [
  at('community', 'Delaire Country Club'),
  at('subdivision', 'Delaire Country Club'),
  at('subdivision', 'Del-Aire Golf Club'),
  at('subdivision', 'Del-Aire Golf Club First Add'),
  at('subdivision', 'Del-Aire Golf Club Second Add'),
  at('subdivision', 'Delaire Golf Club Second Add'),
]

/** Union of the three Del-Aire plats' parcels, simplified (Palm Beach County parcel layer, 2026-12-12). */
export const DELAIRE_BOUNDARY: LngLat[] = [
  [-80.121893, 26.43079], [-80.120668, 26.431001], [-80.120273, 26.431021], [-80.119104, 26.430858], [-80.118065, 26.430605],
  [-80.117719, 26.430581], [-80.11737, 26.430608], [-80.116889, 26.430738], [-80.116421, 26.430993], [-80.116066, 26.431318],
  [-80.115803, 26.431723], [-80.105598, 26.431853], [-80.10552, 26.428399], [-80.105485, 26.428305], [-80.105369, 26.428252],
  [-80.099592, 26.428305], [-80.099515, 26.424842], [-80.105441, 26.42483], [-80.121775, 26.424643], [-80.121838, 26.42792],
  [-80.12182, 26.428373], [-80.121849, 26.428462], [-80.121893, 26.43079],
]

export const DELAIRE_SCOPE: AbacoaScope = {
  slug: 'delaire-country-club',
  name: 'Delaire Country Club',
  kind: 'hub',
  status: 'verified',
  cities: ['DELRAY BEACH'],
  area: 'Delray Beach',
  locations: DELAIRE_LOCATIONS,
  within: DELAIRE_BOUNDARY,
  evidence: [
    '2026-12-12: 3 active and 52 sold rows returned; every one is inside the county outline of the three Del-Aire plats.',
    '2026-12-12: a ZIP 33445 active sweep (293 rows) found no other listing inside the outline.',
  ],
}

const CLUBHOUSE: LngLat = [-80.115204, 26.428445]

export const DELAIRE: LocalGuide = {
  slug: 'delaire-country-club',
  name: 'Delaire Country Club',
  club: true,
  citySlug: 'delray-beach',
  cityName: 'Delray Beach',
  locality: 'Delray Beach',
  postalCode: '33445',
  eyebrow: 'Country club community · City of Delray Beach',
  h1: 'Delaire Country Club Homes for Sale',
  intro:
    'Delaire is a private golf community in Delray Beach where single-family homes wrap around 27 holes, and the clubhouse, courts and pool are part of daily life. It has 326 homesites, with original homes and new custom ones side by side, on the east side of Military Trail. Every owner is required to belong to the club, so weigh the house and the membership together.',
  meta: {
    title: 'Delaire Country Club Homes for Sale | Delray Beach',
    description:
      'Delaire Country Club homes for sale in Delray Beach: live listings, recent sales, 27 holes, required membership, map and what to check before you buy.',
  },
  dateModified: '2026-12-17',
  reviewedLabel: 'December 2026',
  hero: {
    src: '/images/delaire-country-club/delaire-country-club-aerial.jpg',
    width: 2000,
    height: 1140,
    alt: 'Aerial view of Delaire Country Club in Delray Beach: the clubhouse and tennis courts at left of centre, fairways and lakes, and single-family homes along curving streets',
    caption: 'Delaire from above: the clubhouse and courts at left of centre, with homes along the fairways. Neighboring communities show at the top left.',
    credit: 'Aerial: Palm Beach County, 2023',
  },
  quickFacts: [
    { label: 'Homes', value: '326 single-family homesites, no condos' },
    { label: 'Golf', value: '27 holes: the Lakes, Woods and Hills nines' },
    { label: 'Membership', value: 'Required for every owner' },
    { label: 'Jurisdiction', value: 'City of Delray Beach, ZIP 33445' },
  ],
  listings: {
    scope: DELAIRE_SCOPE,
    noun: 'homes',
    areaNote:
      'These are listings the MLS files under Delaire Country Club or its plat names, located inside the community. Bocaire, the Polo Club and other "Del Aire" addresses are left out.',
    intro: 'Homes for sale in Delaire right now, newest first, at every price.',
  },
  sold: {
    id: 'delaire-country-club',
    name: 'Delaire Country Club',
    locations: DELAIRE_LOCATIONS,
    propertyTypes: [],
    within: DELAIRE_BOUNDARY,
    pages: 2,
    fullSearchUrl: guideSearchUrl('Delray Beach', DELAIRE_LOCATIONS, { sold: true }),
  },
  soldNoun: 'homes',
  soldNote: 'Original 1979 to 1984 homes and new custom rebuilds sell in very different ranges. Compare a home with others of the same age and renovation level first.',
  sections: [
    {
      id: 'homes',
      nav: 'Homes',
      eyebrow: 'What is here',
      title: 'Single-family homes, original and rebuilt',
      paragraphs: [
        'Every home here is a single-family house. There are no condos, villas or townhomes inside the gates.',
        'As you drive around, you will see two generations side by side. About 230 homes are originals from 1979 to 1984. Since 2000, owners and builders have replaced roughly one home in four with a new custom house, and rebuilding continues, with homes as new as 2025. The club runs a builder program for approved renovations and rebuilds.',
      ],
      points: [
        { title: 'Lot sizes', text: 'From about a fifth of an acre to nearly an acre, with the median lot about a third of an acre.' },
        { title: 'Home sizes', text: 'County building area runs from about 2,700 to over 14,000 square feet, with a median near 4,700. That figure can include more than living space, so compare it with the listing and a survey.' },
        { title: 'Golf frontage', text: 'Roughly four in five lots back onto the golf course. Lake, fairway and garden views differ sharply from street to street.' },
        { title: 'Streets', text: 'Live Oak Boulevard and White Cedar Lane have the most homes, with Cherry Laurel, Red Maple, River Birch, Silver Oak, Rose Apple, Tree Fern, Ironwood and Sweet Bay off them.' },
      ],
      panels: [
        {
          title: 'Homes by recorded plat',
          paragraphs: ['County records show 326 residential lots on three recorded plats: 323 with homes and 3 vacant. The club counts 325 residences; the small difference is vacant lots and how homes are counted. Source: Palm Beach County parcel and plat records, December 2026.'],
          points: [
            { title: 'Del-Aire Golf Club', text: 'Plat Book 35, page 1: 98 homes, 2 vacant lots.' },
            { title: 'Del-Aire Golf Club First Addition', text: 'Plat Book 37, page 163: 197 homes, 1 vacant lot.' },
            { title: 'Del-Aire Golf Club Second Addition', text: 'Plat Book 39, page 66: 28 homes, no vacant lots.' },
          ],
        },
      ],
      inquiry: { type: 'private-showing', label: 'Request a Private Showing' },
    },
    {
      id: 'golf',
      nav: 'Golf',
      eyebrow: 'The course',
      title: 'Twenty-seven holes in three nines',
      paragraphs: [
        'With 27 holes, you can mix up your round. The three nines are the Lakes, the Woods and the Hills. Joe Lee laid out the original course, and Kipp Schulties redesigned all 27 holes in 2016, with new greens, regrassed fairways and rough, rebuilt lake banks and a revised practice area.',
        'The club describes its golf as walk-on, without a tee-time system. Ask how that works in season before you count on it.',
      ],
      points: [
        { title: 'Practice', text: 'The practice facilities were part of the 2016 work. Ask the golf shop what they include today.' },
        { title: 'Programs', text: 'Leagues, lessons and tournaments run through the golf shop.' },
      ],
      panels: [
        {
          title: 'Course land records',
          paragraphs: ['The golf and club parcel covers about 208 acres and is owned by Delaire Golf Club, Inc., per the Property Appraiser. The county roll dates the original course to 1979.'],
        },
      ],
    },
    {
      id: 'membership',
      nav: 'Membership',
      eyebrow: 'Required with your home',
      title: 'How membership works at Delaire',
      paragraphs: [
        'This is the part to understand first. The club states that all property owners are required to take part in its Resident Opportunity membership, so buying a home here means joining the club. A limited non-resident option also exists.',
        'On family use, the club’s current wording is that families may use all facilities free of charge, subject to club rules. Older club materials described this as covering a member’s parents, children and grandchildren. Ask for the current rule in writing, because the club decides which relatives qualify and how guests work, and that can change.',
      ],
      points: [
        { title: 'Equity', text: 'Ask whether the resident membership is an equity membership today and what you receive for any capital contribution.' },
        { title: 'At closing', text: 'Ask whether the membership passes with the title or is issued new to the buyer, and what is due at closing.' },
        { title: 'Approval', text: 'Ask whether the club or association interviews or approves buyers, and how long it takes.' },
        { title: 'Dues and minimums', text: 'The club advertises no food and beverage minimum, no trail fees and a no-tipping policy. Ask for current dues and any approved assessment in writing.' },
        { title: 'Leasing', text: 'Ask for the leasing rules and how a tenant’s club use works before you buy to rent.' },
        { title: 'Documents', text: 'Declaration and amendments, club bylaws and membership rules, and the builder program agreement if you plan to rebuild.' },
      ],
      membershipCta: true,
      links: [{ label: 'Compare Palm Beach County country clubs', href: '/palm-beach-county-country-clubs' }],
    },
    {
      id: 'amenities',
      nav: 'Amenities',
      eyebrow: 'Club life',
      title: 'What the club includes',
      paragraphs: [
        'You can fill a day here without picking up a golf club: tennis in the morning, a fitness class or a swim, then dinner at the clubhouse.',
      ],
      points: [
        { title: 'Clubhouse', text: 'Rebuilt in 2011 and renovated again, reopening in December 2023 with a new entrance, main dining room, Grille and bar, card rooms and pro shops.' },
        { title: 'Dining', text: 'The Delaire Room, the Grille with patio and golf views, the Crown Room and the bar, plus delivery to residents through the club app.' },
        { title: 'Racquets', text: 'Eight Har-Tru tennis courts, two of them lighted, and a pickleball program. Ask how many pickleball courts are open.' },
        { title: 'Fitness', text: 'A fitness center with cardio and strength equipment, Pilates, classes, personal training and physical and occupational therapy.' },
        { title: 'Pool', text: 'A heated pool and a children’s play area with a splash feature.' },
        { title: 'Security', text: 'Round-the-clock on-site security and paramedic service, according to the club.' },
      ],
      note: 'Amenity details are the club’s own descriptions, December 2026.',
    },
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'Background',
      title: 'From the late 1970s to member ownership',
      paragraphs: [
        'The club describes this land as Florida woodland before construction. The golf course and first homes date from 1979, and most of the original houses were built by 1984.',
        'In the early 1980s the members bought the club from its original developers, according to a 2019 club profile, and they have owned it ever since. Rather than relocate, the club rebuilt where it was: a new fitness and tennis center, a new clubhouse, a redesign of all 27 holes and, most recently, a renovated clubhouse.',
      ],
      table: {
        label: 'Delaire timeline',
        head: ['Year', 'What happened'],
        rows: [
          ['1979', 'Golf course and first homes built'],
          ['Early 1980s', 'Members buy the club from the original developers'],
          ['2010', 'Fitness and tennis center opens'],
          ['2011', 'New clubhouse completed'],
          ['2016', 'Kipp Schulties redesign of all 27 holes'],
          ['2023', 'Renovated clubhouse reopens'],
        ],
      },
      panels: [
        {
          title: 'Records and timeline sources',
          paragraphs: [
            'Delaire was laid out on three recorded plats: Del-Aire Golf Club in Plat Book 35, then a First and a Second Addition.',
            '1979 is the year built on the county roll (Palm Beach County Property Appraiser); some sources give the opening as 1978. The member purchase comes from a 2019 club profile, and the 2010 to 2023 dates from club announcements.',
          ],
        },
      ],
    },
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'Community map',
      title: 'Where Delaire sits',
      paragraphs: [
        'Delaire is on the east side of Military Trail, north of Clint Moore Road and south of Linton Boulevard, with the entrance on Military Trail. It is inside the City of Delray Beach. The Polo Club across Military Trail and Bocaire just to the south are in unincorporated county, which is why nearby addresses are easy to confuse.',
      ],
      map: true,
    },
    {
      id: 'due-diligence',
      nav: 'Buying',
      eyebrow: 'Before you buy',
      title: 'What to check on the home itself',
      points: [
        { title: 'City, not county', text: 'The City of Delray Beach handles permits, zoning and code enforcement, and the tax bill includes City property taxes.' },
        { title: 'Original or rebuilt', text: 'For a 1980s home, get the ages of the roof, air conditioning, windows, electrical panel and plumbing. For a rebuild, get the permits and final inspections.' },
        { title: 'Flood zone', text: 'Every lot is mapped mainly in FEMA Zone X, minimal hazard; the higher-risk zone covers the golf course lakes. Your lender and insurer still decide address by address.' },
        { title: 'Insurance', text: 'Roof age and impact-rated windows and doors move the premium. Get a quote and a wind-mitigation report early.' },
        { title: 'The view', text: 'Stand in the back yard. A fairway, a lake and a tee box are three very different views.' },
        { title: 'Sun and shade', text: 'Which way the home faces decides how much sun your pool and patio get.' },
      ],
      panels: [
        { title: 'Zoning district', paragraphs: ['The City zones Delaire R-1-AA.'] },
      ],
      links: [
        { label: 'Check sun and shade for a Delaire address', href: '/sun-shade?address=Delaire+Country+Club%2C+Delray+Beach&lat=26.4284&lng=-80.1152' },
      ],
    },
    {
      id: 'compare',
      nav: 'Compare',
      eyebrow: 'Also consider',
      title: 'Delaire and nearby club communities',
      paragraphs: [
        'If you want a smaller, member-owned club with only single-family homes, Delaire is worth a look: 27 holes for about 325 households. Boca West and Broken Sound are far larger, with condominium villages and their own membership rules. Bocaire, next door to the south, and the Polo Club across Military Trail are close by, in unincorporated Palm Beach County.',
      ],
      links: [
        { label: 'Broken Sound homes for sale', href: '/communities/broken-sound' },
        { label: 'Boca West homes for sale', href: '/communities/boca-west' },
        { label: 'Palm Beach County country clubs compared', href: '/palm-beach-county-country-clubs' },
      ],
    },
  ],
  sell: {
    title: 'Selling in Delaire',
    paragraphs: ['Buyers compare your home with the rebuilds and the originals around it, then with the membership they must join. Make both easy to understand.'],
    points: [
      { title: 'Age and work done', text: 'Year built, what has been renovated, and the permits for it.' },
      { title: 'Lot and outlook', text: 'Lot size, golf or lake frontage, and lanai exposure, shown in photography.' },
      { title: 'Rebuild value', text: 'For an original home on a large lot, show what the lot supports. Builders are part of the buyer pool here.' },
      { title: 'Club facts', text: 'Have the current membership terms and any approved assessment ready.' },
      { title: 'Comparable sales', text: 'Automated estimates mix originals with rebuilds. Use sales of similar homes inside Delaire.' },
    ],
  },
  related: [
    { label: 'Delray Beach homes and neighborhoods', href: '/communities/delray-beach' },
    { label: 'Palm Beach County country clubs', href: '/palm-beach-county-country-clubs' },
    { label: 'Palm Beach County market report', href: '/palm-beach-county-market-report' },
  ],
  reading: [
    { label: 'Palm Beach County and Treasure Coast relocation guide', href: '/palm-beach-county-treasure-coast-relocation-guide' },
  ],
  faqs: [
    { q: 'Is Delaire Country Club in Boca Raton or Delray Beach?', a: 'Delray Beach. The whole community is inside the City of Delray Beach, with ZIP code 33445. The neighbors across Military Trail and to the south are in unincorporated Palm Beach County.' },
    { q: 'Is club membership required to buy a home in Delaire?', a: 'Yes. The club states that all property owners are required to take part in its resident membership.' },
    { q: 'Can my family use the club?', a: 'The club’s current policy lets members’ families use the facilities free of charge, subject to club rules. Ask the club which relatives qualify today.' },
    { q: 'Are there condos or villas in Delaire?', a: 'No. All 326 lots are single-family homesites.' },
    { q: 'How many golf holes does Delaire have?', a: 'Twenty-seven, played as three nines: the Lakes, the Woods and the Hills.' },
    { q: 'Is Delaire in a flood zone?', a: 'The homesites are mapped mainly in FEMA Zone X, minimal flood hazard; the higher-risk zone covers the golf course lakes. Check the address with your lender and insurer.' },
  ],
  sources: [
    { label: 'Delaire Country Club: membership information (club website)', url: 'https://delaire.org/membership-information' },
    { label: 'Delaire Country Club: golf and course tour (club website)', url: 'https://delaire.org/golf' },
    { label: 'Palm Beach County municipal boundaries (county open data)', url: 'https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/PBC_Municipal_Boundaries/FeatureServer/0' },
    { label: 'Palm Beach County parcel records (Property Appraiser)', url: 'https://pbcpao.gov/' },
    { label: 'Palm Beach County recorded plats (county open data)', url: 'https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/Plats/FeatureServer/0' },
    { label: 'FEMA National Flood Hazard Layer, panel 12099C0986G (effective December 20, 2024)', url: 'https://msc.fema.gov/portal/home' },
    { label: 'Delaire Country Club golf course renovation announcement, March 2016', url: 'https://www.prweb.com/releases/construction_begins_on_delaire_country_club_s_4_4_million_golf_course_renovation/prweb13293427.htm' },
    { label: 'Delaire Country Club clubhouse renovation announcement, December 2023', url: 'https://prnewswire.com/news-releases/delaire-country-club-unveils-15-million-clubhouse-renovation-in-grand-style-302022971.html' },
  ],
  disclaimer:
    'DO Homes Group is not Delaire Country Club and does not sell memberships. Counts come from Palm Beach County records and the club, retrieved December 2026. Membership terms, family and guest rules, fees and amenity details change; confirm everything with the club and the property owners’ association before you sign.',
  map: {
    description: 'Map of Delaire Country Club in Delray Beach with the community outline, the clubhouse and the Military Trail entrance',
    caption: 'The outline follows the county’s records for the community. The entrance position is approximate. Tap a point for its name.',
    attribution: 'Palm Beach County parcel and plat records',
    boundary: [DELAIRE_BOUNDARY],
    points: [
      { label: 'Clubhouse', detail: '4645 White Cedar Lane', position: CLUBHOUSE, showLabel: true },
      { label: 'Entrance', detail: 'Military Trail', position: [-80.121102, 26.42865], showLabel: true },
    ],
  },
}
