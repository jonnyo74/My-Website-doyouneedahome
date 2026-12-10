import Link from 'next/link'
import YlopoInit from '@/components/YlopoInit'
import DeferredContactCta from '@/components/DeferredContactCta'
import AbacoaListings from '@/components/AbacoaListings'
import AvenirMapSection from '@/components/avenirMap/AvenirMapSection'
import ClubInquiry from '@/components/clubCommunity/ClubInquiry'
import InquiryLink from '@/components/clubCommunity/InquiryLink'
import ReviewedBy from '@/components/clubCommunity/ReviewedBy'
import {
  btnGhostDark,
  btnOutline,
  btnPrimary,
  card,
  eyebrow,
  h2,
  h3,
  lead,
  section,
  textLink,
  wrap,
} from '@/components/clubCommunity/ui'
import { scopeFullSearchUrl, scopeSearch } from '@/lib/abacoaScopes'
import { HOOD_BY_SLUG } from '@/lib/avenirHoods'
import { HOOD_SCOPES } from '@/lib/avenirHoodScopes'
import {
  CATEGORY_LABELS,
  CDD_FY,
  COUNTY_DATE,
  FACTS_DATE,
  STATUS_LABELS,
  getNeighborhood,
  countyOf,
  type Neighborhood,
} from '@/lib/avenirNeighborhoods'
import { MARKET, MARKET_WINDOW, NAME as AVENIR, URLS } from '@/lib/avenir'
import { SITE_URL } from '@/lib/site'

// One Avenir neighborhood page. Narrative lives in lib/avenirHoods, every fact
// that also appears on the hub (builder, lots, fees, price, age, gating) is read
// from lib/avenirNeighborhoods so the two cannot drift, market figures come from
// the generated MLS snapshot, and the listings scope from lib/avenirHoodScopes.
//
// PHOTOS: every page shows one real photograph of the Avenir main entrance (taken by
// John Oliver, April 2026) until neighborhood-specific photos exist. It is captioned as
// the entrance, never as the neighborhood. `photos` in the content record is for
// neighborhood-specific images and stays empty rather than borrow another community's.

const ENTRANCE = {
  src: '/images/avenir/avenir-entrance.jpg',
  alt: 'Entrance monument at the main entrance to Avenir, Palm Beach Gardens',
  width: 1200,
  height: 1600,
} as const

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const
const money = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`
const hubPath = '/communities/avenir'

type MarketEntry = {
  active: { n: number; median: number; min: number; max: number } | null
  sold: { n: number; median: number; min: number; max: number } | null
  soldPpsf: { n: number; median: number } | null
  smallSample: boolean
  newBuildActive: number
}
const marketOf = (key: string): MarketEntry | undefined => (MARKET.neighborhoods as Record<string, MarketEntry>)[key]

const builderLine = (n: Neighborhood) =>
  n.builder ? `${n.builder}${n.builderConfidence === 'secondary' ? ' (reported)' : ''}` : 'Not verified'

const countyDate = () =>
  new Date(`${COUNTY_DATE}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

