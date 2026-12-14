import ExtLink from '@/components/ExtLink'
import Link from 'next/link'
import { publicSourceNote } from '@/lib/publicSources'
import YlopoInit from '@/components/YlopoInit'
import DeferredContactCta from '@/components/DeferredContactCta'
import PantherNationalListings from '@/components/PantherNationalListings'
import ClubInquiry from '@/components/clubCommunity/ClubInquiry'
import InquiryLink from '@/components/clubCommunity/InquiryLink'
import ScrollTable from '@/components/clubCommunity/ScrollTable'
import ReviewedBy from '@/components/clubCommunity/ReviewedBy'
import SoldListings from '@/components/clubCommunity/SoldListings'
import CommunitySoldSection from '@/components/CommunitySoldSection'
import { PANTHER_SOLD_HOMES, PANTHER_SOLD_LAND } from '@/lib/pantherSold'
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
import mapData from '@/lib/pantherNationalData.generated.json'
import {
  HOME_PRICE_BANDS,
  PANTHER_HOMES_SCOPE,
  PANTHER_LAND_SCOPE,
  PANTHER_SLUG,
  SOLD_NOTES,
  pantherSearchUrl,
} from '@/lib/pantherNationalScope'
import {
  AMENITIES,
  CDD,
  COMPARE,
  CONFIRM_LIST,
  COSTS,
  DEVELOPER_PRICES,
  ESTATE_PLANS,
  FAQS,
  MAP,
  MAP_SUMMARY,
  MEMBERSHIP_NOTE,
  MEMBERSHIP_STEPS,
  META,
  OWNERSHIP,
  PHOTOS,
  PHOTO_CREDIT,
  REVIEWED,
  SETTINGS,
  SOURCES,
  URLS,
  WAYS,
  type Status,
} from '@/lib/pantherNational'
import { getAgentQuotes } from '@/lib/agentQuotes'
import { SITE_URL } from '@/lib/site'
import SchoolsEducation from '@/components/SchoolsEducation'

// The Panther National page, built from the club-community template
// (docs/country-club-page-playbook.md). Order follows the buyer's decision:
// what is for sale, where it sits, how to buy it, what is open, what it costs,
// what has closed, then one form. Facts live in lib/pantherNational, listing
// scopes in lib/pantherNationalScope.

const NAME = 'Panther National'
const PAGE = `${SITE_URL}/communities/panther-national`
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

const JUMP: [string, string][] = [
  ['#listings', 'Listings'],
  ['#map', 'Map'],
  ['#buying', 'Buying Options'],
  ['#amenities', 'Amenities'],
  ['#costs', 'Membership and Costs'],
  ['#sales', 'Recent Sales'],
  ['#faqs', 'FAQs'],
]

const INVENTORY = 'Request Current Availability'

const STATUS: Record<Status, { label: string; cls: string }> = {
  Open: { label: 'Open', cls: 'bg-emerald-50 text-emerald-800 ring-emerald-600/30' },
  Confirm: { label: 'Confirm', cls: 'bg-amber-50 text-amber-900 ring-amber-600/30' },
  Planned: { label: 'Planned', cls: 'bg-slate-100 text-slate-700 ring-slate-500/30' },
}

const bullet = <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-report-gold" aria-hidden="true" />

const sourceTag = 'inline-block rounded-full bg-navy-950 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white'

function Photo({
  photo,
  caption,
  className = 'aspect-[3/4]',
}: {
  photo: { src: string; alt: string; width: number; height: number }
  caption?: string
  className?: string
}) {
  return (
    <figure>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading="lazy"
        decoding="async"
        className={`w-full rounded-2xl object-cover ${className}`}
      />
      {caption && <figcaption className="mt-2 text-xs leading-5 text-slate-600">{caption}</figcaption>}
    </figure>
  )
}

