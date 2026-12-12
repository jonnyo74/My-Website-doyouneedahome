'use client'

import ExtLink from '@/components/ExtLink'
import { useEffect, useMemo, useState } from 'react'
import { INQUIRY_ID } from '@/components/clubCommunity/ui'

/**
 * All 33 Ibis neighborhoods: filter, sort, and read as cards or as one
 * comparison table. Every entry is rendered on the server and stays in the
 * page when filtered out (hidden, not removed), so the full text is there
 * without script and for search engines. A numbered marker on the map links
 * to an entry's anchor; arriving at one clears the filters and opens it.
 */
export interface HoodEntry {
  id: string
  marker: number
  name: string
  type: 'single' | 'estate' | 'townhouse' | 'condo'
  typeLabel: string
  homes: number
  streets: string[]
  /** Median lot in acres; null for a condominium. */
  lot: number | null
  lotRange: string | null
  lake: number
  golf: number
  preserve: number
  courses: string[]
  area: [number, number] | null
  year: [number, number] | null
  sampled: number
  miles: { clubhouse: number; mainGate: number; eastGate: number }
  /** One generated sentence: what the records show. */
  summary: string
  note?: string
  searchUrl: string
}

type Sort = 'name' | 'homes' | 'lot' | 'near' | 'new'
const SORTS: { id: Sort; label: string }[] = [
  { id: 'name', label: 'Name (map order)' },
  { id: 'near', label: 'Closest to the clubhouse' },
  { id: 'lot', label: 'Largest typical lot' },
  { id: 'homes', label: 'Most homes' },
  { id: 'new', label: 'Newest homes' },
]

const TYPES: { id: HoodEntry['type']; label: string }[] = [
  { id: 'single', label: 'Single-family' },
  { id: 'estate', label: 'Larger lots' },
  { id: 'townhouse', label: 'Townhouse' },
  { id: 'condo', label: 'Condominium' },
]

const SETTINGS: { id: string; label: string; rule: string; test: (e: HoodEntry) => boolean }[] = [
  { id: 'lake', label: 'Mostly on a lake', rule: 'half or more of the lots touch a lake', test: (e) => e.lake * 2 >= e.homes && e.lot !== null },
  { id: 'golf', label: 'Mostly on a course', rule: 'half or more of the lots touch a golf hole', test: (e) => e.golf * 2 >= e.homes && e.lot !== null },
  { id: 'Legend', label: 'Legend Course', rule: 'lots touch the Legend Course', test: (e) => e.courses.includes('Legend') },
  { id: 'Heritage', label: 'Heritage Course', rule: 'lots touch the Heritage Course', test: (e) => e.courses.includes('Heritage') },
  { id: 'Tradition', label: 'Tradition Course', rule: 'lots touch the Tradition Course', test: (e) => e.courses.includes('Tradition') },
  { id: 'preserve', label: 'Beside preserve land', rule: 'lots touch City of West Palm Beach preserve land', test: (e) => e.preserve > 0 },
  { id: 'near', label: 'Under a mile to the clubhouse', rule: 'the typical home is under one road mile from the clubhouse', test: (e) => e.miles.clubhouse < 1 },
]

const sqft = (r: [number, number] | null) => (r ? `${r[0].toLocaleString('en-US')}–${r[1].toLocaleString('en-US')} sq ft` : '—')
const years = (r: [number, number] | null) => (r ? (r[0] === r[1] ? String(r[0]) : `${r[0]}–${r[1]}`) : '—')
const share = (n: number, of: number) => (n === 0 ? 'None' : n === of ? 'All' : `${n} of ${of}`)

