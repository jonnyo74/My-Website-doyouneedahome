// Sandalwood Estates, City of Palm Beach Gardens. Facts checked 2026-12-15 against
// Palm Beach County's recorded plat (Plat Book 32, Page 167; SUBID 5243420718), the
// county parcel layer (364 townhouse parcels, 2 common-area parcels, every unit built
// 1977), the county's 2026 aerial, FEMA's National Flood Hazard Layer (panel
// 12099C0379G, effective 2024-12-20), the county road centerlines, the recorded
// Declaration of Protective Covenants and its December 2019 amendment (Official
// Records Book 31134, Page 279), the association's rules and 2026/2027 budget, and the
// MLS feed (43 closed sales, 2024-02-06 to 2026-12-11).
//
// The MLS files the community as "Sandalwood Estates" (community and subdivision) in
// Palm Beach Gardens. Both names returned only numbered-court addresses inside the
// plat line (1 active and 43 sold on 2026-12-15), and the plat line is kept as a
// filter so a stray row cannot show.
//
// Left out on purpose: school names and assignments (site rule), listing agents'
// private remarks, owner names and per-parcel sale or tax records.

import type { AbacoaScope, ScopeLocation } from '../abacoaScopes.ts'
import { SANDALWOOD_ESTATES_BOUNDARY } from './sandalwoodEstatesGeometry.ts'
import { guideSearchUrl } from './search.ts'
import type { LocalGuide } from './types.ts'

export const SANDALWOOD_ESTATES_LOCATIONS: ScopeLocation[] = [
  { community: 'Sandalwood Estates', city: 'Palm Beach Gardens', state: 'FL' },
  { subdivision: 'Sandalwood Estates', city: 'Palm Beach Gardens', state: 'FL' },
]

export const SANDALWOOD_ESTATES_SCOPE: AbacoaScope = {
  slug: 'sandalwood-estates',
  name: 'Sandalwood Estates',
  kind: 'hub',
  status: 'verified',
  cities: ['PALM BEACH GARDENS'],
  area: 'Palm Beach Gardens',
  locations: SANDALWOOD_ESTATES_LOCATIONS,
  within: SANDALWOOD_ESTATES_BOUNDARY,
  evidence: ['2026-12-15: 1 active and 43 sold rows, all on numbered courts and inside the plat line.'],
}

const COURTS: [string, string, string][] = [
  ['1st Court', '26', '101 to 126'],
  ['2nd Court', '26', '201 to 226'],
  ['3rd Court', '24', '301 to 324'],
  ['4th Court', '24', '401 to 424'],
  ['5th Court', '24', '501 to 524'],
  ['6th Court', '26', '601 to 626'],
  ['7th Court', '30', '701 to 730'],
  ['8th Court', '24', '801 to 824'],
  ['9th Court', '24', '901 to 924'],
  ['10th Court', '24', '1001 to 1024'],
  ['11th Court', '25', '1101 to 1125'],
  ['12th Court', '16', '1201 to 1220'],
  ['13th Court', '19', '1301 to 1319'],
  ['14th Court', '26', '1401 to 1426'],
  ['15th Court', '26', '1501 to 1526'],
]

