import ExtLink from '@/components/ExtLink'
import Link from 'next/link'
import YlopoInit from '@/components/YlopoInit'
import DeferredContactCta from '@/components/DeferredContactCta'
import OldPalmListings from '@/components/OldPalmListings'
import OldPalmMarket from '@/components/OldPalmMarket'
import ClubInquiry from '@/components/clubCommunity/ClubInquiry'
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
import { scopeSearch } from '@/lib/abacoaScopes'
import {
  OLDPALM_SCOPE,
  OLDPALM_SLUG,
  PRICE_BANDS,
  oldPalmSearchUrl,
  oldPalmSoldSearch,
  oldPalmSoldSearchUrl,
} from '@/lib/oldPalmScope'
import {
  AWARD,
  CAPITAL_NOTE,
  COLLECTIONS,
  COMPARE,
  COST_BUDGET,
  COTTAGES,
  COUNT_NOTE,
  DESIGN_TEAM,
  DINING,
  DRIVES,
  DRIVE_NOTE,
  DUE_DILIGENCE,
  FAQS,
  FEE_NOTE,
  GOLF_POINTS,
  GOLF_POLICIES,
  H1,
  HISTORY,
  HISTORY_SUMMARY,
  IMPROVEMENTS,
  INTRO,
  LAYERS,
  LIFESTYLE_FEATURES,
  LIFESTYLE_SIZES,
  MAP,
  MAP_PLACES,
  MAP_SUMMARY,
  MEMBERSHIP_CTA,
  MEMBERSHIP_DATE,
  MEMBERSHIP_RULES,
  META,
  NOT_ADVERTISED,
  NOT_VERIFIED,
  PHOTOS,
  PHOTO_CREDIT,
  PHOTO_NOTE,
  POOLS_CASITAS,
  QUICK_FACTS,
  REVIEWED,
  SHORT_COURSE,
  SOURCES,
  STREETS,
  STREET_METHOD,
  STREET_NOTE,
  TEES,
  TEE_NOTE,
  URLS,
  WHY_NOT,
  WHY_OLD_PALM,
} from '@/lib/oldPalm'
import { getAgentQuotes } from '@/lib/agentQuotes'
import { SITE_URL } from '@/lib/site'
import SchoolsEducation from '@/components/SchoolsEducation'

// The Old Palm page, built from the club-community template
// (docs/country-club-page-playbook.md). Facts live in lib/oldPalm, listing
// scope and market arithmetic in lib/oldPalmScope, the map and lot counts in
// scripts/build-old-palm-map.mjs.

const NAME = 'Old Palm'
const PAGE = `${SITE_URL}/communities/old-palm`
const GUIDE = '/old-palm-golf-club-buyer-membership-guide'
const SHORT_COURSE_POST = '/blog/old-palm-golf-club-new-short-course'
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

const JUMP: [string, string][] = [
  ['#listings', 'Homes'],
  ['#map', 'Map'],
  ['#neighborhoods', 'Neighborhoods'],
  ['#golf', 'Golf'],
  ['#short-course', 'Short Course'],
  ['#lifestyle', 'Clubhouse & Lifestyle'],
  ['#membership', 'Membership'],
  ['#market', 'Market'],
  ['#compare', 'Compare'],
  ['#faqs', 'FAQs'],
]

const TYPES = ['membership-ownership', 'listing-alerts', 'closed-sales', 'street-sales', 'private-consultation', 'club-options', 'estate-valuation'] as const
const MEMBERSHIP_LABEL = MEMBERSHIP_CTA
const ALERTS_LABEL = 'Receive New Old Palm Listings'

const bullet = <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-report-gold" aria-hidden="true" />

const Bullets = ({ items, className = '' }: { items: string[]; className?: string }) => (
  <ul className={`space-y-2 text-sm leading-6 text-slate-700 ${className}`}>
    {items.map((i) => <li key={i} className="flex gap-3">{bullet}<span>{i}</span></li>)}
  </ul>
)

