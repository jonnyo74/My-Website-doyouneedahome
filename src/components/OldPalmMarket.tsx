'use client'

import ExtLink from '@/components/ExtLink'
import { useEffect, useState } from 'react'
import { fetchSold as fetchRows } from '@/components/clubCommunity/SoldListings'
import InquiryLink from '@/components/clubCommunity/InquiryLink'
import ScrollTable from '@/components/clubCommunity/ScrollTable'
import { card, h3, td, textLink, th } from '@/components/clubCommunity/ui'
import { inScope } from '@/lib/abacoaScopes'
import {
  OLDPALM_SCOPE,
  collectionOfAddress,
  oldPalmActiveSearch,
  oldPalmSearchUrl,
  oldPalmSoldSearch,
  salesWithin,
  soldFigures,
  uniqueSales,
  type CollectionKey,
  type MarketRow,
} from '@/lib/oldPalmScope'

// Old Palm market figures, computed in the reader's browser from the same MLS
// feed as the listings, so no number on the page goes stale. Every figure
// carries its period and sample size. Nothing here is citywide.

type Row = MarketRow & { id?: number | string }
type View = { state: 'loading' } | { state: 'failed' } | { state: 'ready'; sold: Row[]; active: Row[]; at: Date }

/** Below this many sales a median is not shown. */
export const MIN_SAMPLE = 3

const GROUPS: { key: CollectionKey | 'other'; name: string }[] = [
  { key: 'golf', name: 'Golf Estates' },
  { key: 'isle', name: 'Isle Estates' },
  { key: 'grand', name: 'Grand Estates' },
  { key: 'custom', name: 'Custom Estates' },
  { key: 'cottage', name: 'Golf cottages' },
  { key: 'other', name: 'Not matched to a collection' },
]

const WINDOWS = [12, 24, 36]

const groupOf = (r: Row) => collectionOfAddress(r.address?.fullStreetAddress) ?? 'other'
const dollars = (n?: number) => (n ? `$${Math.round(n).toLocaleString('en-US')}` : '—')
const short = (n: number) => `$${(n / 1_000_000).toFixed(n >= 10_000_000 ? 1 : 2)}M`
const day = (d: Date) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

const dedupeActive = (rows: Row[]) => {
  const seen = new Set<string>()
  return rows.filter((r) => {
    const k = (r.address?.fullStreetAddress ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '')
    if (seen.has(k)) return false
    seen.add(k)
    return true
  })
}