const STATUS_CLS: Record<string, string> = {
  Open: 'bg-emerald-50 text-emerald-800 ring-emerald-600/30',
  'Under construction': 'bg-sky-50 text-sky-800 ring-sky-600/30',
  Confirm: 'bg-amber-50 text-amber-900 ring-amber-600/30',
}
const Pill = ({ label }: { label: string }) => (
  <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${STATUS_CLS[label]}`}>{label}</span>
)

function cddRange(n: Neighborhood): string | null {
  if (!n.cdd?.length) return null
  const t = n.cdd.map((r) => r.total)
  const lo = Math.min(...t)
  const hi = Math.max(...t)
  return lo === hi ? money(lo) : `${money(lo)} to ${money(hi)}`
}

export default function AvenirNeighborhoodLanding({ slug }: { slug: string }) {
  const content = HOOD_BY_SLUG[slug]
  const n = content ? getNeighborhood(content.key) : undefined
  if (!content || !n) return null

  const url = `${SITE_URL}/communities/${slug}`
  const scope = HOOD_SCOPES[content.key]
  const c = countyOf(n.key)
  const m = marketOf(n.key)
  const similar = content.similar
    .map((s) => ({ ...s, hood: getNeighborhood(s.key) }))
    .filter((s): s is typeof s & { hood: Neighborhood } => !!s.hood?.page)
  const ld = (o: unknown) => ({ __html: JSON.stringify(o).replace(/</g, '\\u003c') })

  const breadcrumbs: [string, string][] = [
    ['Home', `${SITE_URL}/`],
    ['Communities', `${SITE_URL}/communities`],
    ['Palm Beach Gardens', `${SITE_URL}/communities/palm-beach-gardens`],
    [AVENIR, `${SITE_URL}${hubPath}`],
    [n.name, url],
  ]
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
  }
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: content.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': url,
    url,
    name: content.metaTitle,
    description: content.metaDescription,
    dateModified: '2026-12-10',
    isPartOf: { '@type': 'WebPage', '@id': `${SITE_URL}${hubPath}` },
    about: {
      '@type': 'Place',
      name: `${n.name} at Avenir`,
      address: { '@type': 'PostalAddress', addressLocality: 'Palm Beach Gardens', addressRegion: 'FL', postalCode: '33412', addressCountry: 'US' },
    },
    author: [
      { '@type': 'Person', name: 'John Oliver', jobTitle: 'REALTOR®', url: `${SITE_URL}/team` },
      { '@type': 'Person', name: 'Christine Dekant', jobTitle: 'REALTOR®', url: `${SITE_URL}/team` },
    ],
    publisher: { '@type': 'RealEstateAgent', name: 'DO Homes Group', url: SITE_URL },
  }

  const facts: [string, string][] = [
    ['Builder', builderLine(n)],
    ['Product', n.product],
    ['Home sizes', n.size ?? 'Not verified'],
    ['Lots', c ? `${c.lots} platted lots; ${c.improved} with a home on the county roll (county records, ${countyDate()})` : 'Not platted'],
    ['Gated', n.gated],
    ['Age', n.age],
    ['Price', n.price ? `${n.price.text} (${n.price.as})` : 'Not verified'],
    ['HOA', n.hoa ? `${n.hoa.text} (${n.hoa.as})` : 'Not verified'],
    ['CDD per year', cddRange(n) ? `${cddRange(n)} (${CDD_FY} gross, before the early-payment discount)` : 'Not verified'],
    ['Amenities', n.amenities],
    ['Status', STATUS_LABELS[n.status]],
    ['Facts checked', FACTS_DATE],
  ]

  const jump: [string, string][] = [
    ['#facts', 'Quick facts'],
    ['#map', 'Map'],
    ['#homes', 'Homes and plans'],
    ['#amenities', 'Amenities'],
    ['#costs', 'Costs'],
    ['#market', 'Market'],
    ['#listings', scope ? 'Homes for sale' : 'Availability'],
    ['#new-construction', 'Buying new'],
    ['#sell', 'Sell'],
    ['#similar', 'Compare'],
    ['#faqs', 'FAQs'],
  ]

  const inquiryTypes = ['neighborhood-match', 'private-consultation', 'current-inventory', 'home-costs', 'recent-sales', 'home-valuation'] as const

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(breadcrumbSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(pageSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(faqSchema)} />

      <DeferredContactCta untilPast="avn-jump-links" />

      {/* Hero: branded header. No photograph from another place stands in for this one. */}
      <section id="avn-hero" className="bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white">
        <div className={`${wrap} px-6 pb-12 pt-12 sm:px-8 sm:pt-16`}>
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-white/80">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/communities" className="hover:text-white">Communities</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/communities/palm-beach-gardens" className="hover:text-white">Palm Beach Gardens</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href={hubPath} className="hover:text-white">{AVENIR}</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">{n.name}</li>
            </ol>
          </nav>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">{content.eyebrow}</p>
          <h1 className="mt-3 max-w-4xl font-serif text-4xl font-semibold leading-[1.08] sm:text-5xl xl:text-6xl">{content.h1}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/90">{content.lede}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <a href="#listings" className={btnPrimary}>{scope ? `See ${n.name} homes for sale` : `Ask about ${n.name}`}</a>
            <InquiryLink type="private-consultation" className={btnGhostDark}>Request a New-Construction Consultation</InquiryLink>
          </div>
          <p className="mt-4 text-sm text-white/80">
            Part of the <Link href={hubPath} className="font-semibold text-white underline underline-offset-4">Avenir neighborhood guide</Link>. Facts checked {FACTS_DATE}.
          </p>
          <nav id="avn-jump-links" aria-label="On this page" className="mt-8 border-t border-white/20 pt-5">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/90">
              {jump.map(([href, label]) => (
                <li key={href}><a href={href} className="underline-offset-4 hover:text-white hover:underline">{label}</a></li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <section aria-label="Avenir entrance photograph" className={`${section} pb-0`}>
        <div className={wrap}>
          <figure className="overflow-hidden rounded-2xl border border-slate-200">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ENTRANCE.src} alt={ENTRANCE.alt} width={ENTRANCE.width} height={ENTRANCE.height} decoding="async" className="h-72 w-full object-cover object-[50%_40%] sm:h-96 sm:object-[50%_15%]" />
            <figcaption className="px-4 py-2 text-xs text-slate-600">
              The main entrance to Avenir, Palm Beach Gardens. Photo by John Oliver, April 2026. This is the entrance to the whole community, not a photo of {n.name}.
            </figcaption>
          </figure>
        </div>
      </section>

      {content.photos.length > 0 && (
        <section aria-label={`Photographs of ${n.name}`} className={`${section} pb-0`}>
          <div className={`${wrap} grid gap-4 sm:grid-cols-2 lg:grid-cols-3`}>
            {content.photos.map((p) => (
              <figure key={p.src} className="overflow-hidden rounded-2xl border border-slate-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.src} alt={p.alt} loading="lazy" decoding="async" className="h-56 w-full object-cover" />
                <figcaption className="px-4 py-2 text-xs text-slate-600">{p.credit}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* Quick facts and about */}
      <section id="facts" className={`scroll-mt-24 ${section}`} aria-labelledby="avn-facts">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]`}>
          <div>
            <p className={eyebrow}>About {n.name}</p>
            <h2 id="avn-facts" className={h2}>What to know about {n.name}</h2>
            <div className="mt-4 space-y-4 leading-8 text-slate-700">
              {content.about.map((p) => <p key={p.slice(0, 32)}>{p}</p>)}
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-600">{CATEGORY_LABELS[n.category]}. {n.note}</p>
          </div>
          <div>
            <h3 className={h3}>Quick facts</h3>
            <dl className="mt-4 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-card">
              {facts.map(([k, v]) => (
                <div key={k} className="grid gap-1 px-5 py-3.5 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-4">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-600">{k}</dt>
                  <dd className="text-sm leading-6 text-slate-800">{v}</dd>
                </div>
              ))}
            </dl>
            {n.builderNote && <p className="mt-4 rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-900">{n.builderNote}</p>}
          </div>
        </div>
      </section>

      {/* Map */}
      <section id="map" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="avn-map">
        <div className={wrap}>
          <p className={eyebrow}>Map</p>
          <h2 id="avn-map" className={h2}>Where {n.name} sits in Avenir</h2>
          <div className="mt-8"><AvenirMapSection id="avn-neighborhood-map" focus={n.key} /></div>
        </div>
      </section>

      {/* Homes and plans */}
      <section id="homes" className={`scroll-mt-24 ${section}`} aria-labelledby="avn-homes">
        <div className={wrap}>
          <p className={eyebrow}>Homes and floor plans</p>
          <h2 id="avn-homes" className={h2}>{content.plans?.heading ?? `Homes in ${n.name}`}</h2>
          <p className={lead}>{content.plans?.intro ?? n.product}</p>
          {content.plans && content.plans.items.length > 0 && (
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {content.plans.items.map((p) => (
                <li key={p.name} className={card}>
                  <h3 className="font-serif text-xl font-semibold text-slate-900">{p.name}</h3>
                  {p.detail && <p className="mt-2 text-sm leading-6 text-slate-700">{p.detail}</p>}
                </li>
              ))}
            </ul>
          )}
          {content.salesOffice && <p className="mt-6 text-sm leading-7 text-slate-700">{content.salesOffice}</p>}
          <p className="mt-3 max-w-3xl text-xs leading-6 text-slate-600">
            Plan names and sizes change, and a plan listed here may not be open on every lot. We cannot promise a price, an
            option or a completion date; those come from the builder.
          </p>
        </div>
      </section>

      {/* Amenities */}
      <section id="amenities" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="avn-amenities">
        <div className={wrap}>
          <p className={eyebrow}>Amenities</p>
          <h2 id="avn-amenities" className={h2}>What is open, and what is not confirmed</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {content.amenities.map((a) => (
              <li key={a.name} className={card}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-xl font-semibold text-slate-900">{a.name}</h3>
                  <Pill label={a.status} />
                </div>
                <p className="mt-2 text-sm leading-7 text-slate-700">{a.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-7 text-slate-700">
            Panther National’s private club is a separate membership inside Avenir. It is not part of owning in {n.name}.
            See the <Link href={`${hubPath}#amenities`} className={textLink}>Avenir amenities guide</Link> for the community-wide picture.
          </p>
        </div>
      </section>

      {/* True cost of ownership */}
      <section id="costs" className={`scroll-mt-24 ${section}`} aria-labelledby="avn-costs">
        <div className={wrap}>
          <p className={eyebrow}>True cost of ownership</p>
          <h2 id="avn-costs" className={h2}>What it costs to own in {n.name}</h2>
          <p className={lead}>
            The CDD assessment is on your tax bill every year and is not the whole cost. All CDD figures below are the district’s {CDD_FY} gross
            annual assessment per home, before the early-payment discount, from its final budget.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className={card}>
              <h3 className="font-serif text-xl font-semibold text-slate-900">CDD assessment</h3>
              {n.cdd ? (
                <ul className="mt-3 divide-y divide-slate-100 text-sm leading-6">
                  {n.cdd.map((r) => (
                    <li key={r.label} className="flex justify-between gap-4 py-2"><span className="text-slate-700">{r.label}</span><span className="font-semibold tabular-nums text-slate-900">{money(r.total)}</span></li>
                  ))}
                </ul>
              ) : <p className="mt-2 text-sm text-slate-700">Not verified.</p>}
              {content.costNote && <p className="mt-3 text-sm leading-7 text-slate-700">{content.costNote}</p>}
            </div>
            <div className={card}>
              <h3 className="font-serif text-xl font-semibold text-slate-900">Association dues</h3>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                {n.hoa ? `${n.hoa.text}, ${n.hoa.as}.` : 'We could not find a reliable current figure.'} Dues come from listings and brokers, not
                an association statement. Ask for the current budget, the most recent financial statement and any pending special assessment
                before you contract.
              </p>
            </div>
            <div className={card}>
              <h3 className="font-serif text-xl font-semibold text-slate-900">Property tax and insurance</h3>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                A new or resold home is assessed at its own value, and a prior owner’s Save Our Homes cap does not transfer. We publish no
                Avenir insurance figure because we found no official source: request quotes for the exact address. See the
                {' '}<Link href={`${hubPath}#costs`} className={textLink}>Avenir cost guide</Link> for the tax method and its sources.
              </p>
            </div>
            <div className={card}>
              <h3 className="font-serif text-xl font-semibold text-slate-900">Get the cost for one lot</h3>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                Fees differ by lot size, and a builder’s monthly figures may not match the tax bill. We can lay out the full annual cost for a
                specific home next to the others in Avenir.
              </p>
              <div className="mt-4"><InquiryLink type="home-costs" className={btnOutline}>Request a cost check for one home</InquiryLink></div>
            </div>
          </div>
        </div>
      </section>

      {/* Market */}
      <section id="market" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="avn-market">
        <div className={wrap}>
          <p className={eyebrow}>{n.name} market data</p>
          <h2 id="avn-market" className={h2}>What homes here are asking and selling for</h2>
          <p className={lead}>
            MLS figures as of {MARKET.generated}, assigned to {n.name} by street using county records. Closings cover {MARKET_WINDOW}. Builder sales
            made outside the MLS do not appear.
          </p>
          {m && (m.active || m.sold) ? (
            <>
              <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ['Active listings', m.active ? `${m.active.n}` : '0', m.active ? `Median ask ${money(m.active.median)}` : 'None in the MLS feed'],
                  ['Asking range', m.active ? `${money(m.active.min)} to ${money(m.active.max)}` : '—', m.active ? `${m.newBuildActive} flagged new construction` : ''],
                  ['Closed, last 12 months', m.sold ? `${m.sold.n}` : '0', m.sold ? `Median sale ${money(m.sold.median)}${m.smallSample ? ' (small sample)' : ''}` : 'None in the MLS feed'],
                  ['Sold per sq ft', m.soldPpsf ? `$${m.soldPpsf.median}` : '—', m.soldPpsf ? `Median of ${m.soldPpsf.n} closings with living area` : 'Not enough closings'],
                ].map(([k, v, s]) => (
                  <div key={k} className={card}>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-600">{k}</dt>
                    <dd className="mt-1 font-serif text-2xl font-semibold text-slate-900 sm:text-3xl">{v}</dd>
                    <dd className="mt-1 text-sm text-slate-700">{s}</dd>
                  </div>
                ))}
              </dl>
              {m.smallSample && (
                <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-700">
                  Fewer than eight closings in the window. Treat the median as a data point, not a trend.
                </p>
              )}
            </>
          ) : (
            <p className="mt-6 max-w-3xl text-sm leading-7 text-slate-700">
              The MLS feed shows no active listings and no closings for {n.name}. That is not a statement about builder availability: builders sell
              outside the MLS.
            </p>
          )}
          <div className="mt-6"><InquiryLink type="recent-sales" className={btnOutline}>Request recent {n.name} sales</InquiryLink></div>
        </div>
      </section>

      {/* Live MLS feed, or a plain way to ask when no feed exists */}
      <section id="listings" className={`scroll-mt-24 ${section}`} aria-labelledby="avn-listings">
        <div className={wrap}>
          {scope ? (
            <>
              <p className={eyebrow}>Live MLS feed</p>
              <h2 id="avn-listings" className={h2}>{n.name} homes for sale</h2>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
                Limited to the names the MLS uses for {n.name}. The MLS feed mixes resale homes and builder inventory and gives us no way to
                separate them, so there is no new-construction-only or resale-only search here. If it shows nothing or cannot load, we do not
                claim there is nothing for sale: ask us.
              </p>
              <YlopoInit city="Palm Beach Gardens" />
              <ul className="mt-6 flex flex-wrap gap-3">
                <li><a href={scopeFullSearchUrl(scope)} {...ext} className="inline-flex rounded-full bg-report-gold px-4 py-2 text-sm font-semibold text-navy-950">All {n.name} homes →</a></li>
                <li><Link href={`${hubPath}#listings`} className="inline-flex rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-report-gold-dark">All Avenir homes →</Link></li>
              </ul>
              <div className="mt-6">
                <AbacoaListings
                  slug={scope.slug}
                  scope={scope}
                  noun="homes"
                  areaNote={`${n.name}, Avenir, Palm Beach Gardens`}
                  inquiryType="current-inventory"
                  submitLabel={`Request Current ${n.name} Homes`}
                >
                  <div className="YLOPO_resultsWidget overflow-hidden rounded-2xl" data-search={JSON.stringify(scopeSearch(scope))} />
                </AbacoaListings>
              </div>
            </>
          ) : (
            <>
              <p className={eyebrow}>Availability</p>
              <h2 id="avn-listings" className={h2}>What is available in {n.name}</h2>
              <p className="mt-4 max-w-3xl leading-8 text-slate-700">
                There is no live feed on this page. The MLS names we use for Avenir include none for {n.name}, and a missing name must not read as
                “no homes for sale.” Builders here take reservations and contracts outside the MLS, so the quickest way to find out what is
                available, from whom and at what price is to ask us.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <InquiryLink type="private-consultation" className={btnPrimary}>Ask about {n.name}</InquiryLink>
                <Link href={`${hubPath}#listings`} className={btnOutline}>Search all Avenir homes</Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* New construction guidance */}
      <section id="new-construction" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="avn-new">
        <div className={wrap}>
          <p className={eyebrow}>Buying new</p>
          <h2 id="avn-new" className={h2}>New construction in {n.name}: what to settle before you sign</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {content.newConstruction.map((t) => (
              <li key={t.slice(0, 32)} className={`${card} text-sm leading-7 text-slate-700`}>{t}</li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <InquiryLink type="private-consultation" className={btnPrimary}>Contact us before your first builder visit</InquiryLink>
            <Link href={`${hubPath}#builders`} className={btnOutline}>Read the Avenir builder guide</Link>
          </div>
        </div>
      </section>

      {/* Sell */}
      <section id="sell" className={`scroll-mt-24 bg-navy-950 text-white ${section}`} aria-labelledby="avn-sell">
        <div className={`${wrap} lg:flex lg:items-center lg:justify-between lg:gap-10`}>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">Selling in {n.name}</p>
            <h2 id="avn-sell" className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl">Selling your {n.name} home</h2>
            <p className="mt-4 leading-8 text-white/90">{content.sellerNote}</p>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:flex-col">
            <InquiryLink type="home-valuation" className={btnPrimary}>Request a home valuation</InquiryLink>
            <Link href="/sell" className={btnGhostDark}>How we sell homes</Link>
          </div>
        </div>
      </section>

      {/* Similar neighborhoods: only neighborhoods whose page exists today. */}
      {similar.length > 0 && (
        <section id="similar" className={`scroll-mt-24 ${section}`} aria-labelledby="avn-similar">
          <div className={wrap}>
            <p className={eyebrow}>Compare before you decide</p>
            <h2 id="avn-similar" className={h2}>Similar Avenir neighborhoods</h2>
            <ul className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {similar.map((s) => (
                <li key={s.key} className={`${card} flex flex-col`}>
                  <h3 className="font-serif text-xl font-semibold text-slate-900"><Link href={s.hood.page!} className={textLink}>{s.hood.name}</Link></h3>
                  <p className="mt-2 text-sm leading-7 text-slate-700">{s.why}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm"><Link href={hubPath} className={textLink}>← Back to the full Avenir neighborhood guide</Link></p>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section id="faqs" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="avn-faqs">
        <div className={wrap}>
          <p className={eyebrow}>Questions</p>
          <h2 id="avn-faqs" className={h2}>{n.name} FAQs</h2>
          <div className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-card">
            {content.faqs.map((f) => (
              <details key={f.q} className="group px-6 py-4">
                <summary className="cursor-pointer list-none font-serif text-lg font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">{f.q}</summary>
                <p className="mt-3 text-sm leading-7 text-slate-700">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry */}
      <section id="club-inquiry" className={`scroll-mt-24 bg-navy-950 text-white ${section}`} aria-labelledby="avn-inquiry">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]`}>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">Ask us</p>
            <h2 id="avn-inquiry" className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl">Tell us what you are weighing</h2>
            <p className="mt-4 max-w-xl leading-8 text-white/90">
              Pick what you need. For a specific home, put the address or listing link in the message. Your phone number is optional.
            </p>
            <p className="mt-6 text-sm text-white/85">
              Would you rather talk? Call{' '}
              <a href="tel:+15617837733" className="font-semibold text-white underline underline-offset-4">(561) 783-7733</a>.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 text-slate-900 shadow-card sm:p-8">
            <ClubInquiry
              community={`${n.name} at Avenir`}
              defaultType="neighborhood-match"
              types={[...inquiryTypes]}
              labels={{ 'private-consultation': 'Request a New-Construction Consultation' }}
            />
          </div>
        </div>
      </section>

      {/* Authors, sources, open items */}
      <section className={section} aria-labelledby="avn-authors">
        <div className={wrap}>
          <p className={eyebrow}>Who is behind this guide</p>
          <h2 id="avn-authors" className={h2}>Researched and reviewed by DO Homes Group</h2>
          <div className="mt-5"><ReviewedBy community={`${n.name} at Avenir`} reviewed={FACTS_DATE} compareLink={false} /></div>
        </div>
      </section>

      <section id="sources" className={`scroll-mt-24 border-t border-slate-200 ${section}`} aria-labelledby="avn-sources">
        <div className={wrap}>
          <p className={eyebrow}>Research and sources</p>
          <h2 id="avn-sources" className={h2}>Where this page’s facts come from</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            Builder, county, district and MLS material, checked {FACTS_DATE}. Where a fact comes only from a listing site we say so.
          </p>
          <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <ul className="space-y-2.5 text-sm leading-6">
              {content.sources.map((s) => (
                <li key={s.label}>
                  {s.url ? <a href={s.url} {...ext} className="font-medium text-gold-600 underline underline-offset-2 hover:text-gold-700">{s.label}</a> : <span className="font-medium text-slate-900">{s.label}</span>}
                  <span className="text-slate-600">. {s.used}.</span>
                </li>
              ))}
              <li>
                <a href={URLS.schools} {...ext} className="font-medium text-gold-600 underline underline-offset-2 hover:text-gold-700">School District of Palm Beach County</a>
                <span className="text-slate-600">. School assignment follows the address; use the district’s tool.</span>
              </li>
            </ul>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-700">What we could not confirm</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
                {content.unverified.map((u) => <li key={u.slice(0, 40)}>{u}</li>)}
              </ul>
            </div>
          </div>
          <p className="mt-10 text-xs leading-6 text-slate-500">
            This page is for information only and is not legal, tax, insurance or financial advice. Prices, availability, plans, amenities, fees
            and assessments change. Verify anything that matters to your decision with the builder, the association, the district and your own
            advisers before you sign. DO Homes Group is not affiliated with Avenir, its developers, its builders or its district. DO Homes
            Group at Premier Brokers International is committed to Equal Housing Opportunity.
          </p>
        </div>
      </section>
    </div>
  )
}
