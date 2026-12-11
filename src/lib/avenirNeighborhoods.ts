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
import { BUILDER_FACTS } from './avenirBuilders'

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
  approved: 'Approved, not yet selling',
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
  return { text: `${usd(h.headline)} a month${h.note && !h.asOf.includes(h.note) ? ` (${h.note})` : ''}`, as: h.asOf }
}

export const NEIGHBORHOODS: Neighborhood[] = [
  {
    key: 'panther-national', name: 'Panther National', category: 'luxury', status: 'selling', pods: 'Pods 12, 13, 14',
    builder: 'Developer sales (Ohana Real Estate Investors)', builderConfidence: 'builder',
    product: 'Estate homes and custom homesites around a Nicklaus and Justin Thomas golf course',
    size: 'Developer Estate Home plans of 4,494 to 6,235 sq ft indoor',
    gated: 'Gated, with staffed South and East gatehouses', age: 'Not marketed as age-restricted',
    amenities: 'Private club. Membership is required and separate from the purchase; see the Panther National page.',
    price: { text: 'Estate homes and homesites are sold directly by the developer. Starting prices change often; ask us for current figures', as: 'ask us for current figures', source: 'Panther National developer FAQ' },
    hoa: hoaEntry('panther-national'),
    cdd: CDD['panther-national'] ?? null,
    note: 'A full golf community inside Avenir with its own page, lot map, listings and ownership-cost guide. Read that page before comparing it with any other neighborhood here.',
    page: '/communities/panther-national', plannedSlug: 'panther-national', phase: null,
  },
  {
    key: 'apex', name: 'Apex', category: 'luxury', status: 'selling', pods: 'Pod 15',
    builder: 'GL Homes', builderConfidence: 'secondary',
    product: 'Single-family homes on 50 and 62 ft lots, with the Great Egret Clubhouse named by the builder',
    size: '1,905 to 5,502 sq ft, 2 to 5 bedrooms (GL Homes plan pages)',
    gated: BUILDER_FACTS['apex'].gated, age: BUILDER_FACTS['apex'].age,
    amenities: 'No clubhouse of its own. GL Homes names the Great Egret Clubhouse for residents; Apex pays no Avenir Clubhouse assessment',
    price: BUILDER_FACTS['apex'].price,
    hoa: hoaEntry('apex'),
    cdd: CDD['apex'] ?? null,
    note: 'The largest neighborhood in Avenir by District lot count (562 against 470 for Esprit and 469 for Regency). It has no clubhouse of its own, two lot widths, and the builder selling alongside resale homes.',
    page: '/communities/apex-avenir', plannedSlug: 'apex-avenir', phase: 2,
  },
  {
    key: 'coral-isles', name: 'Coral Isles', category: 'luxury', status: 'selling', pods: 'Pod 4',
    builder: 'Kenco Communities', builderConfidence: 'city',
    product: 'Estate homes on larger, lake-oriented homesites',
    size: null, gated: BUILDER_FACTS['coral-isles'].gated, age: BUILDER_FACTS['coral-isles'].age,
    amenities: 'Ask the association which clubhouse access applies',
    price: BUILDER_FACTS['coral-isles'].price,
    hoa: hoaEntry('coral-isles'),
    cdd: CDD['coral-isles'] ?? null,
    note: 'One of the earliest estate neighborhoods. Closed sales in the MLS have run from about $1.6 million to $3.7 million, so price depends heavily on lot and lake position.',
    page: '/communities/coral-isles-avenir', plannedSlug: 'coral-isles-avenir', phase: 2,
  },
  {
    key: 'orchid-isles', name: 'Orchid Isles', category: 'luxury', status: 'approved', pods: 'Pod 18',
    builder: 'GL Homes (42 homes) and DiVosta have both announced homes here; the lot split is not published', builderConfidence: 'builder',
    product: 'Estate single-family homes, about 101 to 104 homes',
    size: '4,400 to 7,000+ sq ft', gated: BUILDER_FACTS['orchid-isles'].gated, age: BUILDER_FACTS['orchid-isles'].age,
    amenities: 'DiVosta says residents use Avenir’s community-wide clubhouse, and GL Homes names the Great Egret Clubhouse. The parcel does not pay the Avenir Clubhouse assessment, so confirm access terms in writing',
    price: BUILDER_FACTS['orchid-isles'].price,
    hoa: hoaEntry('orchid-isles'),
    cdd: CDD['orchid-isles'] ?? null,
    note: 'Both GL Homes and DiVosta have announced homes here, and their lot counts add up to the 104 platted lots. Which lots belong to which builder is not published. Check the live MLS feed on this page for current listings and closings.',
    page: '/communities/orchid-isles-avenir', plannedSlug: 'orchid-isles-avenir', phase: 2,
  },
  {
    key: 'lambiance', name: 'L’Ambiance', category: 'traditional', status: 'selling', pods: 'Pod 20',
    builder: 'Kolter Homes', builderConfidence: 'builder',
    product: 'Single-family homes on 55 and 65 ft lots',
    size: '2 to 6 bedrooms (Kolter)', gated: BUILDER_FACTS['lambiance'].gated, age: BUILDER_FACTS['lambiance'].age,
    amenities: 'Ask the association which clubhouse access applies',
    price: BUILDER_FACTS['lambiance'].price,
    hoa: hoaEntry('lambiance'),
    cdd: CDD['lambiance'] ?? null,
    note: 'Among the lowest CDD totals in Avenir, because it carries no clubhouse assessment. The MLS spelling varies (Lambiance, L’Ambiance, LAmbiance), which is why searches miss homes.',
    page: '/communities/lambiance-avenir', plannedSlug: 'lambiance-avenir', phase: 2,
  },
  {
    key: 'solana-bay', name: 'Solana Bay', category: 'traditional', status: 'selling', pods: 'Pod 9',
    builder: 'Akel Homes', builderConfidence: 'secondary',
    product: 'Lakefront single-family homes, 118 homesites',
    size: '2,274 to 4,200 sq ft', gated: BUILDER_FACTS['solana-bay'].gated, age: BUILDER_FACTS['solana-bay'].age,
    amenities: 'Ask the association which clubhouse access applies',
    price: BUILDER_FACTS['solana-bay'].price,
    hoa: hoaEntry('solana-bay'),
    cdd: CDD['solana-bay'] ?? null,
    note: 'Most homes are complete and now trade as resales, roughly $1.1 million to $2.1 million.',
    page: '/communities/solana-bay-avenir', plannedSlug: 'solana-bay-avenir', phase: 2,
  },
  {
    key: 'avondale', name: 'Avondale', category: 'traditional', status: 'selling', pods: 'Pods 6, 7, 8',
    builder: 'DiVosta Homes (Pulte Home Company on City documents)', builderConfidence: 'city',
    product: 'Single-family homes, 390 lots',
    size: '2,019 to 3,427 sq ft', gated: BUILDER_FACTS['avondale'].gated, age: BUILDER_FACTS['avondale'].age,
    amenities: 'Ask the association which clubhouse access applies',
    price: BUILDER_FACTS['avondale'].price,
    hoa: hoaEntry('avondale'),
    cdd: CDD['avondale'] ?? null,
    note: 'A DiVosta neighborhood with a long resale record. Its recently sold list is the most useful comparison for pricing a resale against new inventory.',
    page: '/communities/avondale-avenir', plannedSlug: 'avondale-avenir', phase: 2,
  },
  {
    key: 'la-terre', name: 'La Terre', category: 'traditional', status: 'established', pods: 'Pod 2 (county)',
    builder: 'K. Hovnanian Homes', builderConfidence: 'secondary',
    product: 'K. Hovnanian single- and two-story homes, 92 homes', size: 'About 2,500 to 4,100 sq ft per builder marketing', gated: BUILDER_FACTS['la-terre'].gated, age: BUILDER_FACTS['la-terre'].age,
    amenities: 'Pays the Avenir Clubhouse assessment (Blue Heron). Neighborhood amenities are limited', price: BUILDER_FACTS['la-terre'].price,
    hoa: hoaEntry('la-terre'),
    cdd: CDD['la-terre'] ?? null,
    note: 'County records show every lot improved. K. Hovnanian built 92 homes here, with build years of 2022 to 2024. There is no builder inventory, so this is a resale market.',
    page: '/communities/la-terre-avenir', plannedSlug: 'la-terre-avenir', phase: 3,
  },
  {
    key: 'watermark', name: 'Watermark', category: 'traditional', status: 'established', pods: 'Pod 1 (county)',
    builder: 'Toll Brothers', builderConfidence: 'secondary',
    product: 'Toll Brothers single-family homes on 70 ft homesites, 98 homes', size: 'About 3,450 to 4,000 sq ft in the original plans', gated: BUILDER_FACTS['watermark'].gated, age: BUILDER_FACTS['watermark'].age,
    amenities: 'Pays the Avenir Clubhouse assessment (Blue Heron). Neighborhood amenities are limited', price: BUILDER_FACTS['watermark'].price,
    hoa: hoaEntry('watermark'),
    cdd: CDD['watermark'] ?? null,
    note: 'County records show every lot improved. Toll Brothers opened sales here in 2020 for 98 homes. There is no builder inventory, so this is a resale market. The MLS files some homes as “Watermark by Toll Brs at Avenir” and others only under the generic Avenir plat.',
    page: '/communities/watermark-avenir', plannedSlug: 'watermark-avenir', phase: 3,
  },
  {
    key: 'windgate', name: 'Windgate', category: 'traditional', status: 'established', pods: 'Pod 3 (county)',
    builder: 'Toll Brothers', builderConfidence: 'secondary',
    product: 'Toll Brothers one- and two-story single-family homes, 119 homes', size: 'About 2,285 to 2,930 sq ft in the original Toll plans', gated: BUILDER_FACTS['windgate'].gated, age: BUILDER_FACTS['windgate'].age,
    amenities: 'Pays the Avenir Clubhouse assessment (Blue Heron). Neighborhood amenities are limited', price: BUILDER_FACTS['windgate'].price, hoa: hoaEntry('windgate'),
    cdd: CDD['windgate'] ?? null,
    note: 'County records show all but one lot improved. Toll Brothers sold 119 homes here from about 2020. There is no builder inventory, so this is a resale market.',
    page: '/communities/windgate-avenir', plannedSlug: 'windgate-avenir', phase: 3,
  },
  {
    key: 'regency', name: 'Regency at Avenir', category: 'active-adult', status: 'selling', pods: 'Pod 5',
    builder: 'Toll Brothers', builderConfidence: 'builder',
    product: 'Age-restricted (55+) single-family homes, 469 homes: Palms and Tradewinds collections',
    size: 'Palms 1,883 to 2,421 sq ft; Tradewinds 2,538 to 2,973 sq ft (Toll Brothers)', gated: BUILDER_FACTS['regency'].gated, age: BUILDER_FACTS['regency'].age,
    amenities: 'Its own resort-style amenity center: pool, fitness, tennis, pickleball, bocce, ballroom and café (Toll Brothers)',
    price: BUILDER_FACTS['regency'].price,
    hoa: hoaEntry('regency'),
    cdd: CDD['regency'] ?? null,
    note: 'Lowest CDD total in Avenir, because Regency pays no clubhouse assessment: it has its own amenity center. The deepest resale market of any neighborhood.',
    page: '/communities/regency-avenir', plannedSlug: 'regency-avenir', phase: 2,
  },
  {
    key: 'esprit', name: 'Esprit', category: 'active-adult', status: 'selling', pods: 'Pod 16',
    builder: 'Kolter Homes', builderConfidence: 'city',
    product: 'Age-restricted single-family homes: 491 homesites per the City, 470 lots per the District',
    size: null, gated: BUILDER_FACTS['esprit'].gated, age: BUILDER_FACTS['esprit'].age,
    amenities: 'A private neighborhood clubhouse and guardhouse are planned; ask Kolter for the current schedule',
    price: BUILDER_FACTS['esprit'].price,
    hoa: hoaEntry('esprit'),
    cdd: CDD['esprit'] ?? null,
    note: 'Most homes are new or still being built, so county records lag the street. Ask about the clubhouse timeline and what dues become once it opens.',
    page: '/communities/esprit-avenir', plannedSlug: 'esprit-avenir', phase: 2,
  },
  {
    key: 'longview', name: 'Longview', category: 'traditional', status: 'approved', pods: 'Pod 10',
    builder: 'WL Homes (per marketing)', builderConfidence: 'secondary',
    product: 'Single-family homes, 230 platted lots of about 77 ft wide', size: null, gated: 'Described as not gated by brokers', age: 'Not marketed as age-restricted',
    amenities: 'Ask the association which clubhouse access applies', price: null, hoa: hoaEntry('longview'),
    cdd: CDD['longview'] ?? null,
    note: 'The CDD total rose for FY 2026/27 when new debt was assigned.',
    page: null, plannedSlug: 'longview-avenir', phase: 4,
  },
  {
    key: 'stone-gate', name: 'Stone Gate', category: 'traditional', status: 'approved', pods: 'Pod 11',
    builder: 'WL Homes (per marketing)', builderConfidence: 'secondary',
    product: 'Single-family homes, 137 lots', size: null, gated: 'Gating not stated; ask before you assume', age: 'Not marketed as age-restricted',
    amenities: 'Ask the association which clubhouse access applies', price: null, hoa: hoaEntry('stone-gate'),
    cdd: CDD['stone-gate'] ?? null,
    note: 'The City has approved the site plan.',
    page: null, plannedSlug: 'stone-gate-avenir', phase: 4,
  },
  {
    key: 'lake-ridge', name: 'Lake Ridge', category: 'traditional', status: 'selling', pods: 'Pod 21',
    builder: 'WL Homes (per marketing)', builderConfidence: 'secondary',
    product: 'Single-family homes, 195 to 204 platted lots', size: null, gated: 'Gating not stated; ask before you assume', age: 'Not marketed as age-restricted',
    amenities: 'Ask the association which clubhouse access applies', price: null, hoa: hoaEntry('lake-ridge'),
    cdd: CDD['lake-ridge'] ?? null,
    note: 'The MLS files this neighborhood under inconsistent names (“Lake Ridge”, “Avenir Pod”), so a search by name can miss homes. We can search by street instead.',
    page: null, plannedSlug: 'lake-ridge-avenir', phase: 4,
  },
  {
    key: 'essex', name: 'Essex', category: 'townhome', status: 'approved', pods: 'Town Center Parcel B',
    builder: 'FC Avenir, LLC on City documents; the builder for the for-sale units is not yet named in public materials', builderConfidence: 'none',
    product: '250 townhomes approved (county plat: “Avenir Parcel B Townhomes”)', size: null, gated: 'Described as gated by a broker', age: 'Not marketed as age-restricted',
    amenities: 'Ask the association which clubhouse access applies', price: null, hoa: hoaEntry('essex'),
    cdd: CDD['essex'] ?? null,
    note: 'The only townhome product in the plan. Which units will be for sale and which will be rentals has not been made public.',
    page: null, plannedSlug: 'essex-avenir', phase: 4,
  },
  {
    key: 'lumiere', name: 'Lumiere', category: 'future', status: 'approved', pods: 'Pod 17',
    builder: null, builderConfidence: 'none',
    product: '144 lots approved by the City; 50 to 60 ft lots per council discussion', size: null, gated: 'Gating not yet stated', age: 'Age rules not yet stated',
    amenities: 'Ask the association which clubhouse access applies', price: null, hoa: hoaEntry('lumiere'),
    cdd: CDD['lumiere'] ?? null,
    note: 'Approved by the City but not yet platted, with no builder or pricing announced. Treat any early marketing price as an estimate, not an offer.',
    page: null, plannedSlug: 'lumiere-avenir', phase: 5,
  },
  {
    key: 'le-rivage', name: 'Le Rivage', category: 'future', status: 'approved', pods: 'Pod 19',
    builder: null, builderConfidence: 'none',
    product: '149 lots approved by the City', size: null, gated: 'Gating not yet stated', age: 'Age rules not yet stated',
    amenities: 'Ask the association which clubhouse access applies', price: null, hoa: hoaEntry('le-rivage'),
    cdd: CDD['le-rivage'] ?? null,
    note: 'Approved by the City but not yet platted, with no builder or pricing announced.',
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
