'use client'

import ExtLink from '@/components/ExtLink'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import ContactForm from '@/components/ContactForm'
import { trackEvent } from '@/lib/analytics'
import {
  classifyProbe,
  getAbacoaScope,
  isLandScope,
  pagedUnavailableCopy,
  readScopePages,
  scopeFullSearchUrl,
  scopePageUrl,
  scopeProbeUrl,
  type AbacoaScope,
  type PageAnswer,
  type PagedOutcome,
  type ProbeOutcome,
  type ProviderListing,
} from '@/lib/abacoaScopes'
import type { ClubInquiryType } from '@/lib/clubInquiry'

// Wraps the Ylopo results widget for an Abacoa route and decides what the
// visitor sees. The widget div is rendered by the server (AbacoaScopeWidget)
// and passed in as children; Ylopo fills it asynchronously after its script
// loads, and gives no signal when it has nothing to show or has failed. So this
// component asks the provider the same question itself, which is the only way
// to tell a real "no homes" from a broken feed:
//
//   loading      waiting for the provider
//   results      the scope has active homes; the widget is shown
//   empty        the provider answered with zero rows: a verified empty
//   unavailable  the provider failed, timed out, or returned rows outside the
//                scope. Nothing is claimed about inventory.
//
// The widget must stay mounted and full-width in every state (it sizes its
// charts from its container). It is hidden with opacity and zero height plus
// `inert`, never display:none.
//
// A scope marked `paged` (estates: names shared with a neighbour) takes the
// other path, PagedListings: no Ylopo widget, no separate probe. It reads
// provider pages with readScopePages until six in-scope cards, the end of the
// rows or MAX_SCOPE_PAGES, and draws those cards itself, so the cards and the
// empty/unavailable decision come from one read and cannot disagree. Both paths
// share the empty and unavailable states (NoListings). Scopes without `paged`
// render exactly as before.

const PROBE_TIMEOUT_MS = 8_000
const WIDGET_WAIT_MS = 12_000
// When the probe itself failed, the widget is the only hope; give it less time.
const WIDGET_RESCUE_MS = 6_000
// After giving up, keep watching this long for the widget to appear anyway.
const LATE_RECOVERY_MS = 45_000
const CACHE_MS = 60_000

type View = 'loading' | 'results' | 'empty' | 'unavailable'

// Keyed by scope slug so one route's answer can never be shown on another, and
// only definite answers are kept: a failure is retried on the next visit.
const cache = new Map<string, { at: number; outcome: ProbeOutcome }>()
let callbackSeq = 0

function probeScope(scope: AbacoaScope): Promise<ProbeOutcome> {
  const hit = cache.get(scope.slug)
  if (hit && Date.now() - hit.at < CACHE_MS) return Promise.resolve(hit.outcome)

  return new Promise((resolve) => {
    const name = `__abacoaProbe${callbackSeq++}`
    const w = window as unknown as Record<string, unknown>
    const script = document.createElement('script')
    let done = false
    const finish = (raw: unknown, failure?: 'error' | 'timeout') => {
      if (done) return
      done = true
      clearTimeout(timer)
      delete w[name]
      script.remove()
      const outcome = classifyProbe(raw, scope, failure)
      if (outcome.state === 'results' || outcome.state === 'empty') {
        cache.set(scope.slug, { at: Date.now(), outcome })
      }
      resolve(outcome)
    }
    const timer = setTimeout(() => finish(null, 'timeout'), PROBE_TIMEOUT_MS)
    w[name] = (body: unknown) => finish(body)
    script.onerror = () => finish(null, 'error')
    script.src = scopeProbeUrl(scope, name)
    script.async = true
    document.body.appendChild(script)
  })
}

/**
 * Ylopo's card renders the photo link with only a status badge ("NEW") as its
 * text and the alt text "static-google-map", and an icon button with no name.
 * Neither says which home it is. This gives each one an address-based name,
 * read from the card's own address block, and keeps the map image from being
 * announced as noise. It is idempotent, so it is safe to re-run whenever the
 * widget re-renders.
 */
