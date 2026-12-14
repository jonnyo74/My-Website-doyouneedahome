'use client'

import ExtLink from '@/components/ExtLink'
import Image from 'next/image'
import { useState } from 'react'
import type { GuideDirectory as Directory } from '@/lib/localGuides/types'

// A filterable list of the villages or neighborhoods inside one community.
// Every row is in the server-rendered HTML; filtering only hides rows.

export default function GuideDirectory({ directory }: { directory: Directory }) {
  const [query, setQuery] = useState('')
  const [type, setType] = useState('')
  const types = [...new Set(directory.entries.map((e) => e.type))].sort()
  const q = query.trim().toLowerCase()
  const shown = directory.entries.filter(
    (e) => (!type || e.type === type) && (!q || `${e.name} ${e.type} ${e.details}`.toLowerCase().includes(q)),
  )
  const field = 'rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900'
  const typeLabel = directory.typeLabel ?? 'home type'

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="flex-1 sm:max-w-sm">
          <span className="sr-only">Search {directory.noun}s by name</span>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`Search ${directory.noun}s by name`} className={`w-full ${field}`} />
        </label>
        <label>
          <span className="sr-only">Filter by {typeLabel}</span>
          <select value={type} onChange={(e) => setType(e.target.value)} className={`w-full ${field}`}>
            <option value="">All {typeLabel}s</option>
            {types.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </label>
        <p className="text-sm text-slate-600" role="status">
          {shown.length} of {directory.entries.length} {directory.noun}s
        </p>
      </div>
      <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((e) => (
          <li key={e.name} className="rounded-2xl border border-slate-200 bg-white p-5">
            {e.photo && (
              <figure className="-mx-5 -mt-5 mb-4 overflow-hidden rounded-t-2xl">
                <Image src={e.photo.src} alt={e.photo.alt} width={e.photo.width} height={e.photo.height} sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw" loading="lazy" className="aspect-[4/3] w-full object-cover" />
                <figcaption className="px-5 pt-2 text-xs leading-5 text-slate-600">{e.photo.caption ? `${e.photo.caption} ` : ''}{e.photo.credit}.</figcaption>
              </figure>
            )}
            <h3 className="font-serif text-lg font-semibold text-slate-900">{e.name}</h3>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-600">{e.type}</p>
            {e.details && <p className="mt-2 text-sm leading-6 text-slate-600">{e.details}</p>}
            {e.facts && (
              <dl className="mt-3 space-y-1.5 text-sm leading-6">
                {e.facts.map((f) => (
                  <div key={f.label} className="flex gap-2">
                    <dt className="min-w-[7.5rem] font-semibold text-slate-800">{f.label}</dt>
                    <dd className="text-slate-600">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {e.searchUrl && (
              <ExtLink href={e.searchUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-gold-600 underline-offset-4 hover:underline">
                Search {e.name} listings →
              </ExtLink>
            )}
          </li>
        ))}
      </ul>
      {shown.length === 0 && <p className="mt-6 text-sm text-slate-600">No {directory.noun} matches that search.</p>}
      {directory.note && <p className="mt-4 max-w-3xl text-xs leading-6 text-slate-500">{directory.note}</p>}
    </div>
  )
}