export const SANDALWOOD_ESTATES: LocalGuide = {
  slug: 'sandalwood-estates',
  name: 'Sandalwood Estates',
  citySlug: 'palm-beach-gardens',
  cityName: 'Palm Beach Gardens',
  locality: 'Palm Beach Gardens',
  postalCode: '33410',
  eyebrow: 'Palm Beach Gardens townhomes',
  h1: 'Sandalwood Estates Townhomes for Sale in Palm Beach Gardens',
  intro:
    'Sandalwood Estates is 364 two-story townhomes on numbered courts off Burns Road, in the City of Palm Beach Gardens. All were built in 1977. Recent sales have been one floor plan, with two bedrooms and two and a half baths, so shopping here is refreshingly simple.',
  meta: {
    title: 'Sandalwood Estates Palm Beach Gardens Townhomes | Guide',
    description:
      'Sandalwood Estates townhomes for sale in Palm Beach Gardens: 364 units built in 1977, one floor plan, what sold since 2024, how the HOA and roofs work, and flood zones.',
  },
  dateModified: '2026-12-17',
  reviewedLabel: 'December 2026',
  hero: {
    src: '/images/listings/603-6th-court/01-courtyard-1.jpg',
    width: 2048,
    height: 1731,
    alt: 'Back of a Sandalwood Estates townhome: brown mansard-style shingle roof, two upstairs balconies, sliding doors and a fenced patio with a dining table',
    caption: 'A Sandalwood Estates townhome, 603 6th Court: mansard roof, upstairs balconies and a private fenced patio.',
    credit: 'Photo: Magicbox',
    position: 'center 40%',
  },
  quickFacts: [
    { label: 'Townhomes', value: '364, on 15 numbered courts' },
    { label: 'Built', value: '1977' },
    { label: 'Recent sales', value: '2 bed, 2.5 bath, 1,236 sq ft' },
    { label: 'Municipality', value: 'City of Palm Beach Gardens' },
  ],
  listings: {
    scope: SANDALWOOD_ESTATES_SCOPE,
    noun: 'townhomes',
    areaNote:
      'These are MLS listings inside Sandalwood Estates in Palm Beach Gardens. A new listing can take a little while to reach this feed.',
    intro: 'Townhomes currently listed in Sandalwood Estates. With 364 units there may be only a few for sale at a time, or none.',
  },
  searches: [
    { label: 'All Sandalwood Estates townhomes for sale', href: guideSearchUrl('Palm Beach Gardens', SANDALWOOD_ESTATES_LOCATIONS) },
  ],
  sold: {
    id: 'sandalwood-estates',
    name: 'Sandalwood Estates',
    locations: SANDALWOOD_ESTATES_LOCATIONS,
    propertyTypes: [],
    within: SANDALWOOD_ESTATES_BOUNDARY,
    fullSearchUrl: guideSearchUrl('Palm Beach Gardens', SANDALWOOD_ESTATES_LOCATIONS, { sold: true }),
  },
  soldNoun: 'townhomes',
  soldNote:
    'With one floor plan, the sales line up closely. Differences come from condition, updates, the roof and air-conditioning, and how the unit sits within its building.',
  sections: [
    {
      id: 'homes',
      nav: 'The homes',
      eyebrow: 'The townhomes',
      title: '364 townhomes on 15 courts',
      paragraphs: [
        'Picture small clusters of two-story townhomes, four to a building, set around parking courts. Homes have their own fenced outdoor space, and the townhome pictured here has upstairs balconies too.',
        'Every one of the 43 sales the MLS shows since February 2024 was the same plan: two bedrooms, two and a half baths and 1,236 square feet over two floors. Confirm the plan for any home you like, but you will mostly be comparing condition and updates, not size.',
        'Finding an address is easy. The courts run from 1st through 15th, and the first digits of the house number tell you which one: 603 is on 6th Court, 1417 is on 14th.',
      ],
      photos: [
        {
          src: '/images/sandalwood-estates/sandalwood-estates-aerial.jpg',
          width: 2000,
          height: 1140,
          alt: 'Aerial photograph of Sandalwood Estates in Palm Beach Gardens: clusters of four-unit townhome buildings around parking courts, with Burns Road across the top and a hospital campus to the left',
          caption: 'Sandalwood Estates from above: the four-unit buildings at the center, Burns Road across the top and the Palm Beach Gardens Medical Center campus at the left.',
          credit: 'Aerial: Palm Beach County, 2026',
        },
        {
          src: '/images/listings/603-6th-court/02-exterior-front.jpg',
          width: 2048,
          height: 1731,
          alt: 'Front of a Sandalwood Estates townhome: brown mansard-style shingle roof, two upstairs balconies and a wood privacy fence with a gate to the entry patio',
          caption: 'The street side of 603 6th Court: mansard roof, upstairs balconies and a fenced entry patio.',
          credit: 'Photo: Magicbox',
        },
      ],
      table: {
        label: 'Sandalwood Estates in county records',
        head: ['Court', 'Townhomes', 'House numbers'],
        rows: COURTS.map((c) => [...c]),
        note: 'Palm Beach County Property Appraiser parcel data and recorded plat, December 2026.',
      },
      panels: [
        {
          title: 'Plat and county records',
          paragraphs: ['County records show 364 townhouse parcels on one recorded plat, Sandalwood Estates (Plat Book 32, Page 167), on about 46 acres inside the City of Palm Beach Gardens. Every one was built in 1977. The recorded covenants describe each building as four townhouse units that may share walls and roofs, which would make 91 buildings. House numbers run from 101 to 1526.'],
        },
      ],
    },
    {
      id: 'ownership',
      nav: 'How ownership works',
      eyebrow: 'Read before you offer',
      title: 'What you look after, and what the association does',
      paragraphs: [
        'You own your townhome and the small lot under it. The Sandalwood Estates Homeowners Association owns the parking areas and open land, which is roughly two-thirds of the whole community.',
        'As the owner, you keep up the exterior walls and the courtyard fence, and you need the association’s written permission to change the exterior color. The roof is different. Since a 2019 change to the covenants, the association handles roof, mansard (the sloped upper wall) and air-conditioning-enclosure work, including replacement. It is done a whole building at a time, and owners share the cost equally.',
        'Insurance is split too. You insure your own unit, and the association can ask for proof. It insures the common property and, under the covenants, acts for owners in settling a damage claim.',
      ],
      points: [
        { title: 'Roof history', text: 'Ask how old the roof on your building is, whether there has been a replacement or special assessment, and what is saved for the next one.' },
        { title: 'Your own policy', text: 'Get a quote before you commit. For a 1977 building, insurers commonly ask for a four-point inspection and a wind mitigation report.' },
        { title: 'The documents', text: 'Read the declaration with the 2019 amendment, the rules, the current budget and recent financial statements.' },
        { title: 'Shared walls', text: 'Find out which neighbors share your walls and roof, since roof work and some repairs happen building by building.' },
      ],
      panels: [
        {
          title: 'Covenant and parcel records',
          paragraphs: [
            'Each owner holds fee simple title to a townhouse unit on its own parcel of about 1,350 square feet. The county parcel map shows two common-area parcels of about 7.8 and 23.5 acres.',
            'The December 2019 amendment, recorded January 6, 2020 (Official Records Book 31134, Page 279), took the roof out of the owner’s duties and made routine roof, mansard and air-conditioning-enclosure work, including repair and replacement, the association’s job, with the expense shared equally by the owners.',
          ],
        },
      ],
      links: [
        { label: 'Palm Beach County home insurance rates', href: '/blog/palm-beach-county-home-insurance-rates-2026' },
      ],
    },
    {
      id: 'prices',
      nav: 'What has sold',
      eyebrow: 'The numbers',
      title: 'Sales since 2024',
      paragraphs: [
        'From February 6, 2024 to December 11, 2026, the MLS shows 43 sales here, from $260,000 to $389,000. Since every one was the same 1,236-square-foot plan, price per square foot is a fair way to compare. The typical (median) time from listing to closing was 58 days.',
      ],
      table: {
        label: 'Closed sales by year, MLS feed',
        head: ['Year', 'Sales', 'Low', 'Median', 'High', 'Median per sq ft'],
        rows: [
          ['2024', '17', '$260,000', '$347,000', '$365,000', '$281'],
          ['2025', '12', '$309,000', '$340,000', '$355,000', '$275'],
          ['2026 (to Dec 11)', '14', '$299,000', '$333,250', '$389,000', '$270'],
        ],
        note: 'Closed sales from the MLS feed, retrieved December 2026. The sold-homes list above updates on its own.',
      },
    },
    {
      id: 'map',
      nav: 'Map',
      eyebrow: 'The plat',
      title: 'Where Sandalwood Estates sits',
      paragraphs: [
        'Burns Road runs along the north edge and Alternate A1A is about half a mile west. The Palm Beach Gardens Medical Center campus sits at the northwest corner, and the community court and playground are near the middle. The outline on the map is the recorded plat.',
      ],
      map: true,
    },
    {
      id: 'community',
      nav: 'Rules and costs',
      eyebrow: 'Living here',
      title: 'The association, its rules and the monthly cost',
      paragraphs: [
        'Every owner pays a monthly association assessment, so ask for the current amount and the budget. The association’s 2026 financials also show special assessments collected across the community. Ask in writing what they covered and whether anything is still owed on the home you are buying.',
        'Buying needs the association’s approval. Each adult applies and gets a background check, and the review can take up to 30 days, so build that into your closing date.',
        'Have pets? You may have up to two cats or dogs, each no more than 40 pounds, and dogs are not walked on the community grass beyond the courtyards. Boats, RVs and trailers are not allowed, and children under 12 need an adult with them on the playground equipment.',
      ],
      points: [
        { title: 'Current rules', text: 'Rules and the assessment can change. Ask for the current rules, budget and any pending changes before you make an offer.' },
        { title: 'Renting it out', text: 'Leases must run at least 365 days, one a year, with no short-term rentals. Check that against your plans before you buy.' },
      ],
    },
    {
      id: 'flood',
      nav: 'Flood',
      eyebrow: 'Insurance and risk',
      title: 'Flood zone',
      paragraphs: [
        'Good news here: FEMA puts almost all of Sandalwood Estates in Zone X, an area of minimal flood hazard. A small part is in the shaded X zone, which is a moderate risk. Lenders are not required to make you carry flood insurance in Zone X.',
        'A zone is not a promise about any one home. Ask about past flood claims and price flood coverage along with your other policies.',
      ],
      panels: [{ title: 'FEMA map details', paragraphs: ['Panel 12099C0379G, effective December 20, 2024. The shaded X zone marks a 0.2 percent annual chance of flooding.'] }],
      links: [
        { label: 'FEMA flood map for an address', href: 'https://msc.fema.gov/portal/search' },
      ],
    },
    {
      id: 'around',
      nav: 'Getting around',
      eyebrow: 'The area',
      title: 'Close to the roads you use every day',
      paragraphs: [
        'This is a handy spot. From the middle of the community, Burns Road is about two-tenths of a mile, Alternate A1A about half a mile, Interstate 95 about a mile, PGA Boulevard about 1.2 miles, Northlake Boulevard about 1.4 miles and Military Trail about 1.5 miles. The Palm Beach Gardens Medical Center is next door, about a third of a mile away.',
        'Those are straight-line distances, so drive your own routes at the hour you would use them. You are inside the City of Palm Beach Gardens, which runs its own parks, recreation and police.',
      ],
      links: [
        { label: 'City of Palm Beach Gardens', href: 'https://www.pbgfl.gov/' },
        { label: 'What it is like living in Palm Beach Gardens', href: '/blog/what-its-really-like-living-in-palm-beach-gardens-florida' },
      ],
    },
  ],
  sell: {
    title: 'Selling a Sandalwood Estates townhome',
    paragraphs: [
      'When the homes share a floor plan, buyers notice condition, updates and paperwork. Association approval can take up to 30 days, so we like to have the documents ready early.',
    ],
    points: [
      { title: 'Association documents', text: 'Declaration and the 2019 amendment, rules, budget, financials and the current assessment, ready for the buyer and the approval application.' },
      { title: 'Roof and systems', text: 'The roof’s age and any assessment for it, plus the age of the air conditioning and water heater, with dates and permits.' },
      { title: 'Updates', text: 'Kitchen, baths, floors, windows and doors, and the courtyard, with dates.' },
      { title: 'Comparable sales', text: 'Recent sales of the same plan, adjusted for condition and updates.' },
    ],
  },
  related: [
    { label: 'Palm Beach Gardens homes and condos', href: '/communities/palm-beach-gardens' },
    { label: 'PGA National', href: '/communities/pga-national', note: 'Golf community with condos and townhomes in Palm Beach Gardens' },
    { label: 'Abacoa', href: '/communities/abacoa', note: 'Planned community in Jupiter with townhomes and condos' },
  ],
  reading: [
    { label: 'Best neighborhoods in Palm Beach Gardens', href: '/blog/best-neighborhoods-in-palm-beach-gardens-florida' },
    { label: 'Cost of living in Palm Beach Gardens', href: '/blog/cost-of-living-in-palm-beach-gardens-florida' },
    { label: 'Pros and cons of living in Palm Beach Gardens', href: '/blog/pros-and-cons-of-living-in-palm-beach-gardens-florida' },
  ],
  faqs: [
    { q: 'How many townhomes are in Sandalwood Estates?', a: 'County records show 364 townhomes, all built in 1977, plus two common areas owned by the association.' },
    { q: 'Are the townhomes all the same size?', a: 'Every one of the 43 MLS sales since February 2024 was the same plan: two bedrooms, two and a half baths and 1,236 square feet over two floors. Confirm the plan for a specific unit.' },
    { q: 'What do Sandalwood Estates townhomes sell for?', a: 'The MLS feed shows 43 sales from $260,000 to $389,000 between February 2024 and December 2026. The middle price was $347,000 in 2024, $340,000 in 2025 and $333,250 in 2026 through December 11.' },
    { q: 'What does the HOA cover?', a: 'The association owns and maintains the common property, and under a 2019 amendment it handles roof, mansard and air-conditioning-enclosure maintenance and replacement across each building, with the cost shared equally by the owners. Owners keep up the exterior walls and courtyard fence and insure their own unit. Ask for the current documents and budget.' },
    { q: 'How much are the HOA fees?', a: 'There is a monthly assessment set in the association’s budget. Ask for the current amount, what any special assessment covered and whether anything is still owed.' },
    { q: 'Can I rent my unit?', a: 'The association’s rules require a 365-day minimum lease, allow one lease a year and do not allow short-term rentals. Sales and leases need the association’s approval.' },
    { q: 'Are pets allowed?', a: 'Up to two cats or dogs per unit, each no more than 40 pounds, under the association’s rules. Check the current rules before you buy.' },
    { q: 'Is Sandalwood Estates in a flood zone?', a: 'FEMA maps almost the whole community in Zone X, minimal flood hazard, with a small part in the shaded X zone. Ask the seller for any claims history and price flood coverage with your other policies.' },
  ],
  sources: [
    { label: 'Palm Beach County recorded plats: Sandalwood Estates, Plat Book 32, Page 167', url: 'https://services1.arcgis.com/ZWOoUZbtaYePLlPw/ArcGIS/rest/services/Plats/FeatureServer/0' },
    { label: 'Palm Beach County parcels and property details', url: 'https://services1.arcgis.com/ZWOoUZbtaYePLlPw/ArcGIS/rest/services/Parcels_and_Property_Details_WebMercator/FeatureServer/0' },
    { label: 'Palm Beach County Property Appraiser', url: 'https://pbcpao.gov/' },
    { label: 'Palm Beach County Clerk official records (covenants, Official Records Book 2689, Page 988; amendment, Book 31134, Page 279)', url: 'https://erec.mypalmbeachclerk.com/' },
    { label: 'Palm Beach County aerial photography, 2026', url: 'https://gis.pbcgov.org/image/rest/services/Aerialphotgraphy_2026_WebMercator/ImageServer' },
    { label: 'Palm Beach County road centerlines', url: 'https://gis.pbcgov.org/arcgis/rest/services/ENG/CENTERLINE/MapServer/0' },
    { label: 'FEMA National Flood Hazard Layer', url: 'https://hazards.fema.gov/arcgis/rest/services/public/NFHL/MapServer' },
    { label: 'City of Palm Beach Gardens', url: 'https://www.pbgfl.gov/' },
  ],
  disclaimer:
    'Counts, years and flood zones are from public records retrieved December 2026. Sale figures are from the MLS feed and cover closed sales through December 11, 2026. Distances are straight line, and the court, playground and hospital positions on the map are approximate. Association rules, assessments and approval requirements are set by the association and its recorded documents; review the current documents for the unit you are considering.',
  map: {
    description: 'Map of the Sandalwood Estates plat boundary in Palm Beach Gardens, with the hospital campus and the community court and playground',
    caption: 'The outline is the recorded Sandalwood Estates plat. Marker positions are approximate.',
    attribution: 'Boundary: Palm Beach County recorded plats',
    boundary: [SANDALWOOD_ESTATES_BOUNDARY],
    points: [
      { label: 'Palm Beach Gardens Medical Center', detail: '3360 Burns Road', position: [-80.086185, 26.829152], showLabel: true },
      { label: 'Court and playground', detail: 'Near the middle of the plat', position: [-80.082376, 26.828446], showLabel: true },
    ],
  },
}
