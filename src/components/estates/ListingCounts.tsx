'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import type { AbacoaScope, PagedOutcome } from '@/lib/abacoaScopes'
import { countText } from '@/lib/estates/counts'
import { createReadQueue } from '@/lib/estates/readQueue'
import { readPaged } from '@/lib/pagedScopeRead'

// The hub's "N homes · M land" for one community. Each count is the community
// page's own paged read (readScopePages, through the shared cache in
// lib/pagedScopeRead), so the hub says what the page shows, and a page opened
// from the hub soon after reads nothing again. While loading, or if a read
// fails, only the two links show: never "0".
//
// The hub asks for every community at once, and the feed refuses a client that
// hammers it, so reads go one scope at a time through a module-level queue,
// and a queued read whose table has gone (the visitor left the hub) is skipped.
//
// The reads live in one hook, useListingCounts, which the hub table calls once
// for all its rows. The phone cards and the desktop table both show the same
// answers through ListingCounts, which reads nothing itself, so drawing a row
// twice never reads its scopes twice (not even after a failed read, which the
// shared cache does not keep).

const enqueue = createReadQueue(readPaged)

/** Each scope's answer by scope slug, read once per scope while the caller is mounted. */
export function useListingCounts(scopes: readonly AbacoaScope[]): Record<string, PagedOutcome> {
  const [outcomes, setOutcomes] = useState<Record<string, PagedOutcome>>({})
  useEffect(() => {
    let live = true
    const seen = new Set<string>()
    for (const scope of scopes) {
      if (seen.has(scope.slug)) continue
      seen.add(scope.slug)
      enqueue(scope, () => live).then(
        (o) => {
          if (live && o) setOutcomes((prev) => ({ ...prev, [scope.slug]: o }))
        },
        () => undefined,
      )
    }
    return () => {
      live = false
    }
  }, [scopes])
  return outcomes
}

const linkCls = 'font-semibold text-gold-600 underline-offset-4 hover:text-gold-700 hover:underline'

/**
 * The two links with their counts, from answers read by useListingCounts (null while
 * loading). `wrap` lets the pair break between the links, for a narrow phone card.
 * `land` undefined: the row offers no land (every lot has a home), so only the homes link shows.
 */
export default function ListingCounts({
  homes,
  land,
  href,
  wrap = false,
}: {
  homes: PagedOutcome | null
  land: PagedOutcome | null | undefined
  href: string
  wrap?: boolean
}) {
  const homesText = countText(homes, 'homes')
  const landText = countText(land ?? null, 'land')
  return (
    <span className={wrap ? 'inline-flex flex-wrap gap-x-1 [&>a]:whitespace-nowrap' : 'whitespace-nowrap'}>
      <Link href={`${href}#listings`} className={linkCls}>
        {homesText ?? 'Homes for sale'}
      </Link>
      {land !== undefined && (
        <>
          <span className="text-slate-400" aria-hidden="true"> · </span>
          <Link href={`${href}#land`} className={linkCls}>
            {landText ?? 'Land for sale'}
          </Link>
        </>
      )}
    </span>
  )
}
