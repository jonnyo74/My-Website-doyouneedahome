import ExtLink from '@/components/ExtLink'
import Image from 'next/image'
import Link from 'next/link'
import YlopoInit from '@/components/YlopoInit'
import DeferredContactCta from '@/components/DeferredContactCta'
import EastpointeListings from '@/components/EastpointeListings'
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
import type { ClubInquiryType } from '@/lib/clubInquiry'
import {
  EASTPOINTE_SCOPE,
  EASTPOINTE_SEARCHES,
  eastpointeSearchUrl,
  eastpointeSoldSearch,
  eastpointeSoldSearchUrl,
} from '@/lib/eastpointeScope'
import {
  ADDRESS_QUESTIONS,
  AREAS,
  AT_A_GLANCE,
  HERO_PHOTO,
  CATEGORIES,
  COMPARE,
  COMPARE_PGA,
  COSTS,
  DISTANCES,
  FAQS,
  FEE_DISCLAIMER,
  GOLF_NOTES,
  GOLF_TABLE,
  HOME_TYPES,
  MAP_DESCRIPTION,
  MEMBERSHIP_SETTLED,
  NEW_VS_OLD,
  NOT_VERIFIED,
  OVERVIEW,
  POINTE_POINTS,
  QUICK_FACTS,
  RESERVE_POINTS,
  REVIEWED,
  SOURCES,
} from '@/lib/eastpointe'
import { SITE_URL } from '@/lib/site'
import SchoolsEducation from '@/components/SchoolsEducation'

// The Eastpointe buyer guide, built from the Admirals Cove and BallenIsles club
// template (docs/country-club-page-playbook.md). Facts live in lib/eastpointe,
// listing scope in lib/eastpointeScope, the map in
// scripts/build-eastpointe-data.mjs.

const NAME = 'Eastpointe'
const PAGE = `${SITE_URL}/communities/eastpointe`
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

const FEES_LABEL = 'Request Current Membership Information'
const TOUR_LABEL = 'Schedule a Private Eastpointe Tour'
const ALERTS_LABEL = 'Receive Available Eastpointe Listings'
const COMPARE_LABEL = 'Request a Personalized Club Comparison'
const REPORT_LABEL = 'Request an Eastpointe Market Report'

const FORM_TYPES: ClubInquiryType[] = ['membership-fees', 'private-tour', 'listing-alerts', 'club-options', 'market-report', 'home-costs']
const ADDRESS_TYPES: ClubInquiryType[] = ['home-costs']
const FORM_LABELS: Partial<Record<ClubInquiryType, string>> = {
  'membership-fees': FEES_LABEL,
  'private-tour': TOUR_LABEL,
  'listing-alerts': ALERTS_LABEL,
  'club-options': COMPARE_LABEL,
  'market-report': REPORT_LABEL,
}

/** Searches the MLS feed cannot filter reliably, so they go to a person. */
const BY_HAND: { title: string; body: string }[] = [
  { title: 'Golf course homes', body: 'Golf-view fields are entered unevenly, so we match frontage address by address, and tell you which course and hole.' },
  { title: 'Lakefront homes', body: 'The feed mixes lake, canal and pond views. We check the lot against the county map.' },
  { title: 'Renovated homes', body: 'No field says what was redone or whether it was permitted. We read the listing and the permit history.' },
]

const LEGEND: { swatch: React.CSSProperties; label: string }[] = [
  { swatch: { background: '#F1DFAE', border: '1px solid #B8975A' }, label: 'Single-family lots' },
  { swatch: { background: '#E6B8A2', border: '1px solid #A8664A' }, label: 'Attached homes (county: townhouse)' },
  { swatch: { background: '#C9B8DC', border: '1px solid #6B4E96' }, label: 'Briarwood and Pinewood condominiums' },
  { swatch: { background: '#BFD0EA', border: '1px solid #3F5C99' }, label: 'Reserve at Eastpointe homesites' },
  { swatch: { background: '#CFE2BF' }, label: 'Golf course land' },
  { swatch: { background: '#E6EFDD' }, label: 'Club and association common land' },
  { swatch: { background: '#BCD7EA' }, label: 'Lakes (not boating water)' },
  { swatch: { background: '#0B1929' }, label: 'Main clubhouse; The Pointe' },
  { swatch: { background: '#C9A961', border: '2px solid #0B1929', borderRadius: '9999px' }, label: 'Road entrances' },
]

