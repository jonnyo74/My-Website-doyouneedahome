'use client'

import ExtLink from '@/components/ExtLink'
import { useEffect, useRef, useState } from 'react'
import { inScope, type AbacoaScope, type ProviderListing } from '@/lib/abacoaScopes'
import { pickSold, soldSearches, type SoldConfig } from '@/lib/communitySold'
import InquiryLink from './InquiryLink'

// Recently sold homes for a community, drawn by us instead of by the Ylopo
// widget, because the widget prints the LIST price on a sold card and cannot be
// told otherwise. The data is the same feed the widget reads (JSONP from
// portal.ylopo.com, `soldOnly: true`), which carries the sale price and date.
//
// Newest sale first (the provider's own order for sold searches). A home that
// is entered in more than one MLS comes back once per entry; those duplicates
// are merged here. Each card names the listing office, as MLS display rules
// expect for sold data.

interface SoldRow {
  id?: number | string
  mlsNumber?: string | null
  listingPropertyType?: { displayPropertyType?: string }
  soldPrice?: string | null
  soldDate?: string | null
  price?: string | null
  bedrooms?: number | null
  bathrooms?: number | null
  livingAreaSqFt?: number | null
  mainPhotoLarge?: string | null
  mainPhoto?: string | null
  listingOfficeName?: string | null
  address?: { fullStreetAddress?: string; city?: string; postalCode?: string }
  listingPropertySubType?: { displayPropertySubType?: string }
}

type View = { state: 'loading' } | { state: 'ready'; rows: SoldRow[] } | { state: 'failed' }

const TIMEOUT_MS = 10_000
let seq = 0

/** The raw provider rows for one search, or null if the feed failed. */
export function fetchSold(search: Record<string, unknown>): Promise<SoldRow[] | null> {
  return new Promise((resolve) => {
    const name = `__soldListings${seq++}`
    const w = window as unknown as Record<string, unknown>
    const script = document.createElement('script')
    let done = false
    const finish = (rows: SoldRow[] | null) => {
      if (done) return
      done = true
      clearTimeout(timer)
      delete w[name]
      script.remove()
      resolve(rows)
    }
    const timer = setTimeout(() => finish(null), TIMEOUT_MS)
    w[name] = (body: unknown) => finish(Array.isArray(body) ? (body as SoldRow[]) : null)
    script.onerror = () => finish(null)
    script.src =
      'https://portal.ylopo.com/api/1.0/listings?partyWebsite=search.doyouneedahome.com' +
      `&s=${encodeURIComponent(JSON.stringify(search))}&callback=${name}`
    script.async = true
    document.body.appendChild(script)
  })
}

/** "301 Captains Way 301" and "301 Captains Way" are one home. */
const homeKey = (r: SoldRow) => {
  const street = (r.address?.fullStreetAddress ?? '').toUpperCase().replace(/[^A-Z0-9 ]/g, '').trim()
  const num = street.split(' ')[0]
  return street.replace(new RegExp(` ${num}$`), '').replace(/\s+/g, ' ')
}

const money = (v?: string | null) => {
  const n = Number(v)
  return Number.isFinite(n) && n > 0 ? `$${Math.round(n).toLocaleString('en-US')}` : null
}

