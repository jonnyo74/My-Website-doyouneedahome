// Listing matching for PGA National and its neighborhoods.
//
// WHY ADDRESSES, NOT MLS NAMES (checked 2026-12-05 against 3,128 active and
// sold MLS entries in ZIP 33418): agents enter one PGA National neighborhood
// under dozens of names. Burwick alone appears as "PGA RESORT COMMUNITY 3",
// "Burwick at PGA National", "Burwik at PGA National", "PGA NATIONAL -BERWICK"
// and plain "PGA National". No list of names can be complete, and the provider
// has no street filter. So a listing belongs to a neighborhood when its street
// address is one of that neighborhood's county parcels
// (src/lib/pgaNationalAddresses.generated.json, built by
// scripts/build-pga-national-data.py from the county parcel layer).
//
// Self-contained on purpose (no imports): the API route, the client listings
// component and the node:test suite all load it.

/** One listing as the page needs it. Built by /api/pga-listings. */
export interface PgaListing {
  id: number | string
  /** Neighborhood key from the address index (a guide slug or a directory key). */
  neighborhood: string
  street: string
  city: string
  postalCode: string
  price: number
  bedrooms: number | null
  bathrooms: number | null
  sqft: number | null
  photo: string | null
  office: string | null
  subType: string | null
}

export interface PgaListingsPayload {
  /** ISO time the provider was read. */
  retrieved: string
  listings: PgaListing[]
}

const SUFFIX: Record<string, string> = {
  ROAD: 'RD', DRIVE: 'DR', LANE: 'LN', COURT: 'CT', CIRCLE: 'CIR', PLACE: 'PL', TERRACE: 'TER',
  BOULEVARD: 'BLVD', TRACE: 'TRCE', COVE: 'CV', AVENUE: 'AVE', SAINT: 'ST',
  NORTH: 'N', SOUTH: 'S', EAST: 'E', WEST: 'W',
}

/**
 * County and MLS spell the same address differently ("123 Glencairn Road" and
 * "123 GLENCAIRN RD"). Must stay in step with norm_addr() in
 * scripts/build-pga-national-data.py, which writes the index keys.
 */
export function normalizeAddress(address: string | null | undefined): string {
  const a = (address ?? '')
    .toUpperCase()
    .replace(/[^A-Z0-9 ]/g, '')
    .replace(/\s+(UNIT|APT|STE)\s*\S+$/, '')
    .trim()
  return a
    .split(/\s+/)
    .filter(Boolean)
    .map((t) => SUFFIX[t] ?? t)
    .join(' ')
}

/**
 * The neighborhood key for an address, or undefined when the address is not a
 * PGA National parcel. A condo is often listed with its unit number after the
 * street ("208 Brackenwood Ter 208"), so up to two trailing tokens are dropped
 * when the whole string does not match.
 */
const DIRECTIONS = new Set(['N', 'S', 'E', 'W', 'NE', 'NW', 'SE', 'SW'])
const looseKey = (normalized: string): string => normalized.split(' ').sort().join(' ')

/**
 * The same index keyed without word order, for addresses the MLS writes in a
 * different order from the county ("9 Lexington E Lane F" for "9 LEXINGTON LN E F").
 * Keys that collide are dropped, so a loose match is never a guess.
 */
export function looseIndex(index: Record<string, string>): Record<string, string> {
  const out: Record<string, string> = {}
  const clash = new Set<string>()
  for (const [k, v] of Object.entries(index)) {
    const key = looseKey(k)
    if (out[key] !== undefined && out[key] !== v) clash.add(key)
    out[key] = v
  }
  for (const k of clash) delete out[k]
  return out
}

/**
 * The neighborhood key for an address, or undefined when the address is not a
 * PGA National parcel. A condo is often listed with its unit number after the
 * street ("208 Brackenwood Ter 208"), so up to two trailing tokens are dropped
 * when the whole string does not match.
 */
export function neighborhoodFor(address: string | null | undefined, index: Record<string, string>, loose?: Record<string, string>): string | undefined {
  const a = normalizeAddress(address)
  // A withheld address comes through as ".. Alford Court": no house number, no match.
  if (!a || !/^\d/.test(a)) return undefined
  const direct = (key: string): string | undefined => index[key] ?? loose?.[looseKey(key)]
  if (direct(a)) return direct(a)
  const t = a.split(' ')
  // The county drops street directions ("26 CAMBRIA RD"); the MLS keeps them
  // ("26 Cambria W Road"). No two PGA National homes differ only by direction.
  const plain = t.filter((x, i) => i === 0 || !DIRECTIONS.has(x))
  if (plain.length !== t.length && direct(plain.join(' '))) return direct(plain.join(' '))
  // A street name typed without its plural ("Eagleton Estate Boulevard").
  for (let i = 1; i < plain.length - 1; i++) {
    const alt = [...plain]
    alt[i] = alt[i].endsWith('S') ? alt[i].slice(0, -1) : `${alt[i]}S`
    if (direct(alt.join(' '))) return direct(alt.join(' '))
  }
  // A condo listed with its unit after the street ("208 Brackenwood Ter 208").
  for (const drop of [1, 2]) {
    if (t.length - drop < 3) break
    const hit = index[t.slice(0, t.length - drop).join(' ')]
    if (hit) return hit
  }
  return undefined
}

