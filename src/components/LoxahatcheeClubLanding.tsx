import ExtLink from '@/components/ExtLink'
import Link from 'next/link'
import YlopoInit from '@/components/YlopoInit'
import DeferredContactCta from '@/components/DeferredContactCta'
import LoxahatcheeClubListings from '@/components/LoxahatcheeClubListings'
import ClubInquiry from '@/components/clubCommunity/ClubInquiry'
import ClubMembershipCta from '@/components/clubCommunity/ClubMembershipCta'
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
  LOXCLUB_SCOPE,
  LOXCLUB_SLUG,
  PRICE_BANDS,
  loxClubSearchUrl,
  loxClubSoldSearch,
  loxClubSoldSearchUrl,
} from '@/lib/loxahatcheeClubScope'
import {
  BEFORE_OFFER,
  COMPARE,
  COSTS,
  COUNTY,
  FACILITIES,
  FAQS,
  GLANCE,
  HISTORY,
  HISTORY_LEAD,
  LOT_ORIENTATION,
  MAP_DESCRIPTION,
  MEMBERSHIP_ANSWER,
  MEMBERSHIP_QUESTIONS,
  MEMBERSHIP_SETTLED,
  NICKLAUS_QUOTE,
  PHOTOS,
  NOT_VERIFIED,
  RECOGNITION,
  REVIEWED,
  SETTING_GUIDE,
  SOURCES,
  URLS,
} from '@/lib/loxahatcheeClub'
import { SITE_URL } from '@/lib/site'
import SchoolsEducation from '@/components/SchoolsEducation'

// The Loxahatchee Club page, built from the club template
// (docs/country-club-page-playbook.md). Order follows the buyer's decision:
// what is for sale, what the club is, where a house sits, what membership and
// ownership require, what has sold, then one form. Facts live in
// lib/loxahatcheeClub, listing scope in lib/loxahatcheeClubScope, and the map
// and street counts come from scripts/build-loxahatchee-club-data.mjs.

const NAME = 'The Loxahatchee Club'
const PAGE = `${SITE_URL}/communities/${LOXCLUB_SLUG}`
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

const JUMP: [string, string][] = [
  ['#listings', 'Listings'],
  ['#history', 'History'],
  ['#map', 'Map'],
  ['#membership', 'Membership'],
  ['#costs', 'Ownership Costs'],
  ['#sales', 'Recent Sales'],
  ['#faqs', 'FAQs'],
]

const SHOWING_LABEL = 'Arrange a Private Showing'

const bullet = <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-report-gold" aria-hidden="true" />

const SETTINGS = [
  ['lake', 'On a mapped lake'],
  ['golf', 'Against the golf parcel'],
  ['both', 'Both'],
  ['neither', 'Neither'],
] as const

