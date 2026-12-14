'use client'

import ExtLink from '@/components/ExtLink'
import { useEffect, useMemo, useRef, useState } from 'react'
import { trackEvent } from '@/lib/analytics'
import { CITYWIDE_SEARCH_URL, PRICE_BANDS, inBand, listingUrl, type HistoricListing, type HistoricPayload, type HistoricSale } from '@/lib/historicWpb/listings'

// Active and recently sold homes inside West Palm Beach's City historic
// districts, from /api/historic-wpb-listings. That route matches each MLS
// listing's map position to the City's district boundaries, because the MLS
// names for these areas also cover homes outside them (lib/historicWpb/listings).
// Nothing from outside a district is ever shown in its place.

type View = { state: 'loading' } | { state: 'failed' } | { state: 'ready'; payload: HistoricPayload }

let request: Promise<HistoricPayload> | null = null
/** One request per page view, shared by the listings and the sold block. */
function load(): Promise<HistoricPayload> {
  request ??= fetch('/api/historic-wpb-listings')
    .then((r) => (r.ok ? (r.json() as Promise<HistoricPayload>) : Promise.reject(new Error(String(r.status)))))
    .then((body) => (Array.isArray(body?.listings) && Array.isArray(body?.sold) ? body : Promise.reject(new Error('shape'))))
    .catch((e) => {
      request = null
      throw e
    })
  return request
}

function useFeed(): View {
  const [view, setView] = useState<View>({ state: 'loading' })
  useEffect(() => {
    let live = true
    load()
      .then((payload) => live && setView({ state: 'ready', payload }))
      .catch(() => live && setView({ state: 'failed' }))
    return () => {
      live = false
    }
  }, [])
  return view
}

