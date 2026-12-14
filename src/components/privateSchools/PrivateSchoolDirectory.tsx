'use client'

import ExtLink from '@/components/ExtLink'
import { trackEvent } from '@/lib/analytics'
import { areaAnchor, type AreaKey } from '@/lib/privateSchoolAreas'
import Link from 'next/link'
import { useRef, useState } from 'react'

/**
 * The filterable private school list. Every school is rendered on the server and
 * stays in the page when filtered out (hidden, not removed), so the whole
 * directory is readable without script and by search engines.
 *
 * Order is alphabetical within each area and nothing else: no school is
 * featured or sorted by any measure of merit. Filters narrow by facts the school
 * states (grades, program type, affiliation); none of them is about the people
 * who live nearby.
 */

export type Band = 'elementary' | 'middle' | 'high'

export interface SchoolEntry {
  id: string
  name: string
  area: string
  gradeLabel: string
  bands: Band[]
  campuses: string[]
  models: string[]
  /** The school's own wording, when it states one. */
  affiliation: string | null
  /** Filter bucket for the affiliation. */
  affiliationGroup: string
  description: string
  note?: string
  website: string
  admissionsUrl: string | null
  tuitionUrl: string | null
}

export interface AreaGroup {
  key: string
  label: string
  blurb: string
  cityLinks: { href: string; label: string }[]
}

const BAND_OPTIONS: { id: Band; label: string }[] = [
  { id: 'elementary', label: 'Elementary (K–5)' },
  { id: 'middle', label: 'Middle (6–8)' },
  { id: 'high', label: 'High school (9–12)' },
]

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

const selectCls =
  'mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-gold-600 focus:outline-none focus:ring-2 focus:ring-gold-600/30'
const labelCls = 'block text-xs font-semibold uppercase tracking-wider text-slate-600'
const linkCls =
  'inline-flex items-center gap-1 text-sm font-semibold text-gold-600 underline-offset-4 hover:text-gold-700 hover:underline focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-600'

// The description already names the affiliation, so "faith-based" would only repeat it.
const chips = (s: SchoolEntry) => (s.affiliation ? s.models.filter((m) => m !== 'faith-based') : s.models)

const norm = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')