interface ProviderRow {
  id?: number | string
  price?: string | number | null
  bedrooms?: number | null
  bathrooms?: number | null
  livingAreaSqFt?: number | string | null
  mainPhotoLarge?: string | null
  mainPhoto?: string | null
  listingOfficeName?: string | null
  address?: { fullStreetAddress?: string; city?: string; postalCode?: string }
  listingStatus?: { displayStatus?: string; isComingSoonStatus?: boolean }
  listingPropertySubType?: { displayPropertySubType?: string }
}

/**
 * Provider rows to page listings: only homes shown as Active (the provider
 * files Coming Soon as active, and those cannot be shown), only addresses in
 * the index, one card per home (a home entered in two MLSs comes back twice),
 * highest price first.
 */
export function toPgaListings(rows: unknown[], index: Record<string, string>, loose?: Record<string, string>): PgaListing[] {
  const seen = new Set<string>()
  const out: PgaListing[] = []
  for (const raw of rows) {
    const r = raw as ProviderRow
    if (r?.listingStatus?.displayStatus !== 'Active' || r.listingStatus.isComingSoonStatus) continue
    const street = r.address?.fullStreetAddress
    const neighborhood = neighborhoodFor(street, index, loose)
    const price = Number(r.price)
    if (!neighborhood || !street || r.id == null || !Number.isFinite(price) || price <= 0) continue
    const key = normalizeAddress(street)
    if (seen.has(key)) continue
    seen.add(key)
    const sqft = Number(r.livingAreaSqFt)
    out.push({
      id: r.id,
      neighborhood,
      street: street.trim(),
      city: r.address?.city ?? 'Palm Beach Gardens',
      postalCode: r.address?.postalCode ?? '',
      price,
      bedrooms: r.bedrooms ?? null,
      bathrooms: r.bathrooms ?? null,
      sqft: Number.isFinite(sqft) && sqft > 0 ? sqft : null,
      photo: r.mainPhotoLarge ?? r.mainPhoto ?? null,
      office: r.listingOfficeName ?? null,
      subType: r.listingPropertySubType?.displayPropertySubType ?? null,
    })
  }
  return out.sort((a, b) => b.price - a.price)
}

/** A price band offered as a filter. `max` undefined means "and up". */
export interface PriceBand {
  label: string
  min: number
  max?: number
}

export const inBand = (price: number, band: PriceBand): boolean => price >= band.min && (band.max === undefined || price < band.max)

const short = (n: number): string => (n >= 1_000_000 ? `$${(n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : n % 100_000 === 0 ? 1 : 2)}M` : `$${Math.round(n / 1000)}K`)

/** Bands from cut points: [1e6, 1.5e6] gives "Under $1M", "$1M to $1.5M", "$1.5M and up". */
export function bandsFrom(cuts: number[]): PriceBand[] {
  const bands: PriceBand[] = [{ label: `Under ${short(cuts[0])}`, min: 0, max: cuts[0] }]
  for (let i = 0; i < cuts.length - 1; i++) bands.push({ label: `${short(cuts[i])} to ${short(cuts[i + 1])}`, min: cuts[i], max: cuts[i + 1] })
  bands.push({ label: `${short(cuts[cuts.length - 1])} and up`, min: cuts[cuts.length - 1] })
  return bands
}

const SEARCH = 'https://search.doyouneedahome.com'

/** A listing's page on the search site. */
export const listingUrl = (id: number | string): string => `${SEARCH}/search/detail/${id}`

export interface SearchLocation { community?: string; subdivision?: string; city: string; state: string }

/**
 * A search-site URL for a set of MLS location names, optionally in a price
 * band. Location names are OR'd by the provider.
 */
export function searchUrl(locations: SearchLocation[], opts: { band?: PriceBand; area?: string; sold?: boolean } = {}): string {
  let url = `${SEARCH}/search?area=${encodeURIComponent(opts.area ?? 'PGA National')}&hvl=3&s[page]=1`
  url += opts.sold ? '&s[includePending]=f&s[soldOnly]=true&s[orderBy]=soldDate%2Cdesc' : '&s[orderBy]=sourceCreationDate%2Cdesc'
  locations.forEach((loc, i) => {
    for (const [k, v] of Object.entries(loc)) url += `&s[locations][${i}][${k}]=${encodeURIComponent(v)}`
  })
  if (opts.band?.min) url += `&s[minPrice]=${opts.band.min}`
  if (opts.band?.max) url += `&s[maxPrice]=${opts.band.max}`
  return url
}
