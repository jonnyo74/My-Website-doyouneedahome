// The words the estates hub prints for a live listing count (ListingCounts).
// Self-contained apart from abacoaScopes.ts, so the client component and the
// tests both load it. The count is the paged read's own count (readScopePages),
// so it equals the number of cards the community's page draws.

import { CARD_LIMIT, MAX_SCOPE_PAGES, type PagedOutcome } from '../abacoaScopes.ts'

/**
 * "2 homes", "1 home", "6+ homes", "2 land", "No homes listed", or null while
 * loading or after a failed read: then the cell shows only its links, never "0".
 * "N+" where the read stopped before the end of the rows (the card limit or the
 * page cap) or a later page failed.
 */
export function countText(o: PagedOutcome | null, noun: 'homes' | 'land'): string | null {
  if (!o || o.state === 'unavailable') return null
  if (o.state === 'empty') return `No ${noun} listed`
  const more = o.partial || o.count >= CARD_LIMIT || o.pagesRead >= MAX_SCOPE_PAGES
  const word = noun === 'land' ? 'land' : o.count === 1 && !more ? 'home' : 'homes'
  return `${o.count}${more ? '+' : ''} ${word}`
}
