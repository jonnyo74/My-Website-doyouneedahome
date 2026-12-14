'use client'

import ExtLink from '@/components/ExtLink'
import { useEffect, useMemo, useState } from 'react'
import { inBand, listingUrl, type PgaListing, type PgaListingsPayload, type PriceBand } from '@/lib/pgaNationalListings'

// Active homes for sale in PGA National or in one of its neighborhoods, drawn
// by us from /api/pga-listings. That route reads the same MLS feed the site's
// other listing widgets use and keeps the homes whose street address is a
// county parcel in the neighborhood, because the MLS names for these
// neighborhoods are too inconsistent to search on (see lib/pgaNationalListings).
//
// A neighborhood page never falls back to the wider community: when nothing is
// for sale it says so and shows `empty` (alerts, a consultation, nearby
// neighborhoods), and when the feed fails it says that instead.

type View = { state: 'loading' } | { state: 'failed' } | { state: 'ready'; rows: PgaListing[]; retrieved: string }

const money = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`

const retrievedLabel = (iso: string) =>
  new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'America/New_York' })

export default function PgaListings({
  neighborhood,
  name,
  bands,
  pageSize = 6,
  fullSearchUrl,
  fullSearchLabel,
  empty,
  names,
}: {
  /** Neighborhood key. Leave out on the hub to show every PGA National listing. */
  neighborhood?: string
  /** Name for messages: "Burwick", "PGA National". */
  name: string
  /** Price filters for this page, set from the neighborhood's own recorded sales. */
  bands: PriceBand[]
  /** Cards shown before "Show all". */
  pageSize?: number
  fullSearchUrl: string
  fullSearchLabel: string
  /** Shown when nothing is for sale or the feed failed. */
  empty?: React.ReactNode
  /** Hub only: neighborhood key to display name, printed on each card. */
  names?: Record<string, string>
}) {
  const [view, setView] = useState<View>({ state: 'loading' })
  const [band, setBand] = useState<number | null>(null)
  const [all, setAll] = useState(false)

  useEffect(() => {
    let live = true
    fetch('/api/pga-listings')
      .then((r) => (r.ok ? (r.json() as Promise<PgaListingsPayload>) : Promise.reject(new Error(String(r.status)))))
      .then((body) => {
        if (!live) return
        if (!Array.isArray(body?.listings)) return setView({ state: 'failed' })
        const rows = neighborhood ? body.listings.filter((l) => l.neighborhood === neighborhood) : body.listings
        setView({ state: 'ready', rows, retrieved: body.retrieved })
      })
      .catch(() => live && setView({ state: 'failed' }))
    return () => {
      live = false
    }
  }, [neighborhood])

  const rows = view.state === 'ready' ? view.rows : null
  const filtered = useMemo(() => (rows ? (band === null ? rows : rows.filter((l) => inBand(l.price, bands[band]))) : []), [rows, band, bands])
  const shown = all ? filtered : filtered.slice(0, pageSize)

  // The search-site link is in the server HTML (loading state) and in the
  // failed state, so a visitor can always reach listings when our feed is down
  // or JavaScript never runs. It is left out of the empty state on purpose: the
  // search site matches on MLS names, which leak across neighborhoods here.
  const fallback = (
    <ExtLink href={fullSearchUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-gold-600 underline-offset-4 hover:text-gold-700 hover:underline">
      {fullSearchLabel} →
    </ExtLink>
  )

  if (view.state === 'loading') {
    return (
      <div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label={`Loading homes for sale in ${name}`}>
          {Array.from({ length: 3 }, (_, i) => (
            <li key={i} className="h-80 animate-pulse rounded-2xl bg-slate-200/70" />
          ))}
        </ul>
        <p className="mt-4">{fallback}</p>
      </div>
    )
  }

  if (view.state === 'failed' || view.rows.length === 0) {
    const failed = view.state === 'failed'
    return (
      <div role="status" className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
        <p className="font-serif text-2xl font-semibold text-slate-900">
          {failed ? 'The listing feed did not load just now' : `No homes are listed for sale in ${name} right now`}
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
          {failed
            ? `We could not read the MLS feed, so we are not showing ${name} listings rather than risk showing the wrong ones. Try again in a few minutes, or ask us and we will send what is on the market today.`
            : `That is normal for a neighborhood this size. We checked the MLS feed ${retrievedLabel(view.retrieved)} and matched it against every ${name} address in the county record. We do not fill this space with homes from other neighborhoods.`}
        </p>
        {failed && <p className="mt-4">{fallback}</p>}
        {empty}
      </div>
    )
  }

  const count = (i: number) => view.rows.filter((l) => inBand(l.price, bands[i])).length
  const chip = (on: boolean, disabled = false) =>
    `rounded-full border px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-report-gold-dark ${
      on ? 'border-slate-900 bg-slate-900 text-white' : disabled ? 'border-slate-200 bg-slate-50 text-slate-400' : 'border-slate-300 bg-white text-slate-800 hover:border-slate-900'
    }`

  return (
    <div>
      <div role="group" aria-label={`Filter ${name} homes by price`} className="mb-5 flex flex-wrap gap-2">
        <button type="button" aria-pressed={band === null} onClick={() => { setBand(null); setAll(false) }} className={chip(band === null)}>
          All prices ({view.rows.length})
        </button>
        {bands.map((b, i) => {
          const n = count(i)
          return (
            <button key={b.label} type="button" aria-pressed={band === i} disabled={n === 0} onClick={() => { setBand(i); setAll(false) }} className={chip(band === i, n === 0)}>
              {b.label} ({n})
            </button>
          )
        })}
      </div>

      <p className="sr-only" role="status">
        Showing {shown.length} of {filtered.length} homes for sale in {name}
        {band !== null ? `, ${bands[band].label}` : ''}.
      </p>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((l) => {
          const facts = [
            l.bedrooms ? `${l.bedrooms} bd` : null,
            l.bathrooms ? `${l.bathrooms} ba` : null,
            l.sqft ? `${l.sqft.toLocaleString('en-US')} sq ft` : null,
          ].filter(Boolean)
          return (
            <li key={l.id} className="flex flex-col">
              <ExtLink
                href={listingUrl(l.id)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition hover:border-report-gold-dark"
                aria-label={`${l.street}, ${money(l.price)}: view listing`}
              >
                <div className="relative aspect-[3/2] bg-slate-100">
                  {l.photo && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={l.photo} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  )}
                  <span className="absolute left-3 top-3 rounded-full bg-navy-950/85 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                    For sale
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-serif text-2xl font-semibold text-slate-900">{money(l.price)}</p>
                  <p className="mt-2 font-medium text-slate-900">{l.street}</p>
                  <p className="text-sm text-slate-600">
                    {[l.city, l.postalCode].filter(Boolean).join(', ')}
                    {names?.[l.neighborhood] ? ` · ${names[l.neighborhood]}` : ''}
                  </p>
                  {facts.length > 0 && <p className="mt-2 text-sm text-slate-700">{facts.join(' · ')}</p>}
                  {l.office && <p className="mt-auto pt-4 text-xs text-slate-500">Listing courtesy of {l.office}</p>}
                </div>
              </ExtLink>
            </li>
          )
        })}
      </ul>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        {filtered.length > shown.length && (
          <button type="button" onClick={() => setAll(true)} className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-900">
            Show all {filtered.length} homes
          </button>
        )}
        <ExtLink href={fullSearchUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-gold-600 underline-offset-4 hover:text-gold-700 hover:underline">
          {fullSearchLabel} →
        </ExtLink>
      </div>
      <p className="mt-4 text-xs leading-6 text-slate-500">
        Active listings from the MLS feed, read {retrievedLabel(view.retrieved)} and matched to {name} by street address
        against Palm Beach County parcel records. Homes marked coming soon and listings with a withheld address are not
        shown. Information is deemed reliable but not guaranteed.
      </p>
    </div>
  )
}
