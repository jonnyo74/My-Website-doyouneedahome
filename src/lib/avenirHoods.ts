// Editorial content for the eight Avenir neighborhood pages (Phase 2).
//
// Facts that belong to the registry (builder, lot counts, fees, gating, age,
// prices) are NOT repeated here: the page reads them from lib/avenirNeighborhoods
// so a correction there reaches the hub, the comparison table, the map and these
// pages at once. This file holds only the narrative, the plan names, the FAQs and
// the open questions.
//
// RULES (from the Phase 2 brief)
//  * Nothing is invented. Anything a source could not confirm is in `unverified`.
//  * No photograph of another community stands in for this one. `photos` is empty
//    until John supplies real ones; the page shows a plain branded header and
//    says nothing about a photo.
//  * Builder incentives are never promised. Membership in Panther National is
//    never implied.
//  * Dates on every fee or price line come from the registry (`as`).
//  * `similar` points only to neighborhoods whose registry `page` is set.

export interface HoodPhoto { src: string; alt: string; credit: string }
export interface HoodSource { label: string; used: string; url?: string }

export interface HoodContent {
  /** Registry key. */
  key: string
  /** Route slug under /communities/. Must equal the registry's plannedSlug. */
  slug: string
  /** Name used in running copy where it differs from the registry name. */
  metaTitle: string
  metaDescription: string
  h1: string
  eyebrow: string
  lede: string
  about: string[]
  plans: { heading: string; intro: string; items: { name: string; detail?: string }[] } | null
  salesOffice?: string
  amenities: { name: string; text: string; status: 'Open' | 'Under construction' | 'Confirm' }[]
  newConstruction: string[]
  costNote?: string
  sellerNote: string
  faqs: { q: string; a: string }[]
  similar: { key: string; why: string }[]
  unverified: string[]
  sources: HoodSource[]
  /** Real photographs only. Empty means the page ships with the branded header. */
  photos: HoodPhoto[]
  /** Hub-style self-grade, reported to John; never shown on the page. */
  grade: string
}

const U = {
  cddBudget: 'https://avenircdd.org/wp-content/uploads/2026/10/AVR-Final-Budget-2026-2027.pdf',
  glApex: 'https://www.glhomes.com/apex-at-avenir',
  glClubhouse: 'https://www.glhomes.com/apex-at-avenir/lifestyle/updates/2026/08/clubhouse-now-open/',
  espritClubhouse: 'https://www.accessnewswire.com/newsroom/en/real-estate/kolter-homes-breaks-ground-on-resident-exclusive-clubhouse-at-esprit-at-avenir-1145473',
  tollRegency: 'https://www.tollbrothers.com/luxury-homes-for-sale/florida/regency-at-avenir',
  divostaOrchid: 'https://www.divosta.com/orchidisles',
  avenirOrchid: 'https://avenirpbg.com/builders/gl-homes-orchid-isles/',
  avenirBuilders: 'https://avenirpbg.com/builders/',
  realDeal: 'https://therealdeal.com/miami/2026/04/10/gl-homes-pulte-buy-avenir-sites-in-palm-beach-gardens/',
  glOrchid: 'https://www.prweb.com/releases/gl-homes-unveils-sneak-preview-of-orchid-isles-estate-home-exterior-designs-in-palm-beach-gardens-302950970.html',
  divostaAvondale: 'https://www.divosta.com/homes/florida/palm-beach/palm-beach-gardens/avondale-at-avenir-210634/stellar-695014/1136610',
  cityUnderConstruction: 'https://www.pbgfl.gov/650/Projects-Under-Construction',
  schools: 'https://www.palmbeachschools.org',
} as const

const COUNTY: HoodSource = { label: 'Palm Beach County parcel records, read December 10, 2026', used: 'Platted lot counts, lots with a home on the county roll, lot sizes and streets' }
const CDD: HoodSource = { label: 'Avenir CDD final budget, FY 2026/2027', used: 'Every CDD assessment on this page', url: U.cddBudget }
const MLS: HoodSource = { label: 'MLS data through the Ylopo feed behind search.doyouneedahome.com, December 10, 2026', used: 'Active and closed counts and medians; assigned to the neighborhood by street using county records' }
const SCHOOL_GAP = 'Zoned schools for any address. Builder pages name schools, but assignment follows the address and could not be checked against the district. Use the district’s assignment tool.'
const HOA_GAP = 'Association dues from the association’s own budget. The figure shown is from listings and brokers.'
const MLS_GAP = 'The live MLS filter for this neighborhood has not been run against the provider from our build environment; the names it uses come from the verified Avenir list and are checked by the page on every load (see the listings section).'