const money = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`
const retrievedLabel = (iso: string) =>
  new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'America/New_York' })
const dayLabel = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

const chip = (on: boolean, disabled = false) =>
  `rounded-full border px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-report-gold-dark ${
    on ? 'border-slate-900 bg-slate-900 text-white' : disabled ? 'border-slate-200 bg-slate-50 text-slate-400' : 'border-slate-300 bg-white text-slate-800 hover:border-slate-900'
  }`

/**
 * Sends one GA4 event the first time the block is on screen with a settled
 * state. Parameters carry the district and counts only, never anything typed.
 */
function useImpression(event: string, params: Record<string, string | number> | null) {
  const ref = useRef<HTMLDivElement>(null)
  const sent = useRef(false)
  const key = params ? JSON.stringify(params) : null
  useEffect(() => {
    const el = ref.current
    if (!el || !key || sent.current) return
    const io = new IntersectionObserver((entries) => {
      if (sent.current || !entries.some((e) => e.isIntersecting)) return
      sent.current = true
      trackEvent(event, JSON.parse(key))
      io.disconnect()
    })
    io.observe(el)
    return () => io.disconnect()
  }, [event, key])
  return ref
}

function Skeleton({ label }: { label: string }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label={label}>
      {Array.from({ length: 3 }, (_, i) => (
        <li key={i} className="h-80 animate-pulse rounded-2xl bg-slate-200/70" />
      ))}
    </ul>
  )
}

/** Reachable in the server HTML and when the feed fails, so listings are never a dead end. */
function CitywideSearchLink() {
  return (
    <p className="mt-4 text-sm text-slate-600">
      <ExtLink href={CITYWIDE_SEARCH_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-gold-600 underline-offset-4 hover:text-gold-700 hover:underline">
        Search all West Palm Beach homes on our search site →
      </ExtLink>{' '}
      (citywide, not limited to the historic districts)
    </p>
  )
}

function facts(l: { bedrooms: number | null; bathrooms: number | null; sqft: number | null }) {
  return [l.bedrooms ? `${l.bedrooms} bd` : null, l.bathrooms ? `${l.bathrooms} ba` : null, l.sqft ? `${l.sqft.toLocaleString('en-US')} sq ft` : null].filter(Boolean).join(' · ')
}

/**
 * `only` fixes the block to one district (a district guide page): the district
 * picker is hidden and nothing from another district is ever counted or shown.
 */
export function HistoricListings({ names, pageSize = 6, empty, only }: { names: Record<string, string>; pageSize?: number; empty: React.ReactNode; only?: string }) {
  const view = useFeed()
  const [picked, setDistrict] = useState<string>('')
  const district = only ?? picked
  const [band, setBand] = useState<number | null>(null)
  const [pool, setPool] = useState(false)
  const [guest, setGuest] = useState(false)
  const [all, setAll] = useState(false)

  const rows = view.state === 'ready' ? view.payload.listings : null
  const match = useMemo(
    () => (l: HistoricListing, ignore?: 'band') =>
      (!district || l.district === district) && (ignore === 'band' || band === null || inBand(l.price, PRICE_BANDS[band])) && (!pool || l.pool === true) && (!guest || l.guestHouse === true),
    [district, band, pool, guest],
  )
  const filtered = useMemo(() => (rows ? rows.filter((l) => match(l)) : []), [rows, match])
  const shown = all ? filtered : filtered.slice(0, pageSize)

  const where = only ? names[only] : 'the historic districts'
  const shownDistrict = only ? names[only] : 'all'
  const total = view.state === 'ready' ? view.payload.listings.filter((l) => !only || l.district === only).length : 0
  const status = view.state === 'failed' ? 'feed_error' : total ? 'results' : 'empty'
  const seenRef = useImpression(
    status === 'results' ? 'historic_listings_view' : status === 'empty' ? 'historic_empty_inventory_view' : 'historic_feed_error_view',
    view.state === 'loading' ? null : { district: shownDistrict, listing_count: total },
  )
  const hasSales = view.state === 'ready' && Boolean(only) && view.payload.sold.some((s) => s.district === only)
  if (view.state === 'loading')
    return (
      <div>
        <Skeleton label={`Loading homes for sale in ${where}`} />
        <CitywideSearchLink />
      </div>
    )

  if (view.state === 'failed' || total === 0) {
    const failed = view.state === 'failed'
    return (
      <div ref={seenRef} role="status" className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
        <p className="font-serif text-2xl font-semibold text-slate-900">{failed ? 'The listing feed did not load just now' : `No homes are listed in ${where} right now`}</p>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
          {failed
            ? `We could not read the MLS feed, so we are not showing listings rather than risk showing homes outside ${only ? 'the district' : 'the districts'}. Try again in a few minutes, or ask us and we will send what is on the market today.`
            : `We checked the MLS feed ${retrievedLabel(view.payload.retrieved)} against the City’s district ${only ? 'boundary' : 'boundaries'}. We do not fill this space with homes from elsewhere in the city.`}
        </p>
        {hasSales && (
          <p className="mt-3 text-sm leading-7 text-slate-700">
            <a href="#sold" className="font-semibold underline underline-offset-4">See recent sales in {where}</a>, or ask to be told when a home comes up.
          </p>
        )}
        {failed && <CitywideSearchLink />}
        {empty}
      </div>
    )
  }

  const listings = only ? view.payload.listings.filter((l) => l.district === only) : view.payload.listings
  const districtsWithHomes = Object.entries(names)
    .map(([id, name]) => ({ id, name, n: listings.filter((l) => l.district === id).length }))
    .filter((d) => d.n > 0)
    .sort((a, b) => a.name.localeCompare(b.name))
  const bandCount = (i: number) => listings.filter((l) => match(l, 'band') && inBand(l.price, PRICE_BANDS[i])).length
  const reset = () => setAll(false)

  return (
    <div ref={seenRef}>
      <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        {only ? <p className="text-sm font-semibold text-slate-900">{listings.length} {listings.length === 1 ? 'home' : 'homes'} for sale in {names[only]}</p> : <label className="block text-sm font-semibold text-slate-900">
          District
          <select
            value={district}
            onChange={(e) => { setDistrict(e.target.value); reset() }}
            className="mt-1 block w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 sm:w-80"
          >
            <option value="">All historic districts ({listings.length})</option>
            {districtsWithHomes.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} ({d.n})
              </option>
            ))}
          </select>
        </label>}
        <div role="group" aria-label="Features, as the listing reports them" className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={pool} onClick={() => { setPool(!pool); reset() }} className={chip(pool)}>Private pool</button>
          <button type="button" aria-pressed={guest} onClick={() => { setGuest(!guest); reset() }} className={chip(guest)}>Guest house</button>
        </div>
      </div>
      <div role="group" aria-label="Filter by price" className="mb-5 flex flex-wrap gap-2">
        <button type="button" aria-pressed={band === null} onClick={() => { setBand(null); reset() }} className={chip(band === null)}>
          All prices
        </button>
        {PRICE_BANDS.map((b, i) => {
          const n = bandCount(i)
          return (
            <button key={b.label} type="button" aria-pressed={band === i} disabled={n === 0 && band !== i} onClick={() => { setBand(i); reset() }} className={chip(band === i, n === 0)}>
              {b.label} ({n})
            </button>
          )
        })}
      </div>

      <p className="sr-only" role="status">
        Showing {shown.length} of {filtered.length} homes for sale.
      </p>

      {filtered.length === 0 ? (
        <p className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm leading-7 text-slate-700">
          No listed home matches those filters right now. Clear a filter, or ask us to send new listings that match.
        </p>
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((l) => (
            <li key={l.id} className="flex flex-col">
              <ExtLink
                href={listingUrl(l.id)}
                onClick={() => trackEvent('historic_listing_click', { district: names[l.district] ?? '', listing_id: String(l.id) })}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition hover:border-report-gold-dark"
                aria-label={`${l.street}, ${money(l.price)}, ${names[l.district] ?? ''}: view listing`}
              >
                <div className="relative aspect-[3/2] bg-slate-100">
                  {l.photo && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={l.photo} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  )}
                  <span className="absolute left-3 top-3 rounded-full bg-navy-950/85 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">For sale</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-report-gold-text">{names[l.district] ?? 'Historic district'}</p>
                  <p className="mt-1 font-serif text-2xl font-semibold text-slate-900">{money(l.price)}</p>
                  <p className="mt-2 font-medium text-slate-900">{l.street}</p>
                  <p className="text-sm text-slate-600">{[l.city, l.postalCode].filter(Boolean).join(', ')}</p>
                  {facts(l) && <p className="mt-2 text-sm text-slate-700">{facts(l)}</p>}
                  {l.office && <p className="mt-auto pt-4 text-xs text-slate-500">Listing courtesy of {l.office}</p>}
                </div>
              </ExtLink>
            </li>
          ))}
        </ul>
      )}

      {filtered.length > shown.length && (
        <button type="button" onClick={() => { setAll(true); trackEvent('historic_view_all_click', { district: shownDistrict, listing_count: filtered.length }) }} className="mt-6 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-900">
          Show all {filtered.length} homes
        </button>
      )}
      <p className="mt-4 text-xs leading-6 text-slate-500">
        Active single-family listings from the MLS feed, updated {retrievedLabel(view.payload.retrieved)}. Only homes inside the City’s{' '}
        {only ? 'district boundary' : 'historic district boundaries'} are shown. Information is deemed reliable but not guaranteed.
      </p>
    </div>
  )
}

/** The newest dozen sales across the districts, or with `only` the sales in one district. */
export function HistoricSold({ names, only }: { names: Record<string, string>; only?: string }) {
  const view = useFeed()
  const where = only ? names[only] : 'the historic districts'
  const count = view.state === 'ready' ? view.payload.sold.filter((s) => !only || s.district === only).length : 0
  const seenRef = useImpression('historic_sold_view', count ? { district: only ? names[only] : 'all', sale_count: count } : null)
  if (view.state === 'loading') return <Skeleton label={`Loading recent sales in ${where}`} />
  const rows: HistoricSale[] = view.state !== 'ready' ? [] : only ? view.payload.sold.filter((s) => s.district === only) : view.payload.sold.slice(0, 12)
  if (view.state === 'failed' || rows.length === 0) {
    return (
      <p role="status" className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm leading-7 text-slate-700">
        {view.state === 'failed' ? 'Recent sales did not load just now. Try again in a few minutes, or ask us for them.' : `No closed sales inside ${only ? names[only] : 'the districts'} came through the MLS feed in the window we read. Ask us and we will pull the full sales history.`}
      </p>
    )
  }
  return (
    <div ref={seenRef}>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((s) => (
          <li key={s.id} className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
            <div className="relative aspect-[3/2] bg-slate-100">
              {s.photo && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={s.photo} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
              )}
              <span className="absolute left-3 top-3 rounded-full bg-slate-900/85 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">Sold</span>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-report-gold-text">{names[s.district] ?? 'Historic district'}</p>
              <p className="mt-1 font-serif text-2xl font-semibold text-slate-900">{money(s.soldPrice)}</p>
              <p className="mt-2 font-medium text-slate-900">{s.street}</p>
              <p className="text-sm text-slate-600">Closed {dayLabel(s.soldDate)}</p>
              {facts(s) && <p className="mt-2 text-sm text-slate-700">{facts(s)}</p>}
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs leading-6 text-slate-500">
        The most recent closed single-family sales from the MLS feed whose map position falls inside {only ? `the City’s ${names[only]} district boundary` : 'a City historic district'}, read {retrievedLabel(view.payload.retrieved)}.
        Information is deemed reliable but not guaranteed.
      </p>
    </div>
  )
}
