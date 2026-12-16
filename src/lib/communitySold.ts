// One standard for "Recently Sold" on any community page.
//
// WHAT IT DOES
//  * Builds the provider (Ylopo IDX) sold searches for a community from a small
//    config, and decides which returned rows may be shown.
//  * The data is the live feed the site's search already uses, read in the
//    visitor's browser (`soldOnly: true`), so a new closing appears on its own
//    with no edit and no deploy. Nothing in this file is sale data.
//
// HOW A COMMUNITY PLUGS IN
//  * `locations`: provider-valid names, as for the live-listing feed.
//  * `propertyTypes`: ['house'] for homes ('townhouse' may be added where a
//    community has townhomes), ['land'] for vacant homesites. Land is never mixed: the provider treats them as separate result sets.
//  * `nameScope` (optional): the community's MLS names. A row passes when the MLS
//    itself files it under one of them.
//  * `streets` (optional): county-recorded street ownership. The MLS often files
//    a home under a plat that several neighborhoods share, which a name cannot
//    place. The street can. A row on this neighborhood's streets passes; a row on
//    another neighborhood's streets never does, whatever the MLS calls it.
//
// WHAT IS NEVER SHOWN
//  * Anything without a sale price and a closing date, or a closing date in the
//    future. Land in a homes widget. Another neighborhood's streets.
//  * Nothing is ever substituted when a community is thin: fewer than six cards
//    is the honest answer.

import { inScope, type AbacoaScope, type ProviderListing, type ScopeLocation, inRing } from './abacoaScopes.ts'

export { inRing }

export interface StreetOwnership {
  /** Normalized street name (see streetKey) → neighborhood key. */
  index: Record<string, string>
  /** The neighborhood this widget is for. */
  owner: string
}

export interface SoldConfig {
  id: string
  /** Visitor-facing name: "Recently Sold Homes in {name}". */
  name: string
  locations: ScopeLocation[]
  /** Leave empty for every residential type (condo MLS rows are not always sub-typed). */
  propertyTypes: ('house' | 'townhouse' | 'condo')[] | ['land']
  nameScope?: AbacoaScope
  streets?: StreetOwnership
  /**
   * Optional outer ring [lng, lat] from an official boundary. A row whose
   * coordinates fall outside it is dropped: a plat or neighborhood name in the
   * MLS can reach past the line a page describes.
   */
  within?: [number, number][]
  /** With `within`: drop a row with no usable position instead of passing it. Unset, behaves as before. */
  requirePosition?: boolean
  /** Pages of 50 provider rows to read for `locations`, newest first. Defaults to 1. */
  pages?: number
  /**
   * A wider sweep (for example the whole master community) read in addition and kept only
   * where `streets` places the row. Catches homes the MLS files under a shared plat.
   */
  sweep?: { locations: ScopeLocation[]; pages: number }
  /** The full-search page with the same filters, sorted by closing date. */
  fullSearchUrl: string
  /**
   * When the full search opens more than this community (names shared with a
   * neighbour, which the search site cannot separate), the visitor-facing name of
   * what it opens. The section's link is labelled with this instead of "View All".
   */
  fullSearchCovers?: string
  /**
   * Lowest sale price shown. Sent to the provider and checked again on the sale
   * price itself, since the provider may filter on the list price.
   */
  minPrice?: number
}

export interface SoldRowLike {
  soldPrice?: string | null
  soldDate?: string | null
  listingPropertyType?: { displayPropertyType?: string }
  address?: { fullStreetAddress?: string; city?: string; mlsLatitude?: string | number | null; mlsLongitude?: string | number | null }
  addressStandard?: { latitude?: string | number | null; longitude?: string | number | null }
}

/** [lng, lat] for a row, or null when the feed gives no usable position. */
function rowPoint(row: SoldRowLike): [number, number] | null {
  const lng = Number(row.addressStandard?.longitude || row.address?.mlsLongitude)
  const lat = Number(row.addressStandard?.latitude || row.address?.mlsLatitude)
  return lng && lat ? [lng, lat] : null
}

export const PROVIDER_PAGE = 50

