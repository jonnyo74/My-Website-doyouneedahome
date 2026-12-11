// The one place Avenir's shared amenities are described: the two master clubhouses and the Town Center.
// Every Avenir page (hub, map, neighborhood pages, FAQs, JSON-LD) reads from here, so a status or
// an access rule is changed once. Pure data; no imports besides the cost list that decides who pays
// the Avenir Clubhouse assessment.
//
// Wording rules for this file (enforced by avenirAmenities.test.ts):
//  - A facility that is open is described in the present tense. No "planned", "coming soon",
//    "under construction", "recently opened" or "brand new" for the two clubhouses or Publix.
//  - Opening dates are permanent calendar dates, kept as history, never as news.
//  - Access is never assumed. A neighborhood only "has access" where a document says so.

import { CLUBHOUSE_CHARGED } from './avenirCosts.ts'

export const AMENITIES_CHECKED = 'December 10, 2026'

export const AMENITY_URLS = {
  clubhouses: 'https://avenirpbg.com/clubhouses/',
  greatEgretAnnouncement: 'https://avenirpbg.com/the-great-egret-clubhouse-debuts-as-avenirs-new-social-and-wellness-destination/',
  townCenter: 'https://avenirpbg.com/town-center/',
  publixStore: 'https://www.publix.com/locations/1800-avenir-town-center',
  publixOpening: 'https://corporate.publix.com/newsroom/news-stories/05212026---publix-opens-new-store-in-palm-beach-gardens-florida',
  cddClubhouse: 'https://avenircdd.org/',
  tenantReport: 'https://www.yahoo.com/news/articles/restaurants-shops-opening-soon-palm-133402031.html',
} as const

export type AmenityStatus = 'Open' | 'Under construction' | 'Confirm'
export type AmenityScope = 'Neighborhood only' | 'Avenir community-wide' | 'Optional or paid' | 'Not included'
export interface AmenityItem { name: string; text: string; scope: AmenityScope; status?: AmenityStatus; href?: string; hrefLabel?: string }

// ── The two master clubhouses ────────────────────────────────────────────

export const BLUE_HERON = {
  name: 'Blue Heron Clubhouse',
  aka: 'the Avenir Clubhouse',
  address: '12255 Avenir Drive',
  sqft: '16,000 sq ft',
  opened: 'March 1, 2022',
  features:
    'a resort-style pool with waterfalls, an eight-person spa, a two-lane lap pool, a kids zone and splash pad, a fitness center, an event hall and clubroom, eight tennis courts, six pickleball courts, a fire pit and event lawns',
  fee: '$3,727.50 for FY 2025/26',
} as const

export const GREAT_EGRET = {
  name: 'Great Egret Clubhouse',
  serves: 'Avenir’s western neighborhoods',
  acres: 13,
  opened: 'August 2026',
  features:
    'a full-service restaurant with indoor and outdoor bars, a resort-style pool with beach entry and a spa, a lap pool and cabanas, nine tennis courts, twelve pickleball courts, an indoor sports complex with a full-size basketball court, fitness and group fitness studios, a spa with a steam room, wood sauna and nail and hair salons, card salons, a teen room, a pro shop, a playground and a party pavilion',
  /** The county parcel the map labels "Avenir West Clubhouse". Matched on name and location, not on a published street address. */
  countyParcel: 'Avenir West Clubhouse, 13475 Avenir Drive',
} as const

// ── Who has access to what ───────────────────────────────────────────────
// Blue Heron: from the District's list of parcels that pay the Avenir Clubhouse assessment.
// Great Egret: only where a builder release or the neighborhood's own page says residents have access.
// Neither clubhouse publishes membership, fee or eligibility terms for the other neighborhoods.

export type GreatEgretAccess = 'builder-states-access' | 'not-stated'