export default function PrivateSchoolDirectory({
  schools,
  areas,
  models,
  affiliationGroups,
}: {
  schools: SchoolEntry[]
  areas: AreaGroup[]
  models: string[]
  affiliationGroups: { id: string; label: string }[]
}) {
  const [area, setArea] = useState('')
  const [band, setBand] = useState<Band | ''>('')
  const [model, setModel] = useState('')
  const [aff, setAff] = useState('')
  const [query, setQuery] = useState('')

  const q = norm(query.trim())
  const visible = (s: SchoolEntry) =>
    (!area || s.area === area) &&
    (!band || s.bands.includes(band)) &&
    (!model || s.models.includes(model)) &&
    (!aff || s.affiliationGroup === aff) &&
    (!q || norm(`${s.name} ${s.campuses.join(' ')}`).includes(q))

  const shown = schools.filter(visible).length
  const filtered = Boolean(area || band || model || aff || q)
  const reset = () => {
    trackEvent('private_school_filter', { filter: 'reset', value: 'all' })
    setArea('')
    setBand('')
    setModel('')
    setAff('')
    setQuery('')
  }

  const onOutbound = (s: SchoolEntry, linkType: 'website' | 'admissions' | 'tuition') =>
    trackEvent('private_school_outbound', { school_id: s.id, link_type: linkType, area: s.area })

  // Filter engagement. Select values are fixed option ids, never free text; the
  // search box reports only that it was used, once per page view, not what was typed.
  const searched = useRef(false)
  const onFilter = (filter: 'area' | 'grades' | 'program' | 'affiliation', value: string) =>
    trackEvent('private_school_filter', { filter, value: value || 'all' })
  const onSearch = (value: string) => {
    setQuery(value)
    if (!searched.current && value.trim()) {
      searched.current = true
      trackEvent('private_school_filter', { filter: 'search', value: 'used' })
    }
  }

  return (
    <div>
      <form
        role="search"
        aria-label="Filter the private school directory"
        onSubmit={(e) => e.preventDefault()}
        className="grid gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-5"
      >
        <label className={labelCls}>
          Area
          <select className={selectCls} value={area} onChange={(e) => { setArea(e.target.value); onFilter('area', e.target.value) }}>
            <option value="">All areas</option>
            {areas.map((a) => <option key={a.key} value={a.key}>{a.label}</option>)}
          </select>
        </label>
        <label className={labelCls}>
          Grades served
          <select className={selectCls} value={band} onChange={(e) => { setBand(e.target.value as Band | ''); onFilter('grades', e.target.value) }}>
            <option value="">Any grade</option>
            {BAND_OPTIONS.map((b) => <option key={b.id} value={b.id}>{b.label}</option>)}
          </select>
        </label>
        <label className={labelCls}>
          Program type
          <select className={selectCls} value={model} onChange={(e) => { setModel(e.target.value); onFilter('program', e.target.value) }}>
            <option value="">Any program type</option>
            {models.map((m) => <option key={m} value={m}>{m[0].toUpperCase() + m.slice(1)}</option>)}
          </select>
        </label>
        <label className={labelCls}>
          Religious affiliation
          <select className={selectCls} value={aff} onChange={(e) => { setAff(e.target.value); onFilter('affiliation', e.target.value) }}>
            <option value="">Any</option>
            {affiliationGroups.map((g) => <option key={g.id} value={g.id}>{g.label}</option>)}
          </select>
        </label>
        <label className={labelCls}>
          School or city name
          <input
            type="search"
            className={selectCls}
            value={query}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="e.g. Stuart"
            autoComplete="off"
          />
        </label>
      </form>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-600" aria-live="polite">
          Showing <strong className="text-slate-900">{shown}</strong> of {schools.length} schools, listed alphabetically within each area.
        </p>
        {filtered && (
          <button
            type="button"
            onClick={reset}
            className="rounded-full border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-slate-900 transition hover:border-slate-900"
          >
            Clear filters
          </button>
        )}
      </div>

      {shown === 0 && (
        <p className="mt-8 rounded-2xl border border-dashed border-slate-300 p-6 text-center text-slate-600">
          No school in the directory matches every filter. Try removing one.
        </p>
      )}

      {areas.map((a) => {
        const inArea = schools.filter((s) => s.area === a.key)
        const visibleHere = inArea.filter(visible).length
        return (
          <section key={a.key} id={areaAnchor(a.key as AreaKey)} aria-labelledby={`area-${a.key}-heading`} hidden={visibleHere === 0} className="mt-12 scroll-mt-24">
            <div className="flex flex-col gap-1 border-b border-slate-200 pb-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 id={`area-${a.key}-heading`} className="font-serif text-2xl font-semibold text-slate-900">
                  {a.label} <span className="text-base font-normal text-slate-600">({visibleHere})</span>
                </h3>
                <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-600">{a.blurb}</p>
              </div>
            </div>

            <ul className="mt-5 grid gap-4 md:grid-cols-2">
              {inArea.map((s) => (
                <li key={s.id} id={`school-${s.id}`} hidden={!visible(s)} className="scroll-mt-24">
                  <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-card sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="font-serif text-xl font-semibold leading-snug text-slate-900">{s.name}</h4>
                      <span className="shrink-0 rounded-full bg-navy-950 px-3 py-1 text-xs font-semibold text-white">
                        <span className="sr-only">Grades </span>{s.gradeLabel}
                      </span>
                    </div>
                    <ul className="mt-2 space-y-0.5 text-sm text-slate-600">
                      {s.campuses.map((c) => <li key={c}>{c}</li>)}
                    </ul>
                    <p className="mt-3 text-sm leading-6 text-slate-700">{s.description}</p>
                    {chips(s).length > 0 && (
                      <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Program type">
                        {chips(s).map((m) => (
                          <li key={m} className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-report-gold-text">{m}</li>
                        ))}
                      </ul>
                    )}
                    {s.note && <p className="mt-3 text-xs leading-5 text-slate-600">{s.note}</p>}
                    <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-100 pt-4">
                      <ExtLink href={s.website} {...ext} className={linkCls} onClick={() => onOutbound(s, 'website')}>
                        School website<span aria-hidden="true">↗</span>
                        <span className="sr-only"> for {s.name} (opens in a new tab)</span>
                      </ExtLink>
                      {s.admissionsUrl && (
                        <ExtLink href={s.admissionsUrl} {...ext} className={linkCls} onClick={() => onOutbound(s, 'admissions')}>
                          Admissions<span aria-hidden="true">↗</span>
                          <span className="sr-only"> at {s.name} (opens in a new tab)</span>
                        </ExtLink>
                      )}
                      {s.tuitionUrl && (
                        <ExtLink href={s.tuitionUrl} {...ext} className={linkCls} onClick={() => onOutbound(s, 'tuition')}>
                          Tuition &amp; aid<span aria-hidden="true">↗</span>
                          <span className="sr-only"> at {s.name} (opens in a new tab)</span>
                        </ExtLink>
                      )}
                    </div>
                  </article>
                </li>
              ))}
            </ul>

            {a.cityLinks.length > 0 && (
              <p className="mt-5 text-sm text-slate-600">
                Community guides in this area:{' '}
                {a.cityLinks.map((c, i) => (
                  <span key={c.href}>
                    {i > 0 && ', '}
                    <Link href={c.href} className="font-semibold text-gold-600 underline-offset-4 hover:text-gold-700 hover:underline">{c.label}</Link>
                  </span>
                ))}
              </p>
            )}
          </section>
        )
      })}
    </div>
  )
}