/** The provider searches for a config: one per page, newest sale first. */
export function soldSearches(cfg: SoldConfig): Record<string, unknown>[] {
  const page = (locations: ScopeLocation[], n: number) => ({ locations, limit: PROVIDER_PAGE, page: n, soldOnly: true, ...(cfg.propertyTypes.length > 0 && { propertyTypes: cfg.propertyTypes }), ...(cfg.minPrice && { minPrice: cfg.minPrice }) })
  return [
    ...Array.from({ length: cfg.pages ?? 1 }, (_, i) => page(cfg.locations, i + 1)),
    ...(cfg.sweep ? Array.from({ length: cfg.sweep.pages }, (_, i) => page(cfg.sweep!.locations, i + 1)) : []),
  ]
}

const SUFFIX = /\s(COURT|CT|DRIVE|DR|LANE|LN|WAY|CIRCLE|CIR|STREET|ST|BOULEVARD|BLVD|TERRACE|TER|TRAIL|TRL|PLACE|PL|POINT|PT|ROAD|RD|AVENUE|AVE|LOOP|PATH|CROSSING|BEND|RUN)$/

/** "12873 Wingspan Court" → "WINGSPAN". "9120 Coral Isles Circle {Lot 06}" → "CORAL ISLES". */
export function streetKey(fullStreetAddress: string | undefined | null): string {
  return (fullStreetAddress ?? '')
    .toUpperCase()
    .replace(/\{.*?\}/g, ' ')
    .replace(/#.*$/, ' ')
    .replace(/^\d+\s+/, '')
    .replace(/[^A-Z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(SUFFIX, '')
}

/** The neighborhood whose county streets include this address, or null if the street is unknown. */
export function streetOwner(address: string | undefined | null, index: Record<string, string>): string | null {
  return index[streetKey(address)] ?? null
}

/** A sale date as the provider prints it ("2026-12-07T00:00:00.000Z" or "2026-12-07"), as YYYY-MM-DD, or null. */
export function soldDay(v: string | null | undefined): string | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(v ?? '')
  if (!m) return null
  const d = new Date(`${m[0]}T12:00:00Z`)
  return Number.isNaN(d.getTime()) ? null : m[0]
}

/** Whether a returned row may be shown on this community's page. `today` is YYYY-MM-DD. */
export function acceptSold(row: SoldRowLike, cfg: SoldConfig, today: string): boolean {
  const day = soldDay(row.soldDate)
  if (!day || day > today) return false
  if (!(Number(row.soldPrice) > 0)) return false
  if (cfg.minPrice && Number(row.soldPrice) < cfg.minPrice) return false
  const type = row.listingPropertyType?.displayPropertyType ?? ''
  if (cfg.propertyTypes[0] !== 'land' && /land|vacant|lot/i.test(type)) return false
  if (cfg.propertyTypes[0] !== 'land' && /rental|lease|commercial/i.test(type)) return false

  if (cfg.within) {
    const point = rowPoint(row)
    if (!point) {
      if (cfg.requirePosition) return false
    } else if (!inRing(point, cfg.within)) return false
  }

  const named = cfg.nameScope ? inScope(row as unknown as ProviderListing, cfg.nameScope) : null
  if (cfg.streets) {
    const owner = streetOwner(row.address?.fullStreetAddress, cfg.streets.index)
    if (owner) return owner === cfg.streets.owner
    return named === true
  }
  return named === null ? true : named
}

/** Newest closing first, one row per home, at most `count`. Stable for equal dates. */
export function pickSold<T extends SoldRowLike>(rows: T[], cfg: SoldConfig, today: string, count = 6): T[] {
  const seen = new Set<string>()
  return rows
    .filter((r) => acceptSold(r, cfg, today))
    .sort((a, b) => (soldDay(b.soldDate) ?? '').localeCompare(soldDay(a.soldDate) ?? ''))
    .filter((r) => {
      const k = streetKey(r.address?.fullStreetAddress)
      const num = (r.address?.fullStreetAddress ?? '').trim().split(/\s+/)[0]
      const home = `${num}|${k}`
      if (seen.has(home)) return false
      seen.add(home)
      return true
    })
    .slice(0, count)
}