function labelWidgetCards(root: HTMLElement, hiddenIds: string[] = []) {
  root.querySelectorAll<HTMLElement>('.gallery-grid-item, .grid-view-item').forEach((item) => {
    const href = item.querySelector('a')?.getAttribute('href') ?? ''
    const hide = hiddenIds.some((id) => href.includes(`/detail/${id}`))
    if (item.hidden !== hide) item.hidden = hide
    item.style.display = hide ? 'none' : ''
  })
  root.querySelectorAll<HTMLElement>('.gallery-card-b').forEach((card) => {
    const street = card.querySelector('.gallery-card-b-address-block .layout > div')?.textContent?.trim()
    if (!street) return
    const place = card.querySelector('.gallery-card-b-address-block .locality')?.textContent?.replace(/\s+/g, ' ').trim()
    const address = place ? `${street}, ${place}` : street
    const status = card.querySelector('.listing-status-flag')?.textContent?.trim()
    const link = card.querySelector<HTMLAnchorElement>('.gallery-card-b-image-container a')
    const label = `${address}${status ? `, ${status}` : ''}: view listing`
    if (link && link.getAttribute('aria-label') !== label) link.setAttribute('aria-label', label)
    card.querySelectorAll('img.static-google-map').forEach((img) => img.setAttribute('alt', ''))
    const toggle = card.querySelector<HTMLButtonElement>('button.card-icon')
    if (toggle && !toggle.getAttribute('aria-label')) toggle.setAttribute('aria-label', `Map and photo for ${street}`)
  })
  hideInvalidSqft(root)
}

/**
 * The feed sends a living area of 0 (or nothing) for some listings, and the
 * card prints it as "Sqft 0". Hide that label and value; leave valid figures
 * exactly as the widget formats them. Idempotent, like labelWidgetCards.
 */
export function hideInvalidSqft(root: ParentNode) {
  root.querySelectorAll<HTMLElement>('.summary-info .info-block').forEach((block) => {
    const label = block.querySelector('.label')?.textContent?.trim().toLowerCase()
    if (label !== 'sqft') return
    const raw = (block.lastElementChild === block.querySelector('.label') ? '' : block.lastElementChild?.textContent) ?? ''
    const value = Number(raw.replace(/[,\s]/g, ''))
    const hide = !(raw.trim() && Number.isFinite(value) && value > 0)
    const display = hide ? 'none' : ''
    if (block.style.display !== display) block.style.display = display
  })
}

interface ListingsProps {
  slug: string
  /** The Ylopo results widget div. Not used (and best left out) for a `paged` scope, which draws its own cards. */
  children?: React.ReactNode
  /** A scope from outside lib/abacoaScopes (e.g. lib/colonyScope). Must be a module-level constant. */
  scope?: AbacoaScope
  /** Parenthetical in the pre-filled alert message that says where the scope is. */
  areaNote?: string
  /** Replaces the alert form's "Send Message" button label. */
  submitLabel?: string
  /** What the scope lists, in visitor-facing copy. */
  noun?: string
  /** Classifies the empty-state request in the CRM (see lib/clubInquiry). */
  inquiryType?: ClubInquiryType
  /** Replaces the inline alert form, for pages that have their own inquiry form. */
  inquiryAction?: React.ReactNode
}

type ResolvedProps = Omit<ListingsProps, 'scope' | 'slug' | 'areaNote' | 'noun'> & { scope: AbacoaScope; areaNote: string; noun: string }

export default function AbacoaListings({ slug, scope: scopeOverride, areaNote = 'Abacoa, Jupiter', noun = 'homes', ...rest }: ListingsProps) {
  const scope = scopeOverride ?? getAbacoaScope(slug)
  if (!scope) return null
  const props: ResolvedProps = { ...rest, scope, areaNote, noun }
  return scope.paged ? <PagedListings {...props} /> : <WidgetListings {...props} />
}

