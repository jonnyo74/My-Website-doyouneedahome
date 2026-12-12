import ExtLink from '@/components/ExtLink'
import Link from 'next/link'
import YlopoInit from '@/components/YlopoInit'
import DeferredContactCta from '@/components/DeferredContactCta'
import JupiterCountryClubListings from '@/components/JupiterCountryClubListings'
import MapViewer from '@/components/jupiterCountryClub/MapViewer'
import ClubInquiry from '@/components/clubCommunity/ClubInquiry'
import ClubQuickFacts from '@/components/clubCommunity/ClubQuickFacts'
import InquiryLink from '@/components/clubCommunity/InquiryLink'
import ScrollTable from '@/components/clubCommunity/ScrollTable'
import ReviewedBy from '@/components/clubCommunity/ReviewedBy'
import SoldListings from '@/components/clubCommunity/SoldListings'
import SourceRegister from '@/components/clubCommunity/SourceRegister'
import {
  INQUIRY_ID,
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
import { getAgentQuotes } from '@/lib/agentQuotes'
import { scopeSearch } from '@/lib/abacoaScopes'
import {
  HOME_TYPE_SEARCHES,
  JCC_LEAD_CTA,
  JCC_SCOPE,
  JCC_SLUG,
  PRICE_BANDS,
  jccSearchUrl,
  jccSoldSearch,
  jccSoldSearchUrl,
} from '@/lib/jupiterCountryClubScope'
import {
  AMENITIES,
  COLLECTION_NAMES_NOTE,
  COMPARE,
  COMPARE_COLUMNS,
  COMPARE_LEAD,
  COSTS,
  DRIVES,
  FAQS, HERO,
  FEE_CTA,
  GOLF_PROGRAM,
  GOLF_STATS,
  HOME_TYPES,
  MAP,
  MAP_DESCRIPTION,
  MARKET,
  MEMBERSHIP_ANSWER,
  MEMBERSHIP_QUESTIONS,
  MEMBERSHIP_TABLE,
  META,
  NETWORK_NOTE,
  NOT_VERIFIED,
  OVERVIEW,
  OWNERSHIP_MODEL,
  QUICK_FACTS,
  RENOVATION,
  REVIEWED,
  SCORECARD,
  SEASONAL,
  SELLER_STEPS,
  SOURCES,
  STREETS,
  TIMELINE,
  TRADE_OFFS,
  URLS,
} from '@/lib/jupiterCountryClub'
import { SITE_URL } from '@/lib/site'
import SchoolsEducation from '@/components/SchoolsEducation'

// The Jupiter Country Club page, built from the club template
// (docs/country-club-page-playbook.md). Facts live in lib/jupiterCountryClub,
// listing scope in lib/jupiterCountryClubScope; the map and street figures come
// from scripts/build-jupiter-country-club-data.mjs and the market table from
// scripts/build-jupiter-country-club-market.mjs.

const NAME = 'Jupiter Country Club'
const PAGE = `${SITE_URL}/communities/${JCC_SLUG}`
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

const JUMP: [string, string][] = [
  ['#listings', 'Homes for Sale'],
  ['#overview', 'Overview'],
  ['#map', 'Community Map'],
  ['#homes', 'Home Types'],
  ['#golf', 'Golf & Renovation'],
  ['#membership', 'Membership'],
  ['#costs', 'HOA & Fees'],
  ['#amenities', 'Amenities'],
  ['#market', 'Market & Sales'],
  ['#compare', 'Compare'],
  ['#location', 'Location'],
  ['#faqs', 'FAQs'],
]

const INFO_LABEL = 'Request Current Membership Information'
const LABELS = {
  'membership-fees': INFO_LABEL,
  'recent-sales': 'Request Recent Jupiter Country Club Sales',
  'private-tour': 'Arrange a Private Community Tour',
  'listing-alerts': JCC_LEAD_CTA,
  'club-options': 'Get a Personalized Club Comparison',
  'home-valuation': 'Value My Jupiter Country Club Home',
} as const

const bullet = <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-report-gold" aria-hidden="true" />
const bullets = (items: string[], cls = 'text-slate-700') => (
  <ul className={`mt-4 space-y-3 text-sm leading-7 ${cls}`}>
    {items.map((i) => (
      <li key={i} className="flex gap-3">{bullet}<span>{i}</span></li>
    ))}
  </ul>
)

const money = (v: number | null) => (v == null ? 'Too few sales' : `$${v.toLocaleString('en-US')}`)

const MARKET_ROWS: [string, (s: (typeof MARKET)['all']) => string][] = [
  ['Active listings on the date read', (s) => String(s.active)],
  ['Closed sales in the period', (s) => String(s.sold)],
  ['Median sold price', (s) => money(s.medianSoldPrice)],
  ['Sold price range', (s) => (s.lowSoldPrice && s.highSoldPrice ? `${money(s.lowSoldPrice)} to ${money(s.highSoldPrice)}` : 'No sales')],
  ['Median sold price per square foot', (s) => money(s.medianPricePerSqFt)],
  ['Median days, listing to closing', (s) => (s.medianDaysToClose == null ? 'Too few sales' : String(s.medianDaysToClose))],
]

export default function JupiterCountryClubLanding() {
  const allUrl = jccSearchUrl()
  const quotes = getAgentQuotes(JCC_SLUG)

  const ld = (o: unknown) => ({ __html: JSON.stringify(o).replace(/</g, '\\u003c') })
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      ['Home', `${SITE_URL}/`],
      ['Communities', `${SITE_URL}/communities`],
      ['Jupiter', `${SITE_URL}/communities/jupiter`],
      [NAME, PAGE],
    ].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
  }
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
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
      address: {
        '@type': 'PostalAddress',
        streetAddress: '300 Marsala Court',
        addressLocality: 'Jupiter',
        addressRegion: 'FL',
        postalCode: '33478',
        addressCountry: 'US',
      },
    },
    author: [
      { '@type': 'Person', name: 'John Oliver', jobTitle: 'REALTOR®', url: `${SITE_URL}/team` },
      { '@type': 'Person', name: 'Christine Dekant', jobTitle: 'REALTOR®', url: `${SITE_URL}/team` },
    ],
    publisher: { '@type': 'RealEstateAgent', name: 'DO Homes Group', url: SITE_URL },
  }

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(breadcrumbSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(pageSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(faqSchema)} />

      <DeferredContactCta untilPast="jcc-jump-links" />

      {/* Hero: county aerial of the community itself. A band above the headline until lg, then full bleed. */}
      <section id="jcc-hero" className="relative isolate overflow-hidden bg-navy-950">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={HERO.src}
          srcSet={`${HERO.small} 1000w, ${HERO.src} ${HERO.width}w`}
          sizes="100vw"
          alt={HERO.alt}
          width={HERO.width}
          height={HERO.height}
          fetchPriority="high"
          className="block h-56 w-full object-cover object-[68%_30%] sm:h-80 lg:absolute lg:inset-0 lg:-z-20 lg:h-full lg:object-[center_28%]"
        />
        <div className="absolute inset-0 -z-10 hidden bg-[linear-gradient(90deg,rgba(11,25,41,0.96)_0%,rgba(11,25,41,0.9)_36%,rgba(11,25,41,0.45)_56%,rgba(11,25,41,0)_74%),linear-gradient(0deg,rgba(11,25,41,0.9)_0%,rgba(11,25,41,0.7)_18%,rgba(11,25,41,0)_34%)] lg:block" aria-hidden="true" />
        <div className={`${wrap} w-full px-6 pb-6 pt-8 sm:px-8 lg:pt-16`}>
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-white/85">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/communities" className="hover:text-white">Communities</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/communities/jupiter" className="hover:text-white">Jupiter</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">{NAME}</li>
            </ol>
          </nav>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-report-gold-light">Guard-gated golf community · Jupiter, Florida</p>
            <h1 className="mt-3 max-w-[40rem] font-serif text-4xl font-semibold leading-[1.1] text-white sm:text-5xl">
              Jupiter Country Club Homes for Sale &amp; Real Estate Guide
            </h1>
            <p className="mt-5 max-w-3xl text-lg lg:max-w-[32rem] leading-8 text-white/90">
              Toll Brothers carriage homes, villas and single-family residences around a golf course first designed by
              Greg Norman and now being reimagined, with resort-style pools, racquets, fitness and dining behind a
              guard gate. Membership comes with ownership, with golf and social levels to choose from.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <a href="#listings" className={btnPrimary}>View Jupiter Country Club Homes for Sale</a>
              <InquiryLink type="membership-fees" className={btnGhostDark}>{INFO_LABEL}</InquiryLink>
            </div>
          </div>
          <nav id="jcc-jump-links" aria-label="On this page" className="mt-10 border-t border-white/15 pt-5">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
              {JUMP.map(([href, label]) => (
                <li key={href}>
                  <ExtLink href={href} className="underline-offset-4 hover:text-white hover:underline">{label}</ExtLink>
                </li>
              ))}
            </ul>
          </nav>
          <p className="mt-6 text-xs text-white/75 lg:text-right">{HERO.caption}</p>
        </div>
      </section>

      {/* Listings */}
      <section id="listings" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="jcc-listings">
        <div className={wrap}>
          <p className={eyebrow}>Live MLS feed · Active listings · This community only</p>
          <h2 id="jcc-listings" className={h2}>Jupiter Country Club homes for sale</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            Active listings on the community’s recorded plats, at every price. Up to six show here; the full search
            has all of them. Sonoma Isles, across Indiantown Road, and other Jupiter neighborhoods are left out.
          </p>
          <ExtLink href={allUrl} {...ext} className={`mt-3 inline-block text-sm ${textLink}`}>
            Open all Jupiter Country Club listings in the full search →
          </ExtLink>
          <div className="mt-6">
            <YlopoInit city={NAME} />
            <JupiterCountryClubListings>
              <div className="YLOPO_resultsWidget overflow-hidden rounded-2xl" data-search={JSON.stringify(scopeSearch(JCC_SCOPE))} />
            </JupiterCountryClubListings>
          </div>

          <h3 className={`mt-12 ${h3}`}>Search by home type or price</h3>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[...HOME_TYPE_SEARCHES, ...PRICE_BANDS].map((b) => (
              <li key={b.label}>
                <ExtLink href={jccSearchUrl(b.filter)} {...ext} className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-card transition hover:border-report-gold-dark">
                  <span className="font-serif text-lg font-semibold text-slate-900">{b.label}</span>
                  <span className="mt-3 text-sm font-semibold text-gold-600">Search →</span>
                </ExtLink>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-7 text-slate-600">
            <InquiryLink type="listing-alerts" className={textLink}>{JCC_LEAD_CTA} →</InquiryLink>
          </p>
        </div>
      </section>

      {/* Quick facts */}
      <section className={`${section}`} aria-labelledby="jcc-facts">
        <div className={wrap}>
          <p className={eyebrow}>Quick facts · Checked {REVIEWED.facts}</p>
          <h2 id="jcc-facts" className={h2}>Jupiter Country Club at a glance</h2>
          <div className="mt-6">
            <ClubQuickFacts caption="Jupiter Country Club quick facts and where each comes from" facts={QUICK_FACTS} />
          </div>
        </div>
      </section>

      {/* Overview */}
      <section id="overview" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="jcc-overview">
        <div className={wrap}>
          <p className={eyebrow}>Overview</p>
          <h2 id="jcc-overview" className={h2}>Inside Jupiter Country Club</h2>
          <div className="mt-4 max-w-3xl space-y-4 leading-8 text-slate-600">
            {OVERVIEW.map((p) => <p key={p}>{p}</p>)}
          </div>

          <h3 className={`mt-10 ${h3}`}>How the community developed</h3>
          <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {TIMELINE.map((t) => (
              <li key={t.when} className={card}>
                <p className="font-serif text-xl font-semibold text-report-gold-text">{t.when}</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">{t.what}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div>
              <h3 className={h3}>Company-run club or equity club?</h3>
              {bullets(OWNERSHIP_MODEL)}
            </div>
            <div>
              <h3 className={h3}>Year-round or seasonal</h3>
              <dl className="mt-4 space-y-4">
                {SEASONAL.map((s) => (
                  <div key={s.who} className={card}>
                    <dt className="font-semibold text-slate-900">{s.who}</dt>
                    <dd className="mt-2 text-sm leading-7 text-slate-600">{s.check}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Map and streets */}
      <section id="map" className={`scroll-mt-24 ${section}`} aria-labelledby="jcc-map">
        <div className={wrap}>
          <p className={eyebrow}>Community map and street guide</p>
          <h2 id="jcc-map" className={h2}>Jupiter Country Club community map</h2>
          <p className={lead}>
            The gate, both clubhouse buildings, golf practice ground, pools, courts, lakes and every residential
            street, drawn from county records. Numbered markers match the amenity cards further down.
          </p>
          <figure className="mt-8">
            <MapViewer
              src={MAP.src}
              width={MAP.width}
              height={MAP.height}
              alt="Map of Jupiter Country Club showing the Cortona Boulevard gatehouse, the Grand Clubhouse and golf practice ground north of Indiantown Road, the Sports Club, pools, tennis and pickleball courts, condominiums on Tresana Boulevard, the single-family streets, golf land, lakes and the canal"
            />
            <figcaption className="mt-3 text-xs leading-6 text-slate-500">
              Our own map, drawn from Palm Beach County parcel, water and road data ({REVIEWED.records}); facilities
              located on the county’s 2026 aerial. Not a survey or an official club map. The course routing is being
              changed, so holes are not numbered.
            </figcaption>
            <p className="sr-only">{MAP_DESCRIPTION}</p>
          </figure>

          <h3 className={`mt-12 ${h3}`}>Street guide</h3>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">
            Homes, county living area in square feet and year built, by street. Streets are listed by number of homes.
          </p>
          <ScrollTable label="Jupiter Country Club streets, home types, sizes and years built" className="mt-5">
            <table className="w-full min-w-[56rem]">
              <caption className="sr-only">Streets in Jupiter Country Club with home type, number of homes, living area range and median, years built and setting</caption>
              <thead className="bg-slate-100">
                <tr>
                  {['Street', 'Type', 'Homes', 'Living area (sq ft)', 'Median', 'Built', 'Where it sits'].map((c) => (
                    <th key={c} scope="col" className={th}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {STREETS.map((s) => (
                  <tr key={s.name}>
                    <th scope="row" className={`${td} whitespace-nowrap text-left font-semibold text-slate-900`}>{s.name}</th>
                    <td className={td}>{s.typeLabel}</td>
                    <td className={td}>{s.parcels}</td>
                    <td className={`${td} whitespace-nowrap`}>{s.sizes}</td>
                    <td className={td}>{s.median}</td>
                    <td className={`${td} whitespace-nowrap`}>{s.years}</td>
                    <td className={`${td} min-w-[16rem]`}>{s.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
          <p className="mt-3 text-xs leading-6 text-slate-500">
            Living area is the Property Appraiser’s figure and is missing for a few condominium units. A street name
            does not tell you a lot’s view; check the address.
          </p>
        </div>
      </section>

      {/* Home types */}
      <section id="homes" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="jcc-homes">
        <div className={wrap}>
          <p className={eyebrow}>Toll Brothers residences</p>
          <h2 id="jcc-homes" className={h2}>Jupiter Country Club carriage homes, golf villas and single-family homes</h2>
          <ul className="mt-8 grid gap-6 lg:grid-cols-3">
            {HOME_TYPES.map((t) => (
              <li key={t.id} className={`flex flex-col ${card}`}>
                <h3 className="font-serif text-2xl font-semibold text-slate-900">{t.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-700">{t.summary}</p>
                <p className="mt-3 rounded-xl bg-slate-50 px-4 py-3 text-xs leading-5 text-slate-600">{t.status}</p>
                <dl className="mt-4 space-y-3 text-sm leading-6">
                  {t.details.map(([k, v]) => (
                    <div key={k}>
                      <dt className="font-semibold text-slate-900">{k}</dt>
                      <dd className="text-slate-600">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-auto pt-6">
                  {t.search ? (
                    <ExtLink href={jccSearchUrl({ propertyTypes: [t.search] })} {...ext} className={btnOutline}>
                      {t.search === 'condo' ? 'See carriage homes and condos' : 'See single-family homes'}
                    </ExtLink>
                  ) : (
                    <InquiryLink type="listing-alerts" className={btnOutline}>Ask for golf villa listings</InquiryLink>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-sm leading-7 text-slate-600">{COLLECTION_NAMES_NOTE}</p>
        </div>
      </section>

      {/* Golf */}
      <section id="golf" className={`scroll-mt-24 bg-navy-950 ${section}`} aria-labelledby="jcc-golf">
        <div className={wrap}>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-report-gold-light">Golf</p>
          <h2 id="jcc-golf" className="mt-3 font-serif text-3xl font-semibold text-white sm:text-4xl">
            The Jupiter Country Club golf course
          </h2>
          <p className="mt-4 max-w-3xl leading-8 text-white/90">
            An 18-hole, par-72 championship-length course that winds between the residential streets and lakes. Toll
            Brothers built and marketed it as a Greg Norman design; the club is now reimagining it. Yardage and
            ratings below are what the club listed on {REVIEWED.facts}, and may change as holes reopen.
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {GOLF_STATS.map((g) => (
              <div key={g.label} className="rounded-2xl border border-white/15 bg-white/5 p-4">
                <dt className="text-xs uppercase tracking-wider text-white/75">{g.label}</dt>
                <dd className="mt-1 font-serif text-xl font-semibold text-report-gold-light">{g.value}</dd>
              </div>
            ))}
          </dl>
          <details className="group mt-5">
            <summary className={summaryCls}>Hole-by-hole par and back-tee yardage</summary>
            <ol className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-9">
              {SCORECARD.map(([hole, par, yards]) => (
                <li key={hole} className="rounded-xl bg-white/5 p-3 text-center text-sm text-white/90">
                  <span className="block text-xs text-white/70">Hole {hole}</span>
                  Par {par}
                  <span className="block font-semibold text-white">{yards} yd</span>
                </li>
              ))}
            </ol>
          </details>

          <div id="renovation" className="mt-12 scroll-mt-24 rounded-3xl bg-white p-6 sm:p-9">
            <p className={eyebrow}>Status as of {RENOVATION.asOf}</p>
            <h3 className={`mt-2 ${h3}`}>Jupiter Country Club golf course renovation update</h3>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-700">{RENOVATION.summary}</p>
            <ol className="mt-6 space-y-4 border-l-2 border-report-gold pl-5">
              {RENOVATION.timeline.map((t) => (
                <li key={t.when}>
                  <p className="text-sm font-semibold text-slate-900">{t.when} <span className="font-normal text-slate-500">· {t.status}</span></p>
                  <p className="text-sm leading-7 text-slate-600">{t.what}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm leading-7 text-slate-700"><span className="font-semibold">Not published: </span>{RENOVATION.notPublished}</p>
            <p className="mt-2 text-sm leading-7 text-slate-700">{RENOVATION.caution}</p>
            <InquiryLink type="membership-fees" className={`mt-5 ${btnOutline}`}>Ask about golf access during the work</InquiryLink>
          </div>

          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {GOLF_PROGRAM.map((g) => (
              <li key={g.title} className="rounded-2xl border border-white/15 bg-white/5 p-5">
                <h3 className="font-serif text-lg font-semibold text-white">{g.title}</h3>
                <p className="mt-2 text-sm leading-7 text-white/85">{g.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Membership */}
      <section id="membership" className={`scroll-mt-24 ${section}`} aria-labelledby="jcc-membership">
        <div className={wrap}>
          <p className={eyebrow}>Membership</p>
          <h2 id="jcc-membership" className={h2}>Jupiter Country Club golf membership and social membership</h2>
          <p className={lead}>{MEMBERSHIP_ANSWER}</p>
          <ScrollTable label="Jupiter Country Club membership levels compared" className="mt-6">
            <table className="w-full min-w-[48rem]">
              <caption className="sr-only">Full Golf, Associate Golf and Social membership compared, from the club’s public pages</caption>
              <thead className="bg-slate-100">
                <tr>
                  {['', 'Full Golf', 'Associate Golf', 'Social'].map((c) => (
                    <th key={c || 'topic'} scope="col" className={th}>{c || <span className="sr-only">Topic</span>}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MEMBERSHIP_TABLE.map(([topic, ...cells]) => (
                  <tr key={topic}>
                    <th scope="row" className={`${td} w-56 text-left font-semibold text-slate-900`}>{topic}</th>
                    {cells.map((c, i) => <td key={i} className={td}>{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600">
            Read from the club’s membership page on {REVIEWED.facts}. Pricing, availability and policies are subject
            to change, and guest fees and restrictions may apply.
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600"><span className="font-semibold text-slate-900">Invited network: </span>{NETWORK_NOTE}</p>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div className={card}>
              <h3 className="font-serif text-xl font-semibold text-slate-900">Ask before you offer</h3>
              <dl className="mt-4 space-y-3 text-sm leading-6">
                {MEMBERSHIP_QUESTIONS.map((m) => (
                  <div key={m.topic}>
                    <dt className="font-semibold text-slate-900">{m.topic}</dt>
                    <dd className="text-slate-600">{m.q}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <aside className="rounded-3xl bg-navy-950 p-7 text-white sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">Jupiter Country Club membership fees</p>
              <p className="mt-3 font-serif text-2xl font-semibold leading-tight">Get current figures, dated and in writing</p>
              <p className="mt-4 text-sm leading-7 text-white/90">
                The club quotes initiation and dues on inquiry and can change them. Rather than repeat an old number,
                we will request the current schedule and help you read it against the association costs for the home.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <InquiryLink type="membership-fees" className={btnPrimary}>{FEE_CTA}</InquiryLink>
                <InquiryLink type="membership-check" className={btnGhostDark} />
              </div>
              <p className="mt-5 text-xs leading-6 text-white/80">We are a real estate team, not the club. The club sets its fees and decides on every membership.</p>
            </aside>
          </div>
        </div>
      </section>

      {/* Costs */}
      <section id="costs" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="jcc-costs">
        <div className={wrap}>
          <p className={eyebrow}>Ownership costs</p>
          <h2 id="jcc-costs" className={h2}>Jupiter Country Club HOA fees, club fees and everything else</h2>
          <p className={lead}>Three separate sets of bills. Ask for each, for the exact address.</p>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {COSTS.map((g) => (
              <div key={g.who} className={card}>
                <h3 className="font-semibold text-slate-900">{g.who}</h3>
                <p className="mt-2 text-xs leading-5 text-slate-500">{g.note}</p>
                <dl className="mt-4 space-y-3 text-sm leading-6">
                  {g.items.map((i) => (
                    <div key={i.name}>
                      <dt className="font-medium text-slate-900">{i.name}</dt>
                      <dd className="text-slate-600">{i.how}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm leading-7 text-slate-600">
            Check any address on <ExtLink href={URLS.fema} {...ext} className={textLink}>FEMA’s flood map ↗</ExtLink>, its taxes on the{' '}
            <ExtLink href={URLS.papa} {...ext} className={textLink}>Property Appraiser’s site ↗</ExtLink> and its schools with the
            district’s <ExtLink href={URLS.schoolFinder} {...ext} className={textLink}>Find My School tool ↗</ExtLink>.
          </p>
          <InquiryLink type="ownership-costs" className={`mt-5 ${btnOutline}`} />
        </div>
      </section>

      {/* Amenities */}
      <section id="amenities" className={`scroll-mt-24 ${section}`} aria-labelledby="jcc-amenities">
        <div className={wrap}>
          <p className={eyebrow}>Club life</p>
          <h2 id="jcc-amenities" className={h2}>Clubhouses, dining, pools, racquets and fitness</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {AMENITIES.map((a) => (
              <li key={a.id} id={a.id} className="scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
                <div className="flex items-center justify-between gap-3 bg-navy-950 px-5 py-4">
                  <h3 className="font-serif text-xl font-semibold text-white">{a.title}</h3>
                  {a.pin && (
                    <a href="#map" className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-report-gold text-sm font-bold text-navy-950" aria-label={`${a.title}: marker ${a.pin} on the map`}>
                      {a.pin}
                    </a>
                  )}
                </div>
                <div className="p-5">
                  <p className="text-sm leading-7 text-slate-600">{a.body}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-700"><span className="font-semibold">Ask: </span>{a.ask}</p>
                </div>
              </li>
            ))}
          </ul>
          <InquiryLink type="private-tour" className={`mt-8 ${btnPrimary}`}>{LABELS['private-tour']}</InquiryLink>
        </div>
      </section>

      {/* Market */}
      <section id="market" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="jcc-market">
        <div className={wrap}>
          <p className={eyebrow}>Market snapshot · {MARKET.periodLong}</p>
          <h2 id="jcc-market" className={h2}>Jupiter Country Club real estate market</h2>
          <p className={lead}>
            Community listings and sales only, not Jupiter citywide figures. Read on {MARKET.retrievedLong}.
          </p>
          <ScrollTable label="Jupiter Country Club market snapshot by home type" className="mt-6">
            <table className="w-full min-w-[40rem]">
              <caption className="sr-only">Active listings and closed sales in Jupiter Country Club, {MARKET.periodLong}</caption>
              <thead className="bg-slate-100">
                <tr>
                  {['Measure', 'All homes', 'Single-family', 'Condominium'].map((c) => <th key={c} scope="col" className={th}>{c}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MARKET_ROWS.map(([label, read]) => (
                  <tr key={label}>
                    <th scope="row" className={`${td} text-left font-semibold text-slate-900`}>{label}</th>
                    {[MARKET.all, MARKET.single, MARKET.condo].map((s, i) => <td key={i} className={td}>{read(s)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
          <p className="mt-3 max-w-3xl text-xs leading-6 text-slate-500">
            Source: calculated by DO Homes Group from MLS data in our search feed; not a published MLS statistic.
            Off-market sales are not included. These are small samples, and a different mix of homes can move a median
            sharply. Medians are left out below {MARKET.minForMedian} sales. Deemed reliable, not guaranteed.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <InquiryLink type="recent-sales" className={btnPrimary}>{LABELS['recent-sales']}</InquiryLink>
            <InquiryLink type="home-valuation" className={btnOutline}>{LABELS['home-valuation']}</InquiryLink>
          </div>

          <h3 id="sales" className={`mt-12 scroll-mt-24 ${h3}`}>Recently sold in Jupiter Country Club</h3>
          <ExtLink href={jccSoldSearchUrl()} {...ext} className={`mt-2 inline-block text-sm ${textLink}`}>
            See every community sale in the full search →
          </ExtLink>
          <div className="mt-6">
            <SoldListings
              search={jccSoldSearch(12)}
              count={6}
              community={NAME}
              fullSearchUrl={jccSoldSearchUrl()}
              scope={JCC_SCOPE}
              emptyAction={
                <div className="mt-5">
                  <InquiryLink type="recent-sales" className={btnPrimary}>{LABELS['recent-sales']}</InquiryLink>
                </div>
              }
            />
          </div>

          <div className="mt-12 max-w-3xl">
            <h3 className={h3}>Selling a Jupiter Country Club home</h3>
            {bullets(SELLER_STEPS)}
            <InquiryLink type="home-valuation" className={`mt-5 ${btnOutline}`}>{LABELS['home-valuation']}</InquiryLink>
          </div>
        </div>
      </section>

      {/* Compare */}
      <section id="compare" className={`scroll-mt-24 ${section}`} aria-labelledby="jcc-compare">
        <div className={wrap}>
          <p className={eyebrow}>Compare</p>
          <h2 id="jcc-compare" className={h2}>Jupiter Country Club and seven nearby golf communities</h2>
          <p className={lead}>{COMPARE_LEAD}</p>
          <ScrollTable label="Jupiter Country Club compared with seven golf communities" className="mt-6">
            <table className="w-full min-w-[72rem]">
              <caption className="sr-only">Location, housing, golf, membership, amenities and club ownership compared</caption>
              <thead className="bg-slate-100">
                <tr>
                  <th scope="col" className={th}>Community</th>
                  {COMPARE_COLUMNS.map((c) => <th key={c.key} scope="col" className={th}>{c.label}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {COMPARE.map((row) => (
                  <tr key={row.name} className={row.href ? undefined : 'bg-slate-50'}>
                    <th scope="row" className={`${td} w-44 text-left font-semibold text-slate-900`}>
                      {row.href ? <Link href={row.href} className={textLink}>{row.name}</Link> : row.name}
                    </th>
                    {COMPARE_COLUMNS.map((c) => <td key={c.key} className={td}>{row[c.key]}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {COMPARE.filter((r) => r.href).map((r) => (
              <li key={r.name}><Link href={r.href!} className={textLink}>{r.link} →</Link></li>
            ))}
          </ul>
          <InquiryLink type="club-options" className={`mt-6 ${btnPrimary}`}>{LABELS['club-options']}</InquiryLink>
        </div>
      </section>

      {/* Location */}
      <section id="location" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="jcc-location">
        <div className={wrap}>
          <p className={eyebrow}>Location</p>
          <h2 id="jcc-location" className={h2}>West of the Turnpike: what is nearby</h2>
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div>
              <ScrollTable label="Approximate driving distances from Jupiter Country Club">
                <table className="w-full">
                  <caption className="sr-only">Approximate driving distances and times from the Cortona Boulevard gate</caption>
                  <thead className="bg-slate-100">
                    <tr>
                      <th scope="col" className={th}>Destination</th>
                      <th scope="col" className={th}>Miles</th>
                      <th scope="col" className={th}>Minutes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {DRIVES.map((d) => (
                      <tr key={d.place}>
                        <th scope="row" className={`${td} text-left font-medium text-slate-900`}>{d.place}</th>
                        <td className={td}>{d.miles}</td>
                        <td className={td}>{d.minutes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </ScrollTable>
              <p className="mt-3 text-xs leading-6 text-slate-500">
                Approximate, from the Cortona Boulevard gate, routed on OpenStreetMap data without traffic. Drive your
                own routes at the hours you would use them.
              </p>
            </div>
            <div className="space-y-5">
              <div className={card}>
                <h3 className="font-serif text-xl font-semibold text-slate-900">What you gain compared with coastal Jupiter</h3>
                {bullets(TRADE_OFFS.gain)}
              </div>
              <div className={card}>
                <h3 className="font-serif text-xl font-semibold text-slate-900">What you give up</h3>
                {bullets(TRADE_OFFS.give)}
              </div>
              <p className="text-sm leading-7 text-slate-600">
                More on the town in our <Link href="/communities/jupiter" className={textLink}>Jupiter community guide</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <SchoolsEducation slug="jupiter-country-club" parentCitySlug="jupiter" />

      {/* FAQs */}
      <section id="faqs" className={`scroll-mt-24 ${section}`} aria-labelledby="jcc-faqs">
        <div className={wrap}>
          <p className={eyebrow}>Buyer and owner questions</p>
          <h2 id="jcc-faqs" className={h2}>Jupiter Country Club FAQs</h2>
          <div className="mt-6 grid items-start gap-3 md:grid-cols-2">
            {FAQS.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-card">
                <summary className="cursor-pointer list-none font-semibold text-slate-900 marker:hidden [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center justify-between gap-4">
                    {f.q}
                    <span aria-hidden="true" className="text-report-gold-text transition group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-7 text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* The one form */}
      <section id={INQUIRY_ID} className={`scroll-mt-24 bg-navy-950 ${section}`} aria-labelledby="jcc-inquiry">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_minmax(0,28rem)] lg:items-start`}>
          <div className="text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">Ask DO Homes Group</p>
            <h2 id="jcc-inquiry" className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl">
              Membership, sales, tours and valuations
            </h2>
            <p className="mt-4 max-w-xl leading-8 text-white/90">
              Choose what you need. For a specific home, put the address or listing link in the message. Your phone
              number is optional, and nothing on this page requires registration.
            </p>
            <p className="mt-6 text-sm text-white/85">
              Would you rather talk? Call{' '}
              <a href="tel:+15617837733" className="font-semibold text-white underline underline-offset-4">(561) 783-7733</a>.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-card sm:p-8">
            <ClubInquiry
              community={NAME}
              types={['membership-fees', 'membership-check', 'recent-sales', 'private-tour', 'listing-alerts', 'club-options', 'home-valuation', 'ownership-costs']}
              labels={LABELS}
              addressTypes={['membership-check', 'home-valuation', 'ownership-costs']}
              requiredAddressTypes={['home-valuation']}
            />
          </div>
        </div>
      </section>

      {/* Who wrote it */}
      <section className={section} aria-labelledby="jcc-authors">
        <div className={wrap}>
          <p className={eyebrow}>Who is behind this guide</p>
          <h2 id="jcc-authors" className={h2}>Researched and reviewed by DO Homes Group</h2>
          <div className="mt-5">
            <ReviewedBy community={NAME} reviewed={REVIEWED.facts} quotes={quotes} />
          </div>
        </div>
      </section>

      {/* Sources */}
      <section id="sources" className={`scroll-mt-24 border-t border-slate-200 ${section}`} aria-labelledby="jcc-sources">
        <div className={wrap}>
          <p className={eyebrow}>Research and sources</p>
          <h2 id="jcc-sources" className={h2}>Where this page’s facts come from</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            Last verified {REVIEWED.facts} against the club’s public pages, the announcements and developer material
            named below and county records. Listings and sales come from the MLS.
          </p>
          <details className="group mt-5">
            <summary className={summaryCls}>Sources and what we could not confirm</summary>
            <div className="mt-6">
              <SourceRegister groups={SOURCES} notVerified={NOT_VERIFIED} reviewed={REVIEWED.facts} recordsDate={REVIEWED.records} />
            </div>
          </details>
          <p className="mt-10 text-xs leading-6 text-slate-500">
            This page is for information only and is not legal, tax, insurance or financial advice. Club rules,
            membership terms, fees, association assessments and leasing rules change. Verify anything that matters to
            your decision with the club, the association and your own advisers before you sign. DO Homes Group is not
            affiliated with Jupiter Country Club, Invited, Toll Brothers or the associations. DO Homes Group at Premier
            Brokers International is committed to Equal Housing Opportunity.
          </p>
        </div>
      </section>
    </div>
  )
}
