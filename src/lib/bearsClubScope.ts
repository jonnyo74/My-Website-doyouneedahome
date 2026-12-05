// Every listing scope and search link for /communities/bears-club. The widget,
// the "open the full search" links, the residence-type links and the sold cards
// all read from here, so they cannot disagree about what "Bear's Club listings"
// means.
//
// HOW THIS WAS BUILT (2026-12-04, against portal.ylopo.com):
//  * The MLS drops the apostrophe. Homes are filed under community "Bears Club"
//    or "The Bears Club", or under plat names ("Bears Club Pud", "Bears Club
//    Addn Pud", "Bears Club Golf Villas Condo" and so on). Names came from the
//    provider's autocomplete or off a listing.
//  * The union returned 9 active homes, 22 home closings and 1 homesite
//    closing since December 2023. Every address is on Bears Club Drive, West
//    Bears Club Drive, Via Del Orso Drive or Villa Drive.
//  * Completeness: ZIP 33477 was swept for active listings at $2M and up and
//    for closings by price band. The sweep added the name "Bears Club Pud".
//    ZIPs 33458 and 33478 held no Bear's Club address.
//
// FILTERS, TESTED THE SAME DAY:
//  * Price floors and ceilings are honored.
//  * Property type is not reliable here: a golf villa with no subtype drops out
//    of a 'house' search. The residence-type links therefore use the plat and
//    community names for the villas and cottages, and a price floor is never
//    used to stand in for a home type.
//  * `soldOnly: true` is the only sold key the provider honors.

import type { AbacoaScope, ScopeLocation } from './abacoaScopes'

export const BEARS_SLUG = 'bears-club'
export const SCOPE_CHECKED = '2026-12-04'

const J = { city: 'Jupiter', state: 'FL' }
const comm = (community: string): ScopeLocation => ({ community, ...J })
const sub = (subdivision: string): ScopeLocation => ({ subdivision, ...J })

export const BEARS_LOCATIONS: ScopeLocation[] = [
  comm('Bears Club'),
  comm('The Bears Club'),
  sub('Bears Club'),
  sub('The Bears Club'),
  sub('Bears Club Pud'),
  sub('Bears Club Repl Pud'),
  sub('Bears Club Addn Pud'),
  sub('Bears Club Golf Villas Condo'),
  sub('Bears Club Villas Condo'),
  sub('Bears Club Villas Condominium'),
]

export const GOLF_VILLA_LOCATIONS: ScopeLocation[] = [sub('Bears Club Golf Villas Condo')]

export const COTTAGE_LOCATIONS: ScopeLocation[] = [sub('Bears Club Villas Condo'), sub('Bears Club Villas Condominium')]

/** Price ranges across every home type. A price is never used to stand in for a type. */
export const PRICE_BANDS: { label: string; filter: SearchFilter }[] = [
  { label: 'Under $10 million', filter: { maxPrice: 10_000_000 } },
  { label: '$10 to $20 million', filter: { minPrice: 10_000_000, maxPrice: 20_000_000 } },
  { label: '$20 million and up', filter: { minPrice: 20_000_000 } },
]

export const BEARS_SCOPE: AbacoaScope = {
  slug: BEARS_SLUG,
  name: "The Bear's Club",
  kind: 'hub',
  status: 'verified',
  prefixes: ['BEARS CLUB', 'THE BEARS CLUB'],
  locations: BEARS_LOCATIONS,
  evidence: [
    `${SCOPE_CHECKED}: 9 active and 23 sold rows (22 homes, 1 homesite), every address on a county Bear's Club plat. ZIP 33477 sweep found none outside the names listed.`,
    'Open: a listing entered under a new name will be missed until the name is added here.',
  ],
}

// ── Search links ─────────────────────────────────────────────────────────

const SEARCH = 'https://search.doyouneedahome.com/search'

export interface SearchFilter {
  minPrice?: number
  maxPrice?: number
  /** Narrow to one set of MLS names, e.g. the golf villas. */
  locations?: ScopeLocation[]
}

export function bearsSearchUrl(filter: SearchFilter = {}): string {
  let url = `${SEARCH}?area=Jupiter&hvl=3&s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1`
  ;(filter.locations ?? BEARS_LOCATIONS).forEach((loc, i) => {
    for (const [k, v] of Object.entries(loc)) url += `&s[locations][${i}][${k}]=${encodeURIComponent(String(v))}`
  })
  if (filter.minPrice) url += `&s[minPrice]=${filter.minPrice}`
  if (filter.maxPrice) url += `&s[maxPrice]=${filter.maxPrice}`
  return url
}

// ── Recently closed ──────────────────────────────────────────────────────

export function bearsSoldSearch(limit = 12): Record<string, unknown> {
  return { locations: BEARS_LOCATIONS, limit, soldOnly: true }
}

export function bearsSoldSearchUrl(): string {
  return (
    bearsSearchUrl().replace('s[orderBy]=sourceCreationDate%2Cdesc', 's[orderBy]=soldDate%2Cdesc') +
    '&s[includePending]=f&s[soldOnly]=true'
  )
}

/** Printed on a closing card where the MLS entry and the county record differ. Checked 2026-12-04. */
export const SOLD_NOTES: Record<string, string> = {
  R11156222: 'County records show $4,431,000 for this June 2026 sale; the MLS shows a higher sold price. Ask us to explain the difference before relying on either.',
  R11138491: 'County records show $34,290,500 for this February 2026 sale; the MLS shows a higher sold price. Furnishings or other items can account for such gaps.',
  R10937563: 'County records show $16,500,000 for this March 2024 sale; the MLS shows $17,000,000.',
}