/** The Ylopo results widget plus its one-page probe: every scope without `paged`. */
function WidgetListings({ children, scope, areaNote, submitLabel, noun, inquiryType, inquiryAction }: ResolvedProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [view, setView] = useState<View>('loading')
  const [comingSoon, setComingSoon] = useState(0)
  const hiddenIdsRef = useRef<string[]>([])
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false
    let observer: MutationObserver | undefined
    let widgetTimer: ReturnType<typeof setTimeout> | undefined
    const el = wrapRef.current?.querySelector('.YLOPO_resultsWidget') as HTMLElement | null

    const waitForCards = (onReady: () => void, onGiveUp: () => void, ms: number = WIDGET_WAIT_MS) => {
      if (!el) return onGiveUp()
      if (el.childElementCount > 0) return onReady()
      observer = new MutationObserver(() => {
        if (el.childElementCount > 0) {
          observer?.disconnect()
          clearTimeout(widgetTimer)
          onReady()
        }
      })
      observer.observe(el, { childList: true })
      widgetTimer = setTimeout(() => {
        observer?.disconnect()
        if (el.childElementCount > 0) onReady()
        else onGiveUp()
      }, ms)
    }

    // Keep the card names current for as long as this scope is on screen.
    let labelTimer: ReturnType<typeof setTimeout> | undefined
    const labeler = new MutationObserver(() => {
      clearTimeout(labelTimer)
      labelTimer = setTimeout(() => el && labelWidgetCards(el, hiddenIdsRef.current), 50)
    })
    if (el) {
      labelWidgetCards(el)
      labeler.observe(el, { childList: true, subtree: true })
    }

    // Show the unavailable message, but keep watching: a slow connection or a
    // late script can still fill the widget, and then the cards should win.
    const giveUp = () => {
      if (cancelled) return
      setView('unavailable')
      waitForCards(() => !cancelled && setView('results'), () => {}, LATE_RECOVERY_MS)
    }

    probeScope(scope).then((outcome) => {
      if (cancelled) return
      if (outcome.state === 'empty') {
        setView('empty')
        return
      }
      if (outcome.state === 'results') {
        // Strictly Active: when every in-scope row is Coming Soon the honest
        // answer is the empty state, not a card for a home that is not active.
        if (outcome.active === 0) {
          setComingSoon(outcome.comingSoon)
          setView('empty')
          return
        }
        setComingSoon(outcome.comingSoon)
        hiddenIdsRef.current = outcome.hiddenIds
        if (el) labelWidgetCards(el, outcome.hiddenIds)
        waitForCards(() => !cancelled && setView('results'), giveUp)
        return
      }
      // Probe failed. Rows outside the scope are never shown. A plain failure
      // can still be rescued by the widget rendering on its own.
      if (outcome.reason === 'out-of-scope') {
        setView('unavailable')
        return
      }
      waitForCards(() => !cancelled && setView('results'), giveUp, WIDGET_RESCUE_MS)
    })

    return () => {
      cancelled = true
      observer?.disconnect()
      labeler.disconnect()
      clearTimeout(labelTimer)
      clearTimeout(widgetTimer)
    }
  }, [scope, attempt])

  const showWidget = view === 'results' || view === 'loading'

  return (
    <div data-listing-state={view}>
      <div
        ref={wrapRef}
        className={view === 'loading' ? 'relative min-h-[420px]' : view === 'results' ? '' : 'h-0 overflow-hidden'}
      >
        <div
          className={view === 'results' ? '' : 'opacity-0'}
          {...(showWidget ? {} : { inert: true, 'aria-hidden': true })}
        >
          {children}
        </div>
        {view === 'loading' && (
          <div className="absolute inset-0" role="status" aria-live="polite">
            <span className="sr-only">Loading {scope.name} listings</span>
            <div className="grid animate-pulse gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <div key={i} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                  <div className="h-44 bg-slate-100" />
                  <div className="space-y-3 p-5">
                    <div className="h-5 w-1/2 rounded bg-slate-200" />
                    <div className="h-4 w-3/4 rounded bg-slate-100" />
                    <div className="h-4 w-1/3 rounded bg-slate-100" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <NoListings
        view={view}
        scope={scope}
        comingSoon={comingSoon}
        areaNote={areaNote}
        submitLabel={submitLabel}
        noun={noun}
        inquiryType={inquiryType}
        inquiryAction={inquiryAction}
        onRetry={() => {
          cache.delete(scope.slug)
          setView('loading')
          setAttempt((n) => n + 1)
        }}
      />
    </div>
  )
}

/** The empty and unavailable states, shared by the widget path and the paged path. */
function NoListings({
  view,
  scope,
  comingSoon,
  areaNote,
  submitLabel,
  noun,
  inquiryType,
  inquiryAction,
  onRetry,
}: {
  view: View
  scope: AbacoaScope
  comingSoon: number
  areaNote: string
  submitLabel?: string
  noun: string
  inquiryType?: ClubInquiryType
  inquiryAction?: React.ReactNode
  onRetry: () => void
}) {
  const fullSearch = scopeFullSearchUrl(scope)
  // Paged (estate) pages: wording without "could not confirm", land-aware. Widget pages keep theirs.
  const paged = scope.paged ? pagedUnavailableCopy(scope, noun) : null
  // A paged land section counts lots, not homes. Every other scope keeps its wording.
  const landNoun = scope.paged && isLandScope(scope)
  const soonOne = landNoun ? noun.replace(/s$/, '') : 'home'
  const soonMany = landNoun ? noun : 'homes'
  return (
    <>
      {view === 'empty' && (
        <div role="status" className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center">
          <h3 className="font-serif text-xl font-semibold text-slate-900">
            No active {noun} for sale in {scope.name} right now
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-7 text-slate-600">
            {comingSoon > 0
              ? `${comingSoon === 1 ? `One ${soonOne} is` : `${comingSoon} ${soonMany} are`} listed as Coming Soon, which is not active yet. `
              : ''}
            We can tell you the day one comes up.
          </p>
          {inquiryAction ?? (
            <AlertRequest
              scope={scope}
              openLabel={inquiryType ? `Request current ${scope.name} ${noun}` : `Request ${scope.name} listing alerts`}
              kind="alerts"
              areaNote={areaNote}
              submitLabel={submitLabel}
              noun={noun}
              inquiryType={inquiryType}
            />
          )}
        </div>
      )}

      {view === 'unavailable' && (
        <div role="status" className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center">
          {paged ? (
            <>
              <h3 className="font-serif text-xl font-semibold text-slate-900">{paged.heading}</h3>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-7 text-slate-600">{paged.body}</p>
            </>
          ) : (
            <>
              <h3 className="font-serif text-xl font-semibold text-slate-900">
                {scope.name} {noun === 'homes' ? 'listings' : `${noun} listings`} are temporarily unavailable
              </h3>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-7 text-slate-600">
                We could not confirm the current {scope.name} listings, so we are not showing a count. This
                can happen with a content blocker or a slow connection. The {scope.name} search below uses the
                same area, or we can send you matching homes directly.
              </p>
            </>
          )}
          <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ExtLink
              href={fullSearch}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gold-600"
            >
              {paged ? paged.button : <>Open the {scope.name} search →</>}
            </ExtLink>
          </div>
          <button
            type="button"
            onClick={onRetry}
            className="mt-4 text-sm font-semibold text-gold-600 underline-offset-4 hover:text-gold-700 hover:underline"
          >
            Try loading the listings again
          </button>
          {inquiryAction ?? (
            <AlertRequest
              scope={scope}
              openLabel={`Ask about ${scope.name} ${noun}`}
              kind="contact"
              areaNote={areaNote}
              submitLabel={submitLabel}
              noun={noun}
              inquiryType={inquiryType}
            />
          )}
        </div>
      )}
    </>
  )
}

// ── Paged path ─────────────────────────────────────────────────────────────

const PAGE_TIMEOUT_MS = 8_000
// Same rule as the widget path's cache: one route's answer is never shown on
// another, and only complete answers are kept.
const pagedCache = new Map<string, { at: number; outcome: PagedOutcome }>()
let pageSeq = 0

/** One provider page by JSONP (the same feed and parameters as the results widget, plus a page). */
function fetchScopePage(scope: AbacoaScope, page: number): Promise<PageAnswer> {
  return new Promise((resolve) => {
    const name = `__abacoaPage${pageSeq++}`
    const w = window as unknown as Record<string, unknown>
    const script = document.createElement('script')
    let done = false
    const finish = (answer: PageAnswer) => {
      if (done) return
      done = true
      clearTimeout(timer)
      delete w[name]
      script.remove()
      resolve(answer)
    }
    const timer = setTimeout(() => finish({ failure: 'timeout' }), PAGE_TIMEOUT_MS)
    w[name] = (body: unknown) => finish({ raw: body })
    script.onerror = () => finish({ failure: 'error' })
    script.src = scopePageUrl(scope, page, name)
    script.async = true
    document.body.appendChild(script)
  })
}

function readPaged(scope: AbacoaScope): Promise<PagedOutcome> {
  const hit = pagedCache.get(scope.slug)
  if (hit && Date.now() - hit.at < CACHE_MS) return Promise.resolve(hit.outcome)
  return readScopePages(scope, (page) => fetchScopePage(scope, page)).then((outcome) => {
    if (outcome.state === 'empty' || (outcome.state === 'results' && !outcome.partial)) {
      pagedCache.set(scope.slug, { at: Date.now(), outcome })
    }
    return outcome
  })
}

/** Cards drawn from a paged read. The cards and the empty state come from the same outcome. */
function PagedListings({ scope, areaNote, submitLabel, noun, inquiryType, inquiryAction }: ResolvedProps) {
  const [outcome, setOutcome] = useState<PagedOutcome | null>(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let live = true
    readPaged(scope).then((o) => {
      if (live) setOutcome(o)
    })
    return () => {
      live = false
    }
  }, [scope, attempt])

  const view: View = outcome?.state ?? 'loading'
  const retry = () => {
    pagedCache.delete(scope.slug)
    setOutcome(null)
    setAttempt((n) => n + 1)
  }
  const land = isLandScope(scope)

  return (
    <div data-listing-state={view}>
      {view === 'loading' && (
        <div role="status" aria-live="polite">
          <span className="sr-only">Loading {scope.name} listings</span>
          <ul className="grid animate-pulse gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <li key={i} className="h-80 rounded-2xl bg-slate-200/70" />
            ))}
          </ul>
        </div>
      )}

      {outcome?.state === 'results' && (
        <>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {outcome.cards.map((l, i) => (
              <ListingCard key={String(l.mlsNumber ?? l.id ?? i)} listing={l} land={land} scope={scope} />
            ))}
          </ul>
          {outcome.partial && (
            <p role="status" className="mt-4 text-sm leading-7 text-slate-600">
              Part of the feed did not load, so more {noun} may be listed.{' '}
              <button type="button" onClick={retry} className="font-semibold text-gold-600 underline-offset-4 hover:text-gold-700 hover:underline">
                Try loading the listings again
              </button>
            </p>
          )}
          <p className="mt-4 text-xs leading-6 text-slate-500">
            Active {land ? 'land' : 'home'} listings from the MLS feed, newest listed first
            {scope.within ? `, shown only where the listing’s map position falls inside ${scope.name}` : ''}. Information is deemed
            reliable but not guaranteed.
          </p>
        </>
      )}

      <NoListings
        view={view}
        scope={scope}
        comingSoon={outcome && outcome.state !== 'unavailable' ? outcome.comingSoon : 0}
        areaNote={areaNote}
        submitLabel={submitLabel}
        noun={noun}
        inquiryType={inquiryType}
        inquiryAction={inquiryAction}
        onRetry={retry}
      />
    </div>
  )
}