export const GREAT_EGRET_ACCESS: Record<string, { access: GreatEgretAccess; source: string }> = {
  apex: { access: 'builder-states-access', source: 'GL Homes release, August 10, 2026' },
  esprit: { access: 'builder-states-access', source: 'Kolter Homes’ grand-opening release, written before the clubhouse opened' },
  lambiance: { access: 'builder-states-access', source: 'Kolter Homes’ L’Ambiance page' },
  'orchid-isles': { access: 'builder-states-access', source: 'GL Homes releases, November 2026' },
  'coral-isles': { access: 'not-stated', source: '' },
  avondale: { access: 'not-stated', source: '' },
  regency: { access: 'not-stated', source: '' },
  'solana-bay': { access: 'not-stated', source: '' },
  watermark: { access: 'not-stated', source: '' },
  windgate: { access: 'not-stated', source: '' },
  'la-terre': { access: 'not-stated', source: '' },
}

export const paysBlueHeron = (key: string) => (CLUBHOUSE_CHARGED as readonly string[]).includes(key)

/** One-sentence access rule for the hub FAQ and the amenity group intro. */
export const ACCESS_SUMMARY =
  'Access depends on the neighborhood. Blue Heron serves the neighborhoods that pay the District’s Avenir Clubhouse assessment. Great Egret is described as serving Avenir’s western neighborhoods, and access is stated in writing only for some of them. Regency has its own clubhouse, Esprit is building one, and Panther National is a separate private club. No Avenir page assumes that every resident can use both clubhouses.'

const HUB_AMENITIES = '/communities/avenir#amenities'

export function blueHeronItem(key: string): AmenityItem {
  const where = `${BLUE_HERON.name}, also called ${BLUE_HERON.aka}, is the District-run clubhouse at ${BLUE_HERON.address}.`
  const base = { name: `${BLUE_HERON.name} (${BLUE_HERON.aka})`, status: 'Open' as const, href: HUB_AMENITIES, hrefLabel: 'Facilities and fees on the Avenir guide' }
  if (paysBlueHeron(key)) {
    return {
      ...base,
      text: `${where} This parcel is on the District’s list that pays the Avenir Clubhouse assessment, which is part of the yearly charge in the cost table. Guest rules and any further fees are in the District’s fee schedule.`,
      scope: 'Avenir community-wide',
    }
  }
  return {
    ...base,
    text: `${where} This parcel is not on the District’s list that pays the Avenir Clubhouse assessment, so access is not included in the yearly District charge. The District’s fee schedule lists a non-resident patron fee (${BLUE_HERON.fee}). Ask the association what applies to a household here.`,
    scope: 'Optional or paid',
  }
}

export function greatEgretItem(key: string): AmenityItem {
  const a = GREAT_EGRET_ACCESS[key]
  const base = { name: GREAT_EGRET.name, status: 'Open' as const, href: HUB_AMENITIES, hrefLabel: 'Facilities on the Avenir guide' }
  const lead = `${GREAT_EGRET.name} opened in ${GREAT_EGRET.opened} and is described as serving ${GREAT_EGRET.serves}.`
  if (a?.access === 'builder-states-access') {
    return {
      ...base,
      text: `${lead} Access for this neighborhood is stated by its builder (${a.source}). Membership, fees and guest rules are not published, so confirm them in writing.`,
      scope: 'Avenir community-wide',
    }
  }
  return {
    ...base,
    text: `${lead} No document we read states whether this neighborhood has access, or on what terms. Confirm it in writing before you rely on it.`,
    scope: 'Optional or paid',
  }
}

// ── Avenir Town Center ───────────────────────────────────────────────────

export type TenantStatus = 'Open' | 'Listed'
export interface Tenant { name: string; status: TenantStatus; kind: string; note: string; confirmed: boolean }

/**
 * Open status: Publix and Publix Liquors are confirmed by Publix. The other "Open" tenants rest on
 * a Palm Beach Post report updated November 12, 2026 and are marked "Reported". "Listed" means the
 * developer lists the business at the Town Center and an opening was not confirmed.
 */