const JUMP: [string, string][] = [
  ['#listings', 'Listings'],
  ['#overview', 'Overview'],
  ['#golf', 'Golf'],
  ['#the-pointe', 'The Pointe'],
  ['#map', 'Map'],
  ['#homes', 'Homes & the Reserve'],
  ['#costs', 'Membership & Costs'],
  ['#compare', 'Compare'],
  ['#faqs', 'FAQs'],
]

const bullet = <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-report-gold" aria-hidden="true" />

export default function EastpointeLanding() {
  const allUrl = eastpointeSearchUrl()
  const soldUrl = eastpointeSoldSearchUrl()

  const ld = (o: unknown) => ({ __html: JSON.stringify(o).replace(/</g, '\\u003c') })
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      ['Home', `${SITE_URL}/`],
      ['Communities', `${SITE_URL}/communities`],
      ['Palm Beach Gardens', `${SITE_URL}/communities/palm-beach-gardens`],
      ['Eastpointe Country Club', PAGE],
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
    name: 'Eastpointe Country Club Homes for Sale, Palm Beach Gardens: golf, The Pointe, membership and map',
    dateModified: REVIEWED.factsIso,
    about: {
      '@type': 'Place',
      name: 'Eastpointe Country Club',
      address: { '@type': 'PostalAddress', streetAddress: '13535 Eastpointe Boulevard', addressLocality: 'Palm Beach Gardens', addressRegion: 'FL', postalCode: '33418', addressCountry: 'US' },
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

      <DeferredContactCta untilPast="ep-jump-links" />

      {/* Hero. No cleared photograph of the community exists yet; the portrait is John’s own and names no course. */}
      <section id="ep-hero" className="relative isolate overflow-hidden bg-navy-950">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-navy-950 via-navy-950 to-navy-800" aria-hidden="true" />
        <div className={`${wrap} w-full px-6 pb-12 pt-12 sm:px-8 sm:pt-16`}>
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-white/85">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/communities" className="hover:text-white">Communities</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/communities/palm-beach-gardens" className="hover:text-white">Palm Beach Gardens</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">Eastpointe Country Club</li>
            </ol>
          </nav>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-center lg:gap-14">
            <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-report-gold-light">
            Private country club community · Palm Beach Gardens, FL 33418
          </p>
          <h1 className="mt-3 max-w-4xl font-serif text-4xl font-semibold leading-[1.08] text-white sm:text-6xl">
            Eastpointe Country Club Homes for Sale
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/90">
            Two private golf courses, a second clubhouse that opened in 2023, and a membership rule that asks new
            owners to join at the social level, not for golf. Eastpointe is the country club off Donald Ross Road
            for buyers who want the club without the largest commitment.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <a href="#listings" className={btnPrimary}>See Eastpointe Homes for Sale</a>
            <InquiryLink type="membership-fees" className={btnGhostDark}>{FEES_LABEL}</InquiryLink>
          </div>
            </div>
            <figure className="mx-auto w-full max-w-xs lg:max-w-none">
              <Image
                src={HERO_PHOTO.src}
                alt={HERO_PHOTO.alt}
                width={HERO_PHOTO.width}
                height={HERO_PHOTO.height}
                sizes="320px"
                loading="eager"
                fetchPriority="high"
                className="h-auto w-full rounded-2xl border border-white/15"
              />
              <figcaption className="mt-3 text-center text-xs text-white/85">{HERO_PHOTO.caption}</figcaption>
            </figure>
          </div>
          <dl className="mt-10 grid gap-x-8 gap-y-4 border-t border-white/15 pt-6 sm:grid-cols-2 lg:grid-cols-5">
            {AT_A_GLANCE.map((g) => (
              <div key={g.label}>
                <dt className="text-xs font-semibold uppercase tracking-wider text-report-gold-light">{g.label}</dt>
                <dd className="mt-1 text-sm leading-6 text-white/90">{g.value}</dd>
              </div>
            ))}
          </dl>
          <nav id="ep-jump-links" aria-label="On this page" className="mt-8 border-t border-white/15 pt-5">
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
      <section id="listings" className={`scroll-mt-24 ${section}`} aria-labelledby="ep-listings">
        <div className={wrap}>
          <p className={eyebrow}>Live MLS feed · inside the gates only</p>
          <h2 id="ep-listings" className={h2}>Eastpointe homes for sale</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            Active listings inside Eastpointe: houses, villas, the Briarwood and Pinewood condominiums and the
            Reserve. Old Marsh, Marsh Pointe, Trevi Isle and the Eastpointe towers on Singer Island are left out.
            Agents file these homes under dozens of names, so ask if you are looking for a particular address.
          </p>
          <ExtLink href={allUrl} {...ext} className={`mt-3 inline-block text-sm ${textLink}`}>
            Open all Eastpointe homes in the full search →
          </ExtLink>
          <div className="mt-6">
            <YlopoInit city="Eastpointe" />
            <EastpointeListings>
              <div
                className="YLOPO_resultsWidget overflow-hidden rounded-2xl"
                data-search={JSON.stringify(scopeSearch(EASTPOINTE_SCOPE))}
              />
            </EastpointeListings>
          </div>

          <h3 className={`mt-12 ${h3}`}>Search Eastpointe by home type or price</h3>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {EASTPOINTE_SEARCHES.map((s) => (
              <li key={s.key}>
                <ExtLink href={eastpointeSearchUrl(s.options)} {...ext} className={`block h-full transition hover:border-slate-900 ${card}`}>
                  <span className="font-semibold text-slate-900">{s.label} →</span>
                  <span className="mt-1.5 block text-sm leading-6 text-slate-600">{s.note}</span>
                </ExtLink>
              </li>
            ))}
          </ul>

          <h3 className={`mt-12 ${h3}`}>Searches we run by hand</h3>
          <ul className="mt-5 grid gap-4 md:grid-cols-3">
            {BY_HAND.map((x) => (
              <li key={x.title} className={`flex flex-col ${card}`}>
                <p className="font-semibold text-slate-900">{x.title}</p>
                <p className="mt-1.5 flex-1 text-sm leading-6 text-slate-600">{x.body}</p>
                <InquiryLink type="listing-alerts" className={`mt-3 text-sm ${textLink}`}>Ask what is available →</InquiryLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Recent sales */}
      <section id="sales" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="ep-sales">
        <div className={wrap}>
          <p className={eyebrow}>Closed sales · same search area</p>
          <h2 id="ep-sales" className={h2}>Recently sold in Eastpointe</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            The newest MLS closings, updated live. Prices run from condominiums to new construction, so compare
            like with like: home type, lot, and how much has been renovated.
          </p>
          <div className="mt-7">
            <SoldListings search={eastpointeSoldSearch(12)} count={6} community={NAME} fullSearchUrl={soldUrl} />
          </div>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
            <ExtLink href={soldUrl} {...ext} className={`text-sm ${textLink}`}>See every Eastpointe sale in the full search →</ExtLink>
            <InquiryLink type="market-report" className={`text-sm ${textLink}`}>{REPORT_LABEL} →</InquiryLink>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section id="overview" className={`scroll-mt-24 ${section}`} aria-labelledby="ep-overview">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]`}>
          <div>
            <p className={eyebrow}>Community overview</p>
            <h2 id="ep-overview" className={h2}>A private club at a smaller commitment</h2>
            <div className="mt-5 max-w-3xl space-y-4 leading-8 text-slate-600">
              {OVERVIEW.map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
          <div className={`self-start ${card}`}>
            <h3 className="font-serif text-xl font-semibold text-slate-900">Getting around</h3>
            <dl className="mt-4 divide-y divide-slate-100">
              {DISTANCES.map((d) => (
                <div key={d.place} className="flex items-baseline justify-between gap-4 py-2.5 text-sm">
                  <dt className="text-slate-700">{d.place}</dt>
                  <dd className="flex-shrink-0 font-semibold text-slate-900">{d.miles}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs leading-5 text-slate-500">
              Approximate driving distance from the main clubhouse. There is no Turnpike interchange at Donald
              Ross Road.
            </p>
          </div>
        </div>
      </section>

      {/* Golf */}
      <section id="golf" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="ep-golf">
        <div className={wrap}>
          <p className={eyebrow}>36 private holes</p>
          <h2 id="ep-golf" className={h2}>The East and West golf courses</h2>
          <p className={lead}>
            Two Fazio-credited courses that were once two separate clubs. The East was restored in 2025.
          </p>
          <ScrollTable label="East and West courses compared" className="mt-7">
            <table className="w-full [&_td]:px-3 [&_th]:px-3 sm:[&_td]:px-5 sm:[&_th]:px-5">
              <caption className="sr-only">Eastpointe East and West golf courses: par, length, design and recent work</caption>
              <thead className="bg-slate-100">
                <tr>
                  <td className={th} />
                  <th scope="col" className={th}>East Course</th>
                  <th scope="col" className={th}>West Course</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {GOLF_TABLE.map((r) => (
                  <tr key={r.row}>
                    <th scope="row" className={`${td} w-24 text-left font-semibold text-slate-900 sm:w-44`}>{r.row}</th>
                    <td className={td}>{r.east}</td>
                    <td className={td}>{r.west}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
          <ul className="mt-5 max-w-3xl space-y-2 text-sm leading-7 text-slate-600">
            {GOLF_NOTES.map((t) => <li key={t} className="flex gap-3">{bullet}<span>{t}</span></li>)}
          </ul>
          <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-600">
            Golf is a separate, optional membership. See <a href="#costs" className={textLink}>membership and costs</a>.
          </p>
        </div>
      </section>

      {/* The Pointe */}
      <section id="the-pointe" className={`scroll-mt-24 ${section}`} aria-labelledby="ep-pointe">
        <div className={wrap}>
          <p className={eyebrow}>Opened 2023 · beside the West Course</p>
          <h2 id="ep-pointe" className={h2}>The Pointe</h2>
          <p className={lead}>
            The club’s largest recent investment, and the building most owners will use every week.
          </p>
          <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {POINTE_POINTS.map((p) => (
              <li key={p.title} className={card}>
                <h3 className="font-serif text-lg font-semibold text-slate-900">{p.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{p.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-3xl text-xs leading-6 text-slate-500">
            We have no photographs of our own from inside the club yet, and we do not use stock images to stand in
            for it. Ask for a tour and see it in person.
          </p>
          <InquiryLink type="private-tour" className={`mt-5 ${btnPrimary}`}>{TOUR_LABEL}</InquiryLink>
        </div>
      </section>

      {/* Map */}
      <section id="map" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="ep-map">
        <div className={wrap}>
          <p className={eyebrow}>County parcel records</p>
          <h2 id="ep-map" className={h2}>Eastpointe community map</h2>
          <figure className="mt-7">
            {/* A scrollable region must be keyboard-focusable (WCAG 2.1.1). */}
            <div
              role="region"
              aria-label="Map of Eastpointe, scrollable sideways on a small screen"
              // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
              tabIndex={0}
              className="mx-auto max-w-4xl overflow-x-auto rounded-2xl border border-slate-200 bg-white"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/eastpointe/eastpointe-map.svg"
                alt="Map of Eastpointe Country Club showing the East and West golf courses, the main clubhouse, The Pointe, the Reserve at Eastpointe, the Briarwood and Pinewood condominiums, internal streets, lakes and the entrances on Donald Ross Road, Hood Road and North Jog Road"
                aria-describedby="ep-map-text"
                width={1000}
                height={1090}
                loading="lazy"
                className="block h-auto w-full min-w-[640px]"
              />
            </div>
            <p className="mt-2 text-xs text-slate-500 md:hidden">Swipe the map sideways to see all of it.</p>
          </figure>

          <ul aria-label="Map legend" className="mx-auto mt-5 grid max-w-4xl gap-x-6 gap-y-2.5 text-sm text-slate-700 sm:grid-cols-2 lg:grid-cols-3">
            {LEGEND.map((l) => (
              <li key={l.label} className="flex items-center gap-3">
                <span className="h-3.5 w-5 flex-shrink-0" style={l.swatch} aria-hidden="true" />
                {l.label}
              </li>
            ))}
          </ul>

          <div className="mx-auto mt-8 max-w-4xl">
            <h3 className="font-serif text-xl font-semibold text-slate-900">The map in words</h3>
            <p id="ep-map-text" className="mt-3 text-sm leading-7 text-slate-600">{MAP_DESCRIPTION}</p>
            <p className="mt-3 text-xs leading-5 text-slate-500">
              Drawn from Palm Beach County parcel, water and road data retrieved {REVIEWED.records}. Course labels
              and clubhouse pins are approximate. Entrances are where community streets meet the perimeter roads;
              the map does not show which are staffed or resident-only. It is not a survey.
            </p>
          </div>

          <h3 className={`mt-14 ${h3}`}>How the residential sections differ</h3>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            Eastpointe does not market named villages the way newer clubs do. These groupings follow the recorded
            plats and streets, not official neighborhood boundaries.
          </p>
          <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {AREAS.map((a) => (
              <li key={a.name} className={card}>
                <p className="font-serif text-lg font-semibold text-slate-900">{a.name}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">{a.where}</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">{a.what}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Homes and the Reserve */}
      <section id="homes" className={`scroll-mt-24 ${section}`} aria-labelledby="ep-homes">
        <div className={wrap}>
          <p className={eyebrow}>Property types</p>
          <h2 id="ep-homes" className={h2}>Homes in Eastpointe, from condominiums to new construction</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {HOME_TYPES.map((t) => (
              <li key={t.type} className={card}>
                <h3 className="font-serif text-lg font-semibold text-slate-900">{t.type}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{t.known}</p>
                <p className="mt-3 text-sm leading-6 text-slate-700"><span className="font-semibold">Check: </span>{t.check}</p>
              </li>
            ))}
          </ul>

          <div id="reserve" className="mt-14 scroll-mt-24 rounded-3xl bg-slate-50 p-7 sm:p-9">
            <p className={eyebrow}>New construction by DiVosta</p>
            <h3 className={`mt-2 ${h3}`}>Reserve at Eastpointe</h3>
            <dl className="mt-6 grid gap-x-10 gap-y-5 md:grid-cols-2">
              {RESERVE_POINTS.map((p) => (
                <div key={p.title} className="border-l-2 border-report-gold pl-4">
                  <dt className="text-sm font-semibold text-slate-900">{p.title}</dt>
                  <dd className="mt-1 text-sm leading-6 text-slate-600">{p.body}</dd>
                </div>
              ))}
            </dl>

            <h4 className="mt-9 font-serif text-xl font-semibold text-slate-900">The Reserve compared with established Eastpointe homes</h4>
            <ScrollTable label="The Reserve compared with established homes" className="mt-4">
              <table className="w-full min-w-[34rem]">
                <caption className="sr-only">Reserve at Eastpointe new construction compared with established Eastpointe homes</caption>
                <thead className="bg-slate-100">
                  <tr>
                    <td className={th} />
                    <th scope="col" className={th}>Reserve at Eastpointe</th>
                    <th scope="col" className={th}>Established homes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {NEW_VS_OLD.map((r) => (
                    <tr key={r.topic}>
                      <th scope="row" className={`${td} w-32 text-left font-semibold text-slate-900`}>{r.topic}</th>
                      <td className={td}>{r.reserve}</td>
                      <td className={td}>{r.established}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ScrollTable>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ExtLink href={eastpointeSearchUrl(EASTPOINTE_SEARCHES.find((s) => s.key === 'reserve')!.options)} {...ext} className={btnOutline}>
                See Reserve at Eastpointe Listings
              </ExtLink>
              <InquiryLink type="listing-alerts" className={btnOutline}>{ALERTS_LABEL}</InquiryLink>
            </div>
          </div>
        </div>
      </section>

      {/* Membership and costs */}
      <section id="costs" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="ep-costs">
        <div className={wrap}>
          <p className={eyebrow}>Membership and ownership costs</p>
          <h2 id="ep-costs" className={h2}>Eastpointe membership: social is required, golf is your choice</h2>
          <ul className="mt-6 max-w-3xl space-y-2.5 text-sm leading-7 text-slate-700">
            {MEMBERSHIP_SETTLED.map((s) => <li key={s} className="flex gap-3">{bullet}<span>{s}</span></li>)}
          </ul>

          <h3 className={`mt-10 ${h3}`}>Membership categories</h3>
          <ScrollTable label="Eastpointe membership categories" className="mt-5">
            <table className="w-full min-w-[34rem]">
              <caption className="sr-only">Eastpointe Country Club membership categories, who each is for and what it covers</caption>
              <thead className="bg-slate-100">
                <tr>
                  <th scope="col" className={th}>Category</th>
                  <th scope="col" className={th}>Who</th>
                  <th scope="col" className={th}>What it covers</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {CATEGORIES.map((c) => (
                  <tr key={c.name}>
                    <th scope="row" className={`${td} w-36 text-left font-semibold text-slate-900`}>{c.name}</th>
                    <td className={td}>{c.who}</td>
                    <td className={td}>{c.what}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>

          <h3 className={`mt-12 ${h3}`}>What an Eastpointe home costs to own</h3>
          <div className="mt-5 grid gap-6 lg:grid-cols-3">
            {COSTS.map((g) => (
              <div key={g.group} className={card}>
                <h4 className="font-serif text-xl font-semibold text-slate-900">{g.group}</h4>
                <dl className="mt-4 space-y-3">
                  {g.items.map((c) => (
                    <div key={c.name}>
                      <dt className="text-sm font-semibold text-slate-900">{c.name}</dt>
                      <dd className="text-sm leading-6 text-slate-600">{c.how}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <p className="mt-5 max-w-3xl rounded-2xl border border-report-gold/40 bg-white p-5 text-sm leading-7 text-slate-700">
            {FEE_DISCLAIMER}
          </p>

          <details className="group mt-8">
            <summary className={summaryCls}>Questions to answer in writing before you buy</summary>
            <ol className="mt-5 max-w-3xl list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-700">
              {ADDRESS_QUESTIONS.map((q) => <li key={q}>{q}</li>)}
            </ol>
          </details>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <InquiryLink type="membership-fees" className={btnPrimary}>{FEES_LABEL}</InquiryLink>
            <InquiryLink type="home-costs" className={btnOutline}>Check Costs for a Specific Home</InquiryLink>
          </div>
        </div>
      </section>

      {/* Compare */}
      <section id="compare" className={`scroll-mt-24 ${section}`} aria-labelledby="ep-compare">
        <div className={wrap}>
          <p className={eyebrow}>Nearby clubs</p>
          <h2 id="ep-compare" className={h2}>Eastpointe compared with other country clubs</h2>
          <p className={lead}>
            Not a ranking. These are the differences in golf, membership and homes that decide which club fits.
            We leave fee comparisons out because every club’s schedule changes yearly.
          </p>
          <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {COMPARE.map((c) => (
              <li key={c.name} className={`flex flex-col ${card}`}>
                <h3 className="font-serif text-xl font-semibold text-slate-900">
                  {c.href ? <Link href={c.href} className="underline decoration-report-gold underline-offset-4 hover:decoration-slate-900">{c.name}</Link> : c.name}
                </h3>
                <dl className="mt-3 flex-1 space-y-2 text-sm leading-6">
                  {([['Where', c.where], ['Golf', c.golf], ['Membership', c.membership], ['Homes', c.homes]] as const).map(([k, v]) => (
                    <div key={k}>
                      <dt className="font-semibold text-slate-900">{k}</dt>
                      <dd className="text-slate-600">{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 border-t border-slate-200 pt-3 text-sm leading-6 text-slate-700">{c.note}</p>
              </li>
            ))}
          </ul>
          <h3 className={`mt-12 ${h3}`}>Eastpointe versus PGA National</h3>
          <p className="mt-3 max-w-3xl leading-8 text-slate-600">{COMPARE_PGA}</p>
          <p className="mt-4 max-w-3xl text-xs leading-6 text-slate-500">
            Linked clubs use the facts on their own guides on this site. Old Marsh and Frenchman’s Reserve do not
            have guides here yet. Membership rules marked as reported have not been confirmed with those clubs.
          </p>
          <InquiryLink type="club-options" className={`mt-6 ${btnPrimary}`}>{COMPARE_LABEL}</InquiryLink>
        </div>
      </section>

      <SchoolsEducation slug="eastpointe" parentCitySlug="palm-beach-gardens" />

      {/* FAQs */}
      <section id="faqs" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="ep-faqs">
        <div className="mx-auto max-w-3xl">
          <p className={eyebrow}>FAQs</p>
          <h2 id="ep-faqs" className={h2}>Eastpointe buyer questions</h2>
          <div className="mt-7 divide-y divide-slate-200 border-y border-slate-200">
            {FAQS.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="text-report-gold-text group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 text-sm leading-7 text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* The one form */}
      <section id={INQUIRY_ID} className={`scroll-mt-24 ${section}`} aria-labelledby="ep-form">
        <div className={`${wrap} grid gap-10 lg:grid-cols-2`}>
          <div>
            <p className={eyebrow}>John Oliver &amp; Christine Dekant</p>
            <h2 id="ep-form" className={h2}>A tour, current membership figures, or the listings</h2>
            <p className={lead}>
              Choose what you need. We request the club’s current membership sheet, confirm the association fees
              for a specific address, and arrange gate entry for showings.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm leading-7 text-slate-700">
              {[TOUR_LABEL, FEES_LABEL, ALERTS_LABEL, COMPARE_LABEL, REPORT_LABEL].map((l) => (
                <li key={l} className="flex gap-3">{bullet}<span>{l}</span></li>
              ))}
            </ul>
          </div>
          <div className={card}>
            <ClubInquiry community={NAME} types={FORM_TYPES} labels={FORM_LABELS} addressTypes={ADDRESS_TYPES} />
          </div>
        </div>
      </section>

      {/* Facts, authors, sources */}
      <section className={`bg-slate-50 ${section}`} aria-labelledby="ep-about">
        <div className={wrap}>
          <p className={eyebrow}>About this guide</p>
          <h2 id="ep-about" className={h2}>Who wrote it and what it rests on</h2>
          <div className="mt-6">
            <ReviewedBy community={NAME} reviewed={REVIEWED.facts} />
          </div>
          <details className="group mt-10">
            <summary className={summaryCls}>Quick facts, with sources</summary>
            <div className="mt-5">
              <ClubQuickFacts facts={QUICK_FACTS} caption="Eastpointe Country Club quick facts" />
            </div>
          </details>
          <details className="group mt-5">
            <summary className={summaryCls}>Sources and what we could not verify</summary>
            <div className="mt-7">
              <SourceRegister groups={SOURCES} notVerified={NOT_VERIFIED} reviewed={REVIEWED.facts} recordsDate={REVIEWED.records} />
            </div>
          </details>
          <p className="mt-10 max-w-4xl text-xs leading-6 text-slate-500">
            DO Homes Group is not affiliated with Eastpointe Country Club, its associations or DiVosta. Club and
            association facts can change; confirm anything that matters to a purchase in writing. Listing data
            comes from the MLS feed and is not guaranteed. Equal Housing Opportunity.
          </p>
        </div>
      </section>
    </div>
  )
}
