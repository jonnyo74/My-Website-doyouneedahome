'use client'

import Link from 'next/link'
import { useId, useState } from 'react'
import ScrollTable from '@/components/clubCommunity/ScrollTable'
import { td, textLink, th } from '@/components/clubCommunity/ui'
import ListingCounts from '@/components/estates/ListingCounts'
import { NO_MATCH, availableToggles, matches, type Filters } from '@/lib/estates/filters'
import { HUB_ASK_ID, LIFESTYLES, lifestyleLabel, type Lifestyle } from '@/lib/estates/hub'
import { sortRows, type SortDir, type SortKey } from '@/lib/estates/sort'
import type { Cell, ColumnKey, HubRow } from '@/lib/estates/table'

// The hub's comparison table with its lifestyle chips and toggles. Rows arrive
// as plain data from the server (table.ts hubRows): this file never loads the
// fact table. Filtering is AND across everything ticked (filters.ts matches).
// Rows that drop out are hidden rather than removed, so their live counts are
// not read again when a filter is undone. NO_MATCH (filters.ts, re-exported by
// table.ts) is the line shown when nothing matches.
//
// Sorting (ruling R18): community name, median lot and vacant lots, from the
// column headers (buttons, aria-sort on the sorted one). Rows keep their React
// key, so a sort only moves them: nothing unmounts and no count is read again.
// Sorting and filtering compose: the sorted order, with non-matching rows hidden.

const EMPTY: Filters = { lifestyles: [] }

/** The sortable headers: what each sorts by, said to a screen reader. */
const SORTABLE: Partial<Record<ColumnKey | 'community', { key: SortKey; by: string }>> = {
  community: { key: 'name', by: 'community name' },
  lots: { key: 'medianAcres', by: 'median lot size' },
  customBuild: { key: 'vacant', by: 'number of vacant lots' },
}

function SortHeader({
  label,
  col,
  sort,
  onSort,
  className,
}: {
  label: string
  col: ColumnKey | 'community'
  sort: { key: SortKey; dir: SortDir } | null
  onSort: (key: SortKey) => void
  className: string
}) {
  const s = SORTABLE[col]
  if (!s) return <th scope="col" className={className}>{label}</th>
  const on = sort?.key === s.key
  const mark = on ? (sort!.dir === 'asc' ? '▲' : '▼') : '↕'
  return (
    <th scope="col" className={className} aria-sort={on ? (sort!.dir === 'asc' ? 'ascending' : 'descending') : undefined}>
      {/* relative: the sr-only text is absolutely placed, and without a positioned box inside the
          scroll region it escapes the region and widens the page on a phone. */}
      <button
        type="button"
        onClick={() => onSort(s.key)}
        className="relative inline-flex items-center gap-1.5 uppercase tracking-wider underline-offset-4 hover:text-slate-900 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-report-gold-dark"
      >
        {label}
        <span className="sr-only">, sort by {s.by}{on ? `, sorted ${s.key === 'name' ? (sort!.dir === 'asc' ? 'A to Z' : 'Z to A') : sort!.dir === 'asc' ? 'lowest first' : 'highest first'}` : ''}</span>
        <span aria-hidden="true" className={on ? 'text-slate-900' : 'text-slate-400'}>{mark}</span>
      </button>
    </th>
  )
}

const chip = (on: boolean) =>
  `rounded-full border px-3.5 py-1.5 text-sm font-semibold transition ${
    on ? 'border-navy-950 bg-navy-950 text-white' : 'border-slate-300 bg-white text-slate-800 hover:border-slate-900'
  }`

function CellBody({ row, column, cell }: { row: HubRow; column: { key: ColumnKey; label: string }; cell: Cell }) {
  if (column.key === 'listings' && row.scopes) {
    return <ListingCounts homes={row.scopes.homes} land={row.scopes.land} href={row.href} />
  }
  if (cell.links?.length) {
    return (
      <span className="flex flex-col gap-1">
        {cell.links.map((l) => (
          <Link key={l.href} href={l.href} className={textLink}>
            {l.label}
          </Link>
        ))}
      </span>
    )
  }
  if (cell.askUs) {
    return (
      <a href={`#${HUB_ASK_ID}`} data-estate={row.slug} className={textLink} aria-label={`Ask us about ${row.name}: ${column.label.toLowerCase()}`}>
        Ask us
      </a>
    )
  }
  return <>{cell.text}</>
}

