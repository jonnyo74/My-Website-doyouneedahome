import Link from 'next/link'
import YlopoInit from '@/components/YlopoInit'
import DeferredContactCta from '@/components/DeferredContactCta'
import AbacoaListings from '@/components/AbacoaListings'
import AvenirMapSection from '@/components/avenirMap/AvenirMapSection'
import ClubInquiry from '@/components/clubCommunity/ClubInquiry'
import InquiryLink from '@/components/clubCommunity/InquiryLink'
import ScrollTable from '@/components/clubCommunity/ScrollTable'
import ReviewedBy from '@/components/clubCommunity/ReviewedBy'
import SourceRegister from '@/components/clubCommunity/SourceRegister'
import { btnOutline, btnPrimary, card, eyebrow, h2, h3, lead, section, summaryCls, td, textLink, th, wrap } from '@/components/clubCommunity/ui'
import { scopeSearch } from '@/lib/abacoaScopes'
import { avenirSearchUrl } from '@/lib/avenirScope'
import { CDD_CLUBHOUSE, CDD_FY, CDD_OM, FACTS_DATE, STATUS_LABELS, countyOf, getNeighborhood } from '@/lib/avenirNeighborhoods'
import { MARKET, MARKET_WINDOW } from '@/lib/avenir'
import type { Confidence, HoodPage } from '@/lib/avenirHoods/types'
import { SITE_URL } from '@/lib/site'

// One Avenir neighborhood page. Shared structure, separate copy: every sentence
// of editorial comes from the HoodPage object. Figures come from the county
// dataset (avenirData.generated.json), the registry (avenirNeighborhoods.ts) and
// the MLS snapshot (avenirMarket.generated.json), never from this file.

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const
const MILLAGE_2025 = 17.8608
const HUB = '/communities/avenir'

const money = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`
const money2 = (n: number) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
const nf = (n: number) => n.toLocaleString('en-US')
const CONF: Record<Confidence, string> = {
  Verified: 'bg-emerald-50 text-emerald-800 ring-emerald-600/30',
  Reported: 'bg-amber-50 text-amber-900 ring-amber-600/30',
  Open: 'bg-slate-100 text-slate-700 ring-slate-500/30',
}
const Pill = ({ cls, children }: { cls: string; children: React.ReactNode }) => (
  <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${cls}`}>{children}</span>
)

type Detail = {
  activeNew: number; activeResale: number; soldNew: number; soldResale: number
  activePpsf: number | null; soldDomMedian: number | null; activeDomMedian: number | null
  sqft: [number, number] | null; beds: [number, number] | null; lotSqft: [number, number] | null
  topOffices: [string, number][]
}
type Hm = { active: { n: number; median: number; min: number; max: number } | null; sold: { n: number; median: number; min: number; max: number } | null; soldPpsf: { n: number; median: number } | null; smallSample: boolean; detail: Detail }

