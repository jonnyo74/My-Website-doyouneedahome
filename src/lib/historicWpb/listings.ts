// Listing matching for the Historic West Palm Beach hub.
//
// WHY MAP POSITION, NOT MLS NAMES (checked 2026-12-12 against all 238 active
// single-family listings in ZIPs 33401, 33405 and 33407): the MLS names that
// cover the historic districts also cover homes outside them. "NORTHWOOD ADD"
// spans four districts and homes outside all of them; the neighborhood name
// "SOUTHSIDE" covered 8 homes inside a district and 52 outside. A name search
// would put non-historic homes on a historic page. The MLS "historic
// designation" flag was set on none of the 159 homes outside a district, and on
// too few inside to search by. So a listing belongs to a district when its MLS
// map position falls inside the City of West Palm Beach's own district boundary
// (districtShapes.generated.json, built by scripts/build-historic-wpb-districts.mjs).
//
// Self-contained on purpose (no imports): the API route, the client listings
// component and the node:test suite all load it.

export type LngLat = [number, number]

export interface DistrictShape {
  /** City FACILITYID, e.g. "HD-13". */
  id: string
  name: string
  rings: LngLat[][]
}

/** One active listing as the page needs it. Built by /api/historic-wpb-listings. */
export interface HistoricListing {
  id: number | string
  /** City district id ("HD-13"). */
  district: string
  street: string
  city: string
  postalCode: string
  price: number
  bedrooms: number | null
  bathrooms: number | null
  sqft: number | null
  photo: string | null
  office: string | null
  /** As the listing reports it. null when the listing does not say. */
  pool: boolean | null
  guestHouse: boolean | null
}

/** One closed sale. */
export interface HistoricSale {
  id: number | string
  district: string
  street: string
  soldPrice: number
  /** YYYY-MM-DD */
  soldDate: string
  bedrooms: number | null
  bathrooms: number | null
  sqft: number | null
  photo: string | null
}

export interface HistoricPayload {
  /** ISO time the provider was read. */
  retrieved: string
  listings: HistoricListing[]
  sold: HistoricSale[]
}

/** Even-odd point in polygon over every ring of a shape (holes count as outside). */
export function inShape(p: LngLat, rings: LngLat[][]): boolean {
  let inside = false
  for (const ring of rings) {
    for (let i = 0, k = ring.length - 1; i < ring.length; k = i++) {
      const [xi, yi] = ring[i]
      const [xk, yk] = ring[k]
      if (yi > p[1] !== yk > p[1] && p[0] < ((xk - xi) * (p[1] - yi)) / (yk - yi) + xi) inside = !inside
    }
  }
  return inside
}

/** The district a map position falls in, or undefined. */
export function districtAt(p: LngLat, shapes: DistrictShape[]): DistrictShape | undefined {
  if (!Number.isFinite(p[0]) || !Number.isFinite(p[1]) || (p[0] === 0 && p[1] === 0)) return undefined
  return shapes.find((s) => inShape(p, s.rings))
}

interface ProviderRow {
  id?: number | string
  price?: string | number | null
  soldPrice?: string | number | null
  soldDate?: string | null
  bedrooms?: number | null
  bathrooms?: number | null
  livingAreaSqFt?: number | string | null
  mainPhotoLarge?: string | null
  mainPhoto?: string | null
  listingOfficeName?: string | null
  address?: { fullStreetAddress?: string; city?: string; postalCode?: string; mlsLatitude?: string | number; mlsLongitude?: string | number }
  listingStatus?: { displayStatus?: string; isComingSoonStatus?: boolean }
  listingPropertyType?: { displayPropertyType?: string }
  listingPropertySubType?: { displayPropertySubType?: string }
  listingAttribute?: { hasPoolPrivate?: boolean | null; hasSeparateGuestHouse?: boolean | null }
}

const position = (r: ProviderRow): LngLat => [Number(r.address?.mlsLongitude), Number(r.address?.mlsLatitude)]
const homeKey = (street: string) => street.toUpperCase().replace(/[^A-Z0-9]/g, '')
const sqftOf = (r: ProviderRow) => {
  const n = Number(r.livingAreaSqFt)
  return Number.isFinite(n) && n > 0 ? n : null
}
const flag = (v: boolean | null | undefined) => (v === true ? true : v === false ? false : null)
/** A street address with a house number. A withheld address comes through without one. */
const hasNumber = (s: string | undefined): s is string => !!s && /^\s*\d/.test(s)
const notAHouse = (r: ProviderRow) => /land|vacant|lot|rental|lease|commercial/i.test(`${r.listingPropertyType?.displayPropertyType ?? ''} ${r.listingPropertySubType?.displayPropertySubType ?? ''}`)