export default function OldPalmMarket() {
  const [view, setView] = useState<View>({ state: 'loading' })
  const [months, setMonths] = useState(12)

  useEffect(() => {
    let live = true
    Promise.all([fetchRows(oldPalmSoldSearch(100)), fetchRows(oldPalmActiveSearch(50))]).then(([sold, active]) => {
      if (!live) return
      if (!sold || !active) return setView({ state: 'failed' })
      const mine = (rows: unknown) => (rows as Row[]).filter((r) => inScope(r, OLDPALM_SCOPE))
      setView({ state: 'ready', sold: uniqueSales(mine(sold)), active: dedupeActive(mine(active)), at: new Date() })
    })
    return () => {
      live = false
    }
  }, [])

  if (view.state === 'loading') return <div className="h-72 animate-pulse rounded-2xl bg-slate-200/70" aria-busy="true" aria-label="Loading Old Palm market figures" />

  if (view.state === 'failed') {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-7 text-slate-600">
        <p>
          The MLS feed did not load, so we are showing no figures.{' '}
          <ExtLink href={oldPalmSearchUrl()} target="_blank" rel="noopener noreferrer" className={textLink}>Open Old Palm in the full search →</ExtLink>
        </p>
        <InquiryLink type="closed-sales" className={`mt-2 inline-block ${textLink}`}>Ask us for recent closed sales →</InquiryLink>
      </div>
    )
  }

  const inPeriod = salesWithin(view.sold, months, view.at)
  const figures = soldFigures(inPeriod)
  const enough = figures.count >= MIN_SAMPLE
  const from = new Date(view.at)
  from.setMonth(from.getMonth() - months)

  const tiles: [string, string, string][] = [
    ['Active listings', String(view.active.length), `On ${day(view.at)}`],
    ['Closed sales', String(figures.count), `Last ${months} months`],
    ['Median sold price', enough ? dollars(figures.medianPrice) : '—', `${figures.count} sales`],
    ['Average sold price per sq ft', enough ? dollars(figures.avgPricePerSqFt) : '—', 'Sale price ÷ listed living area'],
    ['Median days, listing to closing', enough && figures.medianDays ? String(Math.round(figures.medianDays)) : '—', 'Entries made on the closing day left out'],
  ]

  const years = [0, 1, 2].map((i) => {
    const end = new Date(view.at)
    end.setFullYear(end.getFullYear() - i)
    const start = new Date(end)
    start.setFullYear(start.getFullYear() - 1)
    return { label: `${day(start)} to ${day(end)}`, ...soldFigures(salesWithin(view.sold, 12, end)) }
  })

  return (
    <div>
      <div role="group" aria-label="Period for closed sales" className="flex flex-wrap gap-2">
        {WINDOWS.map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={months === m}
            onClick={() => setMonths(m)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${months === m ? 'border-navy-950 bg-navy-950 text-white' : 'border-slate-300 bg-white text-slate-800 hover:border-report-gold-dark'}`}
          >
            {m} months
          </button>
        ))}
      </div>
      <p className="mt-3 text-xs leading-6 text-slate-600" aria-live="polite">
        Old Palm only. Closings from {day(from)} to {day(view.at)}: {figures.count} in the MLS feed. A sample this small
        moves a lot with one sale, and homes differ widely in size and lot.
      </p>

      <dl className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-5">
        {tiles.map(([k, v, note]) => (
          <div key={k} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">{k}</dt>
            <dd className="mt-1 font-serif text-2xl font-semibold text-slate-900">{v}</dd>
            <dd className="mt-1 text-xs leading-5 text-slate-500">{note}</dd>
          </div>
        ))}
      </dl>

      <h3 className={`mt-10 ${h3}`}>By collection</h3>
      <ScrollTable label="Old Palm listings and sales by collection" className="mt-4">
        <table className="w-full min-w-[36rem]">
          <caption className="sr-only">Active listings and closed sales by residential collection, matched by street</caption>
          <thead className="bg-slate-100">
            <tr>{['Collection', 'Active now', 'Asking range', `Sold, ${months} months`, 'Median sold'].map((x) => <th key={x} scope="col" className={th}>{x}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {GROUPS.map((g) => {
              const active = view.active.filter((r) => groupOf(r) === g.key)
              const sold = soldFigures(inPeriod.filter((r) => groupOf(r) === g.key))
              if (g.key === 'other' && !active.length && !sold.count) return null
              const asks = active.map((r) => Number(r.price)).filter((n) => n > 0).sort((a, b) => a - b)
              return (
                <tr key={g.key}>
                  <th scope="row" className={`${td} text-left font-semibold text-slate-900`}>{g.name}</th>
                  <td className={td}>{active.length}</td>
                  <td className={td}>{asks.length === 0 ? '—' : asks.length === 1 ? short(asks[0]) : `${short(asks[0])} to ${short(asks[asks.length - 1])}`}</td>
                  <td className={td}>{sold.count}</td>
                  <td className={td}>{sold.count >= MIN_SAMPLE ? dollars(sold.medianPrice) : sold.count ? 'Too few' : '—'}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </ScrollTable>

      <h3 className={`mt-10 ${h3}`}>Year by year</h3>
      <ul className="mt-4 grid gap-3 md:grid-cols-3">
        {years.map((y) => (
          <li key={y.label} className={card}>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{y.label}</p>
            <p className="mt-2 font-serif text-2xl font-semibold text-slate-900">{y.count >= MIN_SAMPLE ? dollars(y.medianPrice) : '—'}</p>
            <p className="mt-1 text-sm text-slate-600">median of {y.count} closed sales</p>
          </li>
        ))}
      </ul>

      <h3 className={`mt-10 ${h3}`}>Active listings by collection</h3>
      {view.active.length === 0 ? (
        <p className="mt-3 text-sm leading-7 text-slate-600">No active Old Palm listings came back from the feed just now.</p>
      ) : (
        <ul className="mt-4 grid gap-x-8 gap-y-5 md:grid-cols-2 lg:grid-cols-3">
          {GROUPS.map((g) => {
            const rows = view.active.filter((r) => groupOf(r) === g.key).sort((a, b) => Number(b.price) - Number(a.price))
            if (!rows.length) return null
            return (
              <li key={g.key}>
                <p className="font-semibold text-slate-900">{g.name}</p>
                <ul className="mt-2 space-y-1.5 text-sm leading-6">
                  {rows.map((r) => (
                    <li key={String(r.id ?? r.mlsNumber)}>
                      <ExtLink
                        href={r.id != null ? `https://search.doyouneedahome.com/search/detail/${r.id}` : oldPalmSearchUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={textLink}
                      >
                        {r.address?.fullStreetAddress}
                      </ExtLink>{' '}
                      <span className="text-slate-600">· {dollars(Number(r.price))}</span>
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ul>
      )}
      <p className="mt-5 text-xs leading-6 text-slate-500">
        Collections are matched by street. Off-market and non-MLS sales do not appear. Information is from the MLS feed and
        is not guaranteed.
      </p>
    </div>
  )
}