export const TOWN_CENTER_TENANTS: Tenant[] = [
  { name: 'Publix', status: 'Open', kind: 'Supermarket and pharmacy', note: 'Store 1800, 12535 Northlake Blvd. Opened May 21, 2026. 48,387 sq ft.', confirmed: true },
  { name: 'Publix Liquors', status: 'Open', kind: 'Liquor store', note: '12525 Northlake Blvd, Suite 130.', confirmed: true },
  { name: 'Walgreens', status: 'Open', kind: 'Pharmacy', note: 'Reported open by two local sources. No opening date confirmed.', confirmed: false },
  { name: 'H&H Bagels', status: 'Open', kind: 'Bagels', note: 'Reported open since August 2026.', confirmed: false },
  { name: 'Carmela Coffee', status: 'Open', kind: 'Coffee', note: 'Reported open.', confirmed: false },
  { name: 'Velocity Community Credit Union', status: 'Open', kind: 'Banking', note: 'Reported open since August 2026.', confirmed: false },
  { name: 'Field of Greens', status: 'Open', kind: 'Salads and healthy dining', note: 'Reported open since September 2026.', confirmed: false },
  { name: 'Smoke & Maple Gastropub', status: 'Open', kind: 'Dining', note: 'Reported open since October 2026.', confirmed: false },
  { name: 'Mr. Golf Cart', status: 'Open', kind: 'Golf carts', note: 'Reported open since October 2026.', confirmed: false },
  { name: 'Venetian Nail Spa', status: 'Open', kind: 'Nail spa', note: 'Reported open since November 2026.', confirmed: false },
  { name: 'deFabrique Aesthetic Dentistry', status: 'Open', kind: 'Dental', note: 'Reported open.', confirmed: false },
  { name: 'ManCave for Men', status: 'Open', kind: 'Barber', note: 'Reported open.', confirmed: false },
  { name: 'Marciano Optique at Avenir', status: 'Open', kind: 'Eyewear', note: 'Reported open.', confirmed: false },
  { name: 'Go N Postal', status: 'Listed', kind: 'Postal and shipping', note: 'Listed by the developer. A postal store was reported open under a different name, so the match is not certain.', confirmed: false },
  { name: 'Seppe Pizza Bar', status: 'Listed', kind: 'Dining', note: 'Listed by the developer. Opening not confirmed.', confirmed: false },
  { name: 'Kevin James Salon', status: 'Listed', kind: 'Salon', note: 'Listed by the developer. Opening not confirmed.', confirmed: false },
  { name: 'Sloan’s Ice Cream', status: 'Listed', kind: 'Dessert', note: 'Listed by the developer. Opening not confirmed.', confirmed: false },
  { name: 'Tenka Sushi', status: 'Listed', kind: 'Dining', note: 'Listed by the developer. Opening not confirmed.', confirmed: false },
  { name: 'C.R. Chicks', status: 'Listed', kind: 'Dining', note: 'Listed by the developer. Opening not confirmed.', confirmed: false },
]

export const TOWN_CENTER_OPEN = TOWN_CENTER_TENANTS.filter((t) => t.status === 'Open')
export const TOWN_CENTER_LISTED = TOWN_CENTER_TENANTS.filter((t) => t.status === 'Listed')

export const TOWN_CENTER_SUMMARY =
  'Avenir Town Center is open on Northlake Boulevard, anchored by Publix and Publix Liquors, with a pharmacy, coffee, bagels, banking, dining, personal services and more. It continues to add tenants and buildings in phases. The developer’s approvals allow about 200,000 square feet of retail and up to 1.8 million square feet of offices.'

export const TOWN_CENTER_OPEN_NAMES = TOWN_CENTER_OPEN.map((t) => t.name).join(', ')

export function townCenterItem(): AmenityItem {
  return {
    name: 'Avenir Town Center',
    text: 'Publix and Publix Liquors are open at Avenir Town Center on Northlake Boulevard, outside the neighborhood gates. Other tenants and their status are on the Avenir guide.',
    scope: 'Avenir community-wide',
    status: 'Open',
    href: '/communities/avenir#town-center',
    hrefLabel: 'Town Center status on the Avenir guide',
  }
}

/** Items every neighborhood page shows for the shared amenities, in order. */
export const sharedAmenityItems = (key: string): AmenityItem[] => [
  blueHeronItem(key),
  greatEgretItem(key),
  townCenterItem(),
]
