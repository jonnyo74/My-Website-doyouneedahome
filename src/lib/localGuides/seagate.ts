// Seagate, City of Delray Beach: the single-family neighborhood on the barrier
// island between the Intracoastal and A1A, south of Atlantic Avenue. Facts
// checked 2026-12-12; the record of every source is docs/batch-3/seagate-research.md.
//
// "Seagate" is also a hotel, a beach club, a golf club (the former Hamlet
// Country Club), a yacht-club townhouse plat and several condominiums in three
// towns. None of them is this neighborhood, and owning a home here gives no
// membership in any of the clubs. Never search the bare word "Seagate" as a
// community: it returns a Kings Point condominium in west Delray.
//
// LISTING SCOPE (verified 2026-12-12): the three recorded plats (Seagate Sec A,
// Seagate Sec B, Seagate Extension) and the two townhouse replats inside them,
// pinned to Delray Beach and kept to the City's "Seagate" neighborhood polygon.
// The polygon is widened about 30 m east over A1A because the MLS pins several
// S Ocean Blvd homes on the road. 6 active and 15 of 16 sold rows kept; the one
// dropped is the Kings Point condo. A ZIP 33483 sweep found no other active
// home inside the polygon.

import type { AbacoaScope, ScopeLocation } from '../abacoaScopes.ts'
import { guideSearchUrl } from './search.ts'
import type { LngLat, LocalGuide } from './types.ts'

const at = (name: string): ScopeLocation => ({ subdivision: name, city: 'Delray Beach', state: 'FL' })

export const SEAGATE_LOCATIONS: ScopeLocation[] = [
  'Seagate', 'Seagate Sec A', 'Seagate Sec B', 'Seagate Ext', 'Seagate Extension', 'Seagate Villas', 'Michaels Way',
].map(at)

/** City of Delray Beach "Seagate" neighborhood polygon (City GIS Neighborhoods layer), simplified to 56 vertices. */
export const SEAGATE_BOUNDARY: LngLat[] = [
  [-80.060846, 26.453423], [-80.061107, 26.453475], [-80.061745, 26.453464], [-80.0618, 26.453519], [-80.061801, 26.453732],
  [-80.063023, 26.453733], [-80.063025, 26.45351], [-80.063074, 26.453461], [-80.064285, 26.453453], [-80.064389, 26.45342],
  [-80.064473, 26.453328], [-80.064505, 26.45215], [-80.064479, 26.452051], [-80.064422, 26.451988], [-80.06432, 26.451945],
  [-80.063769, 26.451916], [-80.063648, 26.451825], [-80.063593, 26.451669], [-80.063592, 26.451092], [-80.063663, 26.450938],
  [-80.063846, 26.450844], [-80.064383, 26.450824], [-80.064472, 26.450765], [-80.064523, 26.450656], [-80.064554, 26.449344],
  [-80.064515, 26.449183], [-80.064366, 26.448953], [-80.064014, 26.448759], [-80.063887, 26.448623], [-80.063716, 26.448163],
  [-80.063651, 26.447714], [-80.063684, 26.447222], [-80.063845, 26.446699], [-80.063978, 26.446461], [-80.064223, 26.446322],
  [-80.064289, 26.446231], [-80.064309, 26.44549], [-80.06225, 26.445496], [-80.062249, 26.445221], [-80.064618, 26.445214],
  [-80.064627, 26.444801], [-80.061792, 26.44481], [-80.061785, 26.444878], [-80.062102, 26.444877], [-80.062104, 26.445221],
  [-80.061748, 26.445222], [-80.061308, 26.449378], [-80.061769, 26.449376], [-80.061729, 26.449748], [-80.061269, 26.449749],
  [-80.061134, 26.450957], [-80.060982, 26.451611], [-80.060684, 26.452364], [-80.060233, 26.453119], [-80.060317, 26.453121],
  [-80.060846, 26.453423],
]

/** The same outline with its A1A side moved about 30 m east, where the MLS pins S Ocean Blvd homes. Used only to filter rows. */
export const SEAGATE_WITHIN: LngLat[] = SEAGATE_BOUNDARY.map(([lng, lat]) => [lng > -80.0619 ? Math.round((lng + 0.0003) * 1e6) / 1e6 : lng, lat])

