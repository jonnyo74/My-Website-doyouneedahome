// The Avenir neighborhood registry: one entry per neighborhood, read by the hub
// directory, the comparison table, the map and (in later phases) each
// neighborhood page. Adding a satellite page means setting `page` here and
// writing its copy; nothing else in the hub changes.
//
// RULES
//  * Every field is either a verified fact with a source in `sources`, or null /
//    'Not verified'. Nothing is estimated.
//  * Builder names come from the City of Palm Beach Gardens project pages, the
//    builder's own site, or the county record. Where the only source is
//    marketing or brokerage material, `builderConfidence` says so.
//  * County counts (lots, improved) come from avenirData.generated.json, built by
//    scripts/build-avenir-data.py. "Improved" is the county's land-use class on
//    its roll date, not a closing count: a house finished after January 1 can
//    still be classed as vacant.
//  * Prices are dated and always labelled as asking, starting or sold.
//  * `page` is set only for pages that exist today. The map and directory link
//    only when it is set, so no link can point at a missing page.

import data from './avenirData.generated.json'

export const FACTS_DATE = 'December 10, 2026'
export const FACTS_ISO = '2026-12-10'

export type Category = 'luxury' | 'traditional' | 'active-adult' | 'townhome' | 'future'
export const CATEGORY_LABELS: Record<Category, string> = {
  luxury: 'Luxury and estate',
  traditional: 'Traditional single-family',
  'active-adult': 'Active adult (age-restricted)',
  townhome: 'Townhomes',
  future: 'Approved, not yet platted',
}
export const CATEGORY_ORDER: Category[] = ['luxury', 'traditional', 'active-adult', 'townhome', 'future']

/**
 * established: county shows nearly every lot improved; the resale market is the main market.
 * selling: a builder is selling, or builder inventory is on the MLS, today.
 * approved: the City approved the site plan; lots may be platted; no sales activity found.
 */
export type Status = 'established' | 'selling' | 'approved'
export const STATUS_LABELS: Record<Status, string> = {
  established: 'Largely built out',
  selling: 'Active construction and sales',
  approved: 'Approved, no sales found',
}

export type Confidence = 'city' | 'builder' | 'secondary' | 'none'

export interface Neighborhood {
  key: string
  name: string
  category: Category
  status: Status
  /** County pod label as the City and county use it. */
  pods: string
  /** Builder as best verified. Null where none could be verified. */
  builder: string | null
  builderConfidence: Confidence
  /** Plain statement of any builder conflict or gap. */
  builderNote?: string
  /** What is built here, in a few words. */
  product: string
  /** Square footage and bedrooms, only where a builder or listing source gives them. */
  size: string | null
  /** Gated or not, as sourced. */
  gated: string
  /** Age restriction as sourced. */
  age: string
  /** Neighborhood-level clubhouse or amenity access, as sourced. */
  amenities: string
  /** A dated builder or listing price statement; null if none found. */
  price: { text: string; as: string; source: string } | null
  /** Monthly HOA figure from a listing or broker page. Not an HOA statement. */
  hoa: { text: string; as: string } | null
  /** FY 2026/27 gross CDD totals per unit, from the district's final budget. */
  cdd: { label: string; total: number }[] | null
  /** One to three sentences of buyer-useful context. */
  note: string
  /** Live page path, set only when the page exists. */
  page: string | null
  /** The URL the neighborhood's own page will use. Linked from the hub only when `page` is set. */
  plannedSlug: string
  phase: 2 | 3 | 4 | 5 | null
}

type Hood = (typeof data.neighborhoods)[keyof typeof data.neighborhoods]
const county = (key: string): Hood | undefined => (data.neighborhoods as Record<string, Hood>)[key]

export const CDD_FY = 'FY 2026/2027'

