'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import type { AbacoaScope, PagedOutcome } from '@/lib/abacoaScopes'
import { countText } from '@/lib/estates/counts'
import { readPaged } from '@/lib/pagedScopeRead'

// The hub's "N homes · M land" for one community. Each count is the community
// page's own paged read (readScopePages, through the shared cache in
// lib/pagedScopeRead), so the hub says what the page shows, and a page opened
// from the hub soon after reads nothing again. While loading, or if a read
// fails, only the two links show: never "0".
//
// The hub asks for every community at once, and the feed refuses a client that
// hammers it, so reads go one scope at a time through a module-level queue.

let queue: Promise<unknown> = Promise.resolve()

function queuedRead(scope: AbacoaScope): Promise<PagedOutcome> {
  const next = queue.then(() => readPaged(scope))
  queue = next.catch(() => undefined)
  return next
}

function useCount(scope: AbacoaScope): PagedOutcome | null {
  const [outcome, setOutcome] = useState<PagedOutcome | null>(null)
  useEffect(() => {
    let live = true
    queuedRead(scope).then(
      (o) => live && setOutcome(o),
      () => undefined,
    )
    return () => {
      live = false
    }
  }, [scope])
  return outcome
}

const linkCls = 'font-semibold text-gold-600 underline-offset-4 hover:text-gold-700 hover:underline'

export default function ListingCounts({ homes, land, href }: { homes: AbacoaScope; land: AbacoaScope; href: string }) {
  const homesText = countText(useCount(homes), 'homes')
  const landText = countText(useCount(land), 'land')
  return (
    <span className="whitespace-nowrap">
      <Link href={`${href}#listings`} className={linkCls}>
        {homesText ?? 'Homes for sale'}
      </Link>
      <span className="text-slate-400" aria-hidden="true"> · </span>
      <Link href={`${href}#land`} className={linkCls}>
        {landText ?? 'Land for sale'}
      </Link>
    </span>
  )
}
