import ExtLink from '@/components/ExtLink'
import Image from 'next/image'
import Link from 'next/link'
import YlopoInit from '@/components/YlopoInit'
import DeferredContactCta from '@/components/DeferredContactCta'
import BearsClubListings from '@/components/BearsClubListings'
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
import { scopeSearch } from '@/lib/abacoaScopes'
import data from '@/lib/bearsClubData.generated.json'
import {
  BEARS_SCOPE,
  BEARS_SLUG,
  COTTAGE_LOCATIONS,
  GOLF_VILLA_LOCATIONS,
  PRICE_BANDS,
  SOLD_NOTES,
  bearsSearchUrl,
  bearsSoldSearch,
  bearsSoldSearchUrl,
} from '@/lib/bearsClubScope'
import {
  AMENITIES,
  AMENITIES_NOTE,
  AREA_NOTE,
  COLLECTIONS,
  COMPARE,
  DIFFERENCE,
  DUE_DILIGENCE,
  FAQS,
  GOLF_NOTES,
  GOLF_TABLE,
  LEGACY,
  MAP,
  MAP_PINS,
  MAP_SUMMARY,
  MARKET_NOTES,
  MEMBERSHIP_KNOWN,
  MEMBERSHIP_NOTE,
  MEMBERSHIP_QUESTIONS,
  META,
  NAME,
  NEARBY,
  NOT_VERIFIED,
  OWNERSHIP_VS_MEMBERSHIP,
  QUICK_FACTS,
  REVIEWED,
  SOURCES,
  STREET_CAUTION,
  STREET_NOTES,
} from '@/lib/bearsClub'
import { getAgentQuotes } from '@/lib/agentQuotes'
import { SITE_URL } from '@/lib/site'
import SchoolsEducation from '@/components/SchoolsEducation'

// The Bear's Club page, built from the club-community template
// (docs/country-club-page-playbook.md). Facts live in lib/bearsClub, listing
// scopes in lib/bearsClubScope, county and sale figures in the generated JSON
// (scripts/build-bears-club-data.mjs). There is no photograph of the club on
// this page: none that we own or are licensed to use exists yet. The hero
// portrait is John's own golf photo, captioned with the person and no venue.

const PAGE = `${SITE_URL}/communities/${BEARS_SLUG}`
const GUIDE = '/bears-club-buyer-membership-guide'
const MEMBERSHIP_CTA = 'Request Current Bear’s Club Membership & Ownership Information'
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

const JUMP: [string, string][] = [
  ['#listings', 'Residences'],
  ['#map', 'Map'],
  ['#streets', 'Streets'],
  ['#golf', 'Golf'],
  ['#membership', 'Membership'],
  ['#market', 'Market'],
  ['#compare', 'Compare Clubs'],
  ['#faqs', 'FAQs'],
]

const bullet = <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-report-gold" aria-hidden="true" />
const pill = 'inline-flex rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-report-gold-dark'

/** $15.4M, $2.15M: one or two decimals, never more precision than the sample supports. */
const millions = (n: number) => {
  const step = n < 10e6 ? 1e4 : 1e5
  return `$${(Math.round(n / step) * step) / 1e6}M`
}
const day = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

interface Group {
  count: number
  low: number
  high: number
  median?: number
  medianPerSqFt?: number
}

const cell = (g: Group) =>
  `${g.count} sold, ${millions(g.low)} to ${millions(g.high)}` +
  (g.median ? `. Median ${millions(g.median)}` : '') +
  (g.medianPerSqFt ? `; median $${g.medianPerSqFt.toLocaleString('en-US')} per living sq ft` : '')