const money = (v: ProviderListing['price']) => {
  const n = Number(v)
  return Number.isFinite(n) && n > 0 ? `$${Math.round(n).toLocaleString('en-US')}` : null
}

function ListingCard({ listing: l, land, scope }: { listing: ProviderListing; land: boolean; scope: AbacoaScope }) {
  const street = (l.address?.fullStreetAddress ?? 'Address withheld').replace(/\s*\{[^}]*\}\s*/g, ' ').replace(/\s+/g, ' ').trim()
  const price = money(l.price)
  const sqft = Number(l.livingAreaSqFt)
  const acres = Number(l.lotSizeAcres)
  const facts = [
    !land && l.bedrooms ? `${l.bedrooms} bd` : null,
    !land && l.bathrooms ? `${l.bathrooms} ba` : null,
    // Zero, missing or not a number: left off, as on the sold cards.
    !land && Number.isFinite(sqft) && sqft > 0 ? `${sqft.toLocaleString('en-US')} sq ft` : null,
    Number.isFinite(acres) && acres > 0 ? `${acres.toLocaleString('en-US', { maximumFractionDigits: 2 })} ${acres === 1 ? 'acre' : 'acres'}` : null,
  ].filter(Boolean)
  const photo = l.mainPhotoLarge ?? l.mainPhoto
  const place = [l.address?.city, l.address?.postalCode].filter(Boolean).join(', ')
  const body = (
    <>
      <div className="relative aspect-[3/2] bg-slate-100">
        {photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
        )}
        <span className="absolute left-3 top-3 rounded-full bg-navy-950/85 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
          {land ? 'Land for sale' : 'For sale'}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="font-serif text-2xl font-semibold text-slate-900">{price ?? 'See the listing for price'}</p>
        <p className="mt-2 font-medium text-slate-900">{street}</p>
        {place && <p className="text-sm text-slate-600">{place}</p>}
        {facts.length > 0 && <p className="mt-2 text-sm text-slate-700">{facts.join(' · ')}</p>}
        {l.listingOfficeName && <p className="mt-auto pt-4 text-xs text-slate-500">Listing courtesy of {l.listingOfficeName}</p>}
      </div>
    </>
  )
  const cls = 'group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition hover:border-report-gold-dark'
  return (
    <li className="flex flex-col">
      {l.id != null ? (
        <ExtLink
          href={`https://search.doyouneedahome.com/search/detail/${l.id}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('abacoa_listing_click', { scope: scope.slug, listing_id: String(l.id) })}
          className={cls}
          aria-label={`${street}${price ? `, ${price}` : ''}: view listing`}
        >
          {body}
        </ExtLink>
      ) : (
        <div className={cls}>{body}</div>
      )}
    </li>
  )
}

function AlertRequest({
  scope,
  openLabel,
  kind,
  areaNote,
  submitLabel,
  noun,
  inquiryType,
}: {
  scope: AbacoaScope
  openLabel: string
  kind: 'alerts' | 'contact'
  areaNote: string
  submitLabel?: string
  noun: string
  inquiryType?: ClubInquiryType
}) {
  const [open, setOpen] = useState(false)
  const message =
    kind === 'alerts'
      ? `Please send me new listing alerts for ${scope.name} (${areaNote}): active ${noun} for sale only, any price, any property type.`
      : `I would like to hear about ${scope.name} (${areaNote}) ${noun} for sale.`

  if (!open) {
    return (
      <div className="mt-5">
        <button
          type="button"
          onClick={() => {
            setOpen(true)
            trackEvent('abacoa_alert_cta_click', { scope: scope.slug, kind })
          }}
          className="inline-flex items-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-gold-500 hover:text-gold-600"
        >
          {openLabel}
        </button>
      </div>
    )
  }
  return (
    <div className="mx-auto mt-6 max-w-md rounded-2xl border border-slate-200 bg-white p-5 text-left">
      <ContactForm
        ctaPlacement="community-inline"
        pageName={scope.name}
        idPrefix={`alert-${scope.slug}`}
        inquiryType={inquiryType}
        initialMessage={message}
        submitLabel={submitLabel}
      />
      <p className="mt-3 text-xs text-slate-500">
        Prefer to talk first?{' '}
        <Link href="/contact" className="font-semibold text-gold-600 hover:text-gold-700">
          Contact DO Homes Group
        </Link>
      </p>
    </div>
  )
}