const soldOn = (iso?: string | null) =>
  iso
    ? new Date(`${iso.slice(0, 10)}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
    : null

export default function SoldListings({
  search,
  config,
  count = 6,
  community,
  fullSearchUrl,
  scope,
  emptyAction,
  notes = {},
  noun = 'sales',
  askAboutStreet = false,
  streets,
  deferUntilVisible = false,
}: {
  /** The provider search, with `soldOnly: true`. Ask for more than `count`: duplicates are merged. Not needed with `config`. */
  search?: Record<string, unknown>
  /** The shared sold standard (src/lib/communitySold.ts). Replaces `search`, `scope` and `streets`. A module-level constant. */
  config?: SoldConfig
  count?: number
  community: string
  fullSearchUrl: string
  /** When given, rows outside this scope are dropped before anything is shown. A module-level constant. */
  scope?: AbacoaScope
  /** Shown under the empty or failed message, e.g. a link to the page's form. */
  emptyAction?: React.ReactNode
  /** A caution printed on one card, keyed by MLS number: where the county record and the MLS entry differ. */
  notes?: Record<string, string>
  /** What the search returns, for the empty message. */
  noun?: string
  /** Adds an owner's question under each card that carries its address into the page's form. */
  askAboutStreet?: boolean
  /** When given, only addresses naming one of these streets are shown. A module-level constant. */
  streets?: string[]
  /** Wait to read the feed until the list is near the screen: keeps the JSONP calls off page load. */
  deferUntilVisible?: boolean
}) {
  const [view, setView] = useState<View>({ state: 'loading' })
  const holder = useRef<HTMLUListElement>(null)
  const [visible, setVisible] = useState(!deferUntilVisible)

  useEffect(() => {
    if (visible || !holder.current) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { rootMargin: '600px 0px' },
    )
    io.observe(holder.current)
    return () => io.disconnect()
  }, [visible])
  const searchKey = JSON.stringify(config ? soldSearches(config) : search ?? {})

  useEffect(() => {
    if (!visible) return
    let live = true
    const searches: Record<string, unknown>[] = config ? JSON.parse(searchKey) : [JSON.parse(searchKey)]
    Promise.all(searches.map(fetchSold)).then((pages) => {
      if (!live) return
      // One failed page is a failed feed: a partial answer could hide a newer sale.
      if (pages.some((p) => p === null)) return setView({ state: 'failed' })
      const rows = pages.flat() as SoldRow[]
      if (config) return setView({ state: 'ready', rows: pickSold(rows, config, new Date().toISOString().slice(0, 10), count) })
      const seen = new Set<string>()
      const unique = rows
        .filter((r) => r.soldDate && (!scope || inScope(r as unknown as ProviderListing, scope)))
        .filter((r) => !streets || streets.some((s) => (r.address?.fullStreetAddress ?? '').toLowerCase().includes(s.toLowerCase())))
        .sort((a, b) => (b.soldDate ?? '').localeCompare(a.soldDate ?? ''))
        .filter((r) => {
          const k = homeKey(r)
          if (seen.has(k)) return false
          seen.add(k)
          return true
        })
      setView({ state: 'ready', rows: unique.slice(0, count) })
    })
    return () => {
      live = false
    }
  }, [searchKey, count, scope, streets, config, visible])

  if (view.state === 'loading') {
    return (
      <ul ref={holder} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label={`Loading recent sales in ${community}`}>
        {Array.from({ length: Math.min(count, 3) }, (_, i) => (
          <li key={i} className="h-80 animate-pulse rounded-2xl bg-slate-200/70" />
        ))}
      </ul>
    )
  }

  if (view.state === 'failed' || view.rows.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-7 text-slate-600">
        <p>
          {view.state === 'failed'
            ? 'The sales feed did not load just now.'
            : `No recent ${noun} in ${community} came back from the feed.`}{' '}
          <ExtLink href={fullSearchUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-gold-600 underline-offset-4 hover:underline">
            See every sale in the full search →
          </ExtLink>
        </p>
        {emptyAction}
      </div>
    )
  }

  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {view.rows.map((r) => {
        const street = (r.address?.fullStreetAddress ?? 'Address withheld').replace(/\s*\{[^}]*\}\s*/g, ' ').replace(/\s+/g, ' ').trim()
        const sold = money(r.soldPrice)
        const date = soldOn(r.soldDate)
        const photo = r.mainPhotoLarge ?? r.mainPhoto
        const facts = [
          r.bedrooms ? `${r.bedrooms} bd` : null,
          r.bathrooms ? `${r.bathrooms} ba` : null,
          // Zero, missing or not a number: leave the square footage off.
          Number.isFinite(Number(r.livingAreaSqFt)) && Number(r.livingAreaSqFt) > 0
            ? `${Number(r.livingAreaSqFt).toLocaleString('en-US')} sq ft`
            : null,
        ].filter(Boolean)
        const href = r.id != null ? `https://search.doyouneedahome.com/search/detail/${r.id}` : fullSearchUrl
        return (
          <li key={`${homeKey(r)}-${r.soldDate}`} className="flex flex-col">
            <ExtLink
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition hover:border-report-gold-dark"
              aria-label={`${street}, sold${date ? ` ${date}` : ''}${sold ? ` for ${sold}` : ''}: view listing`}
            >
              <div className="relative aspect-[3/2] bg-slate-100">
                {photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={photo} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                )}
                <span className="absolute left-3 top-3 rounded-full bg-navy-950/85 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                  Sold
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="font-serif text-2xl font-semibold text-slate-900">{sold ?? 'Price not disclosed'}</p>
                {date && <p className="mt-0.5 text-sm font-semibold text-report-gold-text">Sold {date}</p>}
                <p className="mt-3 font-medium text-slate-900">{street}</p>
                <p className="text-sm text-slate-600">
                  {[r.address?.city, r.address?.postalCode].filter(Boolean).join(', ')}
                  {r.listingPropertySubType?.displayPropertySubType ? ` · ${r.listingPropertySubType.displayPropertySubType}` : ''}
                </p>
                {facts.length > 0 && <p className="mt-2 text-sm text-slate-700">{facts.join(' · ')}</p>}
                {r.mlsNumber && notes[r.mlsNumber] && (
                  <p className="mt-2 border-l-2 border-report-gold pl-3 text-xs leading-5 text-slate-700">{notes[r.mlsNumber]}</p>
                )}
                {r.listingOfficeName && (
                  <p className="mt-auto pt-4 text-xs text-slate-500">Listing courtesy of {r.listingOfficeName}</p>
                )}
              </div>
            </ExtLink>
            {askAboutStreet && r.address?.fullStreetAddress && (
              <InquiryLink type="street-sales" address={street.trim()} className="mt-2 self-start text-sm font-semibold text-gold-600 underline-offset-4 hover:underline">
                Own on this street? Ask about its sales →
              </InquiryLink>
            )}
          </li>
        )
      })}
    </ul>
  )
}