export default function BearsClubLanding() {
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
    primaryImageOfPage: `${SITE_URL}${MAP.src}`,
    about: {
      '@type': 'Place',
      name: NAME,
      address: { '@type': 'PostalAddress', addressLocality: 'Jupiter', addressRegion: 'FL', postalCode: '33477', addressCountry: 'US' },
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

      <DeferredContactCta untilPast="bc-jump-links" />

      {/* Hero */}
      <section id="bc-hero" className="bg-navy-950">
        <div className={`${wrap} px-6 pb-12 pt-12 sm:px-8 sm:pt-16`}>
          <nav aria-label="Breadcrumb" className="mb-8">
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
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-center lg:gap-14">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-report-gold-light">Jupiter, Florida · An independent guide</p>
              <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.12] text-white sm:text-5xl">
                The Bear’s Club Jupiter — Luxury Homes for Sale &amp; Private Golf Community Guide
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-white/90">
                Founded by Jack and Barbara Nicklaus in 1999, The Bear’s Club is a small, private golf community off Donald
                Ross Road: a Nicklaus championship course in sandy, wooded ground, custom estates and a limited number of
                villas and cottages, and a culture that values discretion.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <a href="#listings" className={btnPrimary}>Explore Available Residences</a>
                <InquiryLink type="private-consultation" className={btnGhostDark}>Request a Private Consultation</InquiryLink>
              </div>
            </div>
            <figure className="mx-auto w-full max-w-xs lg:max-w-none">
              <Image
                src="/images/bears-club/john-oliver-backswing-hero.jpg"
                alt="John Oliver of DO Homes Group at the top of a golf backswing on a tee box"
                width={520}
                height={650}
                sizes="320px"
                loading="eager"
                fetchPriority="high"
                className="h-auto w-full rounded-2xl border border-white/15"
              />
              <figcaption className="mt-3 text-center text-xs text-white/85">John Oliver, DO Homes Group, mid-backswing</figcaption>
            </figure>
          </div>
          <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Founded', '1999 by Jack and Barbara Nicklaus'],
              ['Golf', '18 holes by Jack Nicklaus, plus a par-3 nine'],
              ['Club', 'Private, non-equity'],
              ['Homes', 'Custom estates, villas and cottages'],
            ].map(([k, v]) => (
              <div key={k} className="bg-navy-950 px-5 py-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-report-gold-light">{k}</dt>
                <dd className="mt-1 text-sm leading-6 text-white">{v}</dd>
              </div>
            ))}
          </dl>
          <nav id="bc-jump-links" aria-label="On this page" className="mt-8 border-t border-white/15 pt-5">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
              {JUMP.map(([href, label]) => (
                <li key={href}>
                  <ExtLink href={href} className="underline-offset-4 hover:text-white hover:underline">{label}</ExtLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* Listings */}
      <section id="listings" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="bc-listings">
        <div className={wrap}>
          <p className={eyebrow}>Live MLS feed</p>
          <h2 id="bc-listings" className={h2}>The Bear’s Club homes for sale</h2>
          <p className={lead}>
            Active MLS listings under the names agents use for The Bear’s Club, including new and pre-construction
            homes. Read the remarks to see which is which.
          </p>
          <YlopoInit city={NAME} />
          <ul className="mt-6 flex flex-wrap gap-3">
            <li><ExtLink href={bearsSearchUrl()} {...ext} className={pill}>All Bear’s Club listings →</ExtLink></li>
            <li><ExtLink href={bearsSearchUrl({ locations: GOLF_VILLA_LOCATIONS })} {...ext} className={pill}>Golf villas →</ExtLink></li>
            <li><ExtLink href={bearsSearchUrl({ locations: COTTAGE_LOCATIONS })} {...ext} className={pill}>Cottage units →</ExtLink></li>
            {PRICE_BANDS.map((b) => (
              <li key={b.label}><ExtLink href={bearsSearchUrl(b.filter)} {...ext} className={pill}>{b.label} →</ExtLink></li>
            ))}
          </ul>
          <p className="mt-3 text-xs leading-5 text-slate-600">
            The villa and cottage links use the MLS plat names; a unit filed only under the community name shows in
            “All listings”. Price links include every home type.
          </p>
          <div className="mt-8">
            <BearsClubListings>
              <div className="YLOPO_resultsWidget overflow-hidden rounded-2xl" data-search={JSON.stringify(scopeSearch(BEARS_SCOPE))} />
            </BearsClubListings>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <InquiryLink type="listing-alerts">Receive Personalized Property Alerts</InquiryLink>
            <InquiryLink type="private-showing" className={btnOutline}>Request a Private Showing</InquiryLink>
          </div>
        </div>
      </section>

      {/* The Nicklaus story and quick facts */}
      <section id="legacy" className={`scroll-mt-24 ${section}`} aria-labelledby="bc-legacy">
        <div className={wrap}>
          <p className={eyebrow}>The Nicklaus legacy</p>
          <h2 id="bc-legacy" className={h2}>A golf club first, with homes around it</h2>
          <div className="mt-5 grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <div className="space-y-4 leading-8 text-slate-700">
              {LEGACY.map((p) => <p key={p}>{p}</p>)}
            </div>
            <aside className="self-start rounded-3xl border border-report-gold bg-slate-50 p-6">
              <h3 className="font-serif text-xl font-semibold text-slate-900">How it differs</h3>
              <p className="mt-3 text-sm leading-7 text-slate-700">{DIFFERENCE}</p>
              <a href="#compare" className={`mt-3 inline-block text-sm ${textLink}`}>Compare nine golf communities →</a>
            </aside>
          </div>
          <h3 className={`mt-12 ${h3}`}>Quick facts</h3>
          <div className="mt-5">
            <ClubQuickFacts facts={QUICK_FACTS} caption="The Bear’s Club quick facts and their sources" />
          </div>
          <p className="mt-3 text-xs text-slate-500">Last verified {REVIEWED.facts}. Full source list at the foot of the page.</p>
        </div>
      </section>

      {/* Residential collections */}
      <section id="collections" className={`scroll-mt-24 ${section}`} aria-labelledby="bc-collections">
        <div className={wrap}>
          <p className={eyebrow}>Residential collections</p>
          <h2 id="bc-collections" className={h2}>Estates, golf villas, cottages and what is new</h2>
          <p className={lead}>
            Counts come from county parcel records read {REVIEWED.facts}, not from the original development plan, which
            changed several times before the town.
          </p>
          <ul className="mt-8 grid gap-5 lg:grid-cols-2">
            {COLLECTIONS.map((c) => (
              <li key={c.key} className={`${card} ${c.key === 'estates' ? 'lg:col-span-2' : ''}`}>
                <h3 className="font-serif text-xl font-semibold text-slate-900">{c.name}</h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-report-gold-text">{c.count}</p>
                <p className="mt-1 text-sm text-slate-500">{c.where}</p>
                <p className="mt-3 text-sm leading-7 text-slate-700">{c.known}</p>
                <p className="mt-3 text-sm leading-7 text-slate-600"><strong className="text-slate-900">Check: </strong>{c.check}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Map */}
      <section id="map" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="bc-map">
        <div className={wrap}>
          <p className={eyebrow}>Community map</p>
          <h2 id="bc-map" className={h2}>Where everything sits</h2>
          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start">
            <figure>
              <ExtLink href={MAP.src} {...ext} aria-label="Open the community map full screen">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={MAP.src}
                  alt="Map of The Bear’s Club showing estate lots, golf villa and cottage condominiums, the clubhouse, practice range, par-3 course, golf course parcels, water and surrounding roads. A text summary is beside it."
                  width={MAP.width}
                  height={MAP.height}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full rounded-2xl border border-slate-200 bg-white"
                />
              </ExtLink>
              <figcaption className="mt-3 text-xs leading-6 text-slate-600">
                Our own drawing from county parcel, water and road data. Approximate, not a survey, and not published by
                the club.
              </figcaption>
              <ExtLink href={MAP.src} {...ext} className={`mt-3 ${btnOutline}`}>Open the map full screen ↗</ExtLink>
            </figure>
            <div>
              <h3 className="font-serif text-xl font-semibold text-slate-900">Numbered places</h3>
              <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm leading-7 text-slate-700">
                {MAP_PINS.map((p) => <li key={p}>{p}</li>)}
              </ol>
              <h3 className="mt-6 font-serif text-xl font-semibold text-slate-900">The map in words</h3>
              <ul className="mt-3 space-y-3 text-sm leading-7 text-slate-700">
                {MAP_SUMMARY.map((s) => <li key={s} className="flex gap-3">{bullet}<span>{s}</span></li>)}
              </ul>
              <p className="mt-4 text-xs leading-6 text-slate-600">
                County records show about {data.golfAcres} acres in the parcels recorded as golf course. Preserve, lakes
                and common land are held separately.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Streets */}
      <section id="streets" className={`scroll-mt-24 ${section}`} aria-labelledby="bc-streets">
        <div className={wrap}>
          <p className={eyebrow}>Street by street</p>
          <h2 id="bc-streets" className={h2}>The four residential streets</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {data.streets.map((s) => (
              <li key={s.name} className={card}>
                <h3 className="font-serif text-xl font-semibold text-slate-900">{s.name}</h3>
                <p className="mt-1 text-sm font-semibold text-slate-700">{STREET_NOTES[s.name]?.homes}</p>
                <p className="mt-2 text-xs text-slate-600">
                  County numbers {s.from} to {s.to} ·{' '}
                  {s.condos > 0 ? `${s.condos} condominium units` : `${s.houses} houses${s.vacant ? `, ${s.vacant} vacant lots` : ''}`}
                  {s.lotAcres && ` · lots ${s.lotAcres.min.toFixed(2)} to ${s.lotAcres.max.toFixed(2)} acres`}
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-600">{STREET_NOTES[s.name]?.notes}</p>
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-700">{STREET_CAUTION}</p>
        </div>
      </section>

      {/* Golf */}
      <section id="golf" className={`scroll-mt-24 bg-navy-950 ${section}`} aria-labelledby="bc-golf">
        <div className={wrap}>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">Championship golf</p>
          <h2 id="bc-golf" className="mt-2 font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl">
            The Nicklaus course and the par-3
          </h2>
          <p className="mt-4 max-w-3xl leading-8 text-white/90">
            Native pines and palmettos, sand, wetlands and a great deal of bunkering. The club leads with golf, not
            resort programming. Where sources disagree, both figures are shown.
          </p>
          <ScrollTable label="The Bear’s Club golf facts" className="mt-8">
            {/* On a phone the source sits under the detail, so nothing scrolls sideways. */}
            <table className="w-full">
              <caption className="sr-only">Golf course facts with their sources</caption>
              <thead className="bg-slate-100">
                <tr>
                  <th scope="col" className={th}>Item</th>
                  <th scope="col" className={th}>Detail</th>
                  <th scope="col" className={`${th} hidden sm:table-cell`}>Source</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {GOLF_TABLE.map((g) => (
                  <tr key={g.row}>
                    <th scope="row" className={`${td} w-28 text-left font-semibold text-slate-900 sm:w-44`}>{g.row}</th>
                    <td className={td}>
                      {g.value}
                      <span className="mt-1 block text-xs text-slate-500 sm:hidden">Source: {g.source}</span>
                    </td>
                    <td className={`${td} hidden w-44 text-xs text-slate-600 sm:table-cell`}>{g.source}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
          <ul className="mt-6 grid gap-5 md:grid-cols-2">
            {GOLF_NOTES.map((n) => (
              <li key={n.title} className="rounded-2xl border border-white/15 p-5">
                <h3 className="font-serif text-lg font-semibold text-white">{n.title}</h3>
                <p className="mt-2 text-sm leading-7 text-white/85">{n.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Membership and ownership */}
      <section id="membership" className={`scroll-mt-24 ${section}`} aria-labelledby="bc-membership">
        <div className={wrap}>
          <p className={eyebrow}>Membership and ownership</p>
          <h2 id="bc-membership" className={h2}>Owning a home and joining the club are two different things</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {OWNERSHIP_VS_MEMBERSHIP.map((o) => (
              <li key={o.title} className={card}>
                <h3 className="font-serif text-xl font-semibold text-slate-900">{o.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{o.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 grid gap-10 lg:grid-cols-2">
            <div>
              <h3 className={h3}>What we can say today</h3>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-700">
                {MEMBERSHIP_KNOWN.map((k) => <li key={k} className="flex gap-3">{bullet}<span>{k}</span></li>)}
              </ul>
              <p className="mt-5 text-sm leading-7 text-slate-700">{MEMBERSHIP_NOTE}</p>
            </div>
            <div>
              <h3 className={h3}>Confirm with club management</h3>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-7 text-slate-700">
                {MEMBERSHIP_QUESTIONS.map((q) => <li key={q}>{q}</li>)}
              </ol>
            </div>
          </div>
          <div className="mt-10 rounded-3xl bg-navy-950 p-7 text-white sm:p-9 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-2xl">
              <p className="font-serif text-2xl font-semibold leading-tight">A confidential, no-pressure request</p>
              <p className="mt-3 text-sm leading-7 text-white/90">
                Tell us the residence or price range you are weighing. We will help you assemble the questions and the
                property documents. Membership itself is decided by the club alone.
              </p>
            </div>
            <InquiryLink type="membership-ownership" className={`mt-5 flex-shrink-0 lg:mt-0 lg:max-w-sm ${btnPrimary}`}>{MEMBERSHIP_CTA}</InquiryLink>
          </div>
        </div>
      </section>

      {/* Clubhouse and amenities */}
      <section id="clubhouse" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="bc-clubhouse">
        <div className={wrap}>
          <p className={eyebrow}>Clubhouse and amenities</p>
          <h2 id="bc-clubhouse" className={h2}>What is there, from sources we can name</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {AMENITIES.map((a) => (
              <li key={a.title} className={card}>
                <h3 className="font-serif text-lg font-semibold text-slate-900">{a.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{a.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-7 text-slate-600">{AMENITIES_NOTE}</p>
        </div>
      </section>

      {/* Market */}
      <section id="market" className={`scroll-mt-24 ${section}`} aria-labelledby="bc-market">
        <div className={wrap}>
          <p className={eyebrow}>Market, closed sales only</p>
          <h2 id="bc-market" className={h2}>What has sold in The Bear’s Club</h2>
          <p className={lead}>
            MLS closings as read {day(data.retrieved)}: {data.sales[0].homes} homes in the last {data.sales[0].months} months
            and {data.sales[1].homes} in the last {data.sales[1].months}, plus {data.sales[1].homesites} vacant homesite
            {data.sales[1].homesites === 1 ? '' : 's'} not included in the home figures. Prices are MLS sold prices.
          </p>
          <ScrollTable label="Closed home sales by residence type" className="mt-6">
            <table className="w-full min-w-[40rem]">
              <caption className="sr-only">Closed MLS home sales by residence type over 24 and 36 months</caption>
              <thead className="bg-slate-100">
                <tr>
                  <th scope="col" className={th}>Residence type</th>
                  {data.sales.map((p) => (
                    <th key={p.months} scope="col" className={th}>{p.months} months, from {day(p.from)}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {([['Estate houses', 'estate'], ['Golf villas', 'golfVilla'], ['Cottage units', 'cottage']] as const).map(([label, key]) => (
                  <tr key={key}>
                    <th scope="row" className={`${td} w-40 text-left font-semibold text-slate-900`}>{label}</th>
                    {data.sales.map((p) => <td key={p.months} className={td}>{cell(p[key] as Group)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
          <p className="mt-3 max-w-3xl text-xs leading-6 text-slate-600">
            The 36-month window includes the 24-month one. A few MLS sold prices differ from the county record; those
            cards below say so. Past sales do not predict the value of any property.
          </p>
          <dl className="mt-8 grid gap-x-8 gap-y-5 md:grid-cols-2">
            {MARKET_NOTES.map((m) => (
              <div key={m.title} className="border-l-2 border-report-gold pl-4">
                <dt className="text-sm font-semibold text-slate-900">{m.title}</dt>
                <dd className="text-sm leading-6 text-slate-600">{m.body}</dd>
              </div>
            ))}
          </dl>
          <h3 className={`mt-12 ${h3}`}>Most recent closings</h3>
          <ExtLink href={bearsSoldSearchUrl()} {...ext} className={`mt-2 inline-block text-sm ${textLink}`}>See every Bear’s Club sale in the full search →</ExtLink>
          <div className="mt-5">
            <SoldListings search={bearsSoldSearch()} count={6} community={NAME} notes={SOLD_NOTES} scope={BEARS_SCOPE} fullSearchUrl={bearsSoldSearchUrl()} />
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <InquiryLink type="closed-sales">Request Recent Closed Sales</InquiryLink>
            <InquiryLink type="estate-valuation" className={btnOutline}>Request a Confidential Estate Valuation</InquiryLink>
          </div>
        </div>
      </section>

      {/* Compare */}
      <section id="compare" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="bc-compare">
        <div className={wrap}>
          <p className={eyebrow}>Private golf communities</p>
          <h2 id="bc-compare" className={h2}>The Bear’s Club compared with eight nearby clubs</h2>
          <p className={lead}>
            None is better in general. Each suits a different buyer, and club terms change, so confirm them before you
            narrow the list.
          </p>
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {COMPARE.map((c) => (
              <li key={c.name} className={`${card} ${c.name === 'The Bear’s Club' ? 'border-report-gold' : ''}`}>
                <h3 className="font-serif text-xl font-semibold text-slate-900">
                  {c.href ? <Link href={c.href} className={textLink}>{c.name} →</Link> : c.name}
                </h3>
                <p className="text-xs text-slate-500">{c.where}</p>
                <dl className="mt-3 space-y-1.5 text-sm leading-6 text-slate-700">
                  {([['Golf', c.golf], ['Homes', c.homes], ['Membership', c.membership], ['Water and amenities', c.water]] as const).map(([k, v]) => (
                    <div key={k}><dt className="inline font-semibold">{k}: </dt><dd className="inline">{v}</dd></div>
                  ))}
                </dl>
                <p className="mt-3 border-t border-slate-100 pt-3 text-sm leading-6 text-slate-600">
                  <strong className="text-slate-900">Consider it if </strong>{c.consider}.
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col sm:flex-row">
            <InquiryLink type="club-options">Compare Jupiter Private Golf Communities</InquiryLink>
          </div>
        </div>
      </section>

      {/* Location */}
      <section id="location" className={`scroll-mt-24 ${section}`} aria-labelledby="bc-location">
        <div className={wrap}>
          <p className={eyebrow}>Location and lifestyle</p>
          <h2 id="bc-location" className={h2}>Life off Donald Ross Road</h2>
          <p className={lead}>{AREA_NOTE}</p>
          <ScrollTable label="Approximate road distances from The Bear’s Club" className="mt-6">
            <table className="w-full">
              <caption className="sr-only">Approximate road distance and time without traffic from the clubhouse area</caption>
              <thead className="bg-slate-100">
                <tr>
                  {['Destination', 'Miles', 'Minutes'].map((x) => <th key={x} scope="col" className={th}>{x}</th>)}
                  <th scope="col" className={`${th} hidden sm:table-cell`}>Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {NEARBY.map((n) => (
                  <tr key={n.place}>
                    <th scope="row" className={`${td} text-left font-semibold text-slate-900`}>{n.place}</th>
                    <td className={td}>{n.miles}</td>
                    <td className={td}>{n.minutes}</td>
                    <td className={`${td} hidden sm:table-cell`}>{n.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
          <p className="mt-3 text-xs leading-6 text-slate-600">
            Routing estimates without traffic, checked {REVIEWED.facts}. Season, bridges and construction add time.
            Interstate 95 is reached west on Donald Ross Road. See our{' '}
            <Link href="/communities/jupiter" className={textLink}>Jupiter</Link>,{' '}
            <Link href="/communities/juno-beach" className={textLink}>Juno Beach</Link>,{' '}
            <Link href="/communities/abacoa" className={textLink}>Abacoa</Link>,{' '}
            <Link href="/communities/alton" className={textLink}>Alton</Link> and{' '}
            <Link href="/communities/palm-beach-gardens" className={textLink}>Palm Beach Gardens</Link> pages.
          </p>
        </div>
      </section>

      {/* Due diligence and the guide */}
      <section id="due-diligence" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="bc-diligence">
        <div className={wrap}>
          <p className={eyebrow}>Before you sign</p>
          <h2 id="bc-diligence" className={h2}>Buyer due diligence</h2>
          <p className={lead}>
            A checklist, not advice or a guarantee. Use an attorney, inspectors, an insurance agent and a tax adviser for
            their parts.
          </p>
          <dl className="mt-8 grid gap-x-8 gap-y-4 md:grid-cols-2 lg:grid-cols-3">
            {DUE_DILIGENCE.map((d) => (
              <div key={d.item} className="border-l-2 border-report-gold pl-4">
                <dt className="text-sm font-semibold text-slate-900">{d.item}</dt>
                <dd className="text-sm leading-6 text-slate-600">{d.look}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-12 rounded-3xl border border-report-gold bg-white p-7 sm:p-9 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-2xl">
              <p className={eyebrow}>Free guide</p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-slate-900">The Bear’s Club Buyer &amp; Membership Guide</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Ownership considerations, the residence types, the membership questions to put to the club, dated market
                context and the competing communities, in one document to read at your own pace.
              </p>
            </div>
            <Link href={GUIDE} className={`mt-5 flex-shrink-0 lg:mt-0 ${btnPrimary}`}>Get the Guide</Link>
          </div>
        </div>
      </section>

      <SchoolsEducation slug="bears-club" parentCitySlug="jupiter" />

      {/* FAQs */}
      <section id="faqs" className={`scroll-mt-24 ${section}`} aria-labelledby="bc-faqs">
        <div className={wrap}>
          <p className={eyebrow}>Buyer and seller questions</p>
          <h2 id="bc-faqs" className={h2}>The Bear’s Club FAQs</h2>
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
      <section id={INQUIRY_ID} className={`scroll-mt-24 bg-navy-950 ${section}`} aria-labelledby="bc-inquiry">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_minmax(0,28rem)] lg:items-start`}>
          <div className="text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">Ask DO Homes Group</p>
            <h2 id="bc-inquiry" className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl">A private conversation</h2>
            <p className="mt-4 max-w-xl leading-8 text-white/90">
              Buying, selling or only comparing: choose a topic and tell us what matters. Your phone number is optional,
              and your request is used to answer it.
            </p>
            <p className="mt-6 text-sm text-white/85">
              Would you rather talk? Call{' '}
              <a href="tel:+15617837733" className="font-semibold text-white underline underline-offset-4">(561) 783-7733</a>.
            </p>
            <p className="mt-6 max-w-xl text-xs leading-6 text-white/75">
              DO Homes Group is an independent real estate team. We do not represent The Bear’s Club and cannot grant,
              promise or influence membership.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-card sm:p-8">
            <ClubInquiry
              community={NAME}
              defaultType="private-consultation"
              types={['private-consultation', 'membership-ownership', 'private-showing', 'listing-alerts', 'closed-sales', 'estate-valuation', 'club-options']}
              labels={{
                'membership-ownership': 'Current Membership & Ownership Information',
                'listing-alerts': 'Personalized Property Alerts',
                'club-options': 'Compare Jupiter Private Golf Communities',
              }}
              addressTypes={['estate-valuation', 'private-showing']}
            />
          </div>
        </div>
      </section>

      {/* Who wrote it */}
      <section className={section} aria-labelledby="bc-authors">
        <div className={wrap}>
          <p className={eyebrow}>Who is behind this guide</p>
          <h2 id="bc-authors" className={h2}>Researched and reviewed by DO Homes Group</h2>
          <div className="mt-5">
            <ReviewedBy community={NAME} reviewed={REVIEWED.facts} quotes={getAgentQuotes(BEARS_SLUG)} />
          </div>
        </div>
      </section>

      {/* Sources */}
      <section id="sources" className={`scroll-mt-24 border-t border-slate-200 ${section}`} aria-labelledby="bc-sources">
        <div className={wrap}>
          <p className={eyebrow}>Research and sources</p>
          <h2 id="bc-sources" className={h2}>Where this page’s facts come from</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            Club, town, county and secondary material, checked {REVIEWED.facts}. Listings and recent closings come live
            from the MLS.
          </p>
          <details className="group mt-5">
            <summary className={summaryCls}>Dated sources and what we could not confirm</summary>
            <div className="mt-6">
              <SourceRegister groups={SOURCES} notVerified={NOT_VERIFIED} reviewed={REVIEWED.facts} recordsDate={REVIEWED.facts} />
            </div>
          </details>
          <p className="mt-10 text-xs leading-6 text-slate-500">
            This page is for information only and is not legal, tax, insurance or financial advice. Prices,
            availability, plans, amenities, club rules and fees change. Verify anything that matters to your decision with
            the club, the associations, the town and your own advisers before you sign. DO Homes Group is not affiliated
            with, endorsed by or speaking for The Bear’s Club, its brokerage or its associations. DO Homes Group at
            Premier Brokers International is committed to Equal Housing Opportunity.
          </p>
        </div>
      </section>
    </div>
  )
}
