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
import { CDD, CDD_CLUBHOUSE, CDD_OM, CDD_YEAR, HOA, usd } from './avenirCosts'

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
  /** The URL a Phase 2+ satellite page will use. Not live. Never linked. */
  plannedSlug: string
  phase: 2 | 3 | 4 | 5 | null
}

type Hood = (typeof data.neighborhoods)[keyof typeof data.neighborhoods]
const county = (key: string): Hood | undefined => (data.neighborhoods as Record<string, Hood>)[key]

// Cost figures live in avenirCosts.ts and nowhere else. Re-exported here so existing imports keep working.
export const CDD_FY = CDD_YEAR.fy
export { CDD_OM, CDD_CLUBHOUSE }

/** The registry's HOA line, built from the central entry. Null where no single figure could be stated. */
function hoaEntry(key: string): { text: string; as: string } | null {
  const h = HOA[key]
  if (!h || h.headline == null) return null
  return { text: `${usd(h.headline)} a month${h.note ? ` (${h.note})` : ''}`, as: h.asOf }
}

export const NEIGHBORHOODS: Neighborhood[] = [
  {
    key: 'panther-national', name: 'Panther National', category: 'luxury', status: 'selling', pods: 'Pods 12, 13, 14',
    builder: 'Developer sales (Ohana Real Estate Investors)', builderConfidence: 'builder',
    product: 'Estate homes and custom homesites around a Nicklaus and Justin Thomas golf course',
    size: 'Developer Estate Home plans of 4,494 to 6,235 sq ft indoor',
    gated: 'Gated, with staffed South and East gatehouses (developer)', age: 'No age restriction found',
    amenities: 'Private club. Membership is required and separate from the purchase; see the Panther National page.',
    price: { text: 'Developer starting prices: Estate Home $5,690,000; homesites from $2,095,000', as: 'November 2, 2026', source: 'Panther National developer FAQ' },
    hoa: hoaEntry('panther-national'),
    cdd: CDD['panther-national'] ?? null,
    note: 'A full golf community inside Avenir with its own page, map, listings and ownership-cost research. Read that page before comparing it with any other neighborhood here.',
    page: '/communities/panther-national', plannedSlug: 'panther-national', phase: null,
  },
  {
    key: 'apex', name: 'Apex', category: 'luxury', status: 'selling', pods: 'Pod 15',
    builder: 'GL Homes', builderConfidence: 'secondary',
    product: 'Single-family homes on 50 and 62 ft lots, with the Great Egret Clubhouse named by the builder',
    size: '1,905 to 5,502 sq ft, 2 to 5 bedrooms (55places listing, secondary)',
    gated: 'Gated (secondary)', age: 'No age restriction found. One listing site shows conflicting labels; confirm with the builder.',
    amenities: 'No clubhouse of its own found. GL Homes names the Great Egret Clubhouse; Apex pays no Avenir Clubhouse assessment',
    price: null,
    hoa: hoaEntry('apex'),
    cdd: CDD['apex'] ?? null,
    note: 'The largest platted neighborhood here after Esprit and Regency, with its own neighborhood clubhouse, two lot widths and a builder that is still selling alongside resale homes.',
    page: '/communities/apex-avenir', plannedSlug: 'apex-avenir', phase: 2,
  },
  {
    key: 'coral-isles', name: 'Coral Isles', category: 'luxury', status: 'selling', pods: 'Pod 4',
    builder: 'Kenco Communities', builderConfidence: 'city',
    product: 'Estate homes on larger, lake-oriented homesites',
    size: null, gated: 'Not verified', age: 'No age restriction found',
    amenities: 'Not verified',
    price: { text: 'Marketing range “$1.5 million to over $3 million”', as: 'December 10, 2026', source: 'avenirpbg.com builders page (secondary)' },
    hoa: hoaEntry('coral-isles'),
    cdd: CDD['coral-isles'] ?? null,
    note: 'One of the earliest estate neighborhoods. Closings in the MLS run from about $1.6 million to $3.7 million, so price depends heavily on lot and lake position.',
    page: '/communities/coral-isles-avenir', plannedSlug: 'coral-isles-avenir', phase: 2,
  },
  {
    key: 'orchid-isles', name: 'Orchid Isles', category: 'luxury', status: 'approved', pods: 'Pod 18',
    builder: 'Likely two: GL Homes (42 homes) and DiVosta; lot split not confirmed', builderConfidence: 'builder',
    product: 'Estate single-family homes, about 101 to 104 homes',
    size: '4,400 to 7,000+ sq ft (avenirpbg.com, GL Homes listing)', gated: 'Gated (DiVosta site)', age: 'No age restriction found',
    amenities: 'Pays the Avenir Clubhouse assessment, so it uses the Blue Heron Clubhouse (DiVosta site)',
    price: { text: 'From $1,874,990 (DiVosta) and from $2.5 million (GL Homes listing)', as: 'December 10, 2026', source: 'DiVosta and avenirpbg.com' },
    hoa: hoaEntry('orchid-isles'),
    cdd: CDD['orchid-isles'] ?? null,
    note: 'Both GL Homes and DiVosta have announced homes here, and their lot counts add up to the 104 platted lots. Which lots belong to which builder is not published. No home has been sold.',
    page: '/communities/orchid-isles-avenir', plannedSlug: 'orchid-isles-avenir', phase: 2,
  },
  {
    key: 'lambiance', name: 'L’Ambiance', category: 'traditional', status: 'selling', pods: 'Pod 20',
    builder: 'Kolter Homes', builderConfidence: 'builder',
    product: 'Single-family homes on 55 and 65 ft lots',
    size: '2 to 6 bedrooms (Kolter)', gated: 'Gated per Kolter’s navigation', age: 'No age restriction found',
    amenities: 'Not verified',
    price: { text: 'From the $800s', as: 'December 10, 2026', source: 'Kolter Homes' },
    hoa: hoaEntry('lambiance'),
    cdd: CDD['lambiance'] ?? null,
    note: 'Among the lowest CDD totals in Avenir, because it carries no clubhouse assessment. The MLS spelling varies (Lambiance, L’Ambiance, LAmbiance), which is why searches miss homes.',
    page: '/communities/lambiance-avenir', plannedSlug: 'lambiance-avenir', phase: 2,
  },
  {
    key: 'solana-bay', name: 'Solana Bay', category: 'traditional', status: 'selling', pods: 'Pod 9',
    builder: 'Akel Homes', builderConfidence: 'secondary',
    product: 'Lakefront single-family homes, 118 homesites',
    size: '2,274 to 4,200 sq ft (NewHomeSource, secondary)', gated: 'Gated (secondary)', age: 'No age restriction found',
    amenities: 'Not verified',
    price: { text: 'From about $948,900 (secondary; older than the current MLS closings, which start near $1.1 million)', as: 'December 10, 2026', source: 'NewHomeSource via search' },
    hoa: hoaEntry('solana-bay'),
    cdd: CDD['solana-bay'] ?? null,
    note: 'Mostly completed homes now trade as resales in the roughly $1.1 million to $2.1 million range.',
    page: '/communities/solana-bay-avenir', plannedSlug: 'solana-bay-avenir', phase: 2,
  },
  {
    key: 'avondale', name: 'Avondale', category: 'traditional', status: 'selling', pods: 'Pods 6, 7, 8',
    builder: 'DiVosta Homes (Pulte Home Company on City documents)', builderConfidence: 'city',
    product: 'Single-family homes, 390 lots',
    size: '2,019 to 3,427 sq ft (DiVosta, secondary)', gated: 'Not verified', age: 'No age restriction found',
    amenities: 'Not verified',
    price: { text: 'Roughly $731,990 to $1,252,700 across sources that differ in date', as: 'December 10, 2026', source: 'NewHomeSource, Livabl (secondary)' },
    hoa: hoaEntry('avondale'),
    cdd: CDD['avondale'] ?? null,
    note: 'A DiVosta neighborhood with a long resale record. Its recently sold list is the most useful comparison for pricing a resale against new inventory.',
    page: '/communities/avondale-avenir', plannedSlug: 'avondale-avenir', phase: 2,
  },
  {
    key: 'la-terre', name: 'La Terre', category: 'traditional', status: 'established', pods: 'Pod 2 (county)',
    builder: 'Hovnanian (K. Hovnanian at Avenir, LLC)', builderConfidence: 'secondary',
    product: 'Boutique single-family neighborhood, 92 lots', size: null, gated: 'Not verified', age: 'No age restriction found',
    amenities: 'Not verified', price: null,
    hoa: hoaEntry('la-terre'),
    cdd: CDD['la-terre'] ?? null,
    note: 'County records show every lot improved. This is a resale market, built in the early phase of Avenir.',
    page: null, plannedSlug: 'la-terre-avenir', phase: 3,
  },
  {
    key: 'watermark', name: 'Watermark', category: 'traditional', status: 'established', pods: 'Pod 1 (county)',
    builder: 'Toll Brothers', builderConfidence: 'secondary',
    product: 'Single-family homes, 98 lots', size: null, gated: 'Gated (secondary, 2020)', age: 'No age restriction found',
    amenities: 'Not verified', price: null,
    hoa: hoaEntry('watermark'),
    cdd: CDD['watermark'] ?? null,
    note: 'County records show every lot improved. MLS names include “Watermark by Toll Brs at Avenir”.',
    page: null, plannedSlug: 'watermark-avenir', phase: 3,
  },
  {
    key: 'windgate', name: 'Windgate', category: 'traditional', status: 'established', pods: 'Pod 3 (county)',
    builder: 'Toll Brothers', builderConfidence: 'secondary',
    product: 'Single-family homes, 119 lots', size: null, gated: 'Not verified', age: 'No age restriction found',
    amenities: 'Not verified', price: null, hoa: hoaEntry('windgate'),
    cdd: CDD['windgate'] ?? null,
    note: 'County records show all but one lot improved.',
    page: null, plannedSlug: 'windgate-avenir', phase: 3,
  },
  {
    key: 'regency', name: 'Regency at Avenir', category: 'active-adult', status: 'selling', pods: 'Pod 5',
    builder: 'Toll Brothers', builderConfidence: 'builder',
    product: 'Age-restricted (55+) single-family homes, 469 homes: Palms and Tradewinds collections',
    size: 'Palms 1,883 to 2,421 sq ft; Tradewinds 2,538 to 2,973 sq ft (Toll Brothers)', gated: 'Guard gated (Toll Brothers)', age: '55+',
    amenities: 'Its own resort-style amenity center: pool, fitness, tennis, pickleball, bocce, ballroom and café (Toll Brothers)',
    price: { text: 'Palms from $674,995; Tradewinds from $964,995', as: 'December 10, 2026', source: 'Toll Brothers' },
    hoa: hoaEntry('regency'),
    cdd: CDD['regency'] ?? null,
    note: 'Lowest CDD total in Avenir, because Regency pays no clubhouse assessment: it has its own amenity center. The deepest resale market of any neighborhood.',
    page: '/communities/regency-avenir', plannedSlug: 'regency-avenir', phase: 2,
  },
  {
    key: 'esprit', name: 'Esprit', category: 'active-adult', status: 'selling', pods: 'Pod 16',
    builder: 'Kolter Homes', builderConfidence: 'city',
    product: 'Age-restricted single-family homes, 491 homesites',
    size: null, gated: 'Gated (secondary)', age: 'Age-restricted per the City; 55+ per listing sites',
    amenities: 'Its own clubhouse and guardhouse (City amendment, April 2025); late-2027 timing is from a broker page and not verified',
    price: { text: 'From $834,990 (secondary)', as: 'December 10, 2026', source: 'NewHomeSource via search' },
    hoa: hoaEntry('esprit'),
    cdd: CDD['esprit'] ?? null,
    note: 'The County record shows only a handful of lots improved because most homes are still under construction or new. Ask about the clubhouse timeline and what dues become once it opens.',
    page: '/communities/esprit-avenir', plannedSlug: 'esprit-avenir', phase: 2,
  },
  {
    key: 'longview', name: 'Longview', category: 'traditional', status: 'approved', pods: 'Pod 10',
    builder: 'WL Homes (per marketing and brokerage sources)', builderConfidence: 'secondary',
    product: 'Single-family homes, 230 platted lots of about 77 ft wide (secondary)', size: null, gated: 'Not gated (brokerage, secondary)', age: 'No age restriction found',
    amenities: 'Not verified', price: null, hoa: hoaEntry('longview'),
    cdd: CDD['longview'] ?? null,
    note: 'The CDD total rose for FY 2026/27 when new debt was assigned.',
    page: null, plannedSlug: 'longview-avenir', phase: 4,
  },
  {
    key: 'stone-gate', name: 'Stone Gate', category: 'traditional', status: 'approved', pods: 'Pod 11',
    builder: 'WL Homes (per brokerage sources)', builderConfidence: 'secondary',
    product: 'Single-family homes, 137 lots', size: null, gated: 'Not verified', age: 'No age restriction found',
    amenities: 'Not verified', price: null, hoa: hoaEntry('stone-gate'),
    cdd: CDD['stone-gate'] ?? null,
    note: 'The City approved the site plan on May 2, 2024.',
    page: null, plannedSlug: 'stone-gate-avenir', phase: 4,
  },
  {
    key: 'lake-ridge', name: 'Lake Ridge', category: 'traditional', status: 'selling', pods: 'Pod 21',
    builder: 'WL Homes (per brokerage sources)', builderConfidence: 'secondary',
    product: 'Single-family homes, 195 to 204 platted lots', size: null, gated: 'Not verified', age: 'No age restriction found',
    amenities: 'Not verified', price: null, hoa: hoaEntry('lake-ridge'),
    cdd: CDD['lake-ridge'] ?? null,
    note: 'The MLS files this neighborhood under inconsistent names (“Lake Ridge”, “Avenir Pod”), so any search by name needs checking against county streets.',
    page: null, plannedSlug: 'lake-ridge-avenir', phase: 4,
  },
  {
    key: 'essex', name: 'Essex', category: 'townhome', status: 'approved', pods: 'Town Center Parcel B',
    builder: 'Not verified for sale units; FC Avenir, LLC on City documents (rental side reported as FCI Residential)', builderConfidence: 'none',
    product: '250 townhomes approved (county plat: “Avenir Parcel B Townhomes”)', size: null, gated: 'Gated per a brokerage source (secondary)', age: 'No age restriction found',
    amenities: 'Not verified', price: null, hoa: hoaEntry('essex'),
    cdd: CDD['essex'] ?? null,
    note: 'The only townhome product in the plan. Which units are for sale and which are rentals is not settled in public sources.',
    page: null, plannedSlug: 'essex-avenir', phase: 4,
  },
  {
    key: 'lumiere', name: 'Lumiere', category: 'future', status: 'approved', pods: 'Pod 17',
    builder: null, builderConfidence: 'none',
    product: '144 lots approved on June 4, 2026; 50 to 60 ft lots per council discussion', size: null, gated: 'Not verified', age: 'Not verified',
    amenities: 'Not verified', price: null, hoa: hoaEntry('lumiere'),
    cdd: CDD['lumiere'] ?? null,
    note: 'Approved only. No plat, builder or price. Do not treat any marketing price as a price you can buy at.',
    page: null, plannedSlug: 'lumiere-avenir', phase: 5,
  },
  {
    key: 'le-rivage', name: 'Le Rivage', category: 'future', status: 'approved', pods: 'Pod 19',
    builder: null, builderConfidence: 'none',
    product: '149 lots approved on June 4, 2026', size: null, gated: 'Not verified', age: 'Not verified',
    amenities: 'Not verified', price: null, hoa: hoaEntry('le-rivage'),
    cdd: CDD['le-rivage'] ?? null,
    note: 'Approved only. No plat, builder or price.',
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
