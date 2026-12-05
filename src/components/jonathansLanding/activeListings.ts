'use client'

import { useEffect, useState } from 'react'
import { inScope, isEligibleType, isStrictActive, type ProviderListing } from '@/lib/abacoaScopes'
import { JL_SCOPE, villageScope } from '@/lib/jonathansLandingScope'

// One live read of every active listing in Jonathan's Landing, shared by the 27
// village cards and the comparison table, then split by village. Same feed as
// the results widget (JSONP, ten rows a page).

export interface ActiveRow extends ProviderListing {
  price?: string | number | null
  bedrooms?: number | null
  bathrooms?: number | null
  livingAreaSqFt?: number | null
  listingOfficeName?: string | null
  address?: ProviderListing['address'] & { fullStreetAddress?: string }
}

const PAGE_SIZE = 10
const MAX_PAGES = 12
const TIMEOUT_MS = 10_000
let seq = 0

function fetchPage(page: number): Promise<ActiveRow[] | null> {
  return new Promise((resolve) => {
    const name = `__jlActive${seq++}`
    const w = window as unknown as Record<string, unknown>
    const script = document.createElement('script')
    let done = false
    const finish = (rows: ActiveRow[] | null) => {
      if (done) return
      done = true
      clearTimeout(timer)
      delete w[name]
      script.remove()
      resolve(rows)
    }
    const timer = setTimeout(() => finish(null), TIMEOUT_MS)
    w[name] = (body: unknown) => finish(Array.isArray(body) ? (body as ActiveRow[]) : null)
    script.onerror = () => finish(null)
    const search = { locations: JL_SCOPE.locations, limit: PAGE_SIZE, page, sortBy: 'listdate' }
    script.src =
      'https://portal.ylopo.com/api/1.0/listings?partyWebsite=search.doyouneedahome.com' +
      `&s=${encodeURIComponent(JSON.stringify(search))}&callback=${name}`
    script.async = true
    document.body.appendChild(script)
  })
}

/** Every active home, or null when any page failed: a partial count would mislead. */
async function loadActive(): Promise<ActiveRow[] | null> {
  const out: ActiveRow[] = []
  const seen = new Set<string>()
  for (let page = 1; page <= MAX_PAGES; page++) {
    const rows = await fetchPage(page)
    if (!rows) return null
    let fresh = 0
    for (const r of rows) {
      const key = String(r.mlsNumber ?? r.id)
      if (seen.has(key)) continue
      seen.add(key)
      fresh++
      if (isStrictActive(r) && isEligibleType(r) && inScope(r, JL_SCOPE)) out.push(r)
    }
    if (rows.length < PAGE_SIZE || fresh === 0) return out
  }
  return null
}

let shared: Promise<ActiveRow[] | null> | undefined

export type ActiveState = { state: 'loading' } | { state: 'failed' } | { state: 'ready'; rows: ActiveRow[] }

export function useActiveListings(): ActiveState {
  const [view, setView] = useState<ActiveState>({ state: 'loading' })
  useEffect(() => {
    let live = true
    shared ??= loadActive()
    shared.then((rows) => {
      if (!rows) shared = undefined
      if (live) setView(rows ? { state: 'ready', rows } : { state: 'failed' })
    })
    return () => {
      live = false
    }
  }, [])
  return view
}

/** The active rows filed under one village, or undefined where the feed has no name for it. */
export function villageRows(rows: ActiveRow[], slug: string, name: string): ActiveRow[] | undefined {
  const scope = villageScope(slug, name)
  return scope && rows.filter((r) => inScope(r, scope))
}

export const asPrice = (v: ActiveRow['price']) => {
  const n = Number(v)
  return Number.isFinite(n) && n > 0 ? `$${Math.round(n).toLocaleString('en-US')}` : null
}