export default function EstatesTable({ rows, columns }: { rows: HubRow[]; columns: { key: ColumnKey; label: string }[] }) {
  const [filters, setFilters] = useState<Filters>(EMPTY)
  const [sort, setSort] = useState<{ key: SortKey; dir: SortDir } | null>(null)
  // A new column sorts ascending; the same column again flips the direction.
  const onSort = (key: SortKey) => setSort((s) => (s?.key === key ? { key, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' }))
  const ordered = sort ? sortRows(rows, sort.key, sort.dir) : rows
  const statusId = useId()
  const toggles = availableToggles(rows.map((r) => r.keys))
  const shown = rows.filter((r) => matches(r.keys, filters))
  const active = filters.lifestyles.length > 0 || toggles.some((t) => filters[t.key] !== undefined)

  const flipLifestyle = (key: Lifestyle) =>
    setFilters((f) => ({
      ...f,
      lifestyles: f.lifestyles.includes(key) ? f.lifestyles.filter((l) => l !== key) : [...f.lifestyles, key],
    }))

  const flipToggle = (t: (typeof toggles)[number]) =>
    setFilters((f) => {
      const value = t.set[t.key]
      const next = { ...f }
      if (f[t.key] === value) delete next[t.key]
      else Object.assign(next, t.set)
      return next
    })

  const isOn = (t: (typeof toggles)[number]) => filters[t.key] !== undefined && filters[t.key] === t.set[t.key]

  return (
    <div>
      <fieldset>
        <legend className="text-xs font-semibold uppercase tracking-wider text-slate-700">Lifestyle (tick one or more)</legend>
        <ul className="mt-3 flex flex-wrap gap-2">
          {LIFESTYLES.map((l) => {
            const on = filters.lifestyles.includes(l.key)
            return (
              <li key={l.key}>
                <button type="button" aria-pressed={on} aria-controls={statusId} onClick={() => flipLifestyle(l.key)} className={chip(on)}>
                  {l.label}
                </button>
              </li>
            )
          })}
        </ul>
      </fieldset>

      {toggles.length > 0 && (
        <fieldset className="mt-5">
          <legend className="text-xs font-semibold uppercase tracking-wider text-slate-700">Must have</legend>
          <ul className="mt-3 flex flex-wrap gap-2">
            {toggles.map((t) => (
              <li key={t.id}>
                <button type="button" aria-pressed={isOn(t)} aria-controls={statusId} onClick={() => flipToggle(t)} className={chip(isOn(t))}>
                  {t.label}
                </button>
              </li>
            ))}
          </ul>
        </fieldset>
      )}

      <div id={statusId} role="status" aria-live="polite" className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-700">
        {shown.length === 0 ? (
          <span className="font-semibold text-slate-900">{NO_MATCH}</span>
        ) : (
          <span>
            Showing {shown.length} of {rows.length} communities{active ? ' that match everything ticked' : ''}.
          </span>
        )}
        {active && (
          <button
            type="button"
            onClick={() => setFilters(EMPTY)}
            className="rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm font-semibold text-slate-900 transition hover:border-slate-900"
          >
            Clear filters
          </button>
        )}
      </div>

      <ScrollTable label="Estate and acreage community comparison" className="mt-5">
        <table className="w-full min-w-[84rem] border-collapse">
          <thead className="border-b border-slate-200 bg-white">
            <tr>
              <SortHeader label="Community" col="community" sort={sort} onSort={onSort} className={`${th} sticky left-0 z-10 bg-white`} />
              {columns.map((c) => (
                <SortHeader key={c.key} label={c.label} col={c.key} sort={sort} onSort={onSort} className={th} />
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {ordered.map((r) => (
              <tr key={r.slug} hidden={!matches(r.keys, filters)}>
                <th scope="row" className={`${td} sticky left-0 z-10 w-32 bg-slate-50 text-left sm:w-52`}>
                  <Link href={r.href} className={textLink}>{r.name}</Link>
                  <span className="mt-1 block text-xs font-normal text-slate-500">{r.place}</span>
                  {r.keys.lifestyles.length > 0 && (
                    // Left off on a phone: the sticky column is narrow and the chips above say the same.
                    <span className="mt-2 hidden text-xs font-normal leading-5 text-slate-600 sm:block">
                      {r.keys.lifestyles.map((l) => lifestyleLabel(l)).join(' · ')}
                    </span>
                  )}
                </th>
                {columns.map((c) => (
                  <td key={c.key} className={`${td} min-w-[9rem]`}>
                    <CellBody row={r} column={c} cell={r.cells[c.key]} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </ScrollTable>
    </div>
  )
}
