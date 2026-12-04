// Every listing scope and search link for /communities/frenchmans-creek. The
// widget, the "open the full search" link and the sold cards all read from
// here, so they cannot disagree about what "Frenchman's Creek listings" means.
//
// HOW THIS WAS BUILT (2026-12-04, against portal.ylopo.com and county GIS):
//  * The autocomplete knows community "Frenchmans Creek" (Palm Beach Gardens)
//    and subdivisions "Frenchmans Creek", "...Par E-3" and "...Par E-5". Agents
//    also file homes under the county plat names and under the full club name,
//    and the provider does not match plats by prefix, so each is listed.
//  * Completeness: active and sold listings in ZIPs 33410 and 33408 were paged
//    through and matched against the street numbers of county parcels whose
//    plat starts "FRENCHMANS CREEK". The four autocomplete names alone missed
//    one active listing (2025 La Porte Drive, filed only as plat Par C-2) and
//    a group of sales filed the same way.
//  * Excluded on purpose: the Azure condominiums on Donald Ross Road (their own
//    condominium, not a club neighborhood), Frenchman's Reserve, Frenchman's
//    Harbor, Frenchmen's Landing, Harbour Point and the Monet Road/Lane streets
//    outside the gates.
//
// FILTERS: the feed has no reliable dock, golf-frontage, patio-home or villa
// filter, and no price bands are offered. Those searches go to an inquiry.

import type { AbacoaScope, ScopeLocation } from './abacoaScopes'

export const VERIFIED_ON = '2026-12-04'
const P = { city: 'Palm Beach Gardens', state: 'FL' }
const comm = (community: string): ScopeLocation => ({ community, ...P })
const sub = (subdivision: string): ScopeLocation => ({ subdivision, ...P })

export const FRENCHMANS_CREEK_SLUG = 'frenchmans-creek'

const PLATS = ['B', 'C-1-A', 'C-1-B', 'C-2', 'D', 'E-1', 'E-2', 'E-3', 'E-4', 'E-5', 'F-1', 'F-2', 'F-3', 'G-1', 'G-2', 'G-3', 'G-4']

/** Inside the club community: every property type, any price. */
export const FRENCHMANS_CREEK_SCOPE: AbacoaScope = {
  slug: FRENCHMANS_CREEK_SLUG,
  name: 'Frenchman’s Creek',
  kind: 'hub',
  status: 'verified',
  cities: ['PALM BEACH GARDENS'],
  area: 'Palm Beach Gardens',
  prefixes: ['FRENCHMANS CREEK'],
  locations: [
    comm('Frenchmans Creek'),
    comm('Frenchmans Creek Beach & Country Club'),
    comm('Frenchmans Creek Par G-3'),
    sub('Frenchmans Creek'),
    sub('Frenchmans Creek Beach & Country Club'),
    sub('Frenchmans Creek 2'),
    ...PLATS.map((p) => sub(`Frenchmans Creek Par ${p}`)),
    sub('Frenchmans Creek Repl Par A2'),
    sub('Frenchmans Creek Pl 2 Repl'),
  ],
  evidence: [
    `${VERIFIED_ON}: autocomplete names plus county plat names, checked against a ZIP 33410/33408 sweep.`,
    'Open: a listing entered under a new or misspelled community name will be missed until its name is added here.',
  ],
}

// ── Search links ─────────────────────────────────────────────────────────

const SEARCH = 'https://search.doyouneedahome.com/search'

export function frenchmansCreekSearchUrl(): string {
  let url = `${SEARCH}?area=${encodeURIComponent('Palm Beach Gardens')}&hvl=3&s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1`
  FRENCHMANS_CREEK_SCOPE.locations.forEach((loc, i) => {
    for (const [k, v] of Object.entries(loc)) url += `&s[locations][${i}][${k}]=${encodeURIComponent(String(v))}`
  })
  return url
}

export const FRENCHMANS_CREEK_LEAD_CTA = 'Receive New Frenchman’s Creek Listings'

/** The sold cards' search: the same scope, sold only. */
export function frenchmansCreekSoldSearch(limit = 12): Record<string, unknown> {
  return { locations: FRENCHMANS_CREEK_SCOPE.locations, limit, soldOnly: true }
}

/** Every sale in the same scope on the full search site, most recent first. */
export function frenchmansCreekSoldSearchUrl(): string {
  return (
    frenchmansCreekSearchUrl().replace('s[orderBy]=sourceCreationDate%2Cdesc', 's[orderBy]=soldDate%2Cdesc') +
    '&s[includePending]=f&s[soldOnly]=true'
  )
}
