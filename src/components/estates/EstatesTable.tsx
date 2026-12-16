'use client'

import Link from 'next/link'
import { useId, useMemo, useState } from 'react'
import ScrollTable from '@/components/clubCommunity/ScrollTable'
import { td, textLink, th } from '@/components/clubCommunity/ui'
import ListingCounts, { useListingCounts } from '@/components/estates/ListingCounts'
import type { PagedOutcome } from '@/lib/abacoaScopes'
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
//
// Phones (Task 2): below Tailwind's sm breakpoint (640px) the same rows render as
// a list of cards and the table is hidden; from sm up, the table only. Both read
// one filter state, one sort and the same HubRow cells, so they cannot disagree.
// The cards have their own sort menu, since the table's sort headers are hidden.
// Listing counts are read once per row for both (useListingCounts, below), never
// once per layout. The status line and its "Reset filters" button sit above both.

const EMPTY: Filters = { lifestyles: [] }

/** The phone sort menu: the same sorts the table's headers offer. */
const SORT_OPTIONS: { value: string; label: string }[] = [
  { value: '', label: 'Our order' },
  { value: 'name-asc', label: 'Community name, A to Z' },
  { value: 'name-desc', label: 'Community name, Z to A' },
  { value: 'medianAcres-asc', label: 'Median lot, smallest first' },
  { value: 'medianAcres-desc', label: 'Median lot, largest first' },
  { value: 'vacant-asc', label: 'Vacant lots, fewest first' },
  { value: 'vacant-desc', label: 'Vacant lots, most first' },
]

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

function CellBody({
  row,
  column,
  cell,
  counts,
  card = false,
}: {
  row: HubRow
  column: { key: ColumnKey; label: string }
  cell: Cell
  counts: Record<string, PagedOutcome>
  /** In a phone card: the listing links may wrap. */
  card?: boolean
}) {
  if (column.key === 'listings' && row.scopes) {
    const land = row.scopes.land
    return <ListingCounts homes={counts[row.scopes.homes.slug] ?? null} land={land ? (counts[land.slug] ?? null) : undefined} href={row.href} wrap={card} />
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

export default function EstatesTable({
  rows,
  columns,
  initialFilters = EMPTY,
}: {
  rows: HubRow[]
  columns: { key: ColumnKey; label: string }[]
  /** The filters on first render (the hub starts with none). */
  initialFilters?: Filters
}) {
  const [filters, setFilters] = useState<Filters>(initialFilters)
  // One read per scope for the whole table, shared by the cards and the table rows.
  const scopes = useMemo(() => rows.flatMap((r) => (r.scopes ? [r.scopes.homes, ...(r.scopes.land ? [r.scopes.land] : [])] : [])), [rows])
  const counts = useListingCounts(scopes)
  const [sort, setSort] = useState<{ key: SortKey; dir: SortDir } | null>(null)
  // A new column sorts ascending; the same column again flips the direction.
  const onSort = (key: SortKey) => setSort((s) => (s?.key === key ? { key, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' }))
  const ordered = sort ? sortRows(rows, sort.key, sort.dir) : rows
  const statusId = useId()
  const cardsId = useId()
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
  const sortValue = sort ? `${sort.key}-${sort.dir}` : ''
  const onSortMenu = (value: string) => {
    if (!value) return setSort(null)
    const [key, dir] = value.split('-') as [SortKey, SortDir]
    setSort({ key, dir })
  }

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
        {/* One reset for every filtered state, the no-match line included. */}
        {active && (
          <button
            type="button"
            onClick={() => setFilters(EMPTY)}
            className="rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm font-semibold text-slate-900 transition hover:border-slate-900"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Phones: the sort menu and one card per community. */}
      <div className="mt-5 sm:hidden">
        <label className="flex items-center gap-3 text-sm text-slate-700">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-700">Sort by</span>
          <select
            value={sortValue}
            onChange={(e) => onSortMenu(e.target.value)}
            aria-controls={cardsId}
            className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <ul id={cardsId} data-estates-cards="" aria-label="Estate and acreage communities" className="mt-4 flex flex-col gap-4 sm:hidden">
        {ordered.map((r) => (
          <li key={r.slug} data-card={r.slug} hidden={!matches(r.keys, filters)}>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
              <h3 className="font-serif text-lg font-semibold leading-snug text-slate-900">
                <Link href={r.href} className={textLink}>{r.name}</Link>
              </h3>
              <p className="mt-1 text-xs text-slate-500">{r.place}</p>
              {r.keys.lifestyles.length > 0 && (
                <p className="mt-2 text-xs leading-5 text-slate-600">{r.keys.lifestyles.map((l) => lifestyleLabel(l)).join(' · ')}</p>
              )}
              <dl className="mt-4 divide-y divide-slate-100 border-t border-slate-100">
                {columns.map((c) => (
                  <div key={c.key} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-3 py-2.5 text-sm leading-6">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-600">{c.label}</dt>
                    <dd className="min-w-0 break-words text-slate-700">
                      <CellBody row={r} column={c} cell={r.cells[c.key]} counts={counts} card />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </li>
        ))}
      </ul>

      {/* From sm up: the table. Its wrapper is hidden on phones too, so no empty frame shows. */}
      <ScrollTable label="Estate and acreage community comparison" className="mt-5 hidden sm:block">
        <table className="hidden w-full min-w-[84rem] border-collapse sm:table">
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
              <tr key={r.slug} data-row={r.slug} hidden={!matches(r.keys, filters)}>
                <th scope="row" className={`${td} sticky left-0 z-10 w-32 bg-slate-50 text-left sm:w-52`}>
                  <Link href={r.href} className={textLink}>{r.name}</Link>
                  <span className="mt-1 block text-xs font-normal text-slate-500">{r.place}</span>
                  {r.keys.lifestyles.length > 0 && (
                    <span className="mt-2 block text-xs font-normal leading-5 text-slate-600">
                      {r.keys.lifestyles.map((l) => lifestyleLabel(l)).join(' · ')}
                    </span>
                  )}
                </th>
                {columns.map((c) => (
                  <td key={c.key} className={`${td} min-w-[9rem]`}>
                    <CellBody row={r} column={c} cell={r.cells[c.key]} counts={counts} />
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
