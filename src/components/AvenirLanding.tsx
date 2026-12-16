import ExtLink from '@/components/ExtLink'
import Link from 'next/link'
import { publicSourceNote } from '@/lib/publicSources'
import YlopoInit from '@/components/YlopoInit'
import AvenirHeroPhoto from '@/components/AvenirHeroPhoto'
import DeferredContactCta from '@/components/DeferredContactCta'
import AbacoaListings from '@/components/AbacoaListings'
import AvenirMapSection from '@/components/avenirMap/AvenirMapSection'
import ClubInquiry from '@/components/clubCommunity/ClubInquiry'
import InquiryLink from '@/components/clubCommunity/InquiryLink'
import CommunitySoldSection from '@/components/CommunitySoldSection'
import { TOWN_CENTER_SUMMARY } from '@/lib/avenirAmenities'
import { AVENIR_SOLD } from '@/lib/avenirSold'
import { CDD as CDD_DATA, usd, usd2 } from '@/lib/avenirCosts'
import ScrollTable from '@/components/clubCommunity/ScrollTable'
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
  summaryCls,
  td,
  textLink,
  th,
  wrap,
} from '@/components/clubCommunity/ui'
import { scopeSearch } from '@/lib/abacoaScopes'
import {
  ACTIVE_ADULT_FILTER,
  AVENIR_HOMES_SCOPE,
  PRICE_BANDS,
  SOLD_FILTER,
  avenirSearchUrl,
} from '@/lib/avenirScope'
import {
  CATEGORY_LABELS,
  CATEGORY_ORDER,
  CDD_FY,
  NEIGHBORHOODS,
  STATUS_LABELS,
  countyOf,
  type Neighborhood,
} from '@/lib/avenirNeighborhoods'
import {
  ABOUT,
  AMENITY_GROUPS,
  BUILDER_GUIDE,
  COST_NOTES,
  COST_SOURCE_NOTE,
  DISTANCES,
  FAQS,
  LOCATION_NOTE,
  META,
  NAME,
  QUICK_FACTS,
  REVIEWED,
  SIMILAR,
  SOURCES,
  TOWN_CENTER,
  URLS,
  type DevStatus,
} from '@/lib/avenir'
import { PHOTOS as PANTHER_PHOTOS, PHOTO_CREDIT as PANTHER_CREDIT } from '@/lib/pantherNational'
import { SITE_URL } from '@/lib/site'
import SchoolsEducation from '@/components/SchoolsEducation'

// The Avenir hub. Facts live in lib/avenir and lib/avenirNeighborhoods, the
// county-derived map data in lib/avenirData.generated.json, listing scopes in
// lib/avenirScope. A neighborhood becomes a link only when its `page` is set.

const PAGE = `${SITE_URL}/communities/avenir`
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const
const INQUIRY = 'club-inquiry'

const JUMP: [string, string][] = [
  ['#listings', 'Homes for sale'],
  ['#facts', 'Quick facts'],
  ['#neighborhoods', 'Neighborhoods'],
  ['#map', 'Map'],
  ['#compare', 'Compare'],
  ['#builders', 'Builders'],
  ['#costs', 'Costs'],
  ['#amenities', 'Amenities'],
  ['#town-center', 'Town Center'],
  ['#location', 'Location'],
  ['#sold', 'Recently sold'],
  ['#sell', 'Home value'],
  ['#faqs', 'FAQs'],
]

const money = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`
const range = (rows: { total: number }[] | null) => {
  if (!rows?.length) return null
  const t = rows.map((r) => r.total)
  const lo = Math.min(...t)
  const hi = Math.max(...t)
  return lo === hi ? money(lo) : `${money(lo)} – ${money(hi)}`
}

const DEV_CLS: Record<DevStatus, string> = {
  Open: 'bg-emerald-50 text-emerald-800 ring-emerald-600/30',
  'Under construction': 'bg-sky-50 text-sky-800 ring-sky-600/30',
  Approved: 'bg-amber-50 text-amber-900 ring-amber-600/30',
  Proposed: 'bg-slate-100 text-slate-700 ring-slate-500/30',
  Unverified: 'bg-rose-50 text-rose-800 ring-rose-600/30',
}
const Pill = ({ cls, children }: { cls: string; children: React.ReactNode }) => (
  <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${cls}`}>{children}</span>
)