export const HOODS: HoodContent[] = [
  // ─────────────────────────────────────────────────────────── Apex
  {
    key: 'apex',
    slug: 'apex-avenir',
    metaTitle: 'Apex at Avenir Homes for Sale | Palm Beach Gardens',
    metaDescription: 'Apex at Avenir in Palm Beach Gardens: GL Homes plans, 50 and 62 ft lots, CDD and HOA costs, clubhouse status, live MLS homes and recent sales.',
    h1: 'Apex at Avenir Homes for Sale in Palm Beach Gardens',
    eyebrow: 'Avenir · Pod 15 · GL Homes',
    lede: 'Apex is Avenir’s largest platted neighborhood: 562 lots on 50 and 62 foot homesites, sold by GL Homes and resold by owners. Its CDD assessment is among the lowest in Avenir because it pays no community clubhouse charge.',
    about: [
      'The county records 562 platted lots under Avenir Pod 15, and the CDD’s FY 2026/27 budget counts 562 units there (356 on 50 foot lots and 206 on 62 foot lots). About 306 lots carry a home on the county roll as of December 10, 2026, so some of the neighborhood is still being built.',
      'GL Homes describes Apex as a master-planned community for all ages. We found no age restriction, though one listing site shows conflicting labels, so confirm it with the builder if it matters to you.',
      'Buyers here choose between a new GL Homes plan and a resale. The two compete on the same streets, so compare an owner’s asking price with the builder’s current price for a similar plan and lot, and read the closing-cost and option sections of the contract as carefully as the price.',
    ],
    plans: {
      heading: 'Homes and floor plans',
      intro: 'GL Homes and the listing sites that carry its feed name these plans. The 14-plan count and the size range come from NewHomeSource; confirm which plans are open on which lots with the builder.',
      items: [
        { name: 'Dorado' }, { name: 'Calypso' }, { name: 'Capella' }, { name: 'Lynx' }, { name: 'Adonis' },
        { name: 'Meridian' }, { name: 'Zenith' }, { name: 'Olympus' }, { name: 'Celestia' },
      ],
    },
    salesOffice: 'GL Homes sales office: 12874 Soaring View (listing-site address; confirm before you visit).',
    amenities: [
      { name: 'Apex neighborhood clubhouse', text: 'A neighborhood clubhouse with a pool, tennis, pickleball, basketball, fitness and card rooms, and a guarded gate, per NewHomeSource’s listing of the GL Homes feed. A 28,000 sq ft figure comes from a secondary listing site.', status: 'Confirm' },
      { name: 'Great Egret Clubhouse (west side)', text: 'GL Homes reported a west-side clubhouse open on August 13, 2026 on its Apex news page. We could not confirm who may use it, the cost, or whether it is the same facility as the county’s Avenir West Clubhouse parcel.', status: 'Confirm' },
    ],
    newConstruction: [
      'Ask GL Homes for the all-in price of the specific lot and plan: lot premium, structural options and closing costs are extra to a “from” price.',
      'Apex pays no CDD clubhouse assessment, so its CDD total is $3,311.69 on a 50 foot lot and $3,405.69 on a 62 foot lot. That is before any early-payment discount.',
      'Many builders ask on the first visit whether you have an agent. Register with us before you walk into the sales office so that your representation is on record.',
      'We cannot promise any builder price, credit or incentive. They come from the builder and change.',
    ],
    costNote: 'The FY 2026/27 budget has no clubhouse line for Apex. The Avenir Clubhouse assessment (about $2,173 a year) applies to the earlier Phase 1 and 2 neighborhoods, not to Apex.',
    sellerNote: 'An Apex resale competes with GL Homes’ own inventory on the same streets. Pricing it well means knowing the neighborhood’s recent closings, the builder’s current offers and what buyers here pay for a similar plan, lot and finish.',
    faqs: [
      { q: 'Who builds Apex at Avenir?', a: 'GL Homes sells Apex at Avenir on its own site. Resales are sold by owners.' },
      { q: 'Is Apex age-restricted?', a: 'GL Homes calls it a community for all ages and we found no age restriction. One listing site shows conflicting labels, so ask the builder to confirm it in writing.' },
      { q: 'What are the CDD fees in Apex?', a: 'On the Avenir CDD’s FY 2026/2027 final budget, the gross annual total is $3,311.69 on a 50 foot lot and $3,405.69 on a 62 foot lot. That includes $1,422.69 of operations and maintenance and the 2021 bond debt service, before the early-payment discount. Apex pays no clubhouse assessment.' },
      { q: 'What is the HOA fee in Apex?', a: 'One closed sale reported $284 a month in October 2025. That figure is from a broker, not an association statement, so ask for the current budget before you contract.' },
      { q: 'Does Apex have its own clubhouse?', a: 'Listing sites that carry the GL Homes feed describe a neighborhood clubhouse. We have not confirmed its opening status or hours with the association.' },
      { q: 'Is a Panther National membership included with an Apex home?', a: 'No. Panther National is a separate private club inside Avenir with its own membership terms. Owning in Apex does not include it.' },
    ],
    similar: [
      { key: 'avondale', why: 'DiVosta’s traditional single-family neighborhood, with a higher CDD total and a different builder.' },
      { key: 'lambiance', why: 'Kolter Homes on 55 and 65 foot lots; also carries no clubhouse assessment.' },
      { key: 'coral-isles', why: 'A step up to estate homes on larger lots, from Kenco Communities.' },
      { key: 'regency', why: 'The same low CDD total, but 55+ and Toll Brothers.' },
    ],
    unverified: [
      'The builder as a City-sourced fact. GL Homes is named by its own website and by listing sites, not by a City document we read.',
      'Whether Apex is age-restricted. We treat it as unrestricted.',
      'The neighborhood clubhouse’s size, opening date and rules, and the cost of the west-side Great Egret Clubhouse.',
      'Current plan availability and prices. GL Homes changes them.',
      HOA_GAP, SCHOOL_GAP, MLS_GAP,
    ],
    sources: [
      { label: 'GL Homes: Apex at Avenir', used: 'Builder, “all ages” description and clubhouse news', url: U.glApex },
      { label: 'GL Homes: clubhouse now open (August 2026)', used: 'West-side clubhouse reported open', url: U.glClubhouse },
      { label: 'NewHomeSource listing for Apex at Avenir, December 10, 2026', used: 'From price, plan names, size range and amenity list (secondary)' },
      CDD, COUNTY, MLS,
    ],
    photos: [],
    grade: 'B',
  },

  // ─────────────────────────────────────────────────────── Coral Isles
  {
    key: 'coral-isles',
    slug: 'coral-isles-avenir',
    metaTitle: 'Coral Isles at Avenir Homes for Sale | Palm Beach Gardens',
    metaDescription: 'Coral Isles at Avenir in Palm Beach Gardens: Kenco estate homes, lake lots, CDD and HOA costs, live MLS homes for sale and recent closings.',
    h1: 'Coral Isles at Avenir Homes for Sale in Palm Beach Gardens',
    eyebrow: 'Avenir · Pod 4 · Kenco Communities',
    lede: 'Coral Isles is one of Avenir’s earlier estate neighborhoods: about 107 homes on larger, lake-oriented lots, built by Kenco Communities. Closings in the MLS over the past year ran from about $1.6 million to $3.7 million.',
    about: [
      'The county records 108 platted lots under Avenir Site Plan 1 Pod 4, with a median lot of about 0.27 acre, larger than most of Avenir. 89 carry a home on the county roll as of December 10, 2026.',
      'The City names Kenco Communities as the developer. Reporting on the Orchid Isles land sales names Kenco as the seller there too (The Real Deal, April 2026), so a Kenco name on a listing does not by itself tell you which neighborhood it is.',
      'Because the homes sit on lake and preserve lots of different quality, price depends heavily on the specific lot and view. Compare a house by its position, not just its plan.',
    ],
    plans: {
      heading: 'Homes and floor plans',
      intro: 'NewHomeSource lists six plans from 3,247 to 7,858 sq ft; another page describes the collection as over 3,000 to over 5,500 sq ft. Sizes below are from NewHomeSource plan pages. Confirm sizes and availability with Kenco.',
      items: [
        { name: 'Antigua', detail: '3,247 sq ft, one story' },
        { name: 'Barbados V', detail: '3,786 sq ft' },
        { name: 'Cozumel', detail: '3,920 sq ft' },
        { name: 'Cozumel Grande', detail: '5,815 sq ft, two stories' },
        { name: 'Dominica' },
        { name: 'Dominica Grande', detail: '7,858 sq ft, two stories' },
      ],
    },
    salesOffice: 'Sales office: 9357 Coral Isles Circle (listing-site address; confirm before you visit).',
    amenities: [
      { name: 'Avenir Clubhouse (CDD)', text: 'Coral Isles pays the CDD’s Avenir Clubhouse assessment, so its owners can use the district clubhouse: six clay and two hard tennis courts and six pickleball courts.', status: 'Open' },
      { name: 'Neighborhood amenities', text: 'We could not verify a Coral Isles–only amenity from the City, the CDD or the builder.', status: 'Confirm' },
    ],
    newConstruction: [
      'Most Coral Isles homes are finished. The MLS flags some active listings as new construction, so ask whether a given listing is new or a resale.',
      'Ask Kenco and the association for the current budget, the assessment on the specific lot and any special assessment.',
      'The CDD total here includes the Avenir Clubhouse assessment, which Apex and Regency do not carry. Compare totals, not just the HOA figure.',
      'We cannot promise any builder price, credit or incentive.',
    ],
    costNote: 'FY 2026/27 CDD total for Parcel A-4: $5,767.43 per home (107 units), including $1,431.20 for clubhouse operations and $742.00 of clubhouse bond debt.',
    sellerNote: 'Estate pricing here turns on lot, lake position and finish. A sound price needs the neighborhood’s closed sales by street, not the average.',
    faqs: [
      { q: 'Who built Coral Isles?', a: 'The City of Palm Beach Gardens names Kenco Communities as the developer. Listing sites describe Kenco as the builder of the estate collection.' },
      { q: 'How many homes are in Coral Isles?', a: 'The CDD budget counts 107 units. The county has 108 platted lots, 89 of them with a home on the county roll on December 10, 2026.' },
      { q: 'What are the CDD fees in Coral Isles?', a: 'The FY 2026/2027 final budget shows $5,767.43 per home for Parcel A-4, before the early-payment discount. That includes the clubhouse assessment.' },
      { q: 'What is the HOA fee in Coral Isles?', a: 'We could not find a reliable current figure. Ask the association for its budget.' },
      { q: 'Is Coral Isles gated?', a: 'Kenco’s description on listing sites calls it a private gated enclave. We did not find it in a City or association document, so confirm the gate and its hours before you rely on it.' },
    ],
    similar: [
      { key: 'orchid-isles', why: 'The newest estate neighborhood, with two builders and homes from about $1.9 million.' },
      { key: 'solana-bay', why: 'Lakefront homes on smaller lots, from Akel Homes.' },
      { key: 'apex', why: 'Newer GL Homes neighborhood with a lower CDD total.' },
      { key: 'panther-national', why: 'The golf-club estate community; membership is separate and required.' },
    ],
    unverified: [
      'Whether Coral Isles is gated, and its neighborhood amenities.',
      'The top of the size range: NewHomeSource says 7,858 sq ft, another page says over 5,500.',
      'Why DiVosta’s Orchid Isles page uses plan names (Antigua, Cozumel, Barbados) that also appear at Coral Isles under Kenco.',
      'The association’s dues and any pending special assessment.',
      SCHOOL_GAP, MLS_GAP,
    ],
    sources: [
      { label: 'City of Palm Beach Gardens: Projects Under Construction', used: 'Developer name', url: U.cityUnderConstruction },
      { label: 'NewHomeSource listings for Coral Isles at Avenir, December 10, 2026', used: 'Plan names, sizes, sales office and starting price (secondary)' },
      CDD, COUNTY, MLS,
    ],
    photos: [],
    grade: 'B-',
  },

  // ───────────────────────────────────────────────────────── Avondale
  {
    key: 'avondale',
    slug: 'avondale-avenir',
    metaTitle: 'Avondale at Avenir Homes for Sale | Palm Beach Gardens',
    metaDescription: 'Avondale at Avenir in Palm Beach Gardens: DiVosta single-family homes, 390 lots, CDD and HOA costs, live MLS homes for sale and recent closings.',
    h1: 'Avondale at Avenir Homes for Sale in Palm Beach Gardens',
    eyebrow: 'Avenir · Pods 6, 7 and 8 · DiVosta Homes',
    lede: 'Avondale is a 390-lot neighborhood of single-family homes by DiVosta Homes (Pulte), and it has the most closings of any non-age-restricted neighborhood in Avenir’s MLS data, which makes it the best resale comparison set against new construction.',
    about: [
      'The county records 390 platted lots across Avenir Site Plan 3, Pods 6, 7 and 8, with a median lot of about 0.17 acre. 264 carry a home on the county roll as of December 10, 2026.',
      'DiVosta is a PulteGroup brand. The City documents name Pulte Home Company; the sales center markets DiVosta Homes.',
      'In the MLS data checked December 10, 2026, Avondale has the lowest median closing price of Avenir’s non-age-restricted neighborhoods and more closings than any of them, so it is where a buyer comparing a new DiVosta home with a recent resale will find the most evidence.',
    ],
    plans: {
      heading: 'Homes and floor plans',
      intro: 'The plan names are from DiVosta’s listings on listing sites. The size range (2,019 to 3,427 sq ft, 11 plans, one and two story) is from a business-press report. Confirm which plans are open on which lots.',
      items: [
        { name: 'Mainstay' }, { name: 'Renown' }, { name: 'Reverence' }, { name: 'Prestige' },
        { name: 'Riverwalk' }, { name: 'Fifth Avenue' }, { name: 'Stellar' },
      ],
    },
    salesOffice: 'DiVosta sales center: 10932 Stellar Circle (listing-site address; confirm before you visit).',
    amenities: [
      { name: 'Avenir Clubhouse (CDD)', text: 'Avondale pays the CDD’s Avenir Clubhouse assessment, so its owners can use the district clubhouse and its courts.', status: 'Open' },
      { name: 'Neighborhood amenities', text: 'We could not verify an Avondale–only amenity from the City, the CDD or the builder.', status: 'Confirm' },
    ],
    newConstruction: [
      'DiVosta’s site carries a banner reading “No More CDD Debt at Avondale!” that says the builder has paid off the annual CDD debt of about $3,064 to $3,296 for buyers of a new home. The page gives no end date and no terms. Those two figures equal the budget’s bond debt lines plus the clubhouse bond line (for example $2,322.00 + $742.00), so the banner appears to cover bond debt only. Operations and maintenance ($1,422.69) and clubhouse operations ($1,431.20) are separate. Ask DiVosta in writing what is paid, for which homes, and whether it applies to a resale buyer. We do not assume it does.',
      'Ask for the all-in price of the specific lot and plan, and compare it with recent closings on the same street.',
      'Register your agent before your first visit to the sales center.',
      'We cannot promise any builder price, credit or incentive.',
    ],
    costNote: 'FY 2026/27 CDD totals: Parcel A-6 (245 units) $5,917.89; Parcels A-7 (47 units) and A-8 (98 units) $6,149.89, before the early-payment discount. The figures include the bond debt service the DiVosta banner refers to.',
    sellerNote: 'An Avondale resale competes with DiVosta’s own homes. Buyers will compare your price with the builder’s, including any CDD payoff the builder advertises, so we review the builder’s current offers before we price your home.',
    faqs: [
      { q: 'Who builds Avondale?', a: 'DiVosta Homes, which is part of PulteGroup. The City’s documents name Pulte Home Company.' },
      { q: 'How many homes are in Avondale?', a: 'The county records 390 platted lots; 264 carry a home on the county roll as of December 10, 2026.' },
      { q: 'What are the CDD fees in Avondale?', a: 'The FY 2026/2027 final budget shows $5,917.89 on Parcel A-6 and $6,149.89 on Parcels A-7 and A-8, before the early-payment discount. DiVosta says it has paid off the annual CDD debt for buyers of a new home; that is the builder’s statement, with no end date on its page, and we have not confirmed it with the district.' },
      { q: 'Does the builder’s “No More CDD Debt” offer apply to resales?', a: 'We do not know. The banner is addressed to buyers of a new home. Ask the CDD and DiVosta in writing what is paid off for the address you are considering.' },
      { q: 'What is the HOA fee in Avondale?', a: 'Listings report about $335 a month in 2026. That is not an association statement; ask for the current budget.' },
      { q: 'Is Avondale gated?', a: 'A business-press report on DiVosta’s plans calls it gated. We did not confirm it in a City or association document.' },
    ],
    similar: [
      { key: 'solana-bay', why: 'Lakefront homes by Akel on similar lot sizes, with a comparable CDD total.' },
      { key: 'apex', why: 'GL Homes, lower CDD total and no clubhouse assessment.' },
      { key: 'lambiance', why: 'Kolter Homes with the lowest CDD totals among the single-family neighborhoods.' },
      { key: 'coral-isles', why: 'Estate homes on larger lots, from Kenco.' },
    ],
    unverified: [
      'The terms, scope and end date of DiVosta’s CDD debt payoff, and whether it applies to resales.',
      'Whether Avondale is gated.',
      'The unit count for new homes still to be built; 390 is the platted lot count.',
      HOA_GAP, SCHOOL_GAP, MLS_GAP,
    ],
    sources: [
      { label: 'DiVosta: Avondale at Avenir home page (banner)', used: 'The “No More CDD Debt” statement and its range', url: U.divostaAvondale },
      { label: 'Livabl, NewHomeSource and business-press reports, December 10, 2026', used: 'Plan names, size range, price range (secondary)' },
      CDD, COUNTY, MLS,
    ],
    photos: [],
    grade: 'B',
  },

  // ───────────────────────────────────────────── Regency at Avenir
  {
    key: 'regency',
    slug: 'regency-avenir',
    metaTitle: 'Regency at Avenir 55+ Homes for Sale | Palm Beach Gardens',
    metaDescription: 'Regency at Avenir in Palm Beach Gardens: Toll Brothers 55+ homes, 469 lots, amenity center, CDD and HOA costs, live MLS homes and recent sales.',
    h1: 'Regency at Avenir 55+ Homes for Sale in Palm Beach Gardens',
    eyebrow: 'Avenir · Pod 5 · Toll Brothers · 55+',
    lede: 'Regency at Avenir is a guard-gated 55+ community of 469 single-family homes by Toll Brothers, with its own amenity center. It has the lowest CDD total in Avenir and the deepest resale market of any Avenir neighborhood.',
    about: [
      'The county records 469 platted lots under Avenir Site Plan 2 Pod 5, with a median lot of about 0.18 acre. 370 carry a home on the county roll as of December 10, 2026. The CDD’s budget shows 267 homes on 50 foot lots and 202 on 60 foot lots, though the budget does not label which count is which.',
      'Regency is age-restricted (55+), which also changes who can live in a home if you buy it. Read the rules for occupants and guests before you offer.',
      'Toll Brothers builds two collections: Palms and Tradewinds. The community has its own amenity center for residents, described below.',
    ],
    plans: {
      heading: 'Homes and collections',
      intro: 'Toll Brothers’ own page lists two collections. Confirm availability and prices with Toll.',
      items: [
        { name: 'Palms Collection', detail: '1,883 to 2,421 sq ft' },
        { name: 'Tradewinds Collection', detail: '2,538 to 2,973 sq ft' },
      ],
    },
    salesOffice: 'Toll Brothers sales office: 9878 Regency Way (listing-site address; confirm before you visit).',
    amenities: [
      { name: 'Regency amenity center', text: 'Toll Brothers describes a resort-style amenity center for Regency residents with a pool, fitness, tennis, pickleball, bocce, a ballroom and a café. Some listing sites call it “The Pearl.” It is resident-exclusive.', status: 'Open' },
    ],
    newConstruction: [
      'Because Regency pays no clubhouse assessment, its CDD total is $3,310.99 on a 50 foot lot and $3,405.40 on a 60 foot lot, the lowest in Avenir. Dues to the association are separate and cover the amenity center.',
      'Ask Toll for the all-in price of a specific lot and collection, and for the association’s current budget.',
      'The MLS shows both builder inventory and resales here. Compare a Toll price with recent closings on the same collection.',
      'We cannot promise any builder price, credit or incentive.',
    ],
    costNote: 'The budget’s note says Parcel A-5 is not assessed for the clubhouse. The association’s dues cover the Regency amenity center and are not in the CDD figure.',
    sellerNote: 'Regency has the most resales of any Avenir neighborhood, so a seller competes with many similar homes. Pricing well means knowing closings by collection and by lot, and how Toll’s own inventory is priced.',
    faqs: [
      { q: 'Is Regency at Avenir 55+?', a: 'Yes. Toll Brothers markets it as an age-restricted (55+) community. The MLS’s senior-community flag returns Regency and Esprit.' },
      { q: 'Who builds Regency?', a: 'Toll Brothers.' },
      { q: 'What are the CDD fees in Regency?', a: 'The FY 2026/2027 final budget shows $3,310.99 on 50 foot lots and $3,405.40 on 60 foot lots, before the early-payment discount. Regency is not assessed for the clubhouse.' },
      { q: 'What is the HOA fee in Regency?', a: 'Listings report about $424 a month as of October 2026. That is not an association statement; ask for the current budget.' },
      { q: 'Is Regency gated?', a: 'Toll Brothers describes it as guard gated.' },
      { q: 'Is a Panther National membership included with a Regency home?', a: 'No. Panther National is a separate private club with its own membership terms.' },
    ],
    similar: [
      { key: 'esprit', why: 'The other age-restricted neighborhood, from Kolter Homes, with a clubhouse under construction.' },
      { key: 'lambiance', why: 'Kolter single-family homes without an age restriction and with a similarly low CDD total.' },
      { key: 'apex', why: 'GL Homes, no age restriction and the same low CDD total on a 50 foot lot.' },
      { key: 'avondale', why: 'DiVosta homes with a higher CDD total and no age restriction.' },
    ],
    unverified: [
      'Which of the budget’s two Regency unit counts (267 and 202) is the 50 foot lot count.',
      'The association’s dues from its own statement, and what they include.',
      SCHOOL_GAP, MLS_GAP,
    ],
    sources: [
      { label: 'Toll Brothers: Regency at Avenir', used: 'Builder, collections, sizes, prices, amenity center and gate', url: U.tollRegency },
      CDD, COUNTY, MLS,
    ],
    photos: [],
    grade: 'B+',
  },

  // ─────────────────────────────────────────────────────────── Esprit
  {
    key: 'esprit',
    slug: 'esprit-avenir',
    metaTitle: 'Esprit at Avenir 55+ Homes for Sale | Palm Beach Gardens',
    metaDescription: 'Esprit at Avenir in Palm Beach Gardens: Kolter Homes 55+ gated community, clubhouse under construction, CDD and HOA costs, live MLS homes for sale.',
    h1: 'Esprit at Avenir 55+ Homes for Sale in Palm Beach Gardens',
    eyebrow: 'Avenir · Pod 16 · Kolter Homes · 55+',
    lede: 'Esprit is a gated 55+ community by Kolter Homes with 491 platted lots, most still being built. Its resident-exclusive clubhouse broke ground on March 13, 2026, so it is not open yet.',
    about: [
      'The county records 491 platted lots under Avenir Pod 16, and only 7 carry a home on the county roll as of December 10, 2026, so almost everything here is new or under construction. The CDD’s budget counts 470 units. One listing site gives 144 homes; that figure does not match either record, and we use the county’s.',
      'The City names Kolter Homes as the developer, and Kolter markets it as a gated active adult community. Its grand opening was announced on November 12, 2025.',
      'Because the amenity center is still being built, ask what the association dues are now and what they become once it opens.',
    ],
    plans: {
      heading: 'Homes and floor plans',
      intro: 'Kolter’s feed to listing sites gives two to four bedrooms and 1,968 to 3,274 sq ft. Kolter’s July 31, 2026 release names two newer plans, Gina and Noelle. Ask Kolter for the full current plan list.',
      items: [{ name: 'Gina', detail: 'Added July 2026' }, { name: 'Noelle', detail: 'Added July 2026' }],
    },
    salesOffice: 'Kolter sales office: 14044 Dauphine Court (listing-site address; confirm before you visit).',
    amenities: [
      { name: 'Esprit clubhouse', text: 'Kolter Homes broke ground on a resident-exclusive clubhouse on March 13, 2026. It is under construction, and we found no confirmed opening date.', status: 'Under construction' },
    ],
    newConstruction: [
      'Esprit’s CDD totals are higher than Apex, Regency or L’Ambiance: $4,879.69 on 50 foot lots, $5,571.69 on 60 foot lots and $6,608.69 on 75 foot lots, because of its 2023 bond debt.',
      'Ask Kolter what the association dues are today, what they will be once the clubhouse opens, and what happens if opening is delayed.',
      'Ask for a written completion estimate for your lot and the terms if the home is late.',
      'We cannot promise any builder price, credit or incentive.',
    ],
    costNote: 'FY 2026/27 CDD: Parcel A-16: 184 units on 50 foot lots, 284 on 60 foot lots and 2 on 75 foot lots. The CDD does not assess it for the community clubhouse.',
    sellerNote: 'Only a handful of Esprit homes have changed hands, so there is little resale evidence. A seller here competes directly with Kolter’s current inventory.',
    faqs: [
      { q: 'Is Esprit at Avenir 55+?', a: 'Yes. Kolter markets it as a gated active adult community, and the City’s project record describes it as age-restricted.' },
      { q: 'Is the Esprit clubhouse open?', a: 'No. Kolter broke ground on a resident-exclusive clubhouse on March 13, 2026. We found no confirmed opening date.' },
      { q: 'How many homes are in Esprit?', a: 'The county records 491 platted lots and the CDD budget counts 470 units. One listing site says 144, which does not match either record.' },
      { q: 'What are the CDD fees in Esprit?', a: 'The FY 2026/2027 final budget shows $4,879.69 on 50 foot lots, $5,571.69 on 60 foot lots and $6,608.69 on 75 foot lots, before the early-payment discount.' },
      { q: 'What is the HOA fee in Esprit?', a: 'Two 2026 listings report about $515 a month. That is not an association statement, and it may change when the clubhouse opens.' },
    ],
    similar: [
      { key: 'regency', why: 'The other 55+ neighborhood, with its own amenity center already open.' },
      { key: 'lambiance', why: 'Kolter single-family homes without an age restriction.' },
      { key: 'apex', why: 'GL Homes, no age restriction and a lower CDD total.' },
      { key: 'avondale', why: 'DiVosta homes without an age restriction.' },
    ],
    unverified: [
      'The clubhouse’s opening date and what dues become when it opens.',
      'The home count: county 491, CDD 470, one listing site 144.',
      'The full plan list: only the two plans announced in July 2026 were confirmed.',
      HOA_GAP, SCHOOL_GAP, MLS_GAP,
    ],
    sources: [
      { label: 'Kolter Homes: Esprit clubhouse groundbreaking (March 13, 2026)', used: 'Clubhouse status', url: U.espritClubhouse },
      { label: 'NewHomeSource and 55places listings, December 10, 2026', used: 'From price, size range and bedrooms (secondary)' },
      CDD, COUNTY, MLS,
    ],
    photos: [],
    grade: 'B-',
  },

  // ─────────────────────────────────────────────────────── L’Ambiance
  {
    key: 'lambiance',
    slug: 'lambiance-avenir',
    metaTitle: 'L’Ambiance at Avenir Homes for Sale | Palm Beach Gardens',
    metaDescription: 'L’Ambiance at Avenir in Palm Beach Gardens: Kolter Homes, 144 lots, low CDD, Great Egret Clubhouse access, live MLS homes for sale and recent closings.',
    h1: 'L’Ambiance at Avenir Homes for Sale in Palm Beach Gardens',
    eyebrow: 'Avenir · Pod 20 · Kolter Homes',
    lede: 'L’Ambiance is a gated Kolter Homes neighborhood of 144 lots on 55 and 65 foot homesites. Its CDD total is among the lowest in Avenir, and the MLS spells its name several ways, which is why a simple search misses homes.',
    about: [
      'The county records 144 platted lots under Avenir Pod 20, with a median lot of about 0.19 acre. 70 carry a home on the county roll as of December 10, 2026. The CDD budget counts 75 homes on 55 foot lots and 69 on 65 foot lots.',
      'Kolter reported in January 2026 that the community was more than halfway sold. That statement is dated, so ask Kolter what is available today.',
      'Kolter says residents use Avenir’s Great Egret Clubhouse (September 2026). We could not confirm who may use it or what it costs.',
    ],
    plans: {
      heading: 'Homes and floor plans',
      intro: 'A listing site shows six plans from 1,968 to 3,274 sq ft. Kolter added Gloria and Nina on July 31, 2026, which makes eight, and its September 2026 release says two to six bedrooms. Confirm which plans are open on which lots.',
      items: [
        { name: 'Julia' }, { name: 'Lila' }, { name: 'Madison' }, { name: 'Paige' },
        { name: 'Sydney' }, { name: 'Riley' }, { name: 'Gloria' }, { name: 'Nina' },
      ],
    },
    salesOffice: 'Kolter sales office: 13608 Le Christine Drive (listing-site address; confirm before you visit).',
    amenities: [
      { name: 'Great Egret Clubhouse (west side)', text: 'Kolter says L’Ambiance residents use it. Membership terms, cost and operator could not be verified, and we could not confirm that it is the facility GL Homes reported open on August 13, 2026.', status: 'Confirm' },
    ],
    newConstruction: [
      'L’Ambiance pays no clubhouse assessment, so its CDD total is $3,357.69 on a 55 foot lot and $3,452.69 on a 65 foot lot, among the lowest in Avenir.',
      'Ask Kolter what residents pay to use the Great Egret Clubhouse and whether it is guaranteed in writing.',
      'Search the MLS under every spelling (Lambiance, L’Ambiance, LAmbiance); our listings section already does.',
      'We cannot promise any builder price, credit or incentive.',
    ],
    costNote: 'FY 2026/27 CDD for Parcel A-20 (the budget prints it “L’Amiance”): 75 units on 55 foot lots, 69 on 65 foot lots. No clubhouse assessment.',
    sellerNote: 'An L’Ambiance resale competes with Kolter homes still on offer. Buyers will compare your price with the builder’s, so we review Kolter’s current pricing and the neighborhood’s closings before we price your home.',
    faqs: [
      { q: 'Who builds L’Ambiance?', a: 'Kolter Homes.' },
      { q: 'Is L’Ambiance gated?', a: 'Kolter’s site describes it as gated.' },
      { q: 'What are the CDD fees in L’Ambiance?', a: 'The FY 2026/2027 final budget shows $3,357.69 on 55 foot lots and $3,452.69 on 65 foot lots, before the early-payment discount. There is no clubhouse assessment.' },
      { q: 'What is the HOA fee in L’Ambiance?', a: 'One closed sale in July 2026 reported $409 a month. That is a broker figure, not an association statement.' },
      { q: 'Why do searches for L’Ambiance miss homes?', a: 'The MLS files the neighborhood under several spellings and as Avenir Pod 20. Our listings section searches all of them.' },
    ],
    similar: [
      { key: 'apex', why: 'GL Homes, similar CDD total, larger and older.' },
      { key: 'avondale', why: 'DiVosta homes with more closings and a higher CDD total.' },
      { key: 'solana-bay', why: 'Lakefront Akel homes on similar lot sizes.' },
      { key: 'regency', why: 'The same low CDD total, but 55+.' },
    ],
    unverified: [
      'The current plan list and sizes of the two plans added in July 2026.',
      'Who may use the Great Egret Clubhouse and at what cost.',
      'What remains for sale: Kolter’s “more than halfway sold” statement dates from January 2026.',
      HOA_GAP, SCHOOL_GAP, MLS_GAP,
    ],
    sources: [
      { label: 'Kolter Homes releases (January 12 and September 2026)', used: 'Sales progress, plan count and clubhouse statement' },
      { label: 'NewHomeSource listing, December 10, 2026', used: 'Plan names and sales office (secondary)' },
      CDD, COUNTY, MLS,
    ],
    photos: [],
    grade: 'B-',
  },

  // ────────────────────────────────────────────────────── Solana Bay
  {
    key: 'solana-bay',
    slug: 'solana-bay-avenir',
    metaTitle: 'Solana Bay at Avenir Homes for Sale | Palm Beach Gardens',
    metaDescription: 'Solana Bay at Avenir in Palm Beach Gardens: Akel Homes lakefront single-family homes, 118 lots, CDD and HOA costs, live MLS homes and recent closings.',
    h1: 'Solana Bay at Avenir Homes for Sale in Palm Beach Gardens',
    eyebrow: 'Avenir · Pod 9 · Akel Homes',
    lede: 'Solana Bay is a small, lake-oriented neighborhood of 118 homes by Akel Homes. Most homes are built, so it trades mainly as resales; closings in the 12 months to December 10, 2026 ran from about $1.2 million to $2.0 million.',
    about: [
      'The county records 118 platted lots under Avenir Pod 9, with a median lot of about 0.16 acre. 84 carry a home on the county roll as of December 10, 2026.',
      'Akel Homes is a semi-custom builder; listing sites report one- and two-story plans of about 2,200 to over 4,000 sq ft and describe an entry with waterfalls and the largest lake in Avenir. Those are builder claims we did not confirm.',
      'In the 12 months to December 10, 2026 the MLS shows 11 closings here, from $1,172,000 to $1,950,000, so the evidence is thin. Read the median with care.',
    ],
    plans: {
      heading: 'Homes and floor plans',
      intro: 'Plan names are from listing sites that carry Akel’s feed. Confirm which are available with the builder or the owner.',
      items: [
        { name: 'Monterey', detail: 'About 4,985 sq ft on one listing site' },
        { name: 'Redondo' }, { name: 'Venice' }, { name: 'Newport' },
        { name: 'Coronado' }, { name: 'Calistoga' }, { name: 'Laguna' },
      ],
    },
    salesOffice: 'Akel sales office: 12680 Solana Bay Circle (listing-site address; confirm before you visit).',
    amenities: [
      { name: 'Avenir Clubhouse (CDD)', text: 'Solana Bay pays the CDD’s Avenir Clubhouse assessment, so its owners can use the district clubhouse and its courts.', status: 'Open' },
      { name: 'Neighborhood amenities', text: 'An entry with waterfalls and a large lake are described by the builder. We could not confirm any other amenity.', status: 'Confirm' },
    ],
    newConstruction: [
      'Most Solana Bay homes are finished. The MLS flags some active listings as new construction, so ask whether a listing is new or a resale.',
      'Ask for the association’s current budget and any special assessment.',
      'Compare CDD totals: Solana Bay pays the clubhouse assessment and a 2019 bond, $5,293.20 in total.',
      'We cannot promise any builder price, credit or incentive.',
    ],
    costNote: 'FY 2026/27 CDD for Parcel A-9 (118 units): $5,293.20, including $1,431.20 of clubhouse operations and $742.00 of clubhouse bond debt.',
    sellerNote: 'A small neighborhood has few comparable closings, so pricing here needs the street-by-street evidence and a clear view of lake position.',
    faqs: [
      { q: 'Who builds Solana Bay?', a: 'Listing sites that carry the builder’s feed name Akel Homes. We have not confirmed the builder from a City document.' },
      { q: 'How many homes are in Solana Bay?', a: 'The county records 118 platted lots, and the CDD budget counts 118 units.' },
      { q: 'What are the CDD fees in Solana Bay?', a: 'The FY 2026/2027 final budget shows $5,293.20 per home for Parcel A-9, before the early-payment discount.' },
      { q: 'What is the HOA fee in Solana Bay?', a: 'Listings report about $258 a month in 2026. That is not an association statement; ask for the current budget.' },
      { q: 'Is Solana Bay gated?', a: 'Listing sites describe it as gated. We did not confirm that in a City or association document.' },
    ],
    similar: [
      { key: 'avondale', why: 'DiVosta homes with more closings to compare against.' },
      { key: 'coral-isles', why: 'Estate homes on larger lots, from Kenco.' },
      { key: 'lambiance', why: 'Kolter homes with a much lower CDD total.' },
      { key: 'orchid-isles', why: 'The newest estate neighborhood, still being built.' },
    ],
    unverified: [
      'The builder as a City-sourced fact; Akel is named by listing sites.',
      'Whether Solana Bay is gated, and which neighborhood amenities exist.',
      'Builder claims about the lake and entry features.',
      HOA_GAP, SCHOOL_GAP, MLS_GAP,
    ],
    sources: [
      { label: 'NewHomeSource and Livabl listings for Solana Bay at Avenir, December 10, 2026', used: 'Plan names, sizes, sales office and price (secondary)' },
      CDD, COUNTY, MLS,
    ],
    photos: [],
    grade: 'C+',
  },

  // ───────────────────────────────────────────────────── Orchid Isles
  {
    key: 'orchid-isles',
    slug: 'orchid-isles-avenir',
    metaTitle: 'Orchid Isles at Avenir Estate Homes | Palm Beach Gardens',
    metaDescription: 'Orchid Isles at Avenir in Palm Beach Gardens: 104 estate lots, DiVosta and GL Homes, builder status and what could not be verified, plus costs.',
    h1: 'Orchid Isles at Avenir Estate Homes in Palm Beach Gardens',
    eyebrow: 'Avenir · Pod 18 · More than one builder',
    lede: 'Orchid Isles is Avenir’s newest estate neighborhood: 104 platted lots, none with a home yet. More than one builder is selling here, so there is no single builder to name.',
    about: [
      'The county records 104 lots under Avenir Pod 18, with a median lot of about 0.27 acre, and none carry a home on the county roll as of December 10, 2026. The CDD’s budget counts 104 units (it prints the name “Orcihid Isles”).',
      'Two sources earlier disagreed on the builder. The answer is both. DiVosta sells Orchid Isles on its own site, and GL Homes announced estate homes here on November 30, 2026. Reporting on the land sales says Kenco Communities sold 62 sites to DiVosta, 42 to GL Homes and 60 to a Hearthstone affiliate, 164 sites in all.',
      'The 164 sites do not match the county’s 104 lots, and the report does not say which parcel each set came from. The plat total happens to equal 62 plus 42, but that is arithmetic and not confirmation, and it leaves the Hearthstone sites unexplained. Treat which builder owns which lot as unconfirmed until a builder or the association says so in writing.',
    ],
    plans: {
      heading: 'What the builders say',
      intro: 'Each builder describes a different product. These are the builders’ own statements, and neither has been confirmed against a lot-by-lot map.',
      items: [
        { name: 'DiVosta Homes', detail: 'Gated estate homes on 80 foot homesites: five plans (Antigua, Barbados, Ellington, Cozumel, Sanibel; Antigua and Barbados are marked as future releases), about 3,247 to 5,123+ sq ft, from $1,874,990 on a page with no price date. Sales center: 9637 Orchid Isles Circle.' },
        { name: 'GL Homes', detail: 'Estate homes on 80 foot homesites of about 4,400 to over 7,000 sq ft, from $2.5 million, with exterior designs shown as a preliminary preview. Floor plans and pricing were promised “in the coming months.”' },
        { name: 'Hearthstone (affiliate)', detail: 'Reported to have bought 60 sites. We found no announced product, price or sales office.' },
      ],
    },
    amenities: [
      { name: 'Great Egret Clubhouse (west side)', text: 'DiVosta and GL Homes both say Orchid Isles residents have access. Membership terms, cost and operator could not be verified.', status: 'Confirm' },
    ],
    newConstruction: [
      'Because the sites are not all assigned to one builder, ask each builder for a site map showing exactly which lots it controls.',
      'Ask each for the all-in price, the assessments on the lot and a written completion estimate. GL Homes’ preview says its details may change.',
      'Orchid Isles pays no clubhouse assessment: $5,669.15 in total on Parcel A-18, before the early-payment discount.',
      'No resales have closed here and the MLS shows no listings, so there is no resale price evidence.',
      'We cannot promise any builder price, credit or incentive.',
    ],
    costNote: 'FY 2026/27 CDD for Parcel A-18: $1,422.69 of operations and maintenance plus two bond lines ($2,208.00 from 2024 and $2,038.46 from 2021), $5,669.15 in total.',
    sellerNote: 'No Orchid Isles homes have closed yet, so there is nothing to value a resale against today. If you hold a contract, ask us about timing and assignment rules.',
    faqs: [
      { q: 'Who builds Orchid Isles?', a: 'More than one builder. DiVosta sells here on its own site, and GL Homes announced estate homes here on November 30, 2026. Reporting on the land sales also names a Hearthstone affiliate as a buyer of 60 sites. We cannot say which lots belong to which builder.' },
      { q: 'How many homes are in Orchid Isles?', a: 'The county records 104 lots and the CDD budget counts 104 units. Reporting on land sales describes 164 sites in three sets, which does not reconcile with the plat.' },
      { q: 'Are there homes for sale in Orchid Isles right now?', a: 'The MLS names we use for Avenir list no Orchid Isles homes, and no home has closed. Builders take reservations and contracts outside the MLS, so contact us to find out what is available.' },
      { q: 'What are the CDD fees in Orchid Isles?', a: 'The FY 2026/2027 final budget shows $5,669.15 per home for Parcel A-18, before the early-payment discount. There is no clubhouse assessment.' },
      { q: 'Is Orchid Isles gated?', a: 'DiVosta describes it as gated. GL Homes’ release does not mention a gate.' },
    ],
    similar: [
      { key: 'coral-isles', why: 'The older estate neighborhood, with closings you can compare.' },
      { key: 'panther-national', why: 'The golf-club estate community. Membership is separate and required.' },
      { key: 'solana-bay', why: 'Smaller lots and lower prices, mostly resales.' },
    ],
    unverified: [
      'Which builder holds which of the 104 lots, and what Hearthstone will build.',
      'Why reporting on land sales (164 sites) differs from the county plat (104 lots).',
      'Gating for the GL Homes lots.',
      'Why DiVosta’s plan names (Antigua, Cozumel, Barbados) also appear at Coral Isles under Kenco, with the same 3,247 sq ft Antigua.',
      'Final floor plans, sizes and prices; GL Homes’ details are preliminary.',
      'Great Egret Clubhouse access terms and cost.',
      'MLS activity: no provider name exists for Orchid Isles in the verified Avenir list, so no live feed is shown.',
      HOA_GAP, SCHOOL_GAP,
    ],
    sources: [
      { label: 'DiVosta: Orchid Isles', used: 'DiVosta’s plans, sizes, gating, starting price and sales center', url: U.divostaOrchid },
      { label: 'GL Homes release, November 30, 2026', used: 'GL Homes’ product, lot width, size range and starting price', url: U.glOrchid },
      { label: 'The Real Deal, April 10, 2026', used: 'Land sale by Kenco: 62, 42 and 60 sites', url: U.realDeal },
      { label: 'Avenir builders page: GL Homes Orchid Isles', used: 'GL Homes “coming soon” listing', url: U.avenirOrchid },
      CDD, COUNTY,
    ],
    photos: [],
    grade: 'C+',
  },
]

export const HOOD_BY_KEY: Record<string, HoodContent> = Object.fromEntries(HOODS.map((h) => [h.key, h]))
export const HOOD_BY_SLUG: Record<string, HoodContent> = Object.fromEntries(HOODS.map((h) => [h.slug, h]))
export const HOOD_SLUGS = HOODS.map((h) => h.slug)