export default function AvenirHoodLanding({ page }: { page: HoodPage }) {
  const reg = getNeighborhood(page.key)!
  const county = countyOf(page.key)
  const m = (MARKET.neighborhoods as unknown as Record<string, Hm>)[page.key]
  const url = `${SITE_URL}/communities/${page.slug}`
  const ld = (o: unknown) => ({ __html: JSON.stringify(o).replace(/</g, '\\u003c') })

  const breadcrumbs: [string, string][] = [
    ['Home', `${SITE_URL}/`],
    ['Communities', `${SITE_URL}/communities`],
    ['Palm Beach Gardens', `${SITE_URL}/communities/palm-beach-gardens`],
    ['Avenir', `${SITE_URL}${HUB}`],
    [page.name, url],
  ]
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
  }
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': url,
    url,
    name: page.metaTitle,
    description: page.metaDescription,
    dateModified: page.reviewedIso,
    isPartOf: { '@type': 'WebPage', '@id': `${SITE_URL}${HUB}`, url: `${SITE_URL}${HUB}`, name: 'Avenir homes for sale' },
    about: {
      '@type': 'Place',
      name: `${page.name} at Avenir`,
      containedInPlace: { '@type': 'Place', name: 'Avenir, Palm Beach Gardens, Florida' },
      address: { '@type': 'PostalAddress', addressLocality: 'Palm Beach Gardens', addressRegion: 'FL', postalCode: '33412', addressCountry: 'US' },
    },
    author: [
      { '@type': 'Person', name: 'John Oliver', jobTitle: 'REALTOR®', url: `${SITE_URL}/team` },
      { '@type': 'Person', name: 'Christine Dekant', jobTitle: 'REALTOR®', url: `${SITE_URL}/team` },
    ],
    publisher: { '@type': 'RealEstateAgent', name: 'DO Homes Group', url: SITE_URL },
    ...(page.photo ? { primaryImageOfPage: `${SITE_URL}${page.photo.src}` } : {}),
  }

  const scope = page.listings.scope
  const searchUrl = scope ? avenirSearchUrl({ seniorOnly: page.listings.seniorOnly }, scope.locations) : null
  const JUMP: [string, string][] = [
    ['#facts', 'Quick facts'],
    ['#map', 'Map'],
    ['#homes', 'Homes and plans'],
    ['#amenities', 'Amenities'],
    ['#costs', 'Costs'],
    ['#market', 'Market'],
    ['#listings', 'Homes for sale'],
    ...(page.newConstruction ? ([['#new-construction', 'New construction']] as [string, string][]) : []),
    ['#sell', 'Sell'],
    ['#similar', 'Compare'],
    ['#faqs', 'FAQs'],
  ]

  // Annual cost breakdown: total from the registry, the clubhouse lines only
  // where the registry's total includes them, debt service by subtraction.
  const clubhouse = page.costs.clubhouseCharged ? CDD_CLUBHOUSE.om + CDD_CLUBHOUSE.debt : 0
  const cdd = (reg.cdd ?? []).map((r) => ({ label: r.label, total: r.total, debt: Math.round((r.total - CDD_OM - clubhouse) * 100) / 100 }))
  const hoaYear = page.costs.hoaMonthly ? page.costs.hoaMonthly * 12 : null
  const priceBasis = m?.sold && !m.smallSample ? { price: m.sold.median, label: 'median closed price' } : m?.active ? { price: m.active.median, label: 'median asking price' } : null
  const taxIllustration = priceBasis ? Math.round((priceBasis.price * MILLAGE_2025) / 1000) : null

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(breadcrumbSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(pageSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(faqSchema)} />

      <DeferredContactCta untilPast="ah-jump-links" />

      {/* Hero */}
      <section id="ah-hero" className="border-b border-slate-200 bg-gradient-to-b from-amber-50/70 to-white">
        <div className={`${wrap} grid gap-10 px-6 pb-12 pt-12 sm:px-8 sm:pt-16 ${page.photo ? 'lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center' : ''}`}>
          <div>
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                <li><Link href="/" className="hover:text-slate-900">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href="/communities" className="hover:text-slate-900">Communities</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href="/communities/palm-beach-gardens" className="hover:text-slate-900">Palm Beach Gardens</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href={HUB} className="hover:text-slate-900">Avenir</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-slate-900">{page.name}</li>
              </ol>
            </nav>
            <p className={eyebrow}>
              <Link href={HUB} className="underline-offset-4 hover:underline">Avenir</Link> · Palm Beach Gardens, Florida
            </p>
            <h1 className="mt-3 max-w-4xl font-serif text-4xl font-semibold leading-[1.08] text-slate-900 sm:text-5xl xl:text-6xl">
              {page.fullName} Homes for Sale in Palm Beach Gardens
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">{page.lede}</p>
            {m?.active && (
              <p className="mt-4 text-sm text-slate-700">
                <strong>{m.active.n}</strong> active MLS listing{m.active.n === 1 ? '' : 's'} on {MARKET.generated}, asking {money(m.active.min)} to {money(m.active.max)}.{' '}
                <a href="#listings" className={textLink}>See them below</a>.
              </p>
            )}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <a href={scope ? '#listings' : '#new-construction'} className={btnPrimary}>{scope ? `Search ${page.name} Homes` : 'What to ask before you register'}</a>
              <InquiryLink type="private-consultation" className={btnOutline}>Request a Consultation</InquiryLink>
            </div>
            <p className="mt-6 text-sm">
              <Link href={HUB} className={textLink}>← Back to the Avenir master guide: all 18 neighborhoods compared</Link>
            </p>
            <nav id="ah-jump-links" aria-label="On this page" className="mt-8 border-t border-slate-200 pt-5">
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-700">
                {JUMP.map(([href, label]) => (
                  <li key={href}><a href={href} className="underline-offset-4 hover:text-slate-900 hover:underline">{label}</a></li>
                ))}
              </ul>
            </nav>
          </div>
          {page.photo && (
            <figure className="mx-auto w-full max-w-xl lg:max-w-none">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={page.photo.src} alt={page.photo.alt} width={page.photo.width} height={page.photo.height} fetchPriority="high" decoding="async" className="aspect-[4/3] w-full rounded-3xl object-cover" />
              <figcaption className="mt-2 text-xs leading-5 text-slate-600">{page.photo.credit}</figcaption>
            </figure>
          )}
        </div>
      </section>

      {/* Quick facts and about */}
      <section id="facts" className={`scroll-mt-24 ${section}`} aria-labelledby="ah-facts">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]`}>
          <div>
            <p className={eyebrow}>About {page.name}</p>
            <h2 id="ah-facts" className={h2}>What to know before you look</h2>
            <div className="mt-4 space-y-4 leading-8 text-slate-700">
              {page.about.map((p) => <p key={p.slice(0, 32)}>{p}</p>)}
            </div>
            {page.versus.length > 0 && (
              <div className="mt-8 space-y-4">
                {page.versus.map((v) => (
                  <div key={v.heading} className={card}>
                    <h3 className="font-serif text-xl font-semibold text-slate-900">{v.heading}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-700">{v.body}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div>
            <h3 className={h3}>{page.name} quick facts</h3>
            <dl className="mt-4 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-card">
              {county && (
                <div className="grid gap-1 px-5 py-3.5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-600">Platted lots</dt>
                  <dd className="text-sm leading-6 text-slate-800">
                    {nf(county.lots)} platted lots; {nf(county.improved)} carried a home on the county roll. <Pill cls={CONF.Verified}>Verified</Pill>
                  </dd>
                </div>
              )}
              {page.quickFacts.map((f) => (
                <div key={f.label} className="grid gap-1 px-5 py-3.5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-600">{f.label}</dt>
                  <dd className="text-sm leading-6 text-slate-800">{f.value} <Pill cls={CONF[f.confidence]}>{f.confidence}</Pill></dd>
                </div>
              ))}
              <div className="grid gap-1 px-5 py-3.5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-600">Status</dt>
                <dd className="text-sm leading-6 text-slate-800">{STATUS_LABELS[reg.status]} · {reg.pods}</dd>
              </div>
            </dl>
            <p className="mt-3 text-xs leading-5 text-slate-600">
              Facts checked {page.reviewed}. <Pill cls={CONF.Verified}>Verified</Pill> means a builder, City, county or district document; <Pill cls={CONF.Reported}>Reported</Pill> means a broker, listing or marketing page; <Pill cls={CONF.Open}>Open</Pill> means we could not confirm it.
            </p>
          </div>
        </div>
      </section>

      {/* Map */}
      <section id="map" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="ah-map">
        <div className={wrap}>
          <p className={eyebrow}>Map</p>
          <h2 id="ah-map" className={h2}>Where {page.name} sits inside Avenir</h2>
          <p className={lead}>The highlighted outline is the set of county parcels recorded under this neighborhood’s plat. Its neighbors are shown for context, and the ones with their own page are links.</p>
          <div className="mt-8"><AvenirMapSection id="avenir-map" focus={page.key} headingLevel={3} /></div>
        </div>
      </section>

      {/* Homes, plans, architecture */}
      <section id="homes" className={`scroll-mt-24 ${section}`} aria-labelledby="ah-homes">
        <div className={wrap}>
          <p className={eyebrow}>Homes, floor plans and architecture</p>
          <h2 id="ah-homes" className={h2}>What gets built in {page.name}</h2>
          <p className={lead}>{page.homes.intro}</p>
          <ScrollTable label={`${page.name} builder collections and floor plans`} className="mt-8">
            <table className="w-full min-w-[40rem] divide-y divide-slate-200 text-left">
              <caption className="sr-only">{page.name} collections and floor plans with status</caption>
              <thead className="bg-slate-50"><tr>
                {['Collection or plan', 'Details', 'Status', 'Source'].map((h) => <th key={h} scope="col" className={th}>{h}</th>)}
              </tr></thead>
              <tbody className="divide-y divide-slate-100">
                {page.homes.collections.map((c) => (
                  <tr key={c.name}>
                    <th scope="row" className={`${td} font-semibold`}>{c.url ? <a href={c.url} {...ext} className={textLink}>{c.name}</a> : c.name}</th>
                    <td className={td}>{c.detail}</td>
                    <td className={td}>{c.status}</td>
                    <td className={td}><Pill cls={CONF[c.confidence]}>{c.confidence}</Pill></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[['Architecture', page.homes.styles], ['Lots and settings', page.homes.lots], ['Structure and features', page.homes.features]].map(([k, v]) => (
              <div key={k} className={card}><h3 className="font-serif text-xl font-semibold text-slate-900">{k}</h3><p className="mt-2 text-sm leading-7 text-slate-700">{v}</p></div>
            ))}
          </div>
          {m?.detail && (m.detail.sqft || m.detail.lotSqft) && (
            <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600">
              What the MLS shows for homes listed or sold here in the last year:{' '}
              {m.detail.sqft && <>{nf(m.detail.sqft[0])} to {nf(m.detail.sqft[1])} sq ft</>}
              {m.detail.beds && <>, {m.detail.beds[0]} to {m.detail.beds[1]} bedrooms</>}
              {m.detail.lotSqft && <>, lots of {nf(m.detail.lotSqft[0])} to {nf(m.detail.lotSqft[1])} sq ft</>}. Sizes are as entered by listing agents.
            </p>
          )}
          {page.homes.officialLinks.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {page.homes.officialLinks.map((l) => <li key={l.url}><a href={l.url} {...ext} className={textLink}>{l.label} →</a></li>)}
            </ul>
          )}
        </div>
      </section>

      {/* Amenities */}
      <section id="amenities" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="ah-amenities">
        <div className={wrap}>
          <p className={eyebrow}>Amenities and lifestyle</p>
          <h2 id="ah-amenities" className={h2}>What is yours, what is shared and what costs extra</h2>
          <p className={lead}>{page.amenities.intro}</p>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {page.amenities.items.map((a) => (
              <li key={a.name} className={card}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-semibold text-slate-900">{a.name}</h3>
                  <div className="flex gap-2">
                    <Pill cls={a.scope === 'Not included' ? 'bg-rose-50 text-rose-800 ring-rose-600/30' : 'bg-slate-100 text-slate-700 ring-slate-500/30'}>{a.scope}</Pill>
                    {a.status && <Pill cls={a.status === 'Open' ? CONF.Verified : a.status === 'Confirm' ? CONF.Reported : 'bg-sky-50 text-sky-800 ring-sky-600/30'}>{a.status}</Pill>}
                  </div>
                </div>
                <p className="mt-2 text-sm leading-7 text-slate-700">{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Costs */}
      <section id="costs" className={`scroll-mt-24 ${section}`} aria-labelledby="ah-costs">
        <div className={wrap}>
          <p className={eyebrow}>True cost of ownership</p>
          <h2 id="ah-costs" className={h2}>What it costs to own in {page.name}</h2>
          <p className={lead}>{page.costs.intro}</p>

          <h3 className={`mt-10 ${h3}`}>Annual CDD assessment, {CDD_FY}</h3>
          <ScrollTable label={`${page.name} annual CDD assessment by lot type`} className="mt-4">
            <table className="w-full min-w-[34rem] divide-y divide-slate-200 text-left">
              <caption className="sr-only">Annual CDD operations, debt service and total by lot type</caption>
              <thead className="bg-slate-50"><tr>
                <th scope="col" className={th}>Lot or parcel</th>
                <th scope="col" className={`${th} text-right`}>Operations and maintenance</th>
                {clubhouse > 0 && <th scope="col" className={`${th} text-right`}>Clubhouse (ops + debt)</th>}
                <th scope="col" className={`${th} text-right`}>Debt service</th>
                <th scope="col" className={`${th} text-right`}>Total per year</th>
                <th scope="col" className={`${th} text-right`}>Per month</th>
              </tr></thead>
              <tbody className="divide-y divide-slate-100">
                {cdd.map((r) => (
                  <tr key={r.label}>
                    <th scope="row" className={`${td} font-semibold`}>{r.label}</th>
                    <td className={`${td} text-right tabular-nums`}>{money2(CDD_OM)}</td>
                    {clubhouse > 0 && <td className={`${td} text-right tabular-nums`}>{money2(clubhouse)}</td>}
                    <td className={`${td} text-right tabular-nums`}>{money2(r.debt)}</td>
                    <td className={`${td} text-right font-semibold tabular-nums`}>{money2(r.total)}</td>
                    <td className={`${td} text-right tabular-nums`}>{money2(r.total / 12)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
          <p className="mt-3 text-xs leading-5 text-slate-600">
            Source: <a href="https://avenircdd.org/wp-content/uploads/2026/10/AVR-Final-Budget-2026-2027.pdf" {...ext} className={textLink}>Avenir CDD final {CDD_FY} budget</a>, published October 2026. Totals are gross of the early-payment discount and include the county’s collection fees. Debt service is the budget total less the operations line{clubhouse > 0 ? ' and the clubhouse lines' : ''}, so it is derived, not separately printed. The CDD assessment is billed on the property tax bill as a non-ad valorem charge.
          </p>
          {page.costs.lotNote && <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-700">{page.costs.lotNote}</p>}

          <h3 className={`mt-12 ${h3}`}>Every cost in one place</h3>
          <ScrollTable label={`${page.name} cost of ownership summary`} className="mt-4">
            <table className="w-full min-w-[36rem] divide-y divide-slate-200 text-left">
              <caption className="sr-only">Cost items with amount, period and confidence</caption>
              <thead className="bg-slate-50"><tr>
                {['Cost', 'Amount', 'Period', 'Note', 'Source'].map((h) => <th key={h} scope="col" className={th}>{h}</th>)}
              </tr></thead>
              <tbody className="divide-y divide-slate-100">
                {page.costs.rows.map((r) => (
                  <tr key={r.label}>
                    <th scope="row" className={`${td} font-semibold`}>{r.label}</th>
                    <td className={td}>{r.amount}</td>
                    <td className={td}>{r.period}</td>
                    <td className={td}>{r.note ?? '—'}</td>
                    <td className={td}><Pill cls={CONF[r.confidence]}>{r.confidence}</Pill></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>

          {(hoaYear || taxIllustration) && cdd.length > 0 && (
            <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="font-serif text-xl font-semibold text-slate-900">An illustration, not a quote</h3>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                {hoaYear && <>HOA at {money(page.costs.hoaMonthly!)} a month is {money(hoaYear)} a year (a listing-reported figure, dated {page.costs.hoaAsOf}). </>}
                CDD runs {cdd.length > 1 ? `${money(Math.min(...cdd.map((c) => c.total)))} to ${money(Math.max(...cdd.map((c) => c.total)))}` : money(cdd[0].total)} a year.{' '}
                {hoaYear && <>Together that is {money(hoaYear + Math.min(...cdd.map((c) => c.total)))}{cdd.length > 1 ? ` to ${money(hoaYear + Math.max(...cdd.map((c) => c.total)))}` : ''} a year before property tax, insurance and any club cost. </>}
                {taxIllustration && priceBasis && <>Property tax is separate and is not in those figures: at the 2025 Palm Beach Gardens millage of {MILLAGE_2025} and the neighborhood’s {priceBasis.label} of {money(priceBasis.price)}, taxable value equal to price and no exemptions, it would be about {money(taxIllustration)} a year. Which tax code applies to a given lot, the homestead exemption and assessment limits all change that.</>}
              </p>
            </div>
          )}

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {page.costs.extra.map((b) => (
              <div key={b.heading} className={card}>
                <h3 className="font-serif text-xl font-semibold text-slate-900">{b.heading}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">{b.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-6"><InquiryLink type="home-costs" className={btnOutline}>Check costs for a specific {page.name} home</InquiryLink></div>
        </div>
      </section>

      {/* Market */}
      <section id="market" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="ah-market">
        <div className={wrap}>
          <p className={eyebrow}>{page.name} market data</p>
          <h2 id="ah-market" className={h2}>What homes here ask and sell for</h2>
          <p className={lead}>
            MLS figures for this neighborhood only, as of {MARKET.generated}, assigned by street from county records. Closings cover {MARKET_WINDOW}. Asking prices are not sale prices, and builder starting prices are not MLS data.
          </p>
          {m && (m.active || m.sold) ? (
            <>
              <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ['Active listings', m.active ? String(m.active.n) : '0', m.active ? `Median ask ${money(m.active.median)} · ${money(m.active.min)} to ${money(m.active.max)}` : 'None today'],
                  ['Closed, last 12 months', m.sold ? String(m.sold.n) : '0', m.sold ? `Median sold ${money(m.sold.median)}${m.smallSample ? ' (small sample)' : ''}` : 'None in the MLS'],
                  ['Price per sq ft', m.soldPpsf ? `$${m.soldPpsf.median}` : m.detail.activePpsf ? `$${m.detail.activePpsf}` : '—', m.soldPpsf ? `Median of ${m.soldPpsf.n} closings` : m.detail.activePpsf ? 'Median asking, active listings' : 'Too few closings to state'],
                  ['Days on market', m.detail.activeDomMedian != null ? `${m.detail.activeDomMedian}` : '—', `Median, active listings.${m.detail.soldDomMedian != null ? ` Closed: ${m.detail.soldDomMedian}. Builder homes are often listed before they are finished, which lengthens this.` : ''}`],
                ].map(([k, v, s]) => (
                  <div key={k} className={card}>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-600">{k}</dt>
                    <dd className="mt-1 font-serif text-3xl font-semibold text-slate-900">{v}</dd>
                    <dd className="mt-1 text-sm leading-6 text-slate-700">{s}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-700">
                New or resale: the MLS flags {m.detail.activeNew} of {m.detail.activeNew + m.detail.activeResale} active listings and {m.detail.soldNew} of {m.detail.soldNew + m.detail.soldResale} closings as new construction. That flag is entered by the listing agent and is not a builder inventory list.
                {m.smallSample && ' Fewer than eight closings in the window is too few for a trend; read these as individual sales.'}
              </p>
            </>
          ) : (
            <p className="mt-6 max-w-3xl rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-sm leading-7 text-slate-700">
              There are no MLS listings or closings here to measure, so we publish no statistics rather than guess. {page.listings.note}
            </p>
          )}
          <div className="mt-6"><InquiryLink type="recent-sales" className={btnOutline}>Request recent {page.name} sales</InquiryLink></div>
        </div>
      </section>

      {/* Listings */}
      <section id="listings" className={`scroll-mt-24 ${section}`} aria-labelledby="ah-listings">
        <div className={wrap}>
          <p className={eyebrow}>Live MLS feed</p>
          <h2 id="ah-listings" className={h2}>{page.name} homes for sale</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">{page.listings.note}</p>
          {scope && searchUrl ? (
            <>
              <YlopoInit city="Palm Beach Gardens" />
              <ul className="mt-6 flex flex-wrap gap-3">
                <li><a href={searchUrl} {...ext} className="inline-flex rounded-full bg-report-gold px-4 py-2 text-sm font-semibold text-navy-950">All {page.name} homes →</a></li>
                {page.listings.bands.map(([label, min, max]) => (
                  <li key={label}>
                    <a href={avenirSearchUrl({ minPrice: min, maxPrice: max, seniorOnly: page.listings.seniorOnly }, scope.locations)} {...ext} className="inline-flex rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-report-gold-dark">{label} →</a>
                  </li>
                ))}
                <li><a href={avenirSearchUrl({ sold: true, seniorOnly: page.listings.seniorOnly }, scope.locations)} {...ext} className="inline-flex rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-report-gold-dark">Recently sold →</a></li>
              </ul>
              <div className="mt-6">
                <AbacoaListings slug={scope.slug} scope={scope} noun="homes" areaNote={`${page.name} at Avenir, Palm Beach Gardens`} inquiryType="current-inventory" submitLabel={`Request Current ${page.name} Homes`}>
                  <div className="YLOPO_resultsWidget overflow-hidden rounded-2xl" data-search={JSON.stringify(scopeSearch(scope))} />
                </AbacoaListings>
              </div>
            </>
          ) : (
            <div className="mt-6 rounded-3xl border-2 border-dashed border-report-gold-dark bg-amber-50/50 p-7 lg:flex lg:items-center lg:justify-between lg:gap-8">
              <div className="max-w-2xl">
                <h3 className="font-serif text-xl font-semibold text-slate-900">No {page.name} homes in the MLS yet</h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">We found no MLS listing name for this neighborhood, so there is no live feed to show. Tell us what you are looking for and we will ask the builder what is coming and when.</p>
              </div>
              <div className="mt-5 flex-shrink-0 lg:mt-0"><InquiryLink type="current-inventory" className={btnPrimary}>Ask what is coming</InquiryLink></div>
            </div>
          )}
          <p className="mt-6 text-sm text-slate-700">
            Comparing neighborhoods? <Link href={HUB} className={textLink}>See every Avenir neighborhood side by side</Link>, or the{' '}
            <Link href="/communities/panther-national" className={textLink}>Panther National guide</Link>.
          </p>
        </div>
      </section>

      {/* New construction */}
      {page.newConstruction && (
        <section id="new-construction" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="ah-new">
          <div className={wrap}>
            <p className={eyebrow}>New construction</p>
            <h2 id="ah-new" className={h2}>Buying a new home in {page.name}</h2>
            <p className={lead}>{page.newConstruction.intro}</p>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {page.newConstruction.points.map((b) => (
                <div key={b.heading} className={card}>
                  <h3 className="font-serif text-xl font-semibold text-slate-900">{b.heading}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-700">{b.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-8"><InquiryLink type="private-consultation" className={btnPrimary}>Contact us before your first builder visit</InquiryLink></div>
          </div>
        </section>
      )}

      {/* Sell */}
      <section id="sell" className={`scroll-mt-24 bg-navy-950 text-white ${section}`} aria-labelledby="ah-sell">
        <div className={wrap}>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">Selling in {page.name}</p>
          <h2 id="ah-sell" className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl">Selling your {page.name} home</h2>
          <p className="mt-4 max-w-3xl leading-8 text-white/90">{page.seller.intro}</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {page.seller.points.map((b) => (
              <div key={b.heading} className="rounded-2xl border border-white/20 p-6">
                <h3 className="font-serif text-xl font-semibold">{b.heading}</h3>
                <p className="mt-2 text-sm leading-7 text-white/90">{b.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <InquiryLink type="home-valuation" className={btnPrimary}>Request a {page.name} home valuation</InquiryLink>
            <Link href="/sell" className="inline-flex items-center justify-center rounded-full border border-white/50 px-7 py-3.5 text-center text-sm font-semibold text-white transition hover:border-white hover:bg-white/10">How we sell homes</Link>
          </div>
        </div>
      </section>

      {/* Similar within Avenir */}
      <section id="similar" className={`scroll-mt-24 ${section}`} aria-labelledby="ah-similar">
        <div className={wrap}>
          <p className={eyebrow}>Compare before you decide</p>
          <h2 id="ah-similar" className={h2}>Similar neighborhoods within Avenir</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {page.similar.map((s) => {
              const n = getNeighborhood(s.key)!
              const mm = (MARKET.neighborhoods as unknown as Record<string, Hm>)[s.key]
              return (
                <li key={s.key} className={card}>
                  <h3 className="font-serif text-xl font-semibold text-slate-900">
                    {n.page ? <Link href={n.page} className={textLink}>{n.name}</Link> : n.name}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-700">{s.why}</p>
                  {mm?.active && <p className="mt-2 text-xs text-slate-600">{mm.active.n} active on {MARKET.generated}, median ask {money(mm.active.median)}.</p>}
                </li>
              )
            })}
          </ul>
          {page.crossLinks.length > 0 && (
            <>
              <h3 className={`mt-12 ${h3}`}>Related guides</h3>
              <ul className="mt-4 grid gap-4 md:grid-cols-2">
                {page.crossLinks.map((c) => (
                  <li key={c.href} className={card}>
                    <Link href={c.href} className={`font-semibold ${textLink}`}>{c.label}</Link>
                    <p className="mt-1 text-sm leading-7 text-slate-700">{c.text}</p>
                  </li>
                ))}
              </ul>
            </>
          )}
          <p className="mt-8 text-sm"><Link href={HUB} className={textLink}>← All 18 Avenir neighborhoods</Link></p>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className={`scroll-mt-24 border-t border-slate-200 bg-slate-50 ${section}`} aria-labelledby="ah-faqs">
        <div className={wrap}>
          <p className={eyebrow}>FAQs</p>
          <h2 id="ah-faqs" className={h2}>Questions buyers ask about {page.name}</h2>
          <div className="mt-8 space-y-3">
            {page.faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
                <summary className="cursor-pointer list-none font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">{f.q}</summary>
                <p className="mt-3 leading-8 text-slate-700">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry */}
      <section id="club-inquiry" className={`scroll-mt-24 bg-navy-950 text-white ${section}`} aria-labelledby="ah-inquiry">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]`}>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">Ask us</p>
            <h2 id="ah-inquiry" className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl">Tell us what you are weighing in {page.name}</h2>
            <p className="mt-4 max-w-xl leading-8 text-white/90">Pick what you need. For a specific home, put the address or listing link in the message. Your phone number is optional.</p>
            <p className="mt-6 text-sm text-white/85">
              Would you rather talk? Call <a href="tel:+15617837733" className="font-semibold text-white underline underline-offset-4">(561) 783-7733</a>.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 text-slate-900 shadow-card sm:p-8">
            <ClubInquiry
              community={`${page.name} at Avenir`}
              defaultType="neighborhood-match"
              types={['neighborhood-match', 'private-consultation', 'current-inventory', 'home-costs', 'recent-sales', 'home-valuation']}
              labels={{ 'private-consultation': 'Request a Consultation' }}
            />
          </div>
        </div>
      </section>

      {/* Authors */}
      <section className={section} aria-labelledby="ah-authors">
        <div className={wrap}>
          <p className={eyebrow}>Who is behind this guide</p>
          <h2 id="ah-authors" className={h2}>Researched and reviewed by DO Homes Group</h2>
          <div className="mt-5"><ReviewedBy community={`${page.name} at Avenir`} reviewed={page.reviewed} compareLink={false} /></div>
        </div>
      </section>

      {/* Sources */}
      <section id="sources" className={`scroll-mt-24 border-t border-slate-200 ${section}`} aria-labelledby="ah-sources">
        <div className={wrap}>
          <p className={eyebrow}>Research and sources</p>
          <h2 id="ah-sources" className={h2}>Where this page’s facts come from</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            Builder, City, county and district material, checked {page.reviewed}. County parcel data read {FACTS_DATE}. Listings and sales come live from the MLS.
          </p>
          <details className="group mt-5">
            <summary className={summaryCls}>Dated sources and what we could not confirm</summary>
            <div className="mt-6">
              <SourceRegister groups={[{ group: `${page.name} sources`, items: page.sources }]} notVerified={page.notVerified} reviewed={page.reviewed} recordsDate={FACTS_DATE} />
            </div>
          </details>
          <p className="mt-10 text-xs leading-6 text-slate-500">
            This page is for information only and is not legal, tax, insurance or financial advice. Prices, availability, plans, amenities, fees and assessments change. Verify anything that matters to your decision with the builder, the associations, the district and your own advisers before you sign. DO Homes Group is not affiliated with Avenir, its developers, its builders or its district. DO Homes Group at Premier Brokers International is committed to Equal Housing Opportunity.
          </p>
        </div>
      </section>
    </div>
  )
}