export const NEIGHBORHOODS: Neighborhood[] = [
  {
    key: 'panther-national', name: 'Panther National', category: 'luxury', status: 'selling', pods: 'Pods 12, 13, 14',
    builder: 'Developer sales (Ohana Real Estate Investors)', builderConfidence: 'builder',
    product: 'Estate homes and custom homesites around a Nicklaus and Justin Thomas golf course',
    size: 'Developer Estate Home plans of 4,494 to 6,235 sq ft indoor',
    gated: 'Gated, with staffed South and East gatehouses (developer)', age: 'No age restriction found',
    amenities: 'Private club. Membership is required and separate from the purchase; see the Panther National page.',
    price: { text: 'Developer starting prices: Estate Home $5,690,000; homesites from $2,095,000', as: 'November 2, 2026', source: 'Panther National developer FAQ' },
    hoa: null,
    cdd: [{ label: 'Parcel A-12', total: 6524.69 }, { label: 'Parcel A-13/14, 125 ft lots', total: 7681.69 }, { label: 'Parcel A-13/14, 175 ft lots', total: 9333.69 }],
    note: 'A full golf community inside Avenir with its own page, map, listings and ownership-cost research. Read that page before comparing it with any other neighborhood here.',
    page: '/communities/panther-national', plannedSlug: 'panther-national', phase: null,
  },
  {
    key: 'apex', name: 'Apex', category: 'luxury', status: 'selling', pods: 'Pod 15',
    builder: 'GL Homes', builderConfidence: 'secondary',
    product: 'Single-family homes on 50 and 62 ft lots, with a neighborhood clubhouse',
    size: '1,905 to 6,792 sq ft, 2 to 5 bedrooms (builder-fed listing sites, secondary)',
    gated: 'Gated (secondary)', age: 'No age restriction found. One listing site shows conflicting labels; confirm with the builder.',
    amenities: 'Neighborhood clubhouse (28,000 sq ft per a secondary listing site); not part of the community-wide clubhouse assessment',
    price: { text: 'Builder starting price from $896,900 for the smallest plan, before lot premium and options', as: 'December 10, 2026', source: 'NewHomeSource (GL Homes listing feed, secondary)' },
    hoa: { text: '$284 a month (closed sale)', as: 'October 2025, broker-reported' },
    cdd: [{ label: '50 ft lots', total: 3311.69 }, { label: '62 ft lots', total: 3405.69 }],
    note: 'The largest platted neighborhood in Avenir (562 lots on the county plat), and the one with the widest MLS spread: resale and builder homes asking from about $1.7 million to $3.5 million on the check date.',
    page: '/communities/apex-avenir', plannedSlug: 'apex-avenir', phase: null,
  },
  {
    key: 'coral-isles', name: 'Coral Isles', category: 'luxury', status: 'selling', pods: 'Pod 4',
    builder: 'Kenco Communities', builderConfidence: 'city',
    product: 'Estate homes on larger, lake-oriented homesites',
    size: '3,247 to 7,858 sq ft, 3 to 5 bedrooms, six plans (NewHomeSource, secondary)', gated: 'Gated (Kenco, secondary)', age: 'No age restriction found',
    amenities: 'Pays the CDD Avenir Clubhouse assessment; neighborhood-level amenities not verified',
    price: { text: 'Marketing range “$1.5 million to over $3 million”', as: 'December 10, 2026', source: 'avenirpbg.com builders page (secondary)' },
    hoa: null,
    cdd: [{ label: 'Parcel A-4', total: 5767.43 }],
    note: 'One of the earliest estate neighborhoods. Closings in the MLS run from about $1.6 million to $3.7 million, so price depends heavily on lot and lake position.',
    page: '/communities/coral-isles-avenir', plannedSlug: 'coral-isles-avenir', phase: null,
  },
  {
    key: 'orchid-isles', name: 'Orchid Isles', category: 'luxury', status: 'selling', pods: 'Pod 18',
    builder: 'More than one builder: DiVosta Homes and GL Homes sell separate collections; a Hearthstone affiliate bought 60 more sites with no product announced', builderConfidence: 'builder',
    builderNote: 'DiVosta’s own site sells Orchid Isles, and GL Homes’ own November 30, 2026 release announces estate homes there. Reporting on the land sales says Kenco Communities sold 62 sites to DiVosta, 42 to GL Homes and 60 to a Hearthstone affiliate. The county plat records 104 lots, which equals 62 plus 42. That sum is arithmetic, not a confirmed assignment, and the Hearthstone sites are not accounted for. Which lots belong to which builder, and what Hearthstone will build, needs direct confirmation.',
    product: 'Gated estate single-family homes by more than one builder, 104 lots on the county plat',
    size: 'DiVosta about 3,247 to 5,123+ sq ft (DiVosta site); GL Homes about 4,400 to over 7,000 sq ft (GL Homes release)', gated: 'Gated (DiVosta)', age: 'No age restriction found',
    amenities: 'Builders say residents use Avenir’s Great Egret Clubhouse; membership terms and cost not verified. Not charged the CDD Avenir Clubhouse assessment.',
    price: { text: 'DiVosta from $1,874,990 (undated on its page); GL Homes from $2.5 million (preliminary)', as: 'December 10, 2026', source: 'DiVosta site; GL Homes release of November 30, 2026' },
    hoa: null,
    cdd: [{ label: 'Parcel A-18 (printed “Orcihid Isles” in the budget)', total: 5669.15 }],
    note: 'Two builders sell separate estate collections here, so no single builder name is right. No resale or closing data exists yet, and the county shows no improved lot.',
    page: '/communities/orchid-isles-avenir', plannedSlug: 'orchid-isles-avenir', phase: null,
  },
  {
    key: 'lambiance', name: 'L’Ambiance', category: 'traditional', status: 'selling', pods: 'Pod 20',
    builder: 'Kolter Homes', builderConfidence: 'builder',
    product: 'Single-family homes on 55 and 65 ft lots',
    size: '1,968 to 3,274 sq ft on the six plans NewHomeSource listed; Kolter’s September 2026 release says eight plans, 2 to 6 bedrooms', gated: 'Gated per Kolter', age: 'No age restriction found',
    amenities: 'Kolter says residents use Avenir’s Great Egret Clubhouse (September 2026 release); terms and cost not verified. Not charged the CDD Avenir Clubhouse assessment.',
    price: { text: 'From the $800s', as: 'December 10, 2026', source: 'Kolter Homes' },
    hoa: { text: '$409 a month (closed sale)', as: 'July 2026, broker-reported' },
    cdd: [{ label: '55 ft lots', total: 3357.69 }, { label: '65 ft lots', total: 3452.69 }],
    note: 'Among the lowest CDD totals in Avenir, because it carries no clubhouse assessment. The MLS spelling varies (Lambiance, L’Ambiance, LAmbiance), which is why searches miss homes.',
    page: '/communities/lambiance-avenir', plannedSlug: 'lambiance-avenir', phase: null,
  },
  {
    key: 'solana-bay', name: 'Solana Bay', category: 'traditional', status: 'selling', pods: 'Pod 9',
    builder: 'Akel Homes', builderConfidence: 'secondary',
    product: 'Lakefront single-family homes, 118 homesites',
    size: '2,274 to 4,200 sq ft (NewHomeSource, secondary)', gated: 'Gated (secondary)', age: 'No age restriction found',
    amenities: 'Pays the CDD Avenir Clubhouse assessment; neighborhood-level amenities not verified',
    price: { text: 'Builder pricing from $967,900 (secondary); the past year’s MLS closings ran from $1,172,000', as: 'December 10, 2026', source: 'NewHomeSource and Livabl (Akel feed); MLS feed' },
    hoa: { text: '$258 a month', as: '2026, listing-reported' },
    cdd: [{ label: 'Parcel A-9', total: 5293.20 }],
    note: 'Mostly completed homes now trade as resales in the roughly $1.1 million to $2.1 million range.',
    page: '/communities/solana-bay-avenir', plannedSlug: 'solana-bay-avenir', phase: null,
  },
  {
    key: 'avondale', name: 'Avondale', category: 'traditional', status: 'selling', pods: 'Pods 6, 7, 8',
    builder: 'DiVosta Homes (Pulte Home Company on City documents)', builderConfidence: 'city',
    product: 'Single-family homes, 390 lots',
    size: '2,019 to 3,427 sq ft (DiVosta, secondary)', gated: 'Gated (business-press report on DiVosta’s plans, secondary)', age: 'No age restriction found',
    amenities: 'Pays the CDD Avenir Clubhouse assessment; neighborhood-level amenities not verified',
    price: { text: 'Roughly $731,990 to $1,252,700 across sources that differ in date', as: 'December 10, 2026', source: 'NewHomeSource, Livabl (secondary)' },
    hoa: { text: '$335 a month', as: '2026, listing-reported' },
    cdd: [{ label: 'Parcel A-6', total: 5917.89 }, { label: 'Parcels A-7 and A-8', total: 6149.89 }],
    note: 'The most closings of any non-age-restricted neighborhood in the MLS feed, which makes it the best comparison set for resale pricing against new inventory.',
    page: '/communities/avondale-avenir', plannedSlug: 'avondale-avenir', phase: null,
  },
  {
    key: 'la-terre', name: 'La Terre', category: 'traditional', status: 'established', pods: 'Pod 2 (county)',
    builder: 'Hovnanian (K. Hovnanian at Avenir, LLC)', builderConfidence: 'secondary',
    product: 'Boutique single-family neighborhood, 92 lots', size: null, gated: 'Not verified', age: 'No age restriction found',
    amenities: 'Not verified', price: null,
    hoa: { text: '$385 a month (resale listing)', as: '2026, listing-reported' },
    cdd: [{ label: 'Parcel A-2', total: 5578.60 }],
    note: 'County records show every lot improved. This is a resale market, built in the early phase of Avenir.',
    page: null, plannedSlug: 'la-terre-avenir', phase: 3,
  },
  {
    key: 'watermark', name: 'Watermark', category: 'traditional', status: 'established', pods: 'Pod 1 (county)',
    builder: 'Toll Brothers', builderConfidence: 'secondary',
    builderNote: 'Builder rests on a 2020 announcement relayed by an Avenir marketing site. Confirm with the association.',
    product: 'Single-family homes, 98 lots', size: null, gated: 'Gated (secondary, 2020)', age: 'No age restriction found',
    amenities: 'Not verified', price: null,
    hoa: { text: '$273 a month', as: '2026, listing-reported' },
    cdd: [{ label: 'Parcel A-1', total: 5673.02 }],
    note: 'County records show every lot improved. MLS names include “Watermark by Toll Brs at Avenir”.',
    page: null, plannedSlug: 'watermark-avenir', phase: 3,
  },
  {
    key: 'windgate', name: 'Windgate', category: 'traditional', status: 'established', pods: 'Pod 3 (county)',
    builder: 'Toll Brothers', builderConfidence: 'secondary',
    builderNote: 'Builder rests on a 2020 announcement. Current builder status not verified.',
    product: 'Single-family homes, 119 lots', size: null, gated: 'Not verified', age: 'No age restriction found',
    amenities: 'Not verified', price: null, hoa: null,
    cdd: [{ label: 'Parcel A-3', total: 5484.19 }],
    note: 'County records show all but one lot improved. Sold prices in the MLS feed run from about $825,000 to $1.15 million.',
    page: null, plannedSlug: 'windgate-avenir', phase: 3,
  },
  {
    key: 'regency', name: 'Regency at Avenir', category: 'active-adult', status: 'selling', pods: 'Pod 5',
    builder: 'Toll Brothers', builderConfidence: 'builder',
    product: 'Age-restricted (55+) single-family homes, 469 homes: Palms and Tradewinds collections',
    size: 'Palms 1,883 to 2,421 sq ft; Tradewinds 2,538 to 2,973 sq ft (Toll Brothers)', gated: 'Guard gated (Toll Brothers)', age: '55+',
    amenities: 'Its own resort-style amenity center: pool, fitness, tennis, pickleball, bocce, ballroom and café (Toll Brothers)',
    price: { text: 'Palms from $674,995; Tradewinds from $964,995', as: 'December 10, 2026', source: 'Toll Brothers' },
    hoa: { text: '$424 a month', as: 'October 2026, listing-reported' },
    cdd: [{ label: '50 ft lots', total: 3310.99 }, { label: '60 ft lots', total: 3405.40 }],
    note: 'Lowest CDD total in Avenir, because Regency pays no clubhouse assessment: it has its own amenity center. The deepest resale market of any neighborhood.',
    page: '/communities/regency-avenir', plannedSlug: 'regency-avenir', phase: null,
  },
  {
    key: 'esprit', name: 'Esprit', category: 'active-adult', status: 'selling', pods: 'Pod 16',
    builder: 'Kolter Homes', builderConfidence: 'city',
    product: 'Age-restricted single-family homes, 491 homesites',
    size: '1,968 to 3,274 sq ft, 2 to 4 bedrooms (Kolter-fed listing sites)', gated: 'Gated (Kolter)', age: '55+ (Kolter Homes, gated active adult community); age-restricted per the City',
    amenities: 'Its own resident-exclusive clubhouse, under construction since Kolter’s groundbreaking on March 13, 2026, and a guardhouse (City amendment, April 2025); the opening date is not verified',
    price: { text: 'From $844,990 (Kolter-fed listing sites)', as: 'December 10, 2026', source: 'NewHomeSource and Trulia, Kolter feed' },
    hoa: { text: '$515 a month (two 2026 listings)', as: '2026, listing-reported' },
    cdd: [{ label: '50 ft lots', total: 4879.69 }, { label: '60 ft lots', total: 5571.69 }, { label: '75 ft lots', total: 6608.69 }],
    note: 'The County record shows only a handful of lots improved because most homes are still under construction or new. Ask about the clubhouse timeline and what dues become once it opens.',
    page: '/communities/esprit-avenir', plannedSlug: 'esprit-avenir', phase: null,
  },
  {
    key: 'longview', name: 'Longview', category: 'traditional', status: 'approved', pods: 'Pod 10',
    builder: 'WL Homes (per marketing and brokerage sources)', builderConfidence: 'secondary',
    builderNote: 'Not confirmed on a City document.',
    product: 'Single-family homes, 230 platted lots of about 77 ft wide (secondary)', size: null, gated: 'Not gated (brokerage, secondary)', age: 'No age restriction found',
    amenities: 'Not verified', price: null, hoa: null,
    cdd: [{ label: 'Parcel A-10', total: 7051.69 }],
    note: 'The CDD total rose for FY 2026/27 when new debt was assigned. Nothing was listed on the MLS on the check date.',
    page: null, plannedSlug: 'longview-avenir', phase: 4,
  },
  {
    key: 'stone-gate', name: 'Stone Gate', category: 'traditional', status: 'approved', pods: 'Pod 11',
    builder: 'WL Homes (per brokerage sources)', builderConfidence: 'secondary',
    builderNote: 'Not confirmed on a City document.',
    product: 'Single-family homes, 137 lots', size: null, gated: 'Not verified', age: 'No age restriction found',
    amenities: 'Not verified', price: null, hoa: null,
    cdd: [{ label: 'Parcel A-11 (printed “Stonegate”)', total: 5909.03 }],
    note: 'The City approved the site plan on May 2, 2024. Nothing was listed on the MLS on the check date.',
    page: null, plannedSlug: 'stone-gate-avenir', phase: 4,
  },
  {
    key: 'lake-ridge', name: 'Lake Ridge', category: 'traditional', status: 'selling', pods: 'Pod 21',
    builder: 'WL Homes (per brokerage sources)', builderConfidence: 'secondary',
    builderNote: 'Not confirmed on a City document.',
    product: 'Single-family homes, 195 to 204 platted lots', size: null, gated: 'Not verified', age: 'No age restriction found',
    amenities: 'Not verified', price: { text: 'MLS asking prices of about $0.99 million to $1.85 million for 2026 and 2027 builds', as: 'December 10, 2026', source: 'MLS feed' }, hoa: null,
    cdd: [{ label: 'Parcel A-21', total: 5277.47 }],
    note: 'New builder inventory is on the MLS. This is the place where the filed names are most inconsistent (“Lake Ridge”, “Avenir Pod”).',
    page: null, plannedSlug: 'lake-ridge-avenir', phase: 4,
  },
  {
    key: 'essex', name: 'Essex', category: 'townhome', status: 'approved', pods: 'Town Center Parcel B',
    builder: 'Not verified for sale units; FC Avenir, LLC on City documents (rental side reported as FCI Residential)', builderConfidence: 'none',
    product: '250 townhomes approved (county plat: “Avenir Parcel B Townhomes”)', size: null, gated: 'Gated per a brokerage source (secondary)', age: 'No age restriction found',
    amenities: 'Not verified', price: null, hoa: null,
    cdd: [{ label: '“SF Villas” line in the CDD budget', total: 4659.72 }],
    note: 'The only townhome product in the plan. Which units are for sale and which are rentals is not settled in public sources.',
    page: null, plannedSlug: 'essex-avenir', phase: 4,
  },
  {
    key: 'lumiere', name: 'Lumiere', category: 'future', status: 'approved', pods: 'Pod 17',
    builder: null, builderConfidence: 'none',
    product: '144 lots approved on June 4, 2026; 50 to 60 ft lots per council discussion', size: null, gated: 'Not verified', age: 'Not verified',
    amenities: 'Not verified', price: null, hoa: null,
    cdd: [{ label: 'Parcel A-17 (144 units; the budget prints no name)', total: 8795.69 }],
    note: 'Approved only. No plat, builder or price. Do not treat any marketing price as a price you can buy at. The CDD figure is matched by parcel number and unit count: see the cost table note.',
    page: null, plannedSlug: 'lumiere-avenir', phase: 5,
  },
  {
    key: 'le-rivage', name: 'Le Rivage', category: 'future', status: 'approved', pods: 'Pod 19',
    builder: null, builderConfidence: 'none',
    product: '149 lots approved on June 4, 2026', size: null, gated: 'Not verified', age: 'Not verified',
    amenities: 'Not verified', price: null, hoa: null,
    cdd: [{ label: 'Parcel A-19 (149 units; the budget prints no name)', total: 8795.69 }],
    note: 'Approved only. No plat, builder or price. The CDD figure is matched by parcel number and unit count, and equals Lumiere’s because both carry the same 2023 bond.',
    page: null, plannedSlug: 'le-rivage-avenir', phase: 5,
  },
]

export const getNeighborhood = (key: string) => NEIGHBORHOODS.find((n) => n.key === key)

/** County record for a neighborhood: platted lots, lots with a home on the roll, lot sizes, streets. */
export function countyOf(key: string) {
  const c = county(key)
  if (!c) return null
  return { lots: c.lots, improved: c.improved, lotAcres: c.lotAcres, streets: c.streets, plats: c.plats }
}

export const COUNTY_DATE: string = data.generated
export const COUNTY_PLAT_ACRES: number = data.platAcres
export const COUNTY_PARCELS: number = data.parcelCount