export default function LoxahatcheeClubLanding() {
  const allUrl = loxClubSearchUrl()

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
    name: 'The Loxahatchee Club Homes for Sale, Jupiter: listings, map, membership and costs',
    dateModified: REVIEWED.factsIso,
    about: {
      '@type': 'Place',
      name: NAME,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '1350 Echo Drive',
        addressLocality: 'Jupiter',
        addressRegion: 'FL',
        postalCode: '33458',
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

      <DeferredContactCta untilPast="lc-jump-links" />

      {/* Hero. A stock photo, captioned as one: the club does not allow photos on its tour. */}
      <section id="lc-hero" className="relative isolate overflow-hidden bg-navy-950">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={PHOTOS.hero.src}
          alt={PHOTOS.hero.alt}
          width={PHOTOS.hero.width}
          height={PHOTOS.hero.height}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_55%]"
        />
        {/* Phones get an even tint (the text runs full width); wider screens fade to the photo on the right. */}
        <div className="absolute inset-0 -z-10 bg-navy-950/80 sm:hidden" aria-hidden="true" />
        <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-navy-950 via-navy-950/80 to-navy-950/25 sm:block" aria-hidden="true" />
        <div className={`${wrap} w-full px-6 pb-12 pt-12 sm:px-8 sm:pt-16`}>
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
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-report-gold-light">
            Private golf community
          </p>
          <h1 className="mt-3 max-w-4xl font-serif text-4xl font-semibold leading-[1.08] text-white sm:text-6xl">
            The Loxahatchee Club Homes for Sale
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/90">
            The Loxahatchee Club is a gated golf community in Jupiter, Florida: 285 homes on 340 acres around a
            Signature Jack Nicklaus course, as the club describes it. The course dates to the mid-1980s and
            hosted a USGA championship in 1992. Start with what is for sale, then settle where the house sits
            and what membership will require.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <a href="#listings" className={btnPrimary}>See Club Homes for Sale</a>
            <InquiryLink type="membership-fees" className={btnGhostDark} />
          </div>
          <nav id="lc-jump-links" aria-label="On this page" className="mt-10 border-t border-white/15 pt-5">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
              {JUMP.map(([href, label]) => (
                <li key={href}>
                  <ExtLink href={href} className="underline-offset-4 hover:text-white hover:underline">{label}</ExtLink>
                </li>
              ))}
            </ul>
          </nav>
          <p className="mt-6 text-xs leading-5 text-white/85">
            {PHOTOS.hero.caption}{' '}
            <ExtLink href={PHOTOS.hero.creditUrl} {...ext} className="underline underline-offset-4 hover:text-white">{PHOTOS.hero.credit}</ExtLink>
          </p>
        </div>
      </section>

      {/* Listings */}
      <section id="listings" className={`scroll-mt-24 ${section}`} aria-labelledby="lc-listings">
        <div className={wrap}>
          <p className={eyebrow}>Live MLS feed · Active listings · Club homes only</p>
          <h2 id="lc-listings" className={h2}>Homes for sale in The Loxahatchee Club</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            Active listings on the club’s recorded plats, at every price. Up to six show here; the full search
            has all of them. Stonebriar, Egret Cove, the other Maplewood neighborhoods and the town of
            Loxahatchee are left out.
          </p>
          <ExtLink href={allUrl} {...ext} className={`mt-3 inline-block text-sm ${textLink}`}>
            Open all club listings in the full search →
          </ExtLink>
          <div className="mt-6">
            <YlopoInit city={NAME} />
            <LoxahatcheeClubListings>
              <div
                className="YLOPO_resultsWidget overflow-hidden rounded-2xl"
                data-search={JSON.stringify(scopeSearch(LOXCLUB_SCOPE))}
              />
            </LoxahatcheeClubListings>
          </div>

          <h3 className={`mt-12 ${h3}`}>Search club homes by price</h3>
          <ul className="mt-5 grid gap-4 sm:grid-cols-3">
            {PRICE_BANDS.map((b) => (
              <li key={b.label}>
                <ExtLink
                  href={loxClubSearchUrl(b.filter)}
                  {...ext}
                  className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-card transition hover:border-report-gold-dark"
                >
                  <span className="font-serif text-lg font-semibold text-slate-900">{b.label}</span>
                  <span className="mt-3 text-sm font-semibold text-gold-600">Search club homes →</span>
                </ExtLink>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-7 text-slate-600">
            The feed cannot tell a lake lot from a fairway lot.{' '}
            <InquiryLink type="private-showing" className={textLink}>Tell us the setting you want and we will check by address →</InquiryLink>
          </p>
        </div>
      </section>

      {/* History */}
      <section id="history" className={`scroll-mt-24 bg-navy-950 ${section}`} aria-labelledby="lc-history">
        <div className={wrap}>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-report-gold-light">Since the 1980s</p>
          <h2 id="lc-history" className="mt-3 font-serif text-3xl font-semibold text-white sm:text-4xl">
            The history of The Loxahatchee Club
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-white/90">{HISTORY_LEAD}</p>
          <figure className="mt-8 max-w-3xl border-l-2 border-report-gold pl-5">
            <blockquote className="font-serif text-2xl leading-9 text-white">“{NICKLAUS_QUOTE}”</blockquote>
            <figcaption className="mt-2 text-sm text-white/75">
              Jack Nicklaus, as published by Nicklaus Design and LINKS Magazine
            </figcaption>
          </figure>
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {HISTORY.map((h) => (
              <li key={h.when} className="rounded-2xl border border-white/15 bg-white/5 p-5">
                <p className="font-serif text-xl font-semibold text-report-gold-light">{h.when}</p>
                <p className="mt-2 text-sm leading-7 text-white/85">{h.what}</p>
              </li>
            ))}
          </ol>
          <h3 className="mt-10 font-serif text-xl font-semibold text-white">Recent recognition</h3>
          <ul className="mt-3 max-w-3xl space-y-3 text-sm leading-7 text-white/85">
            {RECOGNITION.map((r) => <li key={r} className="flex gap-3">{bullet}<span>{r}</span></li>)}
          </ul>
        </div>
      </section>

      {/* At a glance, golf and facilities */}
      <section id="club" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="lc-club">
        <div className={wrap}>
          <p className={eyebrow}>The club</p>
          <h2 id="lc-club" className={h2}>Golf and the places you will use</h2>
          <dl className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
            {GLANCE.map((g) => (
              <div key={g.label} className="bg-white p-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">{g.label}</dt>
                <dd className="mt-1 text-sm leading-6 text-slate-800">{g.value}</dd>
              </div>
            ))}
          </dl>

          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {FACILITIES.map((f) => (
              <li key={f.title} className={card}>
                <h3 className="font-serif text-xl font-semibold text-slate-900">{f.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{f.body}</p>
                <p className="mt-3 text-sm leading-6 text-slate-700"><span className="font-semibold">Ask: </span>{f.ask}</p>
              </li>
            ))}
          </ul>

          <p className="mt-6 max-w-3xl text-sm leading-7 text-slate-600">
            You will not find our photos of the club here. Security is tight, and photos are not allowed on the
            club tour, so plan to see it in person.
          </p>
        </div>
      </section>

      {/* Map and streets */}
      <section id="map" className={`scroll-mt-24 ${section}`} aria-labelledby="lc-map">
        <div className={wrap}>
          <p className={eyebrow}>Map and streets</p>
          <h2 id="lc-map" className={h2}>Where a house sits inside the club</h2>
          <p className={lead}>
            You come in from Toney Penna Drive. Homes sit on fingers of land between the golf course and the
            lakes, so two houses on one street can have very different back yards.
          </p>

          <figure className="mt-8">
            {/* On a phone the map keeps a readable size and scrolls sideways. */}
            <div
              role="region"
              aria-label="Map of The Loxahatchee Club. Scrolls sideways on small screens."
              // A scrollable region must be keyboard-focusable (WCAG 2.1.1).
              // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
              tabIndex={0}
              className="overflow-x-auto rounded-2xl border border-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-report-gold-dark"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/loxahatchee-club/loxahatchee-club-map.svg"
                alt="Map of The Loxahatchee Club showing the entrance from Toney Penna Drive, Echo Drive, the clubhouse, the pool and tennis courts, the golf course, the lakes and the residential streets"
                width={1000}
                height={1141}
                loading="lazy"
                decoding="async"
                className="mx-auto h-auto w-full min-w-[720px] max-w-[1000px]"
              />
            </div>
            <p className="mt-2 text-xs text-slate-500 md:hidden">Swipe the map sideways to see the east side.</p>
            <figcaption className="mt-3 text-xs leading-6 text-slate-500">
              Drawn from Palm Beach County parcel, water and road data ({REVIEWED.records}); clubhouse, pool and
              courts located with OpenStreetMap and aerial imagery. Boundaries are approximate, not a survey.
            </figcaption>
            <p className="sr-only">{MAP_DESCRIPTION}</p>
          </figure>

          <h3 className={`mt-12 ${h3}`}>How to compare streets and lots</h3>
          <ul className="mt-5 grid gap-5 md:grid-cols-2">
            {SETTING_GUIDE.map((g) => (
              <li key={g.title} className={card}>
                <h4 className="font-serif text-lg font-semibold text-slate-900">{g.title}</h4>
                <p className="mt-2 text-sm leading-7 text-slate-600">{g.look}</p>
                <p className="mt-3 text-sm leading-6 text-slate-700"><span className="font-semibold">Verify: </span>{g.verify}</p>
              </li>
            ))}
          </ul>

          <h3 className={`mt-10 ${h3}`}>Orientation and proximity to play</h3>
          <ul className="mt-4 max-w-3xl space-y-3 text-sm leading-7 text-slate-700">
            {LOT_ORIENTATION.map((o) => <li key={o} className="flex gap-3">{bullet}<span>{o}</span></li>)}
          </ul>

          <h3 className={`mt-10 ${h3}`}>The streets, by what each lot touches</h3>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">
            Counted from county parcel and water mapping, {REVIEWED.records}. Touching a lake or the golf parcel
            does not promise a view. The golf parcel also holds club buildings and practice areas.
          </p>
          <ScrollTable label="Streets in The Loxahatchee Club by lot setting" className="mt-5">
            <table className="w-full min-w-[40rem]">
              <caption className="sr-only">Houses on each street of The Loxahatchee Club, by whether the lot touches a lake, the golf parcel, both or neither</caption>
              <thead className="bg-slate-100">
                <tr>
                  <th scope="col" className={th}>Street</th>
                  <th scope="col" className={th}>Houses</th>
                  {SETTINGS.map(([key, label]) => <th key={key} scope="col" className={th}>{label}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {COUNTY.streets.map((s) => (
                  <tr key={s.name}>
                    <th scope="row" className={`${td} text-left font-semibold text-slate-900`}>{s.name}</th>
                    <td className={td}>{s.homes}</td>
                    {SETTINGS.map(([key]) => <td key={key} className={td}>{s[key].length}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
          <details className="group mt-5">
            <summary className={summaryCls}>House numbers by street and setting</summary>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {COUNTY.streets.map((s) => (
                <div key={s.name} className="rounded-2xl border border-slate-200 p-4">
                  <p className="font-semibold text-slate-900">{s.name}</p>
                  <dl className="mt-2 space-y-1 text-sm leading-6">
                    {SETTINGS.filter(([key]) => s[key].length > 0).map(([key, label]) => (
                      <div key={key}>
                        <dt className="inline font-medium text-slate-900">{label}: </dt>
                        <dd className="inline break-words text-slate-600">{s[key].join(', ')}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-2 text-xs text-slate-500">
                    Recorded as Loxahatchee Club at Maplewood, plat{s.plats.length > 1 ? 's' : ''} {s.plats.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </details>
        </div>
      </section>

      {/* Membership */}
      <section id="membership" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="lc-membership">
        <div className={wrap}>
          <p className={eyebrow}>Membership</p>
          <h2 id="lc-membership" className={h2}>Buying a home and joining the club</h2>
          <p className={lead}>{MEMBERSHIP_ANSWER}</p>

          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div className={card}>
              <h3 className="font-serif text-xl font-semibold text-slate-900">What we can tell you now</h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
                {MEMBERSHIP_SETTLED.map((s) => <li key={s} className="flex gap-3">{bullet}<span>{s}</span></li>)}
              </ul>
              <InquiryLink type="membership-fees" className={`mt-6 ${btnOutline}`} />
            </div>
            <div className={card}>
              <h3 className="font-serif text-xl font-semibold text-slate-900">Ask the membership office before you offer</h3>
              <dl className="mt-4 space-y-3 text-sm leading-6">
                {MEMBERSHIP_QUESTIONS.map((m) => (
                  <div key={m.topic}>
                    <dt className="font-semibold text-slate-900">{m.topic}</dt>
                    <dd className="text-slate-600">{m.q}</dd>
                  </div>
                ))}
              </dl>
              <InquiryLink type="membership-check" className={`mt-6 ${btnPrimary}`} />
            </div>
          </div>

          <div className="mt-10">
            <ClubMembershipCta community={NAME} slug={LOXCLUB_SLUG} secondary="membership-check" />
          </div>
        </div>
      </section>

      {/* Costs */}
      <section id="costs" className={`scroll-mt-24 ${section}`} aria-labelledby="lc-costs">
        <div className={wrap}>
          <p className={eyebrow}>Ownership costs</p>
          <h2 id="lc-costs" className={h2}>What is due at purchase, and what recurs</h2>
          <p className={lead}>
            We print no amounts here: we have no current, dated source for them, and several depend on the house
            or the membership type. Get each line for the address you are weighing.
          </p>
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {COSTS.map((g) => (
              <div key={g.when} className={card}>
                <h3 className="font-semibold text-slate-900">{g.when}</h3>
                <dl className="mt-3 space-y-3 text-sm leading-6">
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

          <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_minmax(0,22rem)] lg:items-start">
            <div>
              <h3 className={h3}>Before you make an offer</h3>
              <ol className="mt-5 space-y-4">
                {BEFORE_OFFER.map((b, i) => (
                  <li key={b} className="flex gap-4">
                    <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-navy-950 text-xs font-semibold text-white" aria-hidden="true">{i + 1}</span>
                    <p className="text-sm leading-7 text-slate-700">{b}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-sm leading-7 text-slate-600">
                Look up any address on{' '}
                <ExtLink href={URLS.fema} {...ext} className={textLink}>FEMA’s flood map ↗</ExtLink>, its taxes on the{' '}
                <ExtLink href={URLS.papa} {...ext} className={textLink}>Property Appraiser’s site ↗</ExtLink>, and its schools with
                the district’s <ExtLink href={URLS.schoolFinder} {...ext} className={textLink}>Find My School tool ↗</ExtLink>.
              </p>
            </div>
            <aside className="rounded-3xl bg-navy-950 p-7 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">For your numbers</p>
              <p className="mt-2 font-serif text-2xl font-semibold leading-tight">Current fees, and what applies to one house</p>
              <p className="mt-3 text-sm leading-7 text-white/90">
                Send the address and the membership you have in mind. We will pursue the current schedule, the
                association documents and a tax estimate.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <InquiryLink type="membership-fees" className={btnPrimary} />
                <InquiryLink type="membership-check" className={btnGhostDark} />
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Recent sales */}
      <section id="sales" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="lc-sales">
        <div className={wrap}>
          <p className={eyebrow}>Live MLS feed · Closed sales · Club homes only</p>
          <h2 id="lc-sales" className={h2}>Recently sold in The Loxahatchee Club</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            The most recent closed sales on the club’s plats, newest first, with the sold price and date. These
            are what homes have sold for, not what membership cost the buyer.
          </p>
          <ExtLink href={loxClubSoldSearchUrl()} {...ext} className={`mt-3 inline-block text-sm ${textLink}`}>
            See every club sale in the full search →
          </ExtLink>
          <div className="mt-6">
            <SoldListings
              search={loxClubSoldSearch(12)}
              count={6}
              community={NAME}
              fullSearchUrl={loxClubSoldSearchUrl()}
              scope={LOXCLUB_SCOPE}
              emptyAction={
                <div className="mt-5">
                  <InquiryLink type="private-showing" className={btnPrimary}>
                    Ask About Recent Club Sales and Showings
                  </InquiryLink>
                </div>
              }
            />
          </div>
        </div>
      </section>

      {/* Compare */}
      <section id="compare" className={`scroll-mt-24 ${section}`} aria-labelledby="lc-compare">
        <div className={wrap}>
          <p className={eyebrow}>Compare</p>
          <h2 id="lc-compare" className={h2}>The Loxahatchee Club next to three nearby choices</h2>
          <ul className="mt-6 grid gap-5 lg:grid-cols-3">
            {COMPARE.map((c) => (
              <li key={c.href} className={card}>
                <Link href={c.href} className={`font-serif text-xl ${textLink}`}>{c.name} →</Link>
                <dl className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
                  <div><dt className="inline font-semibold">Golf: </dt><dd className="inline">{c.golf}</dd></div>
                  <div><dt className="inline font-semibold">Membership: </dt><dd className="inline">{c.membership}</dd></div>
                </dl>
                <p className="mt-3 text-sm leading-6 text-slate-600">{c.differs}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SchoolsEducation slug="loxahatchee-club" parentCitySlug="jupiter" />

      {/* FAQs */}
      <section id="faqs" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="lc-faqs">
        <div className={wrap}>
          <p className={eyebrow}>Buyer questions</p>
          <h2 id="lc-faqs" className={h2}>The Loxahatchee Club FAQs</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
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
      <section id={INQUIRY_ID} className={`scroll-mt-24 bg-navy-950 ${section}`} aria-labelledby="lc-inquiry">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_minmax(0,28rem)] lg:items-start`}>
          <div className="text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">Ask DO Homes Group</p>
            <h2 id="lc-inquiry" className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl">
              Fees, membership and a showing
            </h2>
            <p className="mt-4 max-w-xl leading-8 text-white/90">
              Pick what you need. For a specific home, put the address or the listing link in the message. Your
              phone number is optional.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-white/90">
              <li>· <strong>Request Current Membership Fees:</strong> for the membership type you want</li>
              <li>· <strong>Check Membership for a Specific Home:</strong> what applies to that address</li>
              <li>· <strong>{SHOWING_LABEL}:</strong> scheduled in advance, with gate access</li>
            </ul>
            <p className="mt-6 text-sm text-white/85">
              Would you rather talk? Call{' '}
              <a href="tel:+15617837733" className="font-semibold text-white underline underline-offset-4">(561) 783-7733</a>.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-card sm:p-8">
            <ClubInquiry
              community={NAME}
              types={['membership-fees', 'membership-check', 'private-showing']}
              labels={{ 'private-showing': SHOWING_LABEL }}
            />
          </div>
        </div>
      </section>

      {/* Who wrote it */}
      <section className={section} aria-labelledby="lc-authors">
        <div className={wrap}>
          <p className={eyebrow}>Who is behind this guide</p>
          <h2 id="lc-authors" className={h2}>Researched and reviewed by DO Homes Group</h2>
          <div className="mt-5">
            <ReviewedBy community={NAME} reviewed={REVIEWED.facts} />
          </div>
        </div>
      </section>

      {/* Sources */}
      <section id="sources" className={`scroll-mt-24 border-t border-slate-200 ${section}`} aria-labelledby="lc-sources">
        <div className={wrap}>
          <p className={eyebrow}>Research and sources</p>
          <h2 id="lc-sources" className={h2}>Where this page’s facts come from</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            Checked {REVIEWED.facts} against the club’s public pages, the publications named below and county
            records. Listings and sales come live from the MLS.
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
            your decision with the club, the association and your own advisers before you sign. DO Homes Group is
            not affiliated with The Loxahatchee Club or its homeowners association. DO Homes Group at Premier
            Brokers International is committed to Equal Housing Opportunity.
          </p>
        </div>
      </section>
    </div>
  )
}