function Photo({ photo, caption, className = 'aspect-[3/2]' }: { photo: { src: string; alt: string; width: number; height: number }; caption: string; className?: string }) {
  return (
    <figure>
      <ExtLink href={photo.src} {...ext} aria-label={`Open full size: ${photo.alt}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" className={`w-full rounded-2xl object-cover ${className}`} />
      </ExtLink>
      <figcaption className="mt-2 text-xs leading-5 text-slate-600">{caption} {PHOTO_CREDIT}</figcaption>
    </figure>
  )
}

export default function OldPalmLanding() {
  const searchUrl = oldPalmSearchUrl()

  const ld = (o: unknown) => ({ __html: JSON.stringify(o).replace(/</g, '\\u003c') })
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      ['Home', `${SITE_URL}/`],
      ['Communities', `${SITE_URL}/communities`],
      ['Palm Beach Gardens', `${SITE_URL}/communities/palm-beach-gardens`],
      ['Old Palm Golf Club', PAGE],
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
    headline: H1,
    description: META.description,
    dateModified: REVIEWED.factsIso,
    primaryImageOfPage: `${SITE_URL}${PHOTOS.og.url}`,
    about: {
      '@type': 'Place',
      name: 'Old Palm Golf Club',
      address: { '@type': 'PostalAddress', streetAddress: '11889 Old Palm Drive', addressLocality: 'Palm Beach Gardens', addressRegion: 'FL', postalCode: '33418', addressCountry: 'US' },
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

      <DeferredContactCta untilPast="op-jump-links" />

      {/* Hero */}
      <section id="op-hero" className="bg-navy-950">
        <div className={`${wrap} grid gap-10 px-6 pb-12 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-center`}>
          <div>
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-2 text-xs text-white/85">
                <li><Link href="/" className="hover:text-white">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href="/communities" className="hover:text-white">Communities</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href="/communities/palm-beach-gardens" className="hover:text-white">Palm Beach Gardens</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-white">Old Palm Golf Club</li>
              </ol>
            </nav>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-report-gold-light">Palm Beach Gardens, Florida · Private golf community</p>
            <h1 className="mt-3 max-w-4xl font-serif text-4xl font-semibold leading-[1.08] text-white sm:text-5xl">{H1}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/90">{INTRO}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <a href="#listings" className={btnPrimary}>View Old Palm Homes for Sale</a>
              <InquiryLink type="membership-ownership" className={btnGhostDark}>Request Current Membership Information</InquiryLink>
            </div>
            <nav id="op-jump-links" aria-label="On this page" className="mt-10 border-t border-white/15 pt-5">
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
                {JUMP.map(([href, label]) => (
                  <li key={href}><ExtLink href={href} className="underline-offset-4 hover:text-white hover:underline">{label}</ExtLink></li>
                ))}
              </ul>
            </nav>
          </div>
          <figure className="mx-auto w-full max-w-sm lg:max-w-none">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={PHOTOS.hero.src} alt={PHOTOS.hero.alt} width={PHOTOS.hero.width} height={PHOTOS.hero.height} fetchPriority="high" decoding="async" className="aspect-[4/5] w-full rounded-3xl object-cover" />
            <figcaption className="mt-2 text-xs leading-5 text-white/75">{PHOTOS.hero.caption}</figcaption>
          </figure>
        </div>
      </section>

      {/* Listings */}
      <section id="listings" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="op-listings">
        <div className={wrap}>
          <p className={eyebrow}>Live MLS feed</p>
          <h2 id="op-listings" className={h2}>Old Palm homes for sale</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            Limited to the community and plat names the MLS uses for Old Palm, newest listings first, so other Palm Beach
            Gardens homes are left out.
          </p>
          <ul className="mt-5 flex flex-wrap gap-3">
            {[
              { label: 'All Old Palm homes', href: searchUrl },
              ...PRICE_BANDS.map((b) => ({ label: b.label, href: oldPalmSearchUrl(b.filter) })),
              { label: 'Recently closed', href: oldPalmSoldSearchUrl() },
            ].map((l) => (
              <li key={l.label}>
                <ExtLink href={l.href} {...ext} className="inline-flex rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-report-gold-dark">{l.label} →</ExtLink>
              </li>
            ))}
          </ul>
          <YlopoInit city={NAME} />
          <div className="mt-6">
            <OldPalmListings>
              <div className="YLOPO_resultsWidget overflow-hidden rounded-2xl" data-search={JSON.stringify(scopeSearch(OLDPALM_SCOPE))} />
            </OldPalmListings>
          </div>
          <div className="mt-10 rounded-3xl border-2 border-dashed border-report-gold-dark bg-amber-50/50 p-7 lg:flex lg:items-center lg:justify-between lg:gap-8">
            <div className="max-w-2xl">
              <h3 className="font-serif text-xl font-semibold text-slate-900">Golf, water or preserve frontage</h3>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                The MLS search cannot reliably filter Old Palm by frontage or collection. Tell us the setting you want and
                we will match it lot by lot.
              </p>
            </div>
            <InquiryLink type="listing-alerts" className={`mt-5 flex-shrink-0 lg:mt-0 ${btnPrimary}`}>{ALERTS_LABEL}</InquiryLink>
          </div>
        </div>
      </section>

      {/* Quick facts */}
      <section id="facts" className={`${section}`} aria-labelledby="op-facts">
        <div className={wrap}>
          <p className={eyebrow}>At a glance</p>
          <h2 id="op-facts" className={h2}>Old Palm Golf Club quick facts</h2>
          <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {QUICK_FACTS.map((f) => (
              <div key={f.label} className={card}>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">{f.label}</dt>
                <dd className="mt-2 text-sm font-semibold leading-6 text-slate-900">{f.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 max-w-3xl text-xs leading-6 text-slate-600">{COUNT_NOTE} Checked {REVIEWED.facts}; sources at the foot of the page.</p>
        </div>
      </section>

      {/* Map */}
      <section id="map" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="op-map">
        <div className={wrap}>
          <p className={eyebrow}>Community map</p>
          <h2 id="op-map" className={h2}>The Old Palm community map</h2>
          <p className={lead}>
            Lots, streets, lakes and golf-club land from county records, colored by residential collection. Pick a
            collection to jump to its guide.
          </p>
          <ul className="mt-5 flex flex-wrap gap-3" aria-label="Jump to a residential collection">
            {COLLECTIONS.map((c) => (
              <li key={c.key}><ExtLink href={`#${c.id}`} className={btnOutline}>{c.name} · {c.lots} lots</ExtLink></li>
            ))}
            <li><a href="#golf-cottages" className={btnOutline}>Golf cottages</a></li>
          </ul>
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-start">
            <figure>
              {/* On a phone the map keeps a readable size and scrolls sideways. */}
              <div
                role="region"
                aria-label="Map of Old Palm. Scrolls sideways on small screens."
                // A scrollable region must be keyboard-focusable (WCAG 2.1.1).
                // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
                tabIndex={0}
                className="overflow-x-auto rounded-2xl border border-slate-200 bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-report-gold-dark"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={MAP.src}
                  alt="Map of Old Palm Golf Club showing Golf, Isle, Grand and Custom Estates lots, golf cottages, golf course land, lakes, practice grounds, the clubhouse, bye hole, lifestyle center, pools, gatehouses, PGA Boulevard, Central Boulevard and Florida's Turnpike. A text summary follows."
                  width={MAP.width}
                  height={MAP.height}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full min-w-[640px]"
                />
              </div>
              <figcaption className="mt-3 text-xs leading-6 text-slate-500">
                Drawn from Palm Beach County parcel, road and water data. Approximate, not a survey; no owners or homes are
                identified. <ExtLink href={MAP.src} {...ext} className={textLink}>Open the map full screen ↗</ExtLink>
              </figcaption>
            </figure>
            <div>
              <h3 className="font-serif text-xl font-semibold text-slate-900">Numbered places</h3>
              <ol className="mt-3 space-y-1.5 text-sm leading-6 text-slate-700">
                {MAP_PLACES.map((p) => <li key={p.n}><span className="font-semibold">{p.n}.</span> {p.name}</li>)}
              </ol>
              <h3 className="mt-7 font-serif text-xl font-semibold text-slate-900">The map in words</h3>
              <Bullets items={MAP_SUMMARY} className="mt-3" />
              <p className="mt-4 text-xs leading-6 text-slate-500">{STREET_METHOD}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Neighborhoods */}
      <section id="neighborhoods" className={`scroll-mt-24 ${section}`} aria-labelledby="op-neighborhoods">
        <div className={wrap}>
          <p className={eyebrow}>Residential collections</p>
          <h2 id="op-neighborhoods" className={h2}>Golf, Isle, Grand and Custom Estates</h2>
          <p className={lead}>
            Lot counts and sizes are from county records. Home sizes are the club’s descriptions. No two homes are alike, so
            treat the checklist as part of the tour.
          </p>
          <div className="mt-10 space-y-12">
            {COLLECTIONS.map((c, i) => (
              <article key={c.key} id={c.id} className="scroll-mt-24 grid gap-7 lg:grid-cols-2 lg:items-start">
                {c.photo && <div className={i % 2 ? 'lg:order-2' : ''}><Photo photo={c.photo} caption={`${c.name} area.`} /></div>}
                <div>
                  <h3 className={h3}>{c.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-700">{c.about}</p>
                  <dl className="mt-4 space-y-2 text-sm leading-6">
                    <div><dt className="inline font-semibold text-slate-900">Lots (county): </dt><dd className="inline text-slate-600">{c.lots}, {c.countyAcres}</dd></div>
                    <div><dt className="inline font-semibold text-slate-900">Club describes: </dt><dd className="inline text-slate-600">{c.clubSays}</dd></div>
                    <div><dt className="inline font-semibold text-slate-900">Streets (our match): </dt><dd className="inline text-slate-600">{c.streets}</dd></div>
                  </dl>
                  <p className="mt-4 text-sm font-semibold text-slate-900">Check for a particular home</p>
                  <Bullets items={c.check} className="mt-2" />
                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                    <InquiryLink type="listing-alerts" className={textLink}>Ask about {c.name} homes →</InquiryLink>
                    <InquiryLink type="closed-sales" className={textLink}>Ask for its closed sales →</InquiryLink>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div id="golf-cottages" className={`mt-12 scroll-mt-24 ${card}`}>
            <h3 className="font-serif text-xl font-semibold text-slate-900">Golf cottages and guest casitas are different things</h3>
            <p className="mt-2 max-w-4xl text-sm leading-7 text-slate-600">{COTTAGES}</p>
          </div>

          <details className="group mt-10">
            <summary className={summaryCls}>Street-by-street guide</summary>
            <ScrollTable label="Old Palm streets compared" className="mt-4">
              <table className="w-full min-w-[40rem]">
                <caption className="sr-only">Old Palm residential streets: collection, lot count, lot sizes and position</caption>
                <thead className="bg-slate-100">
                  <tr>{['Street', 'Collection', 'Lots', 'Acres (median)', 'Position'].map((x) => <th key={x} scope="col" className={th}>{x}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {STREETS.map((s) => (
                    <tr key={s.street}>
                      <th scope="row" className={`${td} text-left font-semibold text-slate-900`}>{s.street}</th>
                      <td className={td}>{s.collection}</td>
                      <td className={td}>{s.lots}</td>
                      <td className={td}>{s.acres} ({s.median})</td>
                      <td className={td}>{s.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ScrollTable>
            <p className="mt-3 max-w-3xl text-xs leading-6 text-slate-600">
              {STREET_METHOD} Frontage, architecture and maintenance differ from home to home on the same street. {STREET_NOTE}
            </p>
          </details>
        </div>
      </section>

      {/* History */}
      <section id="history" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="op-history">
        <div className={wrap}>
          <p className={eyebrow}>History</p>
          <h2 id="op-history" className={h2}>From new development to member-owned club</h2>
          <p className={lead}>{HISTORY_SUMMARY}</p>
          <details className="group mt-6">
            <summary className={summaryCls}>Dated timeline</summary>
            <ol className="mt-5 max-w-3xl space-y-4 border-l-2 border-report-gold pl-5">
              {HISTORY.map((e) => (
                <li key={e.when}>
                  <p className="text-sm font-semibold text-slate-900">{e.when}</p>
                  <p className="text-sm leading-6 text-slate-600">{e.what}</p>
                </li>
              ))}
            </ol>
          </details>
        </div>
      </section>

      {/* Golf */}
      <section id="golf" className={`scroll-mt-24 ${section}`} aria-labelledby="op-golf">
        <div className={wrap}>
          <p className={eyebrow}>Golf</p>
          <h2 id="op-golf" className={h2}>Raymond Floyd golf and the 19th bye hole</h2>
          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start">
            <dl className="space-y-5">
              {GOLF_POINTS.map((p) => (
                <div key={p.name} className="border-l-2 border-report-gold pl-4">
                  <dt className="text-sm font-semibold text-slate-900">{p.name}</dt>
                  <dd className="text-sm leading-7 text-slate-600">{p.detail}</dd>
                </div>
              ))}
            </dl>
            <div className={card}>
              <h3 className="font-serif text-lg font-semibold text-slate-900">Tee yardages, par 72</h3>
              <dl className="mt-3 divide-y divide-slate-100 text-sm">
                {TEES.map((t) => (
                  <div key={t.tee} className="flex justify-between py-2"><dt className="text-slate-700">{t.tee}</dt><dd className="font-semibold text-slate-900">{t.yards}</dd></div>
                ))}
              </dl>
              <p className="mt-3 text-xs leading-5 text-slate-500">{TEE_NOTE}</p>
            </div>
          </div>
          <h3 className={`mt-10 ${h3}`}>How play works</h3>
          <ul className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {GOLF_POLICIES.map((p) => (
              <li key={p.name} className={card}>
                <p className="font-semibold text-slate-900">{p.name}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{p.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Short course */}
      <section id="short-course" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="op-short">
        <div className={`${wrap} grid gap-8 lg:grid-cols-2 lg:items-start`}>
          <div>
            <p className={eyebrow}>Update · {SHORT_COURSE.dated}</p>
            <h2 id="op-short" className={h2}>The new short course and renovated practice grounds</h2>
            <p className="mt-4 leading-8 text-slate-600">{SHORT_COURSE.lead}</p>
            <h3 className="mt-6 text-sm font-semibold text-slate-900">What the project changed</h3>
            <Bullets items={SHORT_COURSE.changed} className="mt-2" />
            <h3 className="mt-6 text-sm font-semibold text-slate-900">Before the project</h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">{SHORT_COURSE.before}</p>
            <p className="mt-4 rounded-2xl border border-report-gold bg-white p-5 text-sm leading-7 text-slate-800">{SHORT_COURSE.unknown}</p>
            <p className="mt-4 text-sm"><Link href={SHORT_COURSE_POST} className={textLink}>Read our note on the new short course →</Link></p>
          </div>
          <Photo photo={PHOTOS.golfStudio} className="aspect-[3/2]" caption="The practice grounds east of Central Boulevard. This 2026 flight may predate the finished short course." />
        </div>
      </section>

      {/* Renovation */}
      <section id="renovation" className={`scroll-mt-24 ${section}`} aria-labelledby="op-renovation">
        <div className={wrap}>
          <p className={eyebrow}>Capital improvements</p>
          <h2 id="op-renovation" className={h2}>How Old Palm rebuilt its club</h2>
          <p className={lead}>{CAPITAL_NOTE}</p>
          <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {IMPROVEMENTS.map((i) => (
              <li key={i.name} className={card}>
                <h3 className="font-serif text-lg font-semibold text-slate-900">{i.name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{i.detail}</p>
                <p className="mt-3 text-xs text-slate-500">Source: {i.who}</p>
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-600">{DESIGN_TEAM}</p>
        </div>
      </section>

      {/* Lifestyle and clubhouse */}
      <section id="lifestyle" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="op-lifestyle">
        <div className={wrap}>
          <p className={eyebrow}>Lifestyle and wellness</p>
          <h2 id="op-lifestyle" className={h2}>The lifestyle center</h2>
          <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:items-start">
            <div>
              <Bullets items={LIFESTYLE_FEATURES} />
              <p className="mt-5 text-sm leading-7 text-slate-700">{AWARD}</p>
            </div>
            <div className={card}>
              <h3 className="font-serif text-lg font-semibold text-slate-900">How big is it? Published figures differ</h3>
              <dl className="mt-3 divide-y divide-slate-100 text-sm">
                {LIFESTYLE_SIZES.map((s) => (
                  <div key={s.size + s.who} className="py-2.5"><dt className="font-semibold text-slate-900">{s.size}</dt><dd className="text-slate-600">{s.who}</dd></div>
                ))}
              </dl>
              <p className="mt-2 text-xs leading-5 text-slate-500">None of them defines what is measured, so we do not pick one.</p>
            </div>
          </div>

          <h3 id="dining" className={`mt-12 scroll-mt-24 ${h3}`}>Clubhouse and dining</h3>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DINING.map((d) => (
              <li key={d.name} className={card}>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{d.style}</p>
                <p className="mt-1 font-semibold text-slate-900">{d.name}</p>
                <p className="mt-1 text-sm leading-6 text-slate-600">{d.detail}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-sm leading-7 text-slate-700">{POOLS_CASITAS}</p>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-700">{NOT_ADVERTISED}</p>
          <div className="mt-10">
            <Photo photo={PHOTOS.clubhouse} className="mb-8 max-h-[40rem]" caption="The clubhouse and bye hole." />
            <Photo photo={PHOTOS.community} className="max-h-[40rem]" caption="Old Palm from above: course, lakes and homes." />
          </div>
          <p className="mt-3 text-xs leading-5 text-slate-500">{PHOTO_NOTE}</p>
        </div>
      </section>

      {/* Membership */}
      <section id="membership" className={`scroll-mt-24 ${section}`} aria-labelledby="op-membership">
        <div className={wrap}>
          <p className={eyebrow}>Membership and ownership</p>
          <h2 id="op-membership" className={h2}>How Old Palm membership works</h2>
          <p className={lead}>
            This summary follows the club’s offering plan and bylaws of {MEMBERSHIP_DATE}, reviewed {REVIEWED.facts}. Assume
            later amendments exist. The current plan and the property’s own documents decide what applies to you.
          </p>
          <div className="mt-8 grid items-start gap-3 md:grid-cols-2">
            {MEMBERSHIP_RULES.map((m) => (
              <div key={m.q} className={card}>
                <h3 className="font-semibold text-slate-900">{m.q}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{m.a}</p>
              </div>
            ))}
          </div>

          <h3 className={`mt-12 ${h3}`}>Six different charges, six different documents</h3>
          <dl className="mt-5 grid gap-x-8 gap-y-4 md:grid-cols-2 lg:grid-cols-3">
            {LAYERS.map((l) => (
              <div key={l.name} className="border-l-2 border-report-gold pl-4">
                <dt className="text-sm font-semibold text-slate-900">{l.name}</dt>
                <dd className="text-sm leading-6 text-slate-600">{l.what}</dd>
              </div>
            ))}
          </dl>

          <aside className="mt-10 rounded-3xl bg-navy-950 p-7 text-white sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">Current figures, on request</p>
            <h3 className="mt-2 font-serif text-2xl font-semibold leading-tight sm:text-3xl">Initiation, dues and what a property requires</h3>
            <p className="mt-4 max-w-3xl leading-8 text-white/90">{FEE_NOTE}</p>
            <InquiryLink type="membership-ownership" className={`mt-6 ${btnPrimary}`}>{MEMBERSHIP_LABEL}</InquiryLink>
          </aside>
        </div>
      </section>

      {/* Due diligence */}
      <section id="due-diligence" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="op-diligence">
        <div className={wrap}>
          <p className={eyebrow}>Buyer due diligence</p>
          <h2 id="op-diligence" className={h2}>What to verify before you buy</h2>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {DUE_DILIGENCE.map((d) => (
              <div key={d.group} className={card}>
                <h3 className="font-serif text-lg font-semibold text-slate-900">{d.group}</h3>
                <Bullets items={d.items} className="mt-3" />
              </div>
            ))}
          </div>
          <h3 className={`mt-10 ${h3}`}>Your total yearly cost of ownership</h3>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">Add each of these for the specific address before you make an offer:</p>
          <Bullets items={COST_BUDGET} className="mt-4 max-w-3xl" />
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Look up a parcel’s record on the <ExtLink href={URLS.papa} {...ext} className={textLink}>Property Appraiser’s site ↗</ExtLink>.
            This is a checklist, not legal, insurance, tax or financial advice.
          </p>
        </div>
      </section>

      {/* Market */}
      <section id="market" className={`scroll-mt-24 ${section}`} aria-labelledby="op-market">
        <div className={wrap}>
          <p className={eyebrow}>Calculated live from the MLS feed</p>
          <h2 id="op-market" className={h2}>Old Palm market figures</h2>
          <div className="mt-6"><OldPalmMarket /></div>

          <h3 id="sales" className={`mt-14 scroll-mt-24 ${h3}`}>Recently closed in Old Palm</h3>
          <ExtLink href={oldPalmSoldSearchUrl()} {...ext} className={`mt-2 inline-block text-sm ${textLink}`}>See every Old Palm sale in the full search →</ExtLink>
          <div className="mt-5">
            <SoldListings search={oldPalmSoldSearch(24)} scope={OLDPALM_SCOPE} count={6} community={NAME} fullSearchUrl={oldPalmSoldSearchUrl()} askAboutStreet />
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <InquiryLink type="closed-sales" />
            <InquiryLink type="estate-valuation" className={btnOutline} />
          </div>
        </div>
      </section>

      {/* Location */}
      <section id="location" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="op-location">
        <div className={wrap}>
          <p className={eyebrow}>Location</p>
          <h2 id="op-location" className={h2}>North of PGA Boulevard, east of the Turnpike</h2>
          <p className={lead}>
            Old Palm is in <Link href="/communities/palm-beach-gardens" className={textLink}>Palm Beach Gardens</Link>, between
            Florida’s Turnpike and Central Boulevard, with the practice grounds just across Central.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {DRIVES.map((d) => (
              <li key={d.place} className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-sm font-semibold text-slate-900">{d.place}</p>
                <p className="text-sm text-slate-600">About {d.miles} miles · about {d.minutes} minutes</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 max-w-3xl text-xs leading-6 text-slate-500">{DRIVE_NOTE}</p>
        </div>
      </section>

      {/* Compare */}
      <section id="compare" className={`scroll-mt-24 ${section}`} aria-labelledby="op-compare">
        <div className={wrap}>
          <p className={eyebrow}>Comparison</p>
          <h2 id="op-compare" className={h2}>Old Palm compared with other private golf communities</h2>
          <ScrollTable label="Old Palm and nine other private golf communities" className="mt-6">
            <table className="w-full min-w-[48rem]">
              <caption className="sr-only">Golf, short course, membership and character of ten private golf communities</caption>
              <thead className="bg-slate-100">
                <tr>{['Community', 'Golf', 'Short course', 'Membership', 'Worth knowing'].map((x) => <th key={x} scope="col" className={th}>{x}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {COMPARE.map((c) => (
                  <tr key={c.name} className={c.name === 'Old Palm' ? 'bg-amber-50/60' : ''}>
                    <th scope="row" className={`${td} text-left font-semibold text-slate-900`}>
                      {c.href ? <Link href={c.href} className={textLink}>{c.name}</Link> : c.name}
                    </th>
                    <td className={td}>{c.golf}</td>
                    <td className={td}>{c.short}</td>
                    <td className={td}>{c.membership}</td>
                    <td className={td}>{c.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
          <p className="mt-3 text-xs leading-6 text-slate-500">
            A summary as of {REVIEWED.facts}. Club programs and membership rules change; confirm each with the club.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className={card}>
              <h3 className="font-serif text-lg font-semibold text-slate-900">Where Old Palm stands out</h3>
              <Bullets items={WHY_OLD_PALM} className="mt-3" />
            </div>
            <div className={card}>
              <h3 className="font-serif text-lg font-semibold text-slate-900">When another club may suit you better</h3>
              <Bullets items={WHY_NOT} className="mt-3" />
            </div>
          </div>
          <div className="mt-6 flex flex-col sm:flex-row">
            <InquiryLink type="club-options" />
          </div>
        </div>
      </section>

      {/* Guide */}
      <section id="guide" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="op-guide">
        <div className={`${wrap} rounded-3xl bg-navy-950 p-7 text-white sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-10`}>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">Free guide</p>
            <h2 id="op-guide" className="mt-2 font-serif text-2xl font-semibold leading-tight sm:text-3xl">The Complete Old Palm Golf Club Buyer &amp; Membership Guide</h2>
            <p className="mt-3 leading-7 text-white/90">The collections compared, the map, golf and the new short course, the club rebuild, membership questions, ownership costs and the competing clubs.</p>
          </div>
          <Link href={GUIDE} className={`mt-6 flex-shrink-0 lg:mt-0 ${btnPrimary}`}>Get the Old Palm Guide</Link>
        </div>
      </section>

      <SchoolsEducation slug="old-palm" parentCitySlug="palm-beach-gardens" />

      {/* FAQs */}
      <section id="faqs" className={`scroll-mt-24 ${section}`} aria-labelledby="op-faqs">
        <div className={wrap}>
          <p className={eyebrow}>Buyer questions</p>
          <h2 id="op-faqs" className={h2}>Old Palm Golf Club FAQs</h2>
          <p className="mt-3 text-sm text-slate-600">Answers marked “depends on the property” must be confirmed for the address.</p>
          <div className="mt-6 grid items-start gap-3 md:grid-cols-2">
            {FAQS.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-card">
                <summary className="cursor-pointer list-none font-semibold text-slate-900 marker:hidden [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center justify-between gap-4">
                    {f.q}
                    <span aria-hidden="true" className="text-report-gold-text transition group-open:rotate-45">+</span>
                  </span>
                </summary>
                {f.specific && <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-report-gold-text">Depends on the property</p>}
                <p className="mt-2 text-sm leading-7 text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* The one form */}
      <section id={INQUIRY_ID} className={`scroll-mt-24 bg-navy-950 ${section}`} aria-labelledby="op-inquiry">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_minmax(0,28rem)] lg:items-start`}>
          <div className="text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">Ask DO Homes Group</p>
            <h2 id="op-inquiry" className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl">A private conversation about Old Palm</h2>
            <p className="mt-4 max-w-xl leading-8 text-white/90">
              Choose what you need and tell us the collection or address. Your phone number is optional.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-white/90">
              <li>· <strong>Membership and ownership:</strong> current terms for the property you are weighing</li>
              <li>· <strong>New listings and closed sales:</strong> by collection and setting</li>
              <li>· <strong>Consultation or club comparison:</strong> buying, selling or choosing between clubs</li>
              <li>· <strong>Estate valuation:</strong> for owners, handled in confidence</li>
            </ul>
            <p className="mt-6 text-sm text-white/85">
              Would you rather talk? Call <a href="tel:+15617837733" className="font-semibold text-white underline underline-offset-4">(561) 783-7733</a>.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-card sm:p-8">
            <ClubInquiry
              community={NAME}
              defaultType="membership-ownership"
              types={[...TYPES]}
              labels={{ 'membership-ownership': MEMBERSHIP_LABEL, 'listing-alerts': ALERTS_LABEL }}
              addressTypes={['estate-valuation', 'closed-sales', 'street-sales']}
              choices={{ label: 'Which collection? (optional)', suggestions: ['Golf Estates', 'Isle Estates', 'Grand Estates', 'Custom Estates', 'Golf cottage'] }}
            />
          </div>
        </div>
      </section>

      {/* Who wrote it */}
      <section className={section} aria-labelledby="op-authors">
        <div className={wrap}>
          <p className={eyebrow}>Who is behind this guide</p>
          <h2 id="op-authors" className={h2}>Researched and reviewed by DO Homes Group</h2>
          <div className="mt-5">
            <ReviewedBy community="Old Palm" reviewed={REVIEWED.facts} quotes={getAgentQuotes(OLDPALM_SLUG)} />
          </div>
        </div>
      </section>

      {/* Sources */}
      <section id="sources" className={`scroll-mt-24 border-t border-slate-200 ${section}`} aria-labelledby="op-sources">
        <div className={wrap}>
          <p className={eyebrow}>Research and sources</p>
          <h2 id="op-sources" className={h2}>Where this page’s facts come from</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            Club, project-firm, city, county and district material, checked {REVIEWED.facts}. Listings and sales come live
            from the MLS.
          </p>
          <details className="group mt-5">
            <summary className={summaryCls}>Dated sources and what we could not confirm</summary>
            <div className="mt-6">
              <SourceRegister groups={SOURCES} notVerified={NOT_VERIFIED} reviewed={REVIEWED.facts} recordsDate={REVIEWED.facts} />
            </div>
          </details>
          <p className="mt-10 text-xs leading-6 text-slate-500">
            This page is for information only and is not legal, tax, insurance or financial advice. Prices, availability,
            amenities, club rules, fees and assessments change. DO Homes Group is not affiliated with Old Palm Golf Club or
            its associations. DO Homes Group at Premier Brokers International is committed to Equal Housing Opportunity.
          </p>
        </div>
      </section>
    </div>
  )
}