export default function PantherNationalLanding() {
  const homesUrl = pantherSearchUrl({ propertyType: 'house' })
  const landUrl = pantherSearchUrl({ propertyType: 'land' })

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
  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': PAGE,
    url: PAGE,
    name: META.title,
    description: META.description,
    dateModified: REVIEWED.factsIso,
    primaryImageOfPage: `${SITE_URL}${PHOTOS.og.url}`,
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

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(breadcrumbSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(pageSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(faqSchema)} />

      <DeferredContactCta untilPast="pn-jump-links" />

      {/* Hero */}
      <section id="pn-hero" className="bg-navy-950">
        <div className={`${wrap} grid gap-10 px-6 pb-12 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-center`}>
          <div>
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-2 text-xs text-white/85">
                <li><Link href="/" className="hover:text-white">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href="/communities" className="hover:text-white">Communities</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href="/communities/palm-beach-gardens" className="hover:text-white">Palm Beach Gardens</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-white">{NAME}</li>
              </ol>
            </nav>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-report-gold-light">
              Palm Beach Gardens, Florida · Private golf community in Avenir
            </p>
            <h1 className="mt-3 max-w-4xl font-serif text-4xl font-semibold leading-[1.08] text-white sm:text-5xl xl:text-6xl">
              Panther National Homes &amp; Homesites for Sale
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/90">
              A gated golf community inside Avenir, built around a course by Jack Nicklaus and Justin Thomas. You can
              buy a completed resale, a developer Estate Home or a homesite to build on. The golf is open; the main
              clubhouse is scheduled for December 2027.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <a href="#listings" className={btnPrimary}>See Homes &amp; Homesites</a>
              <InquiryLink type="current-inventory" className={btnGhostDark}>{INVENTORY}</InquiryLink>
            </div>
            <nav id="pn-jump-links" aria-label="On this page" className="mt-10 border-t border-white/15 pt-5">
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
                {JUMP.map(([href, label]) => (
                  <li key={href}>
                    <ExtLink href={href} className="underline-offset-4 hover:text-white hover:underline">{label}</ExtLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <figure className="mx-auto w-full max-w-sm lg:max-w-none">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={PHOTOS.hero.src}
              alt={PHOTOS.hero.alt}
              width={PHOTOS.hero.width}
              height={PHOTOS.hero.height}
              fetchPriority="high"
              decoding="async"
              className="aspect-[4/5] w-full rounded-3xl object-cover"
            />
            <figcaption className="mt-2 text-xs leading-5 text-white/75">{PHOTO_CREDIT}</figcaption>
          </figure>
        </div>
      </section>

      {/* Listings */}
      <section id="listings" className={`scroll-mt-24 ${section}`} aria-labelledby="pn-listings">
        <div className={wrap}>
          <p className={eyebrow}>Listings by source</p>
          <h2 id="pn-listings" className={h2}>Homes for Sale in Panther National</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            The two live feeds below are MLS listings, limited to the names the MLS uses for Panther National, so other
            Avenir neighborhoods are left out. The MLS is not the developer’s full availability, and some homes listed
            are still to be built: read the remarks.
          </p>
          <YlopoInit city={NAME} />

          <div className="mt-10">
            <p className={sourceTag}>Source: live MLS feed</p>
            <h3 className={`mt-3 ${h3}`}>Homes for sale</h3>
            <ExtLink href={homesUrl} {...ext} className={`mt-2 inline-block text-sm ${textLink}`}>Open all Panther National homes in the full search →</ExtLink>
            <ul className="mt-4 flex flex-wrap gap-3">
              {HOME_PRICE_BANDS.map((b) => (
                <li key={b.label}>
                  <ExtLink href={pantherSearchUrl(b.filter)} {...ext} className="inline-flex rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-report-gold-dark">
                    {b.label} →
                  </ExtLink>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <PantherNationalListings feed="homes">
                <div className="YLOPO_resultsWidget overflow-hidden rounded-2xl" data-search={JSON.stringify(scopeSearch(PANTHER_HOMES_SCOPE))} />
              </PantherNationalListings>
            </div>
          </div>

          <div id="homesites" className="mt-14 scroll-mt-24">
            <p className={sourceTag}>Source: live MLS feed</p>
            <h3 className={`mt-3 ${h3}`}>Vacant homesites</h3>
            <ExtLink href={landUrl} {...ext} className={`mt-2 inline-block text-sm ${textLink}`}>Open all Panther National homesites in the full search →</ExtLink>
            {/* Land cards would otherwise read "Beds 0, Baths 0": keep only the price. */}
            <div className="mt-6 [&_.summary-info_.info-block:not(:first-child)]:hidden!">
              <PantherNationalListings feed="homesites">
                <div className="YLOPO_resultsWidget overflow-hidden rounded-2xl" data-search={JSON.stringify(scopeSearch(PANTHER_LAND_SCOPE))} />
              </PantherNationalListings>
            </div>
          </div>

          <div className="mt-12 rounded-3xl border-2 border-dashed border-report-gold-dark bg-amber-50/50 p-7 lg:flex lg:items-center lg:justify-between lg:gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-report-gold-text">Source: developer, not the MLS</p>
              <h3 className="mt-2 font-serif text-xl font-semibold text-slate-900">Developer Estate Homes and homesites</h3>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                The developer says it introduced a new collection in the fall of 2026 but publishes no lot-by-lot list.
                The MLS feed also cannot sort out developer inventory, homes still to be built, or the Lake, Preserve
                and Golf settings. Ask for what is available today.
              </p>
              <a href="#developer-prices" className={`mt-2 inline-block text-sm ${textLink}`}>See the developer’s starting prices →</a>
            </div>
            <InquiryLink type="current-inventory" className={`mt-5 flex-shrink-0 lg:mt-0 ${btnPrimary}`}>{INVENTORY}</InquiryLink>
          </div>
        </div>
      </section>

      {/* Map and lot guide */}
      <section id="map" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="pn-map">
        <div className={wrap}>
          <p className={eyebrow}>Map and lot guide</p>
          <h2 id="pn-map" className={h2}>Where Panther National sits inside Avenir</h2>
          <p className={lead}>
            Lots, streets and ownership come from county records. The three settings and facility positions follow the
            developer’s site plan, matched to county lot numbers. Dashed circles mark places not yet
            open.
          </p>

          <figure className="mx-auto mt-8 max-w-5xl">
            {/* On a phone the map keeps a readable size and scrolls sideways. */}
            <div
              role="region"
              aria-label="Map of Panther National. Scrolls sideways on small screens."
              // A scrollable region must be keyboard-focusable (WCAG 2.1.1).
              // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
              tabIndex={0}
              className="overflow-x-auto rounded-2xl border border-slate-200 bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-report-gold-dark"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={MAP.src}
                alt="Map of Panther National within Avenir showing Lake, Preserve and Golf Estates lots, the golf course, lakes, the preserve edge to the north, both gatehouses, the clubhouse and lifestyle club sites and the main roads. A text summary follows."
                width={MAP.width}
                height={MAP.height}
                loading="lazy"
                decoding="async"
                className="h-auto w-full min-w-[760px]"
              />
            </div>
            <p className="mt-2 text-xs text-slate-500 md:hidden">Swipe the map sideways, or read the summary below.</p>
            <ol className="mt-3 space-y-1 text-sm leading-6 text-slate-700 md:hidden" aria-label="Numbered places on the map">
              {mapData.facilities.map((f) => (
                <li key={f.n}><span className="font-semibold">{f.n}.</span> {f.name}</li>
              ))}
            </ol>
            <figcaption className="mt-3 text-xs leading-6 text-slate-500">
              Drawn from Palm Beach County parcel, road and water data, lake outlines traced from the county’s 2026
              aerial, and the developer’s site plan. Approximate, not a survey.{' '}
              <ExtLink href={MAP.src} {...ext} className={textLink}>Open the map full size ↗</ExtLink>
            </figcaption>
          </figure>

          <h3 className={`mt-10 ${h3}`}>The map in words</h3>
          <ul className="mt-4 grid max-w-5xl gap-3 text-sm leading-7 text-slate-700 md:grid-cols-2 md:gap-x-8">
            {MAP_SUMMARY.map((s) => <li key={s} className="flex gap-3">{bullet}<span>{s}</span></li>)}
          </ul>

          <h3 className={`mt-12 ${h3}`}>The three settings compared</h3>
          <ul className="mt-5 space-y-4 lg:hidden">
            {SETTINGS.map((s) => (
              <li key={s.name} className={card}>
                <p className="font-serif text-lg font-semibold text-slate-900">{s.name}</p>
                <p className="text-xs text-slate-500">{s.lots} lots colored on the developer plan · {s.streets}</p>
                <dl className="mt-3 space-y-2 text-sm leading-6">
                  {([
                    ['County lot sizes', s.countySizes],
                    ['Developer lists', s.developerSizes],
                    ['Outlook (developer)', s.outlook],
                    ['Straight line to clubhouse site', s.distance],
                  ] as const).map(([k, v]) => (
                    <div key={k}>
                      <dt className="font-semibold text-slate-900">{k}</dt>
                      <dd className="text-slate-600">{v}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
          <ScrollTable label="Lake, Preserve and Golf Estates compared" className="mt-5 hidden lg:block">
            <table className="w-full">
              <caption className="sr-only">Lake, Preserve and Golf Estates: lot sizes, outlook and distance to the clubhouse site</caption>
              <thead className="bg-slate-100">
                <tr>
                  {['Setting', 'County lot sizes', 'Developer lists', 'Outlook (developer)', 'Straight line to clubhouse site'].map((x) => (
                    <th key={x} scope="col" className={th}>{x}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {SETTINGS.map((s) => (
                  <tr key={s.name}>
                    <th scope="row" className={`${td} w-48 text-left font-semibold text-slate-900`}>
                      {s.name}
                      <span className="mt-1 block text-xs font-normal text-slate-500">{s.lots} lots · {s.streets}</span>
                    </th>
                    <td className={td}>{s.countySizes}</td>
                    <td className={td}>{s.developerSizes}</td>
                    <td className={td}>{s.outlook}</td>
                    <td className={td}>{s.distance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
          <p className="mt-4 max-w-3xl rounded-2xl border border-report-gold bg-white p-5 text-sm leading-7 text-slate-800">
            <strong>Check the specific homesite.</strong> A setting name is not a view. Stand on the lot to confirm what
            it looks at, which way the house and pool would face, what can be built around it and how you get to the
            club. The developer states that views vary by homesite and are not guaranteed.
          </p>
        </div>
      </section>

      {/* Buying options */}
      <section id="buying" className={`scroll-mt-24 ${section}`} aria-labelledby="pn-buying">
        <div className={wrap}>
          <p className={eyebrow}>Buying options</p>
          <h2 id="pn-buying" className={h2}>Three ways to buy in Panther National</h2>
          <p className={lead}>
            Compare them on what you can see today, what the price covers and what still has to be pinned down for that
            particular property.
          </p>
          <ul className="mt-8 grid gap-5 lg:grid-cols-3">
            {WAYS.map((w) => (
              <li key={w.key} className={card}>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Source: {w.source}</p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-slate-900">{w.name}</h3>
                <dl className="mt-4 space-y-3 text-sm leading-6">
                  <div><dt className="font-semibold text-slate-900">What you can tour now</dt><dd className="text-slate-600">{w.tour}</dd></div>
                  <div><dt className="font-semibold text-slate-900">What is included</dt><dd className="text-slate-600">{w.included}</dd></div>
                  <div><dt className="font-semibold text-slate-900">Timing</dt><dd className="text-slate-600">{w.timing}</dd></div>
                </dl>
                <p className="mt-4 text-sm font-semibold text-slate-900">Check for this property</p>
                <ul className="mt-2 space-y-2 text-sm leading-6 text-slate-700">
                  {w.check.map((c) => <li key={c} className="flex gap-3">{bullet}<span>{c}</span></li>)}
                </ul>
              </li>
            ))}
          </ul>

          <div id="developer-prices" className="mt-10 scroll-mt-24 rounded-3xl border-2 border-dashed border-report-gold-dark bg-amber-50/50 p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-report-gold-text">
              Developer starting prices
            </p>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-slate-900">What the developer says prices start at</h3>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-700">
              These are not MLS asking prices and not closed sales. They are subject to change and do not show that any
              particular lot or plan is available.
            </p>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {DEVELOPER_PRICES.map((p) => (
                <li key={p.what} className="rounded-2xl border border-slate-200 bg-white p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{p.kind === 'Land' ? 'Land: homesite only' : 'Home'}</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">{p.what}</p>
                  <p className="mt-2 font-serif text-2xl font-semibold text-slate-900">from {p.price}</p>
                  <p className="mt-2 text-xs leading-5 text-slate-600">{p.note}</p>
                </li>
              ))}
            </ul>
            <details className="group mt-6">
              <summary className={summaryCls}>The five Estate Home plans</summary>
              <ScrollTable label="Max Strang Estate Home plans" className="mt-4">
                <table className="w-full min-w-[36rem]">
                  <caption className="sr-only">The five Estate Home plans as the developer’s FAQ describes them</caption>
                  <thead className="bg-slate-100">
                    <tr>{['Plan', 'Layout', 'Indoor size', 'Homesites it fits'].map((x) => <th key={x} scope="col" className={th}>{x}</th>)}</tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {ESTATE_PLANS.map((p) => (
                      <tr key={p.plan}>
                        <th scope="row" className={`${td} text-left font-semibold text-slate-900`}>Estate Home {p.plan}</th>
                        <td className={td}>{p.layout}</td>
                        <td className={td}>{p.indoor}</td>
                        <td className={td}>{p.sites}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </ScrollTable>
              <p className="mt-3 text-xs leading-6 text-slate-600">
                Starting prices come from the developer’s FAQ and change, so ask us for current figures. The developer’s release gives the five plans as
                about 4,480 to 7,267 square feet of interior space. Rely on the plan set attached to your contract.
              </p>
            </details>
          </div>

          <h3 className={`mt-12 ${h3}`}>Inside a Panther National home</h3>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">
            Frames from our own video in the community. They show a furnished home as filmed, not a current listing or a
            particular developer plan.
          </p>
          <ul className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {PHOTOS.gallery.map((p) => <li key={p.src}><Photo photo={p} caption={p.caption} /></li>)}
          </ul>
          <p className="mt-3 text-xs leading-5 text-slate-500">{PHOTO_CREDIT}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <InquiryLink type="private-tour" />
            <InquiryLink type="current-inventory" className={btnOutline}>{INVENTORY}</InquiryLink>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section id="amenities" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="pn-amenities">
        <div className={wrap}>
          <p className={eyebrow}>Open and planned</p>
          <h2 id="pn-amenities" className={h2}>What is open at Panther National, and what is still coming</h2>
          <p className={lead}>
            Planned amenities are not built yet, and their timing can move. Membership terms decide what you may use.
          </p>
          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start">
            <ul className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
              {AMENITIES.map((a) => (
                <li key={a.name} className="px-5 py-4">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    {a.status !== 'Confirm' && <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${STATUS[a.status].cls}`}>{STATUS[a.status].label}</span>}
                    <p className="font-semibold text-slate-900">{a.name}</p>
                  </div>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">{a.detail}</p>
                </li>
              ))}
            </ul>
            <div className="space-y-6">
              <Photo photo={PHOTOS.golf} className="aspect-[4/3]" caption={`The golf course. ${PHOTO_CREDIT}`} />
              <div className={card}>
                <h3 className="font-serif text-lg font-semibold text-slate-900">New ownership in 2026</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{OWNERSHIP}</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Ask which amenity commitments are written into your purchase and club documents.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Membership and costs */}
      <section id="costs" className={`scroll-mt-24 ${section}`} aria-labelledby="pn-costs">
        <div className={wrap}>
          <p className={eyebrow}>Membership and costs</p>
          <h2 id="pn-costs" className={h2}>Joining the club and what ownership costs</h2>
          <p className={lead}>
            Membership is required in Panther National. Terms can change, so ask for the current ones for the home or
            homesite you are considering.
          </p>
          <ol className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {MEMBERSHIP_STEPS.map((m, i) => (
              <li key={m.step} className={card}>
                <p className="font-serif text-xl font-semibold text-slate-900">{i + 1}. {m.step}</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">{m.ask}</p>
              </li>
            ))}
          </ol>
          <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-700">{MEMBERSHIP_NOTE}</p>
          <div className="mt-4 flex flex-col sm:flex-row">
            <InquiryLink type="membership-ownership" />
          </div>

          <h3 className={`mt-12 ${h3}`}>The charges on a specific property</h3>
          <dl className="mt-5 grid gap-x-8 gap-y-4 md:grid-cols-2 lg:grid-cols-3">
            {COSTS.map((c) => (
              <div key={c.name} className="border-l-2 border-report-gold pl-4">
                <dt className="text-sm font-semibold text-slate-900">{c.name}</dt>
                <dd className="text-sm leading-6 text-slate-600">{c.how}</dd>
              </div>
            ))}
          </dl>

          <h3 className="mt-10 font-serif text-xl font-semibold text-slate-900">Avenir CDD assessments for Panther National parcels</h3>
          <p className="mt-1 text-sm text-slate-600">{CDD.year}, per unit, from the district’s final budget.</p>
          <ul className="mt-4 grid gap-4 md:grid-cols-3">
            {CDD.rows.map((r) => (
              <li key={r.parcel} className={card}>
                <p className="text-sm font-semibold text-slate-900">{r.parcel}</p>
                <p className="mt-2 font-serif text-2xl font-semibold text-slate-900">{r.total}<span className="text-sm font-normal text-slate-500"> a year</span></p>
                <p className="mt-1 text-xs leading-5 text-slate-600">Operations {r.om} + 2021 bond debt {r.debt}</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 max-w-3xl text-xs leading-6 text-slate-600">{CDD.note}</p>

          <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_minmax(0,22rem)] lg:items-start">
            <div>
              <h3 className={h3}>Confirm these for the address or lot</h3>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-7 text-slate-700">
                {CONFIRM_LIST.map((q) => <li key={q}>{q}</li>)}
              </ol>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                Look up the parcel’s owner, size and tax record on the{' '}
                <ExtLink href={URLS.papa} {...ext} className={textLink}>Property Appraiser’s site ↗</ExtLink>.
              </p>
            </div>
            <aside className="rounded-3xl bg-navy-950 p-7 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">One request</p>
              <p className="mt-2 font-serif text-2xl font-semibold leading-tight">Written answers for the property you are weighing</p>
              <p className="mt-3 text-sm leading-7 text-white/90">
                Send the address or lot. We will ask for the club schedule, association figures and the parcel’s tax bill.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <InquiryLink type="membership-ownership" />
                <InquiryLink type="private-tour" className={btnGhostDark} />
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Recently sold: shared standard. Homes and vacant homesites are separate lists and never mixed. */}
      <CommunitySoldSection
        config={PANTHER_SOLD_HOMES}
        name="Panther National"
        id="sales"
        headingId="pn-sales"
        sellHref="#worth"
        notes={SOLD_NOTES}
        scopeNote="Closings entered in the MLS on Panther National’s county-recorded streets. Developer sales made outside the MLS will not appear. Vacant homesites are a separate list below, because a lot price says nothing about what a finished home sells for."
        alsoLink={{ href: '/communities/avenir#sold', label: 'Recently sold across all of Avenir' }}
      >
        <div className="mt-12">
          <h3 className={h3}>Recently Sold Homesites in Panther National</h3>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">Vacant lots only, newest closing first. These are land sales, not home sales.</p>
          <div className="mt-5">
            <SoldListings config={PANTHER_SOLD_LAND} count={6} community={NAME} noun="homesite sales" fullSearchUrl={PANTHER_SOLD_LAND.fullSearchUrl} />
          </div>
          <ExtLink href={PANTHER_SOLD_LAND.fullSearchUrl} {...ext} className={`mt-5 inline-flex ${btnOutline}`}>View All Recently Sold Homesites →</ExtLink>
        </div>
      </CommunitySoldSection>

      {/* Seller */}
      <section id="worth" className={`scroll-mt-24 bg-navy-950 text-white ${section}`} aria-labelledby="pn-worth">
        <div className={`${wrap} lg:flex lg:items-center lg:justify-between lg:gap-10`}>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">Selling in Panther National</p>
            <h2 id="pn-worth" className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl">What Is Your Panther National Home Worth?</h2>
            <p className="mt-4 leading-8 text-white/90">
              At this price level a handful of closings set the market, and no two homes are alike: lot, view, build year and the club
              membership that may or may not transfer all move the number. A Panther National valuation reads the closings above against your
              home, and says plainly where there is no comparable.
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:flex-col">
            <InquiryLink type="home-valuation" className={btnPrimary}>Request your Panther National valuation</InquiryLink>
          </div>
        </div>
      </section>

      <SchoolsEducation slug="panther-national" parentCitySlug="palm-beach-gardens" />

      {/* FAQs and comparisons */}
      <section id="faqs" className={`scroll-mt-24 ${section}`} aria-labelledby="pn-faqs">
        <div className={wrap}>
          <p className={eyebrow}>Buyer questions</p>
          <h2 id="pn-faqs" className={h2}>Panther National FAQs</h2>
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

          <h3 className={`mt-12 ${h3}`}>Compare other golf club communities</h3>
          <ul className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {COMPARE.map((c) => (
              <li key={c.href} className={card}>
                <Link href={c.href} className={`font-serif text-xl ${textLink}`}>{c.name} →</Link>
                <dl className="mt-3 space-y-1.5 text-sm leading-6 text-slate-700">
                  <div><dt className="inline font-semibold">Golf: </dt><dd className="inline">{c.golf}</dd></div>
                  <div><dt className="inline font-semibold">Membership: </dt><dd className="inline">{c.membership}</dd></div>
                </dl>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm leading-7 text-slate-600">
            Panther National sits inside <Link href="/communities/avenir" className={textLink}>Avenir</Link>, which has its own page.
          </p>
        </div>
      </section>

      {/* The one form */}
      <section id={INQUIRY_ID} className={`scroll-mt-24 bg-navy-950 ${section}`} aria-labelledby="pn-inquiry">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_minmax(0,28rem)] lg:items-start`}>
          <div className="text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">Ask DO Homes Group</p>
            <h2 id="pn-inquiry" className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl">
              Availability, costs or a private tour
            </h2>
            <p className="mt-4 max-w-xl leading-8 text-white/90">
              Pick what you need. For a specific home or lot, put the address or listing link in the message. Your phone
              number is optional.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-white/90">
              <li>· <strong>Request Current Homes &amp; Homesites:</strong> MLS listings plus what we can confirm with the developer</li>
              <li>· <strong>Get Membership &amp; Ownership Costs:</strong> current categories, fees and terms, requested from the club and association</li>
              <li>· <strong>Arrange a Private Tour:</strong> with gate access arranged in advance</li>
            </ul>
            <p className="mt-6 text-sm text-white/85">
              Would you rather talk? Call{' '}
              <a href="tel:+15617837733" className="font-semibold text-white underline underline-offset-4">(561) 783-7733</a>.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-card sm:p-8">
            <ClubInquiry community={NAME} defaultType="current-inventory" types={['current-inventory', 'membership-ownership', 'private-tour', 'recent-sales', 'home-valuation']} />
          </div>
        </div>
      </section>

      {/* Who wrote it */}
      <section className={section} aria-labelledby="pn-authors">
        <div className={wrap}>
          <p className={eyebrow}>Who is behind this guide</p>
          <h2 id="pn-authors" className={h2}>Local guidance from DO Homes Group</h2>
          <div className="mt-5">
            <ReviewedBy community={NAME} reviewed={REVIEWED.facts} quotes={getAgentQuotes(PANTHER_SLUG)} />
          </div>
        </div>
      </section>

      {/* Sources */}
      <section id="sources" className={`scroll-mt-24 border-t border-slate-200 ${section}`} aria-labelledby="pn-sources">
        <div className={wrap}>
          <h2 id="pn-sources" className="font-serif text-2xl font-semibold text-slate-900">Sources and references</h2>
          <details className="group mt-4">
            <summary className={summaryCls}>Developer, city, county and district sources for this guide</summary>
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
            This page is for information only and is not legal, tax, insurance or financial advice. Prices,
            availability, plans, amenities, club rules, fees and assessments change. Confirm anything that matters to your
            decision with the developer, the club, the associations and your own advisers before you sign. DO Homes Group
            is not affiliated with Panther National, its developer or its club. DO Homes Group at Premier Brokers
            International is committed to Equal Housing Opportunity.
          </p>
        </div>
      </section>
    </div>
  )
}