export const SEAGATE_SCOPE: AbacoaScope = {
  slug: 'seagate',
  name: 'Seagate',
  kind: 'hub',
  status: 'verified',
  cities: ['DELRAY BEACH'],
  area: 'Delray Beach',
  locations: SEAGATE_LOCATIONS,
  within: SEAGATE_WITHIN,
  evidence: [
    '2026-12-12: 6 active rows returned, all Seagate Sec B or Seagate Ext homes inside the City neighborhood polygon. A ZIP 33483 sweep (242 rows) found no other active home inside it.',
    '2026-12-12: 15 of 16 sold rows kept; the one dropped is a Kings Point condominium (620 Greensward Lane, ZIP 33445) that the MLS also files as "Seagate".',
    'Not included: the Seagate hotel and beach club, Seagate Manor, Seagate Towers, Seagate Residences, the Ledges, Seagate Yacht Club, The Hamlet and the Highland Beach and Gulf Stream Seagate condominiums.',
  ],
}

export const SEAGATE: LocalGuide = {
  slug: 'seagate',
  name: 'Seagate',
  citySlug: 'delray-beach',
  cityName: 'Delray Beach',
  locality: 'Delray Beach',
  postalCode: '33483',
  eyebrow: 'Beach neighborhood · City of Delray Beach',
  h1: 'Seagate Delray Beach Homes for Sale',
  intro:
    'Seagate is a beach neighborhood in Delray Beach, south of Atlantic Avenue, with the Intracoastal Waterway on one side and A1A on the other, a short walk from the ocean. It has 143 single-family homes, from 1950s houses to brand-new ones, and nearly a third of the lots are on the Intracoastal or a canal. There is no gate and no homeowners association, and it is not the Seagate hotel or its clubs.',
  meta: {
    title: 'Seagate Delray Beach Homes for Sale | Intracoastal Homes',
    description:
      'Seagate Delray Beach homes for sale: live listings, recent sales, waterfront lots, flood and seawall rules, history, map and how it differs from the Seagate clubs.',
  },
  dateModified: '2026-12-17',
  reviewedLabel: 'December 2026',
  hero: {
    src: '/images/seagate/seagate-aerial.jpg',
    width: 2000,
    height: 1140,
    alt: 'Aerial view of Seagate in Delray Beach: homes on tree-lined streets between the dark water of the Intracoastal Waterway on the left and A1A, with the beach and ocean on the right',
    caption: 'Seagate is the block of homes between the Intracoastal (left of centre) and A1A. The oceanfront lots east of A1A and the mainland across the water are not part of it.',
    credit: 'Aerial: Palm Beach County, 2023',
  },
  quickFacts: [
    { label: 'Homes', value: '143 single-family, 5 townhouses, 7 vacant lots' },
    { label: 'Waterfront', value: '47 lots on the Intracoastal or the canal' },
    { label: 'Built', value: '1950s originals to new homes since 2000' },
    { label: 'Association', value: 'No HOA; City beach design review applies' },
  ],
  listings: {
    scope: SEAGATE_SCOPE,
    noun: 'homes',
    areaNote:
      'These are Delray Beach listings filed under the Seagate plats and located inside the City’s Seagate neighborhood. Condominiums with Seagate in the name, the hotel and the clubs are left out.',
    intro: 'Homes for sale in Seagate right now, newest first, at every price.',
  },
  sold: {
    id: 'seagate',
    name: 'Seagate',
    locations: SEAGATE_LOCATIONS,
    propertyTypes: [],
    within: SEAGATE_WITHIN,
    pages: 2,
    fullSearchUrl: guideSearchUrl('Delray Beach', SEAGATE_LOCATIONS, { sold: true }),
  },
  soldNoun: 'homes',
  soldNote: 'Intracoastal-front, canal-front and inland lots sell in very different ranges, and so do 1950s homes and new construction. Compare like with like.',
  sections: [
    {
      id: 'which-seagate',
      nav: 'Which Seagate?',
      eyebrow: 'Get the name right',
      title: 'The neighborhood, not the hotel or the clubs',
      paragraphs: [
        'Search for “Seagate” in Delray Beach and you will find a hotel, a beach club, a golf club and several condominiums. This page is about something else: the neighborhood of single-family homes the City maps as Seagate.',
      ],
      table: {
        label: 'Places named Seagate',
        head: ['Name', 'What it is', 'Part of this neighborhood?'],
        rows: [
          ['Seagate Sec A, Sec B and Extension', 'The single-family streets between the Intracoastal and A1A', 'Yes'],
          ['The Seagate hotel, 1000 E Atlantic Ave', 'Hotel', 'No'],
          ['Seagate Beach Club, 401 S Ocean Blvd', 'Membership beach club, east of A1A', 'No'],
          ['Seagate golf club, 3600 Hamlet Dr', 'Membership golf club in west Delray, formerly The Hamlet Country Club', 'No'],
          ['Seagate Manor, Seagate Towers, Seagate Residences, the Ledges', 'Condominiums at the edges of the neighborhood', 'No'],
          ['Seagate Yacht Club', 'Townhouses and a marina on MacFarlane Drive', 'No'],
          ['Seagate of Highland, Seagate of Gulfstream', 'Condominiums in other towns', 'No'],
        ],
        note: 'Buying a home in Seagate does not include membership in the Seagate beach or golf clubs. Those clubs are owned and sold separately.',
      },
    },
    {
      id: 'homes',
      nav: 'Homes',
      eyebrow: 'What is here',
      title: 'Homes, lots and the water',
      paragraphs: [
        'Walk these streets and you will see old and new side by side. A 1950s house may sit next to a brand-new two-story home. 66 of the homes were built in 2000 or later, and nearly all are concrete block and stucco. A typical home has about 4,400 square feet of living area on about a third of an acre.',
        'Then there is the water. 47 lots touch it. Thirty-three face the Intracoastal or its coves, mostly along the west side of Seasage Drive, Melaleuca Road and Oleander Lane. Fourteen sit on one dead-end canal at the south end, between Poinsettia Road and Lewis Cove Road, which opens west onto the Intracoastal.',
        'The other 108 lots are inland, on streets such as Azalea, Bauhinia, Bucida, Tamarind, Seagate Drive and the east side of Seasage Drive.',
      ],
      points: [
        { title: 'No oceanfront', text: 'The S Ocean Boulevard homes in Seagate are on the west side of A1A. The oceanfront lots across the road are not part of the neighborhood.' },
        { title: 'What you can build', text: 'City zoning sets what a lot can hold, and it is not the same on every street. Check the City zoning map for the address.' },
        { title: 'Beach access', text: 'Anchor Park lies just north of the neighborhood and Atlantic Dunes Park just south, both City parks.' },
      ],
      panels: [
        {
          title: 'Parcel, plat and zoning details',
          paragraphs: [
            'County records show 155 parcels: 143 single-family homes, 7 vacant lots and 5 townhouses on the Seagate Villas and Michaels Way replats inside Section A.',
            'Zoning is mostly R-1-AAA, with R-1-AA along S Ocean Boulevard, Seagate Drive and Lewis Cove Road. Source: Palm Beach County parcel and plat records, December 2026.',
          ],
          points: [
            { title: 'Seagate Section A', text: 'Plat Book 20, page 48: 43 single-family homes, 2 vacant lots.' },
            { title: 'Seagate Section B', text: 'Plat Book 21, page 56: 22 single-family homes, 1 vacant lot.' },
            { title: 'Seagate Extension', text: 'Plat Book 24, page 67: 78 single-family homes, 4 vacant lots.' },
          ],
        },
      ],
      inquiry: { type: 'boat-fit', label: 'Find a Waterfront Home That Fits Your Boat' },
    },
    {
      id: 'boating',
      nav: 'Boating',
      eyebrow: 'On the water',
      title: 'Docks, bridges and the inlets',
      paragraphs: [
        'If you are bringing a boat, plan on drawbridges. Seagate sits on the Intracoastal between the Atlantic Avenue and Linton Boulevard bridges, and every route to the ocean passes through drawbridges.',
        'Head north to the Boynton (South Lake Worth) Inlet and you pass Atlantic Avenue, George Bush Boulevard, Woolbright Road and Ocean Avenue. Head south to the Boca Raton Inlet and you pass Linton, Spanish River and Palmetto Park. There is no fixed bridge on either route, but the bridges to the north are low, so most boats will need them opened.',
      ],
      points: [
        { title: 'Openings', text: 'Atlantic Avenue opens on the quarter and three-quarter hour. Linton, Spanish River and Palmetto Park open on the hour and half hour. Check the current schedule before you head out.' },
        { title: 'Clearances', text: 'Check the NOAA chart and Coast Pilot for each bridge against your boat’s air draft, its height above the water.' },
        { title: 'Depth', text: 'Do not assume a depth for the canal or any lot. Get a sounding at the dock at low tide.' },
        { title: 'Docks and lifts', text: 'Dock size, lifts and permits vary by lot. Ask for the permits and any survey of the dock.' },
        { title: 'Seawalls', text: 'Delray Beach sets minimum seawall heights for new and substantially repaired walls. Have the wall inspected and ask what work it would need.' },
        { title: 'Boynton Inlet', text: 'Inlet conditions change with weather and tide. Ask a local captain before you rely on either inlet.' },
      ],
      links: [
        { label: 'Bridge opening rules, 33 CFR 117.261', href: 'https://www.ecfr.gov/current/title-33/chapter-I/subchapter-J/part-117/subpart-B/section-117.261' },
      ],
    },
    {
      id: 'coastal',
      nav: 'Coastal checks',
      eyebrow: 'Before you buy',
      title: 'Flood, seawall and building rules',
      paragraphs: [
        'Living this close to the water is the draw, and it comes with homework. Do these checks early, before you write an offer.',
      ],
      points: [
        { title: 'Flood zone', text: 'Almost every lot is mainly in FEMA zone AE, a higher-risk flood zone. Get an elevation certificate and a flood quote before you make an offer.' },
        { title: 'Building and renovating', text: 'Substantial work on a home below the base flood elevation may require raising it to current standards. Ask the City what your plans would trigger.' },
        { title: 'Beach design review', text: 'The City’s Beach Property Owners Design Manual covers Seagate, so projects are reviewed before a building permit.' },
        { title: 'State coastal permit', text: 'The state’s Coastal Construction Control Line runs through the oceanfront lots east of A1A, not through Seagate, so that permit should not normally apply. Confirm it for your project.' },
        { title: 'Insurance', text: 'Roof age, windows and doors, and elevation all move wind and flood premiums. Get quotes early.' },
        { title: 'Sun and shade', text: 'On west-facing Intracoastal lots, the pool and dock take the afternoon sun.' },
      ],
      panels: [
        {
          title: 'Flood map and design review details',
          paragraphs: [
            '150 of the 155 parcels are mainly in FEMA zone AE, with base flood elevations of 7 or 8 feet; the rest are in shaded zone X. Every lot has some AE area.',
            'Design review is handled as Beach Overlay District review.',
          ],
        },
      ],
      links: [
        { label: 'Check sun and shade for a Seagate address', href: '/sun-shade?address=Seagate%2C+Delray+Beach&lat=26.4492&lng=-80.0628' },
        { label: 'City of Delray Beach: Beach Property Owners design manual', href: 'https://www.delraybeachfl.gov/government/city-departments/development-services/zoning-current-planning/beach-property-owners' },
      ],
    },
    {
      id: 'history',
      nav: 'History',
      eyebrow: 'Background',
      title: 'How Seagate grew',
      paragraphs: [
        'Seagate’s first big wave of building came in the 1950s and 1960s, mostly one-story concrete block houses, and 46 of today’s homes date from those years. Many of the streets are named for plants: Bucida, Bauhinia, Melaleuca, Tamarind, Azalea, Poinsettia, Oleander.',
        'Since 2000, owners have steadily replaced older homes, almost all with two-story ones, and new houses were still going up in 2025. That is why you see such a mix today. Seagate is not in any of Delray Beach’s historic districts; the Marina and Nassau Street districts are nearby, across the water and to the north.',
      ],
      table: {
        label: 'Seagate homes by decade built',
        head: ['Decade', 'Homes still standing'],
        rows: [
          ['1950s and earlier', '26'], ['1960s', '23'], ['1970s', '12'], ['1980s', '7'], ['1990s', '8'],
          ['2000s', '23'], ['2010s', '29'], ['2020s', '14'],
        ],
        note: 'County year-built records, December 2026. A year on the tax roll is not the full story of a house.',
      },
      panels: [
        {
          title: 'Plat records and how homes were counted',
          paragraphs: [
            'Seagate was laid out on three recorded plats: Section A in Plat Book 20, Section B in Plat Book 21 and the Extension in Plat Book 24. The decade table counts the 142 single-family homes with a year built on the Palm Beach County Property Appraiser’s roll.',
            'The Seagate hotel on Atlantic Avenue has its own history, separate from these plats.',
          ],
        },
      ],
    },
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'Neighborhood map',
      title: 'Where Seagate sits',
      paragraphs: [
        'Seagate runs from about Bucida and Casuarina Roads south to Lewis Cove Road, between the Intracoastal on the west and the west side of A1A on the east. Delray Beach Shores is to the south. The condominiums at the north end, including Seagate Manor, are separate.',
      ],
      map: true,
    },
  ],
  sell: {
    title: 'Selling in Seagate',
    paragraphs: ['Buyers sort Seagate homes first by water and then by age. Show both clearly.'],
    points: [
      { title: 'Water and dock', text: 'Intracoastal or canal frontage, dock and lift permits, and seawall condition and age.' },
      { title: 'Elevation', text: 'The elevation certificate and flood zone, ready to share.' },
      { title: 'Lot value', text: 'For an original home, show what the lot supports under City zoning and beach design review.' },
      { title: 'Renovation', text: 'Roof, openings, mechanicals and permits with dates.' },
      { title: 'Comparable sales', text: 'Compare Intracoastal-front with Intracoastal-front and inland with inland. Automated estimates mix them.' },
    ],
  },
  related: [
    { label: 'Delray Beach homes and neighborhoods', href: '/communities/delray-beach' },
    { label: 'Communities with kayak launches', href: '/communities-with-kayak-launches' },
    { label: 'Palm Beach County market report', href: '/palm-beach-county-market-report' },
  ],
  reading: [
    { label: 'Palm Beach County and Treasure Coast relocation guide', href: '/palm-beach-county-treasure-coast-relocation-guide' },
  ],
  faqs: [
    { q: 'Does buying a home in Seagate include the Seagate Beach Club?', a: 'No. The Seagate beach and golf clubs are separate membership clubs. Owning a home in the neighborhood does not include them.' },
    { q: 'Is Seagate gated or does it have an HOA?', a: 'No. Seagate has no gate and no mandatory homeowners association; ask for the seller’s disclosure to confirm for a given house. City beach design review applies to building projects.' },
    { q: 'Are Seagate homes on the ocean?', a: 'No. Seagate is west of A1A. Some homes face the Intracoastal or a canal; the oceanfront lots across A1A are not part of it.' },
    { q: 'How many Seagate homes are on the water?', a: 'Forty-seven of 155 lots: 33 on the Intracoastal or its coves and 14 on the canal at the south end.' },
    { q: 'Is Seagate in a flood zone?', a: 'Yes. Almost every lot is mainly in FEMA zone AE. Get an elevation certificate and a flood insurance quote.' },
    { q: 'Is Seagate a historic district?', a: 'No. It is not in any designated Delray Beach historic district.' },
  ],
  sources: [
    { label: 'City of Delray Beach GIS: Neighborhoods and Historic Districts layers', url: 'https://www.delraybeachfl.gov/' },
    { label: 'City of Delray Beach: Beach Property Owners design manual (Ordinance 08-19)', url: 'https://www.delraybeachfl.gov/government/city-departments/development-services/zoning-current-planning/beach-property-owners' },
    { label: 'Palm Beach County recorded plats (county open data)', url: 'https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/Plats/FeatureServer/0' },
    { label: 'Palm Beach County parcel records (Property Appraiser)', url: 'https://pbcpao.gov/' },
    { label: 'FEMA National Flood Hazard Layer, panel 12099C0983G (effective December 20, 2024)', url: 'https://msc.fema.gov/portal/home' },
    { label: 'Florida DEP Coastal Construction Control Line, Palm Beach County', url: 'https://ca.dep.state.fl.us/arcgis/rest/services/OpenData/COASTAL_ENV_PERM/MapServer/2' },
    { label: 'Drawbridge operating rules, 33 CFR 117.261', url: 'https://www.ecfr.gov/current/title-33/chapter-I/subchapter-J/part-117/subpart-B/section-117.261' },
    { label: 'The Coastal Star: Hamlet Country Club approves sale to Seagate (May 2012)', url: 'https://thecoastalstar.com/profiles/blogs/delray-beach-hamlet-country-club-approves-deal-to-sell-to-seagate' },
  ],
  disclaimer:
    'DO Homes Group is not affiliated with the Seagate hotel or its clubs. Counts come from Palm Beach County and City of Delray Beach records, retrieved December 2026. Waterfront status is measured from map data and is approximate; confirm frontage, dock rights, depth and flood elevation for any address with a survey and the City.',
  map: {
    description: 'Map of the Seagate neighborhood in Delray Beach between the Intracoastal Waterway and A1A',
    caption: 'Outline from the City of Delray Beach neighborhood map. Tap a point for its name.',
    attribution: 'City of Delray Beach and Palm Beach County GIS',
    boundary: [SEAGATE_BOUNDARY],
    points: [
      { label: 'South canal', detail: '14 canal-front lots', position: [-80.0634, 26.44535], showLabel: true },
    ],
  },
}
