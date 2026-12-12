'use client'

import ExtLink from '@/components/ExtLink'
import { useMemo, useState } from 'react'
import ScrollTable from '@/components/clubCommunity/ScrollTable'
import { asPrice, useActiveListings, villageRows } from './activeListings'

export interface CompareRow {
  slug: string
  name: string
  group: 'estate' | 'single' | 'attached' | 'condo'
  type: string
  residences: number
  saltLots: number
  lots: number
  docks: boolean
  golf: boolean
  pool: boolean
  maintenance: string
  built: string
  sold: { count: number; low?: string; high?: string; median?: string }
  soldSort: number
  searchUrl?: string
}

const FILTERS: { id: string; label: string; test: (r: CompareRow) => boolean }[] = [
  { id: 'all', label: 'All 27', test: () => true },
  { id: 'estate', label: 'Waterfront estates', test: (r) => r.group === 'estate' },
  { id: 'docks', label: 'Docks described', test: (r) => r.docks },
  { id: 'golf', label: 'Golf settings', test: (r) => r.golf },
  { id: 'condo', label: 'Condos', test: (r) => r.group === 'condo' },
  { id: 'single', label: 'Single-family', test: (r) => r.group === 'estate' || r.group === 'single' },
  { id: 'attached', label: 'Villas and townhomes', test: (r) => r.group === 'attached' },
  { id: 'low', label: 'Likely lower maintenance', test: (r) => r.group === 'condo' || r.group === 'attached' },
]

// Tighter than the shared cells: this table has twelve columns.
const th = 'px-3 py-3 text-left align-bottom text-xs font-semibold uppercase tracking-wider text-slate-600'
const td = 'px-3 py-3 align-top text-sm leading-5 text-slate-700'

type SortKey = 'name' | 'residences' | 'saltLots' | 'soldSort'

export default function ComparisonTable({ rows, minSample }: { rows: CompareRow[]; minSample: number }) {
  const [filter, setFilter] = useState('all')
  const [sort, setSort] = useState<{ key: SortKey; dir: 1 | -1 }>({ key: 'name', dir: 1 })
  const active = useActiveListings()

  const shown = useMemo(() => {
    const f = FILTERS.find((x) => x.id === filter) ?? FILTERS[0]
    return rows
      .filter(f.test)
      .sort((a, b) => {
        const x = a[sort.key]
        const y = b[sort.key]
        return (typeof x === 'string' ? x.localeCompare(y as string) : x - (y as number)) * sort.dir
      })
  }, [rows, filter, sort])

  const header = (key: SortKey, label: string) => (
    <th scope="col" className={th} aria-sort={sort.key === key ? (sort.dir === 1 ? 'ascending' : 'descending') : 'none'}>
      <button
        type="button"
        className="inline-flex items-center gap-1 text-left font-semibold uppercase tracking-wider hover:text-slate-900"
        onClick={() => setSort((s) => ({ key, dir: s.key === key ? (s.dir === 1 ? -1 : 1) : key === 'name' ? 1 : -1 }))}
      >
        {label}
        <span aria-hidden="true">{sort.key === key ? (sort.dir === 1 ? '↑' : '↓') : '↕'}</span>
      </button>
    </th>
  )

  const asking = (r: CompareRow) => {
    if (!r.searchUrl) return 'Not in feed'
    if (active.state !== 'ready') return active.state === 'loading' ? '…' : 'Open search'
    const prices = (villageRows(active.rows, r.slug, r.name) ?? []).map((l) => Number(l.price)).filter((n) => n > 0)
    if (!prices.length) return 'None'
    const [lo, hi] = [Math.min(...prices), Math.max(...prices)]
    return `${prices.length}: ${asPrice(lo)}${hi > lo ? ` to ${asPrice(hi)}` : ''}`
  }

  return (
    <div>
      <div role="group" aria-label="Filter villages" className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
              filter === f.id ? 'border-navy-950 bg-navy-950 text-white' : 'border-slate-300 bg-white text-slate-800 hover:border-slate-900'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-slate-600" role="status">
        {shown.length} of {rows.length} villages shown. Column headings with arrows sort.
      </p>
      <ScrollTable label="Village comparison" className="mt-4">
        <table className="w-full min-w-[88rem]">
          <caption className="sr-only">The villages of Jonathan’s Landing compared</caption>
          <thead className="bg-slate-100">
            <tr>
              {header('name', 'Village')}
              <th scope="col" className={th}>Type</th>
              {header('residences', 'Residences')}
              {header('saltLots', 'Lots on salt water')}
              <th scope="col" className={th}>Docks</th>
              <th scope="col" className={th}>Golf setting</th>
              <th scope="col" className={th}>Village pool</th>
              <th scope="col" className={th}>Maintenance</th>
              <th scope="col" className={th}>Built</th>
              <th scope="col" className={th}>Asking now</th>
              {header('soldSort', 'Sold, past year')}
              <th scope="col" className={th}>Homes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {shown.map((r) => (
              <tr key={r.slug}>
                <th scope="row" className={`${td} text-left`}>
                  <ExtLink href={`#village-${r.slug}`} className="font-semibold text-gold-600 underline-offset-4 hover:underline">{r.name}</ExtLink>
                </th>
                <td className={td}>{r.type}</td>
                <td className={td}>{r.residences}</td>
                <td className={td}>{!r.lots ? 'Condo: by unit' : r.saltLots ? `${r.saltLots} of ${r.lots}` : 'None mapped'}</td>
                <td className={td}>{r.docks ? 'Described' : 'Verify'}</td>
                <td className={td}>{r.golf ? 'Some or all' : 'Not described'}</td>
                <td className={td}>{r.pool ? 'Yes' : 'Verify'}</td>
                <td className={td}>{r.maintenance}</td>
                <td className={`${td} whitespace-nowrap`}>{r.built}</td>
                <td className={td}>{asking(r)}</td>
                <td className={td}>
                  {r.sold.count === 0
                    ? 'None matched'
                    : r.sold.count < minSample
                      ? `${r.sold.count}; too few for a range`
                      : `${r.sold.count}: ${r.sold.low} to ${r.sold.high}`}
                </td>
                <td className={td}>
                  {r.searchUrl ? (
                    <ExtLink href={r.searchUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-gold-600 hover:underline" aria-label={`View homes in ${r.name}`}>
                      View
                    </ExtLink>
                  ) : (
                    <ExtLink href={`#village-${r.slug}`} className="font-semibold text-gold-600 hover:underline">Details</ExtLink>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </ScrollTable>
    </div>
  )
}
