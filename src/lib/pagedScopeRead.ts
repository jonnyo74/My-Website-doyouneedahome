// Browser-only: the paged listing read behind a `paged` scope (readScopePages),
// shared by the listings section on a page (AbacoaListings' PagedListings) and
// the estates hub's live counts (components/estates/ListingCounts). One cache
// and one in-flight read per scope slug, so the hub's count and the page's
// cards come from the same answer, and a page opened from the hub within a
// minute reads nothing again.
//
// Moved out of AbacoaListings.tsx unchanged (Task 8), plus the in-flight
// sharing: two callers asking at once wait on one read.

import { readScopePages, scopePageUrl, type AbacoaScope, type PageAnswer, type PagedOutcome } from './abacoaScopes.ts'

const PAGE_TIMEOUT_MS = 8_000
/** How long a definite answer is reused: the paged read here and the widget probe in AbacoaListings alike. */
export const CACHE_MS = 60_000
// Same rule as the widget path's cache: one route's answer is never shown on
// another, and only complete answers are kept.
const pagedCache = new Map<string, { at: number; outcome: PagedOutcome }>()
const inFlight = new Map<string, Promise<PagedOutcome>>()
let pageSeq = 0

/** One provider page by JSONP (the same feed and parameters as the results widget, plus a page). */
function fetchScopePage(scope: AbacoaScope, page: number): Promise<PageAnswer> {
  return new Promise((resolve) => {
    const name = `__abacoaPage${pageSeq++}`
    const w = window as unknown as Record<string, unknown>
    const script = document.createElement('script')
    let done = false
    const finish = (answer: PageAnswer) => {
      if (done) return
      done = true
      clearTimeout(timer)
      delete w[name]
      script.remove()
      resolve(answer)
    }
    const timer = setTimeout(() => finish({ failure: 'timeout' }), PAGE_TIMEOUT_MS)
    w[name] = (body: unknown) => finish({ raw: body })
    script.onerror = () => finish({ failure: 'error' })
    script.src = scopePageUrl(scope, page, name)
    script.async = true
    document.body.appendChild(script)
  })
}

/** The scope's paged read: from the cache when fresh, else shared with any read already under way. */
export function readPaged(scope: AbacoaScope): Promise<PagedOutcome> {
  const hit = pagedCache.get(scope.slug)
  if (hit && Date.now() - hit.at < CACHE_MS) return Promise.resolve(hit.outcome)
  const running = inFlight.get(scope.slug)
  if (running) return running
  const read = readScopePages(scope, (page) => fetchScopePage(scope, page))
    .then((outcome) => {
      if (outcome.state === 'empty' || (outcome.state === 'results' && !outcome.partial)) {
        pagedCache.set(scope.slug, { at: Date.now(), outcome })
      }
      return outcome
    })
    .finally(() => inFlight.delete(scope.slug))
  inFlight.set(scope.slug, read)
  return read
}

/** Drop a scope's cached answer (a visitor's "try again"). */
export function forgetPaged(slug: string): void {
  pagedCache.delete(slug)
}