const builderLine = (n: Neighborhood) => n.builder ?? 'Builder to be confirmed'

// Public labels: what exists today versus what is planned. Anything else is left unlabelled.
const publicStatus = (s: string): { label: string; cls: string } | null =>
  s === 'Open'
    ? { label: 'Open', cls: DEV_CLS.Open }
    : s === 'Under construction' || s === 'Approved' || s === 'Proposed'
      ? { label: 'Planned', cls: DEV_CLS['Under construction'] }
      : null

function HoodName({ n }: { n: Neighborhood }) {
  return n.page ? (
    <Link href={n.page} className={textLink}>{n.name}</Link>
  ) : (
    <span className="font-semibold text-slate-900">{n.name}</span>
  )
}

const cddAll = Object.values(CDD_DATA).flatMap((rows) => rows.map((r) => r.total)).sort((a, b) => a - b)

export default function AvenirLanding() {
  const ld = (o: unknown) => ({ __html: JSON.stringify(o).replace(/</g, '\\u003c') })
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      ['Home', `${SITE_URL}/`],
      ['Communities', `${SITE_URL}/communities`],
      ['Palm Beach Gardens', `${SITE_URL}/communities/palm-beach-gardens`],
      [NAME, PAGE],
    ].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
  }
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  const listSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Neighborhoods in Avenir',
    itemListElement: NEIGHBORHOODS.map((n, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: n.name,
      ...(n.page ? { url: `${SITE_URL}${n.page}` } : {}),
    })),
  }
  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': PAGE,
    url: PAGE,
    name: META.title,
    description: META.description,
    dateModified: REVIEWED.factsIso,
    about: {
      '@type': 'Place',
      name: NAME,
      address: { '@type': 'PostalAddress', addressLocality: 'Palm Beach Gardens', addressRegion: 'FL', postalCode: '33412', addressCountry: 'US' },
    },
    author: [
      { '@type': 'Person', name: 'John Oliver', jobTitle: 'REALTOR®', url: `${SITE_URL}/team` },
      { '@type': 'Person', name: 'Christine Dekant', jobTitle: 'REALTOR®', url: `${SITE_URL}/team` },
    ],
    publisher: { '@type': 'RealEstateAgent', name: 'DO Homes Group', url: SITE_URL },
  }

  const panther = NEIGHBORHOODS.find((n) => n.page)!
  const others = NEIGHBORHOODS.filter((n) => n.key !== panther.key)

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(breadcrumbSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(pageSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(listSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(faqSchema)} />

      <DeferredContactCta untilPast="av-jump-links" />

      {/* Hero: light, with the real entrance photograph. No stock photography. */}
      <section id="av-hero" className="border-b border-slate-200 bg-gradient-to-b from-amber-50/70 to-white">
        <div className={`${wrap} px-6 pb-12 pt-12 sm:px-8 sm:pt-16`}>
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <li><Link href="/" className="hover:text-slate-900">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/communities" className="hover:text-slate-900">Communities</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/communities/palm-beach-gardens" className="hover:text-slate-900">Palm Beach Gardens</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-slate-900">{NAME}</li>
            </ol>
          </nav>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-start">
            <div>
              <p className={eyebrow}>Palm Beach Gardens, Florida · Master-planned community</p>
              <h1 className="mt-3 max-w-4xl font-serif text-4xl font-semibold leading-[1.08] text-slate-900 sm:text-5xl xl:text-6xl">
                Avenir Homes for Sale in Palm Beach Gardens
              </h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">
                Avenir is {NEIGHBORHOODS.length} separate neighborhoods under one master plan, each with its own builder,
                price range, fees and amenities. This guide maps them, compares what each costs to own, and shows what is
                for sale. Fees and assessments carry their source and effective date, and listings and recent sales update live from the MLS.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <a href="#listings" className={btnPrimary}>Search Avenir Homes</a>
                <InquiryLink type="private-consultation" className={btnOutline}>Request a New-Construction Consultation</InquiryLink>
              </div>
            </div>
            <AvenirHeroPhoto />
          </div>
          <p className="mt-6 text-sm leading-7 text-slate-700">
            <span className="font-semibold text-slate-900">Search by price: </span>
            {([['Under $1M', undefined, 1000000], ['$1M to $1.5M', 1000000, 1500000], ['$1.5M to $2M', 1500000, 2000000], ['$2M and up', 2000000, undefined]] as [string, number | undefined, number | undefined][]).map(([label, min, max]) => (
              <ExtLink key={label} href={avenirSearchUrl({ minPrice: min, maxPrice: max })} {...ext} className={`mr-4 ${textLink}`}>{label}</ExtLink>
            ))}
            <ExtLink href={avenirSearchUrl({ seniorOnly: true })} {...ext} className={`mr-4 ${textLink}`}>55+ communities</ExtLink>
            <ExtLink href={avenirSearchUrl({ sold: true })} {...ext} className={textLink}>Recently sold</ExtLink>
          </p>
          <p className="mt-2 text-sm leading-7 text-slate-700">
            <span className="font-semibold text-slate-900">Neighborhood guides: </span>
            {NEIGHBORHOODS.filter((n) => n.page).map((n) => (
              <Link key={n.key} href={n.page!} className={`mr-4 ${textLink}`}>{n.name}</Link>
            ))}
          </p>
          <p className="mt-2 text-sm leading-7 text-slate-700">
            Avenir lies west of Bay Hill Drive. The guard-gated{' '}
            <Link href="/communities/bay-hill-estates" className={textLink}>Bay Hill Estates</Link>, a separate community, has its gate on that road.
          </p>
          <nav id="av-jump-links" aria-label="On this page" className="mt-10 border-t border-slate-200 pt-5">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-700">
              {JUMP.map(([href, label]) => (
                <li key={href}><ExtLink href={href} className="underline-offset-4 hover:text-slate-900 hover:underline">{label}</ExtLink></li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* Listings */}
      <section id="listings" className={`scroll-mt-24 ${section}`} aria-labelledby="av-listings">
        <div className={wrap}>
          <p className={eyebrow}>Live MLS feed</p>
          <h2 id="av-listings" className={h2}>Homes for Sale in Avenir</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            Limited to the names the MLS uses for Avenir neighborhoods. The MLS feed mixes resale homes and builder
            inventory, and the feed gives us no way to separate them, so there is no new-construction-only or
            resale-only search here. Ask us and we will sort it for a specific neighborhood.
          </p>
          <YlopoInit city="Palm Beach Gardens" />
          <ul className="mt-6 flex flex-wrap gap-3">
            <li><ExtLink href={avenirSearchUrl()} {...ext} className="inline-flex rounded-full bg-report-gold px-4 py-2 text-sm font-semibold text-navy-950">All Avenir homes →</ExtLink></li>
            {PRICE_BANDS.map((b) => (
              <li key={b.label}>
                <ExtLink href={avenirSearchUrl(b.filter)} {...ext} className="inline-flex rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-report-gold-dark">{b.label} →</ExtLink>
              </li>
            ))}
            <li><ExtLink href={avenirSearchUrl(ACTIVE_ADULT_FILTER)} {...ext} className="inline-flex rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-report-gold-dark">Active adult (55+) →</ExtLink></li>
            <li><ExtLink href={avenirSearchUrl(SOLD_FILTER)} {...ext} className="inline-flex rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-report-gold-dark">Recently sold →</ExtLink></li>
          </ul>
          <div className="mt-6">
            <AbacoaListings
              slug={AVENIR_HOMES_SCOPE.slug}
              scope={AVENIR_HOMES_SCOPE}
              noun="homes"
              areaNote="Avenir, Palm Beach Gardens"
              inquiryType="current-inventory"
              submitLabel="Request Current Avenir Homes"
            >
              <div className="YLOPO_resultsWidget overflow-hidden rounded-2xl" data-search={JSON.stringify(scopeSearch(AVENIR_HOMES_SCOPE))} />
            </AbacoaListings>
          </div>
          <p className="mt-6 text-sm leading-7 text-slate-700">
            Looking for Panther National homes and homesites specifically?{' '}
            <Link href="/communities/panther-national#listings" className={textLink}>See its own live listings →</Link>
          </p>
        </div>
      </section>

      {/* Quick facts and about */}
      <section id="facts" className={`scroll-mt-24 ${section}`} aria-labelledby="av-facts">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]`}>
          <div>
            <p className={eyebrow}>About Avenir</p>
            <h2 id="av-facts" className={h2}>One master plan, many different places to live</h2>
            <div className="mt-4 space-y-4 leading-8 text-slate-700">
              {ABOUT.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
          </div>
          <div>
            <h3 className={h3}>Quick facts</h3>
            <dl className="mt-4 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-card">
              {QUICK_FACTS.filter((f) => f.label !== 'Facts checked').map((f) => (
                <div key={f.label} className="grid gap-1 px-5 py-3.5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-600">{f.label}</dt>
                  <dd className="text-sm leading-6 text-slate-800">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Neighborhood directory */}
      <section id="neighborhoods" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="av-hoods">
        <div className={wrap}>
          <p className={eyebrow}>Neighborhood directory</p>
          <h2 id="av-hoods" className={h2}>Every Avenir neighborhood at a glance</h2>
          <p className={lead}>
            Lot counts come from county plat records. Prices are builder starting prices or listing prices, and they change often.
          </p>

          {/* Featured: Panther National */}
          <article className="mt-10 grid overflow-hidden rounded-3xl border-2 border-report-gold bg-white shadow-card lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PANTHER_PHOTOS.golf.src}
                alt={PANTHER_PHOTOS.golf.alt}
                width={PANTHER_PHOTOS.golf.width}
                height={PANTHER_PHOTOS.golf.height}
                loading="lazy"
                decoding="async"
                className="h-full min-h-[14rem] w-full object-cover"
              />
              <figcaption className="px-5 py-2 text-xs leading-5 text-slate-600">{PANTHER_CREDIT}</figcaption>
            </figure>
            <div className="p-7 sm:p-9">
              <p className={eyebrow}>Featured · {CATEGORY_LABELS[panther.category]}</p>
              <h3 className="mt-2 font-serif text-3xl font-semibold text-slate-900">{panther.name}</h3>
              <p className="mt-3 leading-7 text-slate-700">{panther.note}</p>
              <ul className="mt-4 space-y-1.5 text-sm leading-6 text-slate-700">
                <li><strong>Product:</strong> {panther.product}</li>
                <li><strong>Gating:</strong> {panther.gated}</li>
                <li><strong>Pricing:</strong> {panther.price?.text} ({panther.price?.as})</li>
              </ul>
              <Link href={panther.page!} className={`mt-6 inline-flex ${btnPrimary}`}>Open the Panther National guide</Link>
            </div>
          </article>

          {CATEGORY_ORDER.map((cat) => {
            const items = others.filter((n) => n.category === cat)
            if (!items.length) return null
            return (
              <div key={cat} className="mt-12">
                <h3 className={h3}>{CATEGORY_LABELS[cat]}</h3>
                <ul className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {items.map((n) => {
                    const c = countyOf(n.key)
                    return (
                      <li key={n.key} className={`${card} flex flex-col`}>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-serif text-xl font-semibold text-slate-900"><HoodName n={n} /></h4>
                          <Pill cls={n.status === 'approved' ? DEV_CLS.Approved : n.status === 'selling' ? DEV_CLS['Under construction'] : DEV_CLS.Open}>{STATUS_LABELS[n.status]}</Pill>
                        </div>
                        <p className="mt-1 text-xs text-slate-600">{n.pods}{c ? ` · ${c.lots} platted lots` : ''}</p>
                        <p className="mt-3 text-sm leading-6 text-slate-700">{n.note}</p>
                        <dl className="mt-4 space-y-1.5 text-sm leading-6">
                          <div><dt className="inline font-semibold text-slate-900">Builder: </dt><dd className="inline text-slate-700">{builderLine(n)}</dd></div>
                          <div><dt className="inline font-semibold text-slate-900">Product: </dt><dd className="inline text-slate-700">{n.product}</dd></div>
                          <div><dt className="inline font-semibold text-slate-900">Age: </dt><dd className="inline text-slate-700">{n.age}</dd></div>
                          {n.price && <div><dt className="inline font-semibold text-slate-900">Price: </dt><dd className="inline text-slate-700">{n.price.text} ({n.price.as})</dd></div>}
                        </dl>
                        {n.builderNote && <p className="mt-3 rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-900">{n.builderNote}</p>}
                      </li>
                    )
                  })}
                </ul>
              </div>
            )
          })}
        </div>
      </section>

      {/* Map */}
      <section id="map" className={`scroll-mt-24 ${section}`} aria-labelledby="av-map">
        <div className={wrap}>
          <p className={eyebrow}>Map</p>
          <h2 id="av-map" className={h2}>Where each neighborhood sits</h2>
          <div className="mt-8"><AvenirMapSection /></div>
        </div>
      </section>

      {/* Comparison table */}
      <section id="compare" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="av-compare">
        <div className={wrap}>
          <p className={eyebrow}>Compare</p>
          <h2 id="av-compare" className={h2}>Neighborhoods side by side</h2>
          <p className={lead}>
            Two columns change the monthly picture more than the price does. The CDD is a yearly charge on your tax bill
            that runs from about {usd(Math.round(cddAll[0] / 100) * 100)} to about {usd(Math.round(cddAll[cddAll.length - 1] / 100) * 100)} depending on the neighborhood, and the HOA is on top of it. CDD
            totals are the district’s {CDD_FY} gross figure per home. HOA figures are estimates from recent listings and sales, not association
            statements, so confirm the current figure with the association. A dash means no figure is available.
          </p>
          <ScrollTable label="Avenir neighborhood comparison table" className="mt-8">
            <table className="min-w-[72rem] w-full divide-y divide-slate-200 text-left">
              <caption className="sr-only">Avenir neighborhoods compared by builder, product, gating, age, price, fees and MLS activity</caption>
              <thead className="bg-slate-50">
                <tr>
                  {['Neighborhood', 'Status', 'Builder', 'Gated · Age', 'Starting price', 'HOA (monthly)', 'CDD per year'].map((h) => (
                    <th key={h} scope="col" className={th}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {NEIGHBORHOODS.map((n) => {
                  return (
                    <tr key={n.key}>
                      <th scope="row" className={`${td} font-semibold`}><HoodName n={n} /><span className="block text-xs font-normal text-slate-600">{CATEGORY_LABELS[n.category]}</span></th>
                      <td className={td}>{STATUS_LABELS[n.status]}</td>
                      <td className={td}>{builderLine(n)}</td>
                      <td className={td}>{n.gated}. {n.age}.</td>
                      <td className={td}>{n.price ? n.price.text : '—'}</td>
                      <td className={td}>{n.hoa ? `${n.hoa.text} (${n.hoa.as})` : '—'}</td>
                      <td className={td}>{range(n.cdd) ?? '—'}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </ScrollTable>
          <p className="mt-3 text-xs leading-5 text-slate-600">
            Starting prices change often. For what is listed and what has closed right now, use the live feeds further down this page: they read the MLS each time the page opens.
          </p>
        </div>
      </section>

      {/* Builders */}
      <section id="builders" className={`scroll-mt-24 ${section}`} aria-labelledby="av-builders">
        <div className={wrap}>
          <p className={eyebrow}>New construction</p>
          <h2 id="av-builders" className={h2}>New construction and builder guide</h2>
          <p className={lead}>Buying new in Avenir means choosing a neighborhood and a builder at the same time. Here is what to settle before you sign.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {BUILDER_GUIDE.map((b) => (
              <div key={b.heading} className={card}>
                <h3 className="font-serif text-xl font-semibold text-slate-900">{b.heading}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">{b.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <InquiryLink type="private-consultation" className={btnPrimary}>Contact us before your first builder visit</InquiryLink>
            <InquiryLink type="neighborhood-match" className={btnOutline}>Help me choose a neighborhood</InquiryLink>
          </div>
        </div>
      </section>

      {/* Costs */}
      <section id="costs" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="av-costs">
        <div className={wrap}>
          <p className={eyebrow}>True cost of ownership</p>
          <h2 id="av-costs" className={h2}>What it costs to own in Avenir</h2>
          <p className={lead}>
            No single neighborhood’s fees represent Avenir. Two homes at the same price can differ by several thousand
            dollars a year in assessments.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {COST_NOTES.map((c) => (
              <div key={c.heading} className={card}>
                <h3 className="font-serif text-xl font-semibold text-slate-900">{c.heading}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">{c.body}</p>
              </div>
            ))}
          </div>

          <h3 className={`mt-12 ${h3}`}>CDD assessment by neighborhood, {CDD_FY}</h3>
          <ScrollTable label="Avenir CDD annual assessments by neighborhood and lot type" className="mt-4">
            <table className="w-full min-w-[32rem] divide-y divide-slate-200 text-left">
              <caption className="sr-only">Gross annual CDD assessment per home by neighborhood and lot type</caption>
              <thead className="bg-slate-50"><tr>
                <th scope="col" className={th}>Neighborhood</th>
                <th scope="col" className={th}>Lot or parcel</th>
                <th scope="col" className={`${th} text-right`}>Per year</th>
              </tr></thead>
              <tbody className="divide-y divide-slate-100">
                {NEIGHBORHOODS.flatMap((n) =>
                  (n.cdd ?? []).map((r) => (
                    <tr key={`${n.key}-${r.label}`}>
                      <th scope="row" className={`${td} font-semibold`}>{n.name}</th>
                      <td className={td}>{r.label}</td>
                      <td className={`${td} text-right tabular-nums`}>{money(r.total)}</td>
                    </tr>
                  )),
                )}
              </tbody>
            </table>
          </ScrollTable>
          <p className="mt-3 text-xs leading-5 text-slate-600">
            {COST_SOURCE_NOTE} Source:{' '}
            <ExtLink href={URLS.cddBudget} {...ext} className={textLink}>Avenir CDD final budget</ExtLink>. The budget prints parcels A-17 (144 units)
            and A-19 (149 units) at {usd2(CDD_DATA.lumiere[0].total)} without a name. Those counts match the City’s approved Lumiere (144 lots)
            and Le Rivage (149 lots), so the match is very likely, but no District document prints the names.
          </p>
        </div>
      </section>

      {/* Amenities */}
      <section id="amenities" className={`scroll-mt-24 ${section}`} aria-labelledby="av-amenities">
        <div className={wrap}>
          <p className={eyebrow}>Amenities</p>
          <h2 id="av-amenities" className={h2}>Two open master clubhouses, and what each neighborhood can use</h2>
          <div className="mt-8 space-y-10">
            {AMENITY_GROUPS.map((g) => (
              <div key={g.heading}>
                <h3 className={h3}>{g.heading}</h3>
                <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">{g.intro}</p>
                <ul className="mt-4 grid gap-4 md:grid-cols-2">
                  {g.items.map((a) => (
                    <li key={a.name} className={card}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-semibold text-slate-900">{a.name}</h4>
                        {publicStatus(a.status) && <Pill cls={publicStatus(a.status)!.cls}>{publicStatus(a.status)!.label}</Pill>}
                      </div>
                      <p className="mt-2 text-sm leading-7 text-slate-700">{a.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Town Center */}
      <section id="town-center" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="av-town">
        <div className={wrap}>
          <p className={eyebrow}>Avenir Town Center</p>
          <h2 id="av-town" className={h2}>Open now, and what is still being added</h2>
          <p className={lead}>{TOWN_CENTER_SUMMARY} Open lines are in operation today. Planned lines are approved or proposed but not built, and no future timing is a promise.</p>
          <ScrollTable label="Avenir Town Center and development timeline" className="mt-8">
            <table className="w-full min-w-[48rem] divide-y divide-slate-200 text-left">
              <caption className="sr-only">Avenir Town Center and future development by status and date</caption>
              <thead className="bg-slate-50"><tr>
                {['Item', 'Status', 'Detail'].map((h) => <th key={h} scope="col" className={th}>{h}</th>)}
              </tr></thead>
              <tbody className="divide-y divide-slate-100">
                {TOWN_CENTER.map((t) => (
                  <tr key={t.item}>
                    <th scope="row" className={`${td} font-semibold`}>{t.item}</th>
                    <td className={td}>{publicStatus(t.status) && <Pill cls={publicStatus(t.status)!.cls}>{publicStatus(t.status)!.label}</Pill>}</td>
                    <td className={td}>{t.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
        </div>
      </section>

      {/* Location */}
      <section id="location" className={`scroll-mt-24 ${section}`} aria-labelledby="av-location">
        <div className={wrap}>
          <div>
            <p className={eyebrow}>Location and access</p>
            <h2 id="av-location" className={h2}>How far Avenir is from the places people ask about</h2>
            <ScrollTable label="Road distances from the Avenir Clubhouse (estimates)" className="mt-6">
              <table className="w-full divide-y divide-slate-200 text-left">
                <caption className="sr-only">Estimated road distance in miles from the Avenir Clubhouse</caption>
                <thead className="bg-slate-50"><tr>
                  <th scope="col" className={th}>Place</th>
                  <th scope="col" className={`${th} text-right`}>Road miles, about</th>
                </tr></thead>
                <tbody className="divide-y divide-slate-100">
                  {DISTANCES.map((d) => (
                    <tr key={d.place}><th scope="row" className={`${td} font-medium`}>{d.place}</th><td className={`${td} text-right tabular-nums`}>{d.miles.toFixed(1)}</td></tr>
                  ))}
                </tbody>
              </table>
            </ScrollTable>
            <p className="mt-3 text-xs leading-5 text-slate-600">{LOCATION_NOTE}</p>
          </div>
        </div>
      </section>

      {/* Recently sold: shared standard, immediately before the seller section */}
      <CommunitySoldSection
        config={AVENIR_SOLD}
        name="Avenir"
        id="sold"
        headingId="av-sold"
        scopeNote="This is every Avenir neighborhood together, Panther National included. Each neighborhood guide shows only its own closings, and Panther National’s homes and vacant homesites are listed separately on its page."
        alsoLink={{ href: '/communities/panther-national#sales', label: 'Panther National closings, homes and homesites' }}
      />

      {/* Sell */}
      <section id="sell" className={`scroll-mt-24 bg-navy-950 text-white ${section}`} aria-labelledby="av-sell">
        <div className={`${wrap} lg:flex lg:items-center lg:justify-between lg:gap-10`}>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">Selling in Avenir</p>
            <h2 id="av-sell" className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl">What Is Your Avenir Home Worth?</h2>
            <p className="mt-4 leading-8 text-white/90">
              A resale in Avenir competes with builders offering new homes on the same street, often with incentives
              you cannot match. The closings above are what buyers compare you to, but Avenir is eighteen different
              neighborhoods: a valuation reads your own neighborhood’s closings, the builders’ active
              offers and what buyers there actually pay for. We will review all three before you list.
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:flex-col">
            <InquiryLink type="home-valuation" className={btnPrimary}>Request a home valuation</InquiryLink>
            <Link href="/sell" className={btnGhostDark}>How we sell homes</Link>
          </div>
        </div>
      </section>

      {/* Similar */}
      <section id="similar" className={`scroll-mt-24 ${section}`} aria-labelledby="av-similar">
        <div className={wrap}>
          <p className={eyebrow}>Compare before you decide</p>
          <h2 id="av-similar" className={h2}>Similar communities</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {SIMILAR.map((s) => (
              <li key={s.href} className={card}>
                <h3 className="font-serif text-xl font-semibold text-slate-900"><Link href={s.href} className={textLink}>{s.name}</Link></h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">{s.why}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SchoolsEducation slug="avenir" parentCitySlug="palm-beach-gardens" />

      {/* FAQs */}
      <section id="faqs" className={`scroll-mt-24 border-t border-slate-200 bg-slate-50 ${section}`} aria-labelledby="av-faqs">
        <div className={wrap}>
          <p className={eyebrow}>FAQs</p>
          <h2 id="av-faqs" className={h2}>Questions buyers ask about Avenir</h2>
          <div className="mt-8 space-y-3">
            {FAQS.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
                <summary className="cursor-pointer list-none font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">{f.q}</summary>
                <p className="mt-3 leading-8 text-slate-700">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry */}
      <section id={INQUIRY} className={`scroll-mt-24 bg-navy-950 text-white ${section}`} aria-labelledby="av-inquiry">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]`}>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">Ask us</p>
            <h2 id="av-inquiry" className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl">Tell us what you are weighing</h2>
            <p className="mt-4 max-w-xl leading-8 text-white/90">
              Pick what you need. For a specific home, put the address or listing link in the message. Your phone number
              is optional.
            </p>
            <p className="mt-6 text-sm text-white/85">
              Would you rather talk? Call{' '}
              <a href="tel:+15617837733" className="font-semibold text-white underline underline-offset-4">(561) 783-7733</a>.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 text-slate-900 shadow-card sm:p-8">
            <ClubInquiry
              community={NAME}
              defaultType="neighborhood-match"
              types={['neighborhood-match', 'private-consultation', 'current-inventory', 'home-costs', 'recent-sales', 'home-valuation']}
              labels={{ 'private-consultation': 'Request a New-Construction Consultation' }}
            />
          </div>
        </div>
      </section>

      {/* Authors */}
      <section className={section} aria-labelledby="av-authors">
        <div className={wrap}>
          <p className={eyebrow}>Who is behind this guide</p>
          <h2 id="av-authors" className={h2}>Local guidance from DO Homes Group</h2>
          <div className="mt-5"><ReviewedBy community={NAME} reviewed={REVIEWED.facts} compareLink={false} /></div>
        </div>
      </section>

      {/* Sources */}
      <section id="sources" className={`scroll-mt-24 border-t border-slate-200 ${section}`} aria-labelledby="av-sources">
        <div className={wrap}>
          <h2 id="av-sources" className="font-serif text-2xl font-semibold text-slate-900">Sources and references</h2>
          <details className="group mt-4">
            <summary className={summaryCls}>City, county, district and builder sources for this guide</summary>
            <div className="mt-5 space-y-6">
              {SOURCES.map((g) => (
                <div key={g.group}>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-700">{g.group}</h3>
                  <ul className="mt-3 space-y-2.5 text-sm leading-6">
                    {g.items.map((src) => (
                      <li key={src.url}>
                        <ExtLink href={src.url} {...ext} className={`font-medium ${textLink}`}>{src.label}</ExtLink>
                        {publicSourceNote(src.used) && <span className="text-slate-600">. {publicSourceNote(src.used)}.</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </details>
          <p className="mt-10 text-xs leading-6 text-slate-500">
            This page is for information only and is not legal, tax, insurance or financial advice. Prices, availability,
            plans, amenities, fees and assessments change. Confirm anything that matters to your decision with the builder,
            the associations, the district and your own advisers before you sign. DO Homes Group is not affiliated with
            Avenir, its developers, its builders or its district. DO Homes Group at Premier Brokers International is
            committed to Equal Housing Opportunity.
          </p>
        </div>
      </section>
    </div>
  )
}