export default function NeighborhoodDirectory({ entries, matchLabel }: { entries: HoodEntry[]; matchLabel: string }) {
  const [type, setType] = useState<HoodEntry['type'] | null>(null)
  const [setting, setSetting] = useState<string | null>(null)
  const [sort, setSort] = useState<Sort>('name')
  const [view, setView] = useState<'cards' | 'table'>('cards')
  const [open, setOpen] = useState<Record<string, boolean>>({})

  useEffect(() => {
    const show = (hash: string) => {
      const id = hash.replace(/^#hood-/, '')
      if (!hash.startsWith('#hood-') || !entries.some((e) => e.id === id)) return
      setType(null)
      setSetting(null)
      setView('cards')
      setOpen((o) => ({ ...o, [id]: true }))
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const el = document.getElementById(`hood-${id}`)
          el?.scrollIntoView({ block: 'start' })
          el?.querySelector('summary')?.focus({ preventScroll: true })
        }),
      )
    }
    const onClick = (ev: MouseEvent) => {
      const href = (ev.target as Element | null)?.closest?.('a[href^="#hood-"]')?.getAttribute('href')
      if (href) show(href)
    }
    const onHash = () => show(window.location.hash)
    document.addEventListener('click', onClick)
    window.addEventListener('hashchange', onHash)
    onHash()
    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener('hashchange', onHash)
    }
  }, [entries])

  const rule = SETTINGS.find((s) => s.id === setting)
  const visible = (e: HoodEntry) => (!type || e.type === type) && (!rule || rule.test(e))
  const sorted = useMemo(() => {
    const by: Record<Sort, (a: HoodEntry, b: HoodEntry) => number> = {
      name: (a, b) => a.marker - b.marker,
      homes: (a, b) => b.homes - a.homes,
      lot: (a, b) => (b.lot ?? -1) - (a.lot ?? -1),
      near: (a, b) => a.miles.clubhouse - b.miles.clubhouse,
      new: (a, b) => (b.year?.[1] ?? 0) - (a.year?.[1] ?? 0) || (b.year?.[0] ?? 0) - (a.year?.[0] ?? 0),
    }
    return [...entries].sort((a, b) => by[sort](a, b) || a.marker - b.marker)
  }, [entries, sort])
  const shown = sorted.filter(visible).length

  const chip = (on: boolean) =>
    `rounded-full border px-4 py-2.5 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-report-gold-dark ${
      on ? 'border-navy-950 bg-navy-950 text-white' : 'border-slate-300 bg-white text-slate-800 hover:border-slate-900'
    }`
  const th = 'px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-600'
  const td = 'px-4 py-3 align-top text-sm leading-6 text-slate-700'

  return (
    <div>
      <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="space-y-3">
          <div role="group" aria-label="Filter neighborhoods by home type" className="flex flex-wrap gap-2">
            <button type="button" className={chip(!type)} aria-pressed={!type} onClick={() => setType(null)}>All home types</button>
            {TYPES.map((t) => (
              <button key={t.id} type="button" className={chip(type === t.id)} aria-pressed={type === t.id} onClick={() => setType(type === t.id ? null : t.id)}>
                {t.label}
              </button>
            ))}
          </div>
          <div role="group" aria-label="Filter neighborhoods by setting" className="flex flex-wrap gap-2">
            <button type="button" className={chip(!setting)} aria-pressed={!setting} onClick={() => setSetting(null)}>Any setting</button>
            {SETTINGS.map((s) => (
              <button key={s.id} type="button" className={chip(setting === s.id)} aria-pressed={setting === s.id} onClick={() => setSetting(setting === s.id ? null : s.id)}>
                {s.label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-end gap-3">
          <label className="text-xs font-medium text-slate-600">
            Sort by
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="mt-1 block rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-report-gold-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-report-gold-dark"
            >
              {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </select>
          </label>
          <div role="group" aria-label="Show as" className="flex gap-2">
            <button type="button" className={chip(view === 'cards')} aria-pressed={view === 'cards'} onClick={() => setView('cards')}>Cards</button>
            <button type="button" className={chip(view === 'table')} aria-pressed={view === 'table'} onClick={() => setView('table')}>Compare in a table</button>
          </div>
        </div>
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-600" role="status">
        Showing {shown} of {entries.length} neighborhoods.{rule ? ` Rule: ${rule.rule}.` : ''}
        {shown === 0 && ' No neighborhood matches both filters. Clear one.'}
      </p>

      {/* Cards. Hidden rather than removed when the table is showing, so anchors and text stay in the page. */}
      <ul className="mt-4 grid gap-3 lg:grid-cols-2 lg:items-start" hidden={view !== 'cards'}>
        {sorted.map((e) => (
          <li key={e.id} id={`hood-${e.id}`} className="scroll-mt-24" hidden={!visible(e)}>
            <details
              open={!!open[e.id]}
              onToggle={(ev) => {
                const isOpen = ev.currentTarget.open
                setOpen((o) => (!!o[e.id] === isOpen ? o : { ...o, [e.id]: isOpen }))
              }}
              className="group rounded-2xl border border-slate-200 bg-white shadow-card"
            >
              <summary className="flex cursor-pointer list-none gap-4 p-5 [&::-webkit-details-marker]:hidden">
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-navy-950 text-sm font-semibold text-white" aria-hidden="true">
                  {e.marker}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-serif text-xl font-semibold text-slate-900">{e.name}</span>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {e.typeLabel} · {e.homes} homes · {e.miles.clubhouse} mi to the clubhouse
                  </span>
                  <span className="mt-2 block text-sm leading-6 text-slate-600">{e.summary}</span>
                </span>
                <span aria-hidden="true" className="text-xl text-report-gold-text transition group-open:rotate-45">+</span>
              </summary>
              <div className="border-t border-slate-200 p-5">
                <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm leading-6">
                  <div><dt className="font-semibold text-slate-900">Streets</dt><dd className="text-slate-600">{e.streets.join(', ') || '—'}</dd></div>
                  <div><dt className="font-semibold text-slate-900">Typical lot</dt><dd className="text-slate-600">{e.lot ? `${e.lot} acre (${e.lotRange})` : 'Condominium'}</dd></div>
                  <div><dt className="font-semibold text-slate-900">Lots on a lake</dt><dd className="text-slate-600">{e.lot ? share(e.lake, e.homes) : 'Not measured'}</dd></div>
                  <div><dt className="font-semibold text-slate-900">Lots on a course</dt><dd className="text-slate-600">{e.lot ? `${share(e.golf, e.homes)}${e.courses.length ? ` (${e.courses.join(', ')})` : ''}` : 'Not measured'}</dd></div>
                  <div><dt className="font-semibold text-slate-900">Home size, sampled</dt><dd className="text-slate-600">{sqft(e.area)}</dd></div>
                  <div><dt className="font-semibold text-slate-900">Built, sampled</dt><dd className="text-slate-600">{years(e.year)}</dd></div>
                  <div><dt className="font-semibold text-slate-900">To the main gate</dt><dd className="text-slate-600">{e.miles.mainGate} road miles</dd></div>
                  <div><dt className="font-semibold text-slate-900">To the east gate</dt><dd className="text-slate-600">{e.miles.eastGate} road miles</dd></div>
                </dl>
                {e.note && <p className="mt-4 text-sm leading-6 text-slate-700">{e.note}</p>}
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  <ExtLink href={e.searchUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-gold-600 underline-offset-4 hover:text-gold-700 hover:underline">
                    Homes for sale in {e.name} →
                  </ExtLink>
                  <ExtLink href={`#${INQUIRY_ID}`} data-inquiry="neighborhood-match" data-address={e.name} className="font-semibold text-gold-600 underline-offset-4 hover:text-gold-700 hover:underline">
                    Ask about {e.name} →
                  </ExtLink>
                </div>
              </div>
            </details>
          </li>
        ))}
      </ul>

      {view === 'table' && (
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-card" role="region" aria-label="Ibis neighborhoods compared" tabIndex={0}>
          <table className="w-full min-w-[60rem]">
            <caption className="sr-only">Ibis neighborhoods compared: home type, home count, lot size, setting, home size, year built and distance to the clubhouse</caption>
            <thead className="bg-slate-100">
              <tr>
                <th scope="col" className={th}>Neighborhood</th>
                <th scope="col" className={th}>Type</th>
                <th scope="col" className={th}>Homes</th>
                <th scope="col" className={th}>Typical lot</th>
                <th scope="col" className={th}>On a lake</th>
                <th scope="col" className={th}>On a course</th>
                <th scope="col" className={th}>Size, sampled</th>
                <th scope="col" className={th}>Built</th>
                <th scope="col" className={th}>Miles to clubhouse</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sorted.filter(visible).map((e) => (
                <tr key={e.id}>
                  <th scope="row" className={`${td} text-left font-semibold text-slate-900`}>
                    <span className="mr-2 text-xs font-normal text-slate-500">{e.marker}</span>
                    {e.name}
                  </th>
                  <td className={td}>{e.typeLabel}</td>
                  <td className={td}>{e.homes}</td>
                  <td className={td}>{e.lot ? `${e.lot} ac` : '—'}</td>
                  <td className={td}>{e.lot ? share(e.lake, e.homes) : '—'}</td>
                  <td className={td}>{e.lot ? `${share(e.golf, e.homes)}${e.courses.length ? ` · ${e.courses.join(', ')}` : ''}` : '—'}</td>
                  <td className={td}>{sqft(e.area)}</td>
                  <td className={td}>{years(e.year)}</td>
                  <td className={td}>{e.miles.clubhouse}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="mt-8 rounded-3xl bg-slate-50 p-7 sm:flex sm:items-center sm:justify-between sm:gap-8">
        <p className="max-w-2xl text-sm leading-7 text-slate-700">
          Tell us the home type, the setting, the budget and how often you will play, and we will send the three
          or four neighborhoods worth a visit, with what is for sale in each.
        </p>
        <ExtLink
          href={`#${INQUIRY_ID}`}
          data-inquiry="neighborhood-match"
          className="mt-5 inline-flex flex-shrink-0 items-center justify-center rounded-full bg-report-gold px-7 py-3.5 text-center text-sm font-semibold text-navy-950 shadow-sm transition hover:bg-report-gold-light sm:mt-0"
        >
          {matchLabel}
        </ExtLink>
      </div>
    </div>
  )
}