/**
 * Provider rows to page listings: only homes shown as Active (the provider
 * files Coming Soon as active, and those cannot be shown), only map positions
 * inside a City district, one card per home, highest price first.
 */
export function toHistoricListings(rows: unknown[], shapes: DistrictShape[]): HistoricListing[] {
  const seen = new Set<string>()
  const out: HistoricListing[] = []
  for (const raw of rows) {
    const r = raw as ProviderRow
    if (r?.listingStatus?.displayStatus !== 'Active' || r.listingStatus.isComingSoonStatus) continue
    if (notAHouse(r)) continue
    const street = r.address?.fullStreetAddress
    const price = Number(r.price)
    if (!hasNumber(street) || r.id == null || !Number.isFinite(price) || price <= 0) continue
    const district = districtAt(position(r), shapes)
    if (!district) continue
    const key = homeKey(street)
    if (seen.has(key)) continue
    seen.add(key)
    out.push({
      id: r.id,
      district: district.id,
      street: street.trim(),
      city: r.address?.city ?? 'West Palm Beach',
      postalCode: r.address?.postalCode ?? '',
      price,
      bedrooms: r.bedrooms ?? null,
      bathrooms: r.bathrooms ?? null,
      sqft: sqftOf(r),
      photo: r.mainPhotoLarge ?? r.mainPhoto ?? null,
      office: r.listingOfficeName ?? null,
      pool: flag(r.listingAttribute?.hasPoolPrivate),
      guestHouse: flag(r.listingAttribute?.hasSeparateGuestHouse),
    })
  }
  return out.sort((a, b) => b.price - a.price)
}

/** A sale date as YYYY-MM-DD, or null. */
export function saleDay(v: string | null | undefined): string | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(v ?? '')
  return m ? m[0] : null
}

/**
 * Provider sold rows to page sales: a sale price and a closing date on or
 * before `today`, inside a City district, one row per home, newest first.
 * `perDistrict` caps each district separately, so a district guide still has
 * its own sales when a busier district fills the newest rows.
 */
export function toHistoricSales(rows: unknown[], shapes: DistrictShape[], today: string, count = 12, perDistrict = Infinity): HistoricSale[] {
  const seen = new Set<string>()
  const out: HistoricSale[] = []
  const sorted = [...(rows as ProviderRow[])].sort((a, b) => (saleDay(b?.soldDate) ?? '').localeCompare(saleDay(a?.soldDate) ?? ''))
  for (const r of sorted) {
    const day = saleDay(r?.soldDate)
    const soldPrice = Number(r?.soldPrice)
    const street = r?.address?.fullStreetAddress
    if (!day || day > today || !(soldPrice > 0) || !hasNumber(street) || r.id == null || notAHouse(r)) continue
    const district = districtAt(position(r), shapes)
    if (!district) continue
    const key = homeKey(street)
    if (seen.has(key)) continue
    if (out.filter((s) => s.district === district.id).length >= perDistrict) continue
    seen.add(key)
    out.push({ id: r.id, district: district.id, street: street.trim(), soldPrice, soldDate: day, bedrooms: r.bedrooms ?? null, bathrooms: r.bathrooms ?? null, sqft: sqftOf(r), photo: r.mainPhotoLarge ?? r.mainPhoto ?? null })
    if (out.length >= count) break
  }
  return out
}

/** A price band offered as a filter. `max` undefined means "and up". */
export interface PriceBand {
  label: string
  min: number
  max?: number
}

export const inBand = (price: number, band: PriceBand): boolean => price >= band.min && (band.max === undefined || price < band.max)

/** Fixed bands for the hub's price filter. */
export const PRICE_BANDS: PriceBand[] = [
  { label: 'Under $750K', min: 0, max: 750_000 },
  { label: '$750K to $1.5M', min: 750_000, max: 1_500_000 },
  { label: '$1.5M to $3M', min: 1_500_000, max: 3_000_000 },
  { label: '$3M and up', min: 3_000_000 },
]

const SEARCH = 'https://search.doyouneedahome.com'

/**
 * Fallback when our district-matched feed fails: the whole City on the search
 * site. Always labelled as a citywide search, because the MLS names for the
 * districts also cover homes outside them.
 */
export const CITYWIDE_SEARCH_URL = `${SEARCH}/search?area=West%20Palm%20Beach&hvl=3&s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][city]=West%20Palm%20Beach&s[locations][0][state]=FL`

/** A listing's page on the search site. */
export const listingUrl = (id: number | string): string => `${SEARCH}/search/detail/${id}`
