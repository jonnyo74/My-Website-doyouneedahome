'use client'

import Link from 'next/link'
import { Fragment, useMemo, useState } from 'react'
import { td, textLink, th } from '@/components/clubCommunity/ui'
import { COMPARE_BUDGETS, COMPARE_SORTS, selectRows, type CompareRow, type CompareSort } from '@/lib/pgaCompare'

// Every PGA National neighborhood side by side: filter by home type and budget,
// sort by name, price, size or sales. A table on wide screens and a card per
// neighborhood below that, so a phone never scrolls sideways. Rows are rendered
// on the server too, so every guide link is in the HTML.

/** Cards shown on a small screen before "Show all", when nothing is filtered. */
const SMALL_SCREEN_ROWS = 10

const chip = (on: boolean) =>
  `rounded-full border px-4 py-2 text-sm font-semibold transition ${on ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-300 bg-white text-slate-800 hover:border-report-gold-dark'}`

const COLUMNS = ['Neighborhood', 'Recorded sales, 24 months', 'Home size (sq ft)', 'Lot (acres)', 'Golf and water', 'Gate and association', 'What sets it apart']

const cell = `${td} max-lg:block max-lg:px-4 max-lg:py-1.5`
const label = 'block text-xs font-semibold uppercase tracking-wider text-slate-500 lg:hidden'

export default function PgaCompare({ rows, groups }: { rows: CompareRow[]; groups: string[] }) {
  const [group, setGroup] = useState<number | null>(null)
  const [budget, setBudget] = useState<number | null>(null)
  const [sort, setSort] = useState<CompareSort>('type')
  const [all, setAll] = useState(false)

  const shown = useMemo(() => selectRows(rows, { group, budget, sort }), [rows, group, budget, sort])
  const filtered = group != null || budget != null
  const trimmed = !all && !filtered && shown.length > SMALL_SCREEN_ROWS

  const reset = () => {
    setGroup(null)
    setBudget(null)
  }

  return (
    <div className="mt-6">
      <div className="space-y-3">
        <div role="group" aria-label="Filter by home type" className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={group == null} onClick={() => setGroup(null)} className={chip(group == null)}>All types</button>
          {groups.map((g, i) => (
            <button key={g} type="button" aria-pressed={group === i} onClick={() => setGroup(group === i ? null : i)} className={chip(group === i)}>{g}</button>
          ))}
        </div>
        <div role="group" aria-label="Filter by median recorded sale price" className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={budget == null} onClick={() => setBudget(null)} className={chip(budget == null)}>Any budget</button>
          {COMPARE_BUDGETS.map((b, i) => (
            <button key={b.label} type="button" aria-pressed={budget === i} onClick={() => setBudget(budget === i ? null : i)} className={chip(budget === i)}>{b.label}</button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <label className="flex items-center gap-2 font-semibold text-slate-900">
            Sort by
            <select value={sort} onChange={(e) => setSort(e.target.value as CompareSort)} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-800">
              {COMPARE_SORTS.map((s) => (<option key={s.value} value={s.value}>{s.label}</option>))}
            </select>
          </label>
          <p aria-live="polite" className="text-slate-600">{shown.length} of {rows.length} neighborhoods</p>
          {filtered && <button type="button" onClick={reset} className={textLink}>Clear filters</button>}
        </div>
      </div>

      {shown.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-7 text-slate-700">
          No neighborhood of that type has a median recorded sale in that range. <button type="button" onClick={reset} className={textLink}>Clear filters</button> or try the next budget.
        </p>
      ) : (
        <div className="mt-6 lg:overflow-x-auto lg:rounded-2xl lg:border lg:border-slate-200 lg:bg-white lg:shadow-card">
          <table className="w-full max-lg:block">
            <caption className="sr-only">PGA National neighborhoods compared by recorded sale prices, home size, lot size, golf and water frontage, gate, association and what sets each apart</caption>
            <thead className="bg-slate-100 max-lg:hidden">
              <tr>
                {COLUMNS.map((c) => (<th key={c} scope="col" className={`${th} lg:px-3`}>{c}</th>))}
              </tr>
            </thead>
            <tbody className="max-lg:grid max-lg:gap-4 sm:max-lg:grid-cols-2 lg:divide-y lg:divide-slate-100">
              {shown.map((r, i) => (
                <Fragment key={r.slug}>
                  {sort === 'type' && r.group !== shown[i - 1]?.group && (
                    <tr className={`bg-slate-50 max-lg:block max-lg:rounded-xl sm:max-lg:col-span-2 ${trimmed && i >= SMALL_SCREEN_ROWS ? 'max-lg:hidden' : ''}`}>
                      <th scope="rowgroup" colSpan={COLUMNS.length} className="px-4 py-3 text-left text-sm font-semibold text-slate-900 max-lg:block">{groups[r.group]}</th>
                    </tr>
                  )}
                  <tr className={`max-lg:block max-lg:rounded-2xl max-lg:border max-lg:border-slate-200 max-lg:bg-white max-lg:py-2 max-lg:shadow-card ${trimmed && i >= SMALL_SCREEN_ROWS ? 'max-lg:hidden' : ''}`}>
                    <th scope="row" className={`${cell} text-left lg:w-44 lg:px-3`}>
                      <Link href={r.path} className={`${textLink} max-lg:font-serif max-lg:text-xl`}>{r.name}</Link>
                      <span className="block text-xs font-normal text-slate-500">{r.homes}</span>
                    </th>
                    <td className={`${cell} lg:px-3`}>
                      <span className={label}>Recorded sales, 24 months</span>
                      {r.salesRange}
                      <span className="block text-xs text-slate-500">{r.salesNote}</span>
                    </td>
                    <td className={`${cell} lg:px-3`}>
                      <span className={label}>Home size (sq ft)</span>
                      {r.sizeText}
                      <span className="block text-xs text-slate-500">{r.sizeNote}</span>
                    </td>
                    <td className={`${cell} lg:px-3`}><span className={label}>Lot (acres)</span>{r.lotText}</td>
                    <td className={`${cell} lg:px-3`}><span className={label}>Golf and water</span><span className="block first-letter:uppercase">{r.golfWater}</span></td>
                    <td className={`${cell} lg:px-3`}>
                      <span className={label}>Gate and association</span>
                      {r.gate}
                      <span className="block text-xs text-slate-500">{r.association}</span>
                    </td>
                    <td className={`${cell} lg:px-3`}><span className={label}>What sets it apart</span>{r.distinguishing}</td>
                  </tr>
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {trimmed && (
        <button type="button" onClick={() => setAll(true)} className={`mt-4 lg:hidden ${chip(false)}`}>Show all {shown.length} neighborhoods</button>
      )}
    </div>
  )
}
