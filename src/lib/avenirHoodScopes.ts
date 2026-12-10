// One listing scope per Avenir neighborhood page. The widget, the "open the full
// search" link and the empty-state probe all read from here, as on the Abacoa
// and Panther National pages.
//
// HOW THESE WERE BUILT (2026-12-10)
//  * Every location below is a name already in scripts/data/avenir-scope-locations.json,
//    the 53 provider-valid names that the hub's scope verified against the live
//    feed (90 active rows, all on county-recorded Avenir streets). Nothing here is
//    new or inferred from marketing copy; each neighborhood takes the names that
//    belong to it and none that are shared.
//  * Shared names are left out on purpose: the bare "Avenir", "Avenir Pod" and
//    "Avenir Site Plan 1 Pod" entries cover several neighborhoods and would put
//    other neighborhoods' homes on this page.
//  * Names that carry a county plat or pod ("Avenir Pod 16", "Avenir Site Plan 3
//    Pod") are added as normalized prefixes as well, because the MLS appends lot
//    numbers or "Lots" to them. A prefix matches whole words only.
//  * Every scope is pinned to Palm Beach Gardens, FL.
//
// WHAT WAS NOT DONE
//  * The per-neighborhood queries were not run against portal.ylopo.com from the
//    build environment (the host was not reachable there). Each scope is therefore
//    `provider-evidence`, not `verified`. The page's own probe still checks every
//    row it receives against the scope and shows "feed unavailable" instead of
//    claiming inventory if a row falls outside it.
//  * Orchid Isles has no provider name in the verified list, so it has NO scope and
//    shows no feed: a missing name must not look like "no homes for sale".
//  * The provider has no new-construction or resale filter, so none is offered.

import type { AbacoaScope, ScopeLocation } from './abacoaScopes.ts'

const base = { state: 'FL', city: 'Palm Beach Gardens' } as const
const c = (community: string): ScopeLocation => ({ community, ...base })
const s = (subdivision: string): ScopeLocation => ({ subdivision, ...base })

const CHECKED = '2026-12-10'
const FROM = `${CHECKED}: names taken from the hub's verified Avenir list (90 active rows across 53 provider names, all on county Avenir streets).`
const NOT_RUN = 'The per-neighborhood query was not run against the provider from the build environment, so this scope is provider-evidence only.'

function scope(slug: string, name: string, locations: ScopeLocation[], prefixes: string[], note: string): AbacoaScope {
  return {
    slug: `avenir-${slug}`,
    name,
    kind: 'village',
    status: 'provider-evidence',
    cities: ['PALM BEACH GARDENS'],
    area: 'Palm Beach Gardens',
    propertyTypes: ['house'],
    locations,
    ...(prefixes.length ? { prefixes } : {}),
    evidence: [FROM, note, NOT_RUN],
  }
}

export const HOOD_SCOPES: Record<string, AbacoaScope> = {
  apex: scope('apex', 'Apex', [c('Apex'), c('Apex At Avenir'), s('Apex At Avenir'), s('Avenir Apex'), s('Avenir Pod/Apex at Avenir')], [], 'Apex is Pod 15; the bare "Avenir Pod" name is shared with other pods and is left out.'),
  'coral-isles': scope('coral-isles', 'Coral Isles', [
    c('Avenir ~ Coral Isles'), c('Avenir - Coral Isles'), c('Coral Isles - Avenir'),
    s('Coral Isles'), s('Coral Isles At Avenir'), s('Avenir - Coral Isles'), s('Avenir Site Plan 1 Pod 4'),
  ], ['AVENIR SITE PLAN 1 POD 4'], 'Coral Isles is Site Plan 1 Pod 4 on the county plat; the other Site Plan 1 pods are other neighborhoods and are left out.'),
  avondale: scope('avondale', 'Avondale', [
    c('Avondale'), c('Avondale At Avenir'), c('Avenir At Avondale'),
    s('Avondale'), s('Avondale At Avenir'), s('Avenir Site Plan 3 Pod'), s('Avenir Site Plan 3 Pod 6'), s('Avenir Site Plan 3 Pod 8'),
  ], ['AVENIR SITE PLAN 3 POD'], 'Avondale is all of Site Plan 3 (Pods 6, 7 and 8) on the county plat.'),
  regency: scope('regency', 'Regency at Avenir', [
    c('Regency At Avenir'), c('Avenir - Regency'),
    s('Regency At Avenir'), s('Avenir - Regency'), s('Avenir Site Plan 2 Pod'),
  ], ['AVENIR SITE PLAN 2 POD'], 'Regency is Site Plan 2 Pod 5 on the county plat. The hub also lists three lot-specific Site Plan 2 names; the prefix covers them.'),
  esprit: scope('esprit', 'Esprit', [s('Esprit At Avenir'), s('Avenir Pod 16')], ['AVENIR POD 16'], 'Esprit is Pod 16; the county plat also files "Avenir Pod 16 Lots".'),
  lambiance: scope('lambiance', 'L’Ambiance', [s('Lambiance At Avenir'), s('Avenir Pod 20')], ['AVENIR POD 20'], 'L’Ambiance is Pod 20. The MLS spells the name several ways, and the plat name catches the rest.'),
  'solana-bay': scope('solana-bay', 'Solana Bay', [c('Solana Bay'), c('Solana Bay At Avenir'), s('Solana Bay'), s('Solana Bay At Avenir')], [], 'Solana Bay is Pod 9; no plain pod name is in the verified list, so only the neighborhood names are used.'),
}

/** Orchid Isles is deliberately absent. See the header. */
export const NO_FEED_KEYS = ['orchid-isles'] as const
