'use client'

import { useEffect, useState } from 'react'

/**
 * The written street guide: filter by what matters, open an entry. The entries
 * are rendered on the server and passed in, so the text is all there without
 * script; this adds the filters and opens whatever a map label or link points to.
 */
export interface DirectoryEntry {
  anchor: string
  marker: number
  title: string
  serves: string
  knownFor: string
  priorities: string[]
  body: React.ReactNode
}

export default function StreetDirectory({
  entries,
  priorities,
}: {
  entries: DirectoryEntry[]
  priorities: { id: string; label: string; rule: string }[]
}) {
  const [filter, setFilter] = useState<string | null>(null)
  const [open, setOpen] = useState<Record<string, boolean>>({})

  useEffect(() => {
    const show = (hash: string) => {
      const anchor = hash.replace(/^#/, '')
      if (!entries.some((e) => e.anchor === anchor)) return
      setFilter(null)
      setOpen((o) => ({ ...o, [anchor]: true }))
      // After the filter is cleared and the entry is open.
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const el = document.getElementById(anchor)
          el?.scrollIntoView({ block: 'start' })
          el?.querySelector('summary')?.focus({ preventScroll: true })
        }),
      )
    }
    const onClick = (ev: MouseEvent) => {
      const href = (ev.target as Element | null)?.closest?.('a[href^="#street-"]')?.getAttribute('href')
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

  const shown = entries.filter((e) => !filter || e.priorities.includes(filter))
  const rule = priorities.find((p) => p.id === filter)?.rule
  const chip = (on: boolean) =>
    `rounded-full border px-4 py-2.5 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-report-gold-dark ${
      on ? 'border-navy-950 bg-navy-950 text-white' : 'border-slate-300 bg-white text-slate-800 hover:border-slate-900'
    }`

  return (
    <div>
      <div role="group" aria-label="Show streets by priority" className="flex flex-wrap gap-2">
        <button type="button" className={chip(!filter)} aria-pressed={!filter} onClick={() => setFilter(null)}>
          All streets
        </button>
        {priorities.map((p) => (
          <button key={p.id} type="button" className={chip(filter === p.id)} aria-pressed={filter === p.id} onClick={() => setFilter(filter === p.id ? null : p.id)}>
            {p.label}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-600" role="status">
        Showing {shown.length} of {entries.length} entries.{rule ? ` Rule: ${rule}.` : ''}
      </p>
      <ul className="mt-4 grid gap-3 lg:grid-cols-2 lg:items-start">
        {entries.map((e) => (
          <li key={e.anchor} id={e.anchor} className="scroll-mt-24" hidden={!!filter && !e.priorities.includes(filter)}>
            <details
              open={!!open[e.anchor]}
              onToggle={(ev) => {
                const isOpen = ev.currentTarget.open
                setOpen((o) => (!!o[e.anchor] === isOpen ? o : { ...o, [e.anchor]: isOpen }))
              }}
              className="group rounded-2xl border border-slate-200 bg-white shadow-card"
            >
              <summary className="flex cursor-pointer list-none gap-4 p-5 [&::-webkit-details-marker]:hidden">
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-navy-950 text-sm font-semibold text-white" aria-hidden="true">
                  {e.marker}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-serif text-xl font-semibold text-slate-900">{e.title}</span>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">{e.serves}</span>
                  <span className="mt-2 block text-sm leading-6 text-slate-600">{e.knownFor}</span>
                </span>
                <span aria-hidden="true" className="text-xl text-report-gold-text transition group-open:rotate-45">+</span>
              </summary>
              <div className="border-t border-slate-200 p-5">{e.body}</div>
            </details>
          </li>
        ))}
      </ul>
    </div>
  )
}
