import ExtLink from '@/components/ExtLink'
import Link from 'next/link'
import YlopoInit from '@/components/YlopoInit'
import DeferredContactCta from '@/components/DeferredContactCta'
import IbisListings from '@/components/ibis/IbisListings'
import NeighborhoodDirectory, { type HoodEntry } from '@/components/ibis/NeighborhoodDirectory'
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
import {
  IBIS_LEAD_CTA,
  IBIS_SCOPE,
  PRICE_BANDS,
  TYPE_SEARCHES,
  ibisNeighborhoodSearchUrl,
  ibisSearchUrl,
  ibisSoldSearch,
  ibisSoldSearchUrl,
} from '@/lib/ibisScope'
import {
  ASSOCIATIONS,
  AWARDS,
  BUYER_GUIDE,
  CAPITAL_PLAN,
  CATEGORIES,
  CLUB_CHARGES,
  CLUB_LIFE,
  COMPARE,
  COMPARE_NOTE,
  COSTS,
  COURSES,
  CTA,
  DISTANCES,
  DUE_DILIGENCE,
  FAQS,
  GOLF_NOTE,
  HISTORY,
  MEMBERSHIP_ANSWER,
  MEMBERSHIP_TABLE,
  NEIGHBORHOOD_NOTES,
  NOT_VERIFIED,
  PHOTO_CREDIT,
  PHOTOS,
  PRACTICE,
  QUICK_FACTS,
  REVIEWED,
  SOURCES,
  TRADE_OFFS,
  TYPE_LABEL,
  URLS,
} from '@/lib/ibis'
import data from '@/lib/ibisData.generated.json'
import { SITE_URL } from '@/lib/site'
import SchoolsEducation from '@/components/SchoolsEducation'

// The Club at Ibis page, built from the club-community template
// (docs/country-club-page-playbook.md; BallenIsles and Mirasol are the
// references). Order follows the buyer's decision: what is for sale, which of
// the 33 neighborhoods, what the membership means, what the capital plan
// changes, the club itself, the location, the costs, what has sold, then one
// form. Facts live in lib/ibis, listing scopes in lib/ibisScope, and every
// neighborhood number in lib/ibisData.generated.json (scripts/build-ibis-data.mjs).

const NAME = 'The Club at Ibis'
const SHORT = 'Ibis'
const PAGE = `${SITE_URL}/communities/ibis`
const MAP_SRC = '/images/ibis/ibis-neighborhood-map.svg'
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

const JUMP: [string, string][] = [
  ['#listings', 'Listings'],
  ['#neighborhoods', '33 Neighborhoods'],
  ['#membership', 'Membership'],
  ['#capital-plan', 'Capital Plan'],
  ['#golf', 'Golf'],
  ['#club', 'Club Life'],
  ['#location', 'Location'],
  ['#costs', 'Ownership Costs'],
  ['#sales', 'Recent Sales'],
  ['#compare', 'Compare Clubs'],
  ['#faqs', 'FAQs'],
]

const bullet = <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-report-gold" aria-hidden="true" />

type Hood = (typeof data.neighborhoods)[number]

const list = (items: string[]) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`)

/** One sentence from the county record: what, where, and what the lots touch. */
function summarize(n: Hood): string {
  const kind = TYPE_LABEL[n.type].label.toLowerCase()
  const noun = n.type === 'condo' ? 'condominium residences' : n.type === 'townhouse' ? 'townhouses' : 'single-family homes'
  const head = `${n.homes} ${noun} on ${list(n.streets.slice(0, 3))}${n.streets.length > 3 ? ` and ${n.streets.length - 3} more streets` : ''}.`
  if (!n.settings || !n.lotAcres) return head
  const s = n.settings
  const on: string[] = []
  if (s.lake) on.push(`${s.lake === n.homes ? 'every lot' : `${s.lake} lots`} on a lake`)
  if (s.golf) on.push(`${s.golf} on the ${list(s.courses.map((c) => c.course)) || 'golf'} Course${s.courses.length > 1 ? 's' : ''}`)
  if (s.preserve) on.push(`${s.preserve === n.homes ? 'all' : s.preserve} beside City preserve land`)
  const lots = kind.startsWith('larger') ? ` Typical lot ${n.lotAcres.median} acre.` : ''
  return `${head}${on.length ? ` ${on.join(', ').replace(/^./, (c) => c.toUpperCase())}.` : ''}${lots}`
}

const entries: HoodEntry[] = data.neighborhoods.map((n) => ({
  id: n.id,
  marker: n.marker,
  name: n.name,
  type: n.type as HoodEntry['type'],
  typeLabel: TYPE_LABEL[n.type].label,
  homes: n.homes,
  streets: n.streets,
  lot: n.lotAcres?.median ?? null,
  lotRange: n.lotAcres ? `${n.lotAcres.min} to ${n.lotAcres.max}` : null,
  lake: n.settings?.lake ?? 0,
  golf: n.settings?.golf ?? 0,
  preserve: n.settings?.preserve ?? 0,
  courses: n.settings?.courses.map((c) => c.course) ?? [],
  area: (n.sample.area as [number, number] | null) ?? null,
  year: (n.sample.year as [number, number] | null) ?? null,
  sampled: n.sample.homes,
  miles: n.miles,
  summary: summarize(n),
  note: NEIGHBORHOOD_NOTES[n.id],
  searchUrl: ibisNeighborhoodSearchUrl(n.id),
}))

const typeCounts = (Object.keys(TYPE_LABEL) as (keyof typeof TYPE_LABEL)[]).map((t) => ({
  type: t,
  ...TYPE_LABEL[t],
  hoods: data.neighborhoods.filter((n) => n.type === t),
}))

export default function IbisLanding() {
  const allUrl = ibisSearchUrl()
  const homes = data.homes.toLocaleString('en-US')

  const ld = (o: unknown) => ({ __html: JSON.stringify(o).replace(/</g, '\\u003c') })
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      ['Home', `${SITE_URL}/`],
      ['Communities', `${SITE_URL}/communities`],
      ['West Palm Beach', `${SITE_URL}/communities/west-palm-beach`],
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
    name: 'The Club at Ibis Homes for Sale: golf, membership and community guide',
    dateModified: REVIEWED.factsIso,
    about: {
      '@type': 'Place',
      name: NAME,
      alternateName: ['Ibis Golf & Country Club', 'Ibis Golf and Country Club'],
      address: { '@type': 'PostalAddress', streetAddress: '8225 Ibis Boulevard', addressLocality: 'West Palm Beach', addressRegion: 'FL', postalCode: '33412', addressCountry: 'US' },
    },
    author: [
      { '@type': 'Person', name: 'John Oliver', jobTitle: 'REALTOR®', url: `${SITE_URL}/team` },
      { '@type': 'Person', name: 'Christine Dekant', jobTitle: 'REALTOR®', url: `${SITE_URL}/team` },
    ],
    publisher: { '@type': 'RealEstateAgent', name: 'DO Homes Group', url: SITE_URL },
  }
  const neighborhoodSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'The 33 neighborhoods of The Club at Ibis',
    numberOfItems: entries.length,
    itemListElement: entries.map((e) => ({ '@type': 'ListItem', position: e.marker, name: e.name, url: `${PAGE}#hood-${e.id}` })),
  }

  const facts = [
    { label: 'Homes on the county roll', value: `${homes} in the 33 neighborhoods: ${data.uses.single.toLocaleString('en-US')} single-family, ${data.uses.townhouse} townhouse, ${data.uses.condo} condominium and ${data.uses.vacant} vacant lots`, source: `Palm Beach County parcel records, ${REVIEWED.facts}` },
    ...QUICK_FACTS,
  ]

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(breadcrumbSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(pageSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(neighborhoodSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(faqSchema)} />

      <DeferredContactCta untilPast="ibis-jump-links" />

      {/* Hero. The club's own aerial photograph, supplied by John and credited to the club below the jump links. */}
      <section id="ibis-hero" className="relative isolate overflow-hidden bg-navy-950">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={PHOTOS.hero.src}
          alt={PHOTOS.hero.alt}
          width={PHOTOS.hero.width}
          height={PHOTOS.hero.height}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        {/* Phones get an even tint (the text runs full width); wider screens fade to the photo on the right. */}
        <div className="absolute inset-0 -z-10 bg-navy-950/80 sm:hidden" aria-hidden="true" />
        <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/35 sm:block" aria-hidden="true" />
        <div className={`${wrap} w-full px-6 pb-12 pt-12 sm:px-8 sm:pt-16`}>
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-white/85">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/communities" className="hover:text-white">Communities</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/communities/west-palm-beach" className="hover:text-white">West Palm Beach</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">{NAME}</li>
            </ol>
          </nav>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-report-gold-light">
            West Palm Beach, Florida · Country club community
          </p>
          <h1 className="mt-3 max-w-5xl font-serif text-4xl font-semibold leading-[1.08] text-white sm:text-6xl">
            The Club at Ibis Homes for Sale
            <span className="mt-3 block text-2xl font-normal leading-snug text-white/90 sm:text-3xl">Golf, Membership &amp; Community Guide</span>
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/90">
            Ibis is a gated, member-owned country club community at the west end of Northlake Boulevard: three
            Nicklaus-family golf courses and 33 neighborhoods beside Grassy Waters Preserve. A home here comes with
            a club membership, so you are choosing a neighborhood, a membership category and a set of costs together.
            This guide covers all three, from public records and the club’s own material.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <a href="#listings" className={btnPrimary}>{CTA.homes}</a>
            <a href="#neighborhoods" className={btnGhostDark}>{CTA.neighborhoods}</a>
            <InquiryLink type="membership-fees" className={btnGhostDark}>{CTA.membershipInfo}</InquiryLink>
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/15 pt-6 sm:grid-cols-4">
            {[
              ['33', 'neighborhoods'],
              [homes, 'homes on the county roll'],
              ['3', 'golf courses, 54 holes'],
              ['3', 'membership categories'],
            ].map(([n, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd>
                  <span className="block font-serif text-3xl font-semibold text-white">{n}</span>
                  <span className="block text-sm text-white/85">{label}</span>
                </dd>
              </div>
            ))}
          </dl>
          <nav id="ibis-jump-links" aria-label="On this page" className="mt-8 border-t border-white/15 pt-5">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
              {JUMP.map(([href, label]) => (
                <li key={href}>
                  <ExtLink href={href} className="underline-offset-4 hover:text-white hover:underline">{label}</ExtLink>
                </li>
              ))}
            </ul>
          </nav>
          <p className="mt-5 text-xs text-white/75">{PHOTOS.hero.caption} {PHOTO_CREDIT}</p>
        </div>
      </section>

      {/* Listings */}
      <section id="listings" className={`scroll-mt-24 ${section}`} aria-labelledby="ibis-listings">
        <div className={wrap}>
          <p className={eyebrow}>Live MLS feed · Ibis only</p>
          <h2 id="ibis-listings" className={h2}>Homes for sale in The Club at Ibis</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            Active listings inside the Ibis gates only, in all 33 neighborhoods. These are not West Palm Beach
            listings at large: homes in Osprey Isles, Bayhill Estates, Rustic Lakes and Carleton Oaks share the ZIP
            code and are left out.
          </p>
          <ExtLink href={allUrl} {...ext} className={`mt-3 inline-block text-sm ${textLink}`}>
            Open all Ibis homes in the full search →
          </ExtLink>
          <div className="mt-6">
            <YlopoInit city="Ibis" />
            <IbisListings>
              <div className="YLOPO_resultsWidget overflow-hidden rounded-2xl" data-search={JSON.stringify(scopeSearch(IBIS_SCOPE))} />
            </IbisListings>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <div>
              <h3 className={h3}>Search by home type</h3>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {TYPE_SEARCHES.map((x) => (
                  <li key={x.label} className={`flex flex-col ${card}`}>
                    <p className="font-semibold text-slate-900">{x.label}</p>
                    <p className="mt-1.5 flex-1 text-sm leading-6 text-slate-600">{x.note}</p>
                    <ExtLink href={ibisSearchUrl(x.filter)} {...ext} className={`mt-3 text-sm ${textLink}`} aria-label={`Search ${x.label} in Ibis`}>
                      Search →
                    </ExtLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className={h3}>Search by price</h3>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {PRICE_BANDS.map((b) => (
                  <li key={b.label}>
                    <ExtLink
                      href={ibisSearchUrl(b.filter)}
                      {...ext}
                      className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-card transition hover:border-report-gold-dark"
                    >
                      <span className="font-serif text-lg font-semibold text-slate-900">{b.label}</span>
                      <span className="mt-3 text-sm font-semibold text-gold-600">Search →</span>
                    </ExtLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-6 text-sm leading-7 text-slate-600">
            Looking in one neighborhood? Each entry in the <a href="#neighborhoods" className={textLink}>directory below</a> has
            its own search. The feed cannot tell a golf lot from a lake lot.{' '}
            <InquiryLink type="listing-alerts" className={textLink}>Tell us what you want and we will match homes by hand →</InquiryLink>
          </p>
        </div>
      </section>

      {/* Neighborhoods: map and directory */}
      <section id="neighborhoods" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="ibis-neighborhoods">
        <div className={wrap}>
          <p className={eyebrow}>Map and directory</p>
          <h2 id="ibis-neighborhoods" className={h2}>All 33 Ibis neighborhoods, mapped and compared</h2>
          <p className={lead}>
            Ibis runs more than three miles from Northlake Boulevard south to the preserve, and the 33 neighborhoods
            differ in lot size, age, setting and distance to the clubhouse far more than their names suggest. Every
            number here was counted from Palm Beach County parcel records on {REVIEWED.facts}, not taken from a brochure.
          </p>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {typeCounts.map((t) => (
              <li key={t.type} className={card}>
                <p className="flex items-center gap-2 font-serif text-lg font-semibold text-slate-900">
                  <span className="h-3.5 w-3.5 flex-shrink-0 rounded-sm" style={{ backgroundColor: data.map.colors[t.type as keyof typeof data.map.colors] }} aria-hidden="true" />
                  {t.label}
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {t.hoods.length} neighborhoods · {t.hoods.reduce((s, n) => s + n.homes, 0).toLocaleString('en-US')} homes
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-600">{t.blurb}.</p>
              </li>
            ))}
          </ul>

          <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,30rem)_1fr] lg:items-start">
            <figure>
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
                {/* The map is a static drawing made by scripts/build-ibis-data.mjs from county lots, lakes and roads. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={MAP_SRC}
                  width={data.map.width}
                  height={data.map.height}
                  loading="lazy"
                  alt="Map of The Club at Ibis showing the recorded lots of all 33 neighborhoods, numbered and shaded by home type, with the Legend, Heritage and Tradition courses, the lakes, the clubhouse and both gates"
                  className="block h-auto w-full"
                />
                {entries.map((e, i) => (
                  <ExtLink
                    key={e.id}
                    href={`#hood-${e.id}`}
                    aria-label={`${e.marker}. ${e.name}: open its entry`}
                    title={e.name}
                    className="absolute h-[2.6%] w-[6.8%] -translate-x-1/2 -translate-y-1/2 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-report-gold-dark"
                    style={{ left: `${data.neighborhoods[i].position[0]}%`, top: `${data.neighborhoods[i].position[1]}%` }}
                  />
                ))}
              </div>
              <figcaption className="mt-3 text-xs leading-5 text-slate-500">
                North is up. Lots, lakes and roads: Palm Beach County GIS, {REVIEWED.facts}. Golf holes and gates:
                © OpenStreetMap contributors. Neighborhood names follow the club’s 2025 community map. Drawn by DO
                Homes Group; not a survey, and not the club’s map. Tap a number to open that neighborhood.{' '}
                <ExtLink href={MAP_SRC} {...ext} className={textLink}>Open the map full screen →</ExtLink>
              </figcaption>
            </figure>

            <div>
              <h3 className={h3}>Map key</h3>
              <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-slate-700">
                {COURSES.map((c) => (
                  <li key={c.key} className="flex items-center gap-2">
                    <span className="h-3.5 w-3.5 flex-shrink-0 rounded-sm opacity-60" style={{ backgroundColor: data.map.courseColors[c.key] }} aria-hidden="true" />
                    {c.key} Course
                  </li>
                ))}
                <li className="flex items-center gap-2"><span className="h-3.5 w-3.5 flex-shrink-0 rounded-sm bg-[#a9cfe6]" aria-hidden="true" />Lakes and canals</li>
                <li className="flex items-center gap-2"><span className="h-3.5 w-3.5 flex-shrink-0 rounded-sm bg-[#dfe9d6]" aria-hidden="true" />City preserve land</li>
                <li className="flex items-center gap-2"><span className="h-3.5 w-3.5 flex-shrink-0 bg-[#b91c1c]" aria-hidden="true" />Clubhouse (square), gates (triangles)</li>
              </ul>
              <h3 className={`mt-8 ${h3}`}>Find a neighborhood by number</h3>
              <ol className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1.5 text-sm sm:grid-cols-3">
                {entries.map((e) => (
                  <li key={e.id} className="flex gap-2">
                    <span className="w-6 flex-shrink-0 text-right font-semibold text-slate-500">{e.marker}</span>
                    <ExtLink href={`#hood-${e.id}`} className={textLink}>{e.name}</ExtLink>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-sm leading-7 text-slate-600">
                <strong className="font-semibold text-slate-900">How to read the numbers.</strong> “On a lake” and “on a
                course” mean the county lot line touches one, with no road between. They say nothing about the view
                from the house. Distances follow the roads inside the gates from the middle home in each neighborhood.
                Home size and year built come from Property Appraiser records for about six homes in each neighborhood,
                so treat them as a sample.
              </p>
            </div>
          </div>

          <h3 className={`mt-14 ${h3}`}>The neighborhood directory</h3>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">
            Filter by home type or setting, sort by what matters to you, or switch to the table to compare side by
            side. Open any entry for its streets, lot sizes and its own listings search.
          </p>
          <div className="mt-6">
            <NeighborhoodDirectory entries={entries} matchLabel={CTA.match} />
          </div>
        </div>
      </section>

      {/* Membership */}
      <section id="membership" className={`scroll-mt-24 ${section}`} aria-labelledby="ibis-membership">
        <div className={wrap}>
          <p className={eyebrow}>The club</p>
          <h2 id="ibis-membership" className={h2}>How membership at The Club at Ibis works</h2>
          <p className={lead}>
            The club is owned by its members and tied to owning a home here. The questions that matter are which of
            the three categories you join, whether it is open, and what it costs this year. The club answers those
            for a specific buyer and a specific address, so this section tells you what is settled and what to ask.
          </p>

          <h3 className={`mt-10 ${h3}`}>The three categories</h3>
          <ul className="mt-5 space-y-4 sm:hidden">
            {CATEGORIES.map((c) => (
              <li key={c.key} className={card}>
                <p className="font-serif text-lg font-semibold text-slate-900">{c.name}</p>
                <p className="text-xs text-slate-500">{c.short}</p>
                <dl className="mt-3 space-y-2 text-sm leading-6">
                  {MEMBERSHIP_TABLE.map((r) => (
                    <div key={r.row}>
                      <dt className="font-semibold text-slate-900">{r.row}</dt>
                      <dd className="text-slate-600">{r.cells[c.key]}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
          <ScrollTable label="Ibis membership categories compared" className="mt-5 hidden sm:block">
            <table className="w-full min-w-[46rem]">
              <caption className="sr-only">What each membership category at The Club at Ibis includes, as the club publishes it</caption>
              <thead className="bg-slate-100">
                <tr>
                  <td className={th} />
                  {CATEGORIES.map((c) => (
                    <th key={c.key} scope="col" className={th}>
                      {c.name}
                      <span className="mt-1 block text-[11px] font-normal normal-case tracking-normal text-slate-500">{c.short}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {MEMBERSHIP_TABLE.map((r) => (
                  <tr key={r.row}>
                    <th scope="row" className={`${td} w-44 text-left font-semibold text-slate-900`}>{r.row}</th>
                    {CATEGORIES.map((c) => <td key={c.key} className={td}>{r.cells[c.key]}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
          <p className="mt-3 text-xs leading-6 text-slate-500">
            From the club’s membership categories page and its fee schedule effective April 1, 2026, read {REVIEWED.facts}.
            The club can change any of it.
          </p>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <div className={card}>
              <h3 className="font-serif text-xl font-semibold text-slate-900">What is settled</h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
                {MEMBERSHIP_ANSWER.settled.map((s) => <li key={s} className="flex gap-3">{bullet}<span>{s}</span></li>)}
              </ul>
            </div>
            <div className={card}>
              <h3 className="font-serif text-xl font-semibold text-slate-900">Ask the membership office before you offer</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                The club’s public material leaves these open. Get the answers for the address, in writing:
              </p>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-700">
                {MEMBERSHIP_ANSWER.askFirst.map((q) => <li key={q}>{q}</li>)}
              </ol>
              <InquiryLink type="membership-check" className={`mt-5 ${btnOutline}`} />
            </div>
          </div>

          <h3 className={`mt-12 ${h3}`}>The charges to ask for</h3>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">
            We do not print amounts. The club resets them, and a figure that is a season old does more harm than
            none. These are the lines on the 2026 schedule and the question to put beside each.
          </p>
          <dl className="mt-5 grid gap-x-8 gap-y-4 md:grid-cols-2 lg:grid-cols-3">
            {CLUB_CHARGES.map((c) => (
              <div key={c.name} className="border-l-2 border-report-gold pl-4">
                <dt className="text-sm font-semibold text-slate-900">{c.name}</dt>
                <dd className="text-sm leading-6 text-slate-600">{c.note}</dd>
              </div>
            ))}
          </dl>

          <aside aria-labelledby="ibis-fees-heading" className="mt-10 rounded-3xl bg-navy-950 p-7 text-white sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">Current figures, on request</p>
            <h3 id="ibis-fees-heading" className="mt-2 font-serif text-2xl font-semibold leading-tight sm:text-3xl">
              Ibis membership fees, dues and availability
            </h3>
            <p className="mt-4 max-w-3xl leading-8 text-white/90">
              Tell us the category you are weighing. We ask the club for its current schedule and for what is open
              now, and send you both with the association costs for the kind of home you want.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <InquiryLink type="membership-fees" className={btnPrimary}>{CTA.feesGuide}</InquiryLink>
              <InquiryLink type="ownership-costs" className={btnGhostDark}>{CTA.costs}</InquiryLink>
            </div>
            <p className="mt-5 text-xs leading-6 text-white/85">
              We are a real estate team, not the club. The club sets and confirms its own fees and decides on every
              membership; nothing here promises a membership or its availability.
            </p>
          </aside>
        </div>
      </section>

      {/* Capital plan */}
      <section id="capital-plan" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="ibis-capital">
        <div className={wrap}>
          <p className={eyebrow}>Last verified {CAPITAL_PLAN.verified}</p>
          <h2 id="ibis-capital" className={h2}>The $60 million-plus capital plan, and what it means for a buyer</h2>
          <p className={lead}>{CAPITAL_PLAN.lead}</p>
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div className={card}>
              <h3 className="font-serif text-xl font-semibold text-slate-900">What the plan includes</h3>
              <dl className="mt-4 space-y-3 text-sm leading-6">
                {CAPITAL_PLAN.projects.map((p) => (
                  <div key={p.name} className="flex gap-4">
                    <dt className="w-24 flex-shrink-0 font-semibold text-slate-900">{p.name}</dt>
                    <dd className="text-slate-600">{p.detail}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm leading-6 text-slate-600">{CAPITAL_PLAN.earlier}</p>
            </div>
            <div className={card}>
              <h3 className="font-serif text-xl font-semibold text-slate-900">What to ask before you buy</h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
                {CAPITAL_PLAN.buyer.map((b) => <li key={b} className="flex gap-3">{bullet}<span>{b}</span></li>)}
              </ul>
              <InquiryLink type="membership-fees" className={`mt-5 ${btnOutline}`}>Ask Us What the Plan Costs a New Member</InquiryLink>
            </div>
          </div>
        </div>
      </section>

      {/* Golf */}
      <section id="golf" className={`scroll-mt-24 ${section}`} aria-labelledby="ibis-golf">
        <div className={wrap}>
          <p className={eyebrow}>54 holes</p>
          <h2 id="ibis-golf" className={h2}>Three golf courses: Legend, Heritage and Tradition</h2>
          <p className={lead}>
            Three 18-hole courses, each by a different member of the Nicklaus family, all par 72. {GOLF_NOTE}
          </p>
          <ul className="mt-8 grid gap-5 lg:grid-cols-3">
            {COURSES.map((c) => (
              <li key={c.key} className={card}>
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <span className="h-3 w-3 rounded-sm opacity-60" style={{ backgroundColor: data.map.courseColors[c.key] }} aria-hidden="true" />
                  {c.designer} · {c.opened}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-slate-900">{c.name}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-700">{c.character}</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">{c.history}</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  <span className="font-semibold text-slate-900">Neighborhoods on it: </span>
                  {list(entries.filter((e) => e.courses.includes(c.key)).map((e) => e.name))}.
                </p>
              </li>
            ))}
          </ul>
          <ScrollTable label="The three Ibis golf courses compared" className="mt-8">
            <table className="w-full min-w-[44rem]">
              <caption className="sr-only">The Legend, Heritage and Tradition courses compared, from the club’s published figures</caption>
              <thead className="bg-slate-100">
                <tr>
                  <th scope="col" className={th}>Course</th>
                  <th scope="col" className={th}>Designer</th>
                  <th scope="col" className={th}>Opened</th>
                  <th scope="col" className={th}>Par</th>
                  <th scope="col" className={th}>Back tees, yards</th>
                  <th scope="col" className={th}>Rating / slope</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {COURSES.map((c) => (
                  <tr key={c.key}>
                    <th scope="row" className={`${td} text-left font-semibold text-slate-900`}>{c.key}</th>
                    <td className={td}>{c.designer}</td>
                    <td className={td}>{c.opened}</td>
                    <td className={td}>{c.par}</td>
                    <td className={td}>{c.yards}</td>
                    <td className={td}>{c.rating}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div>
              <h3 className={h3}>Practice facility</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{PRACTICE.facility}</p>
            </div>
            <div>
              <h3 className={h3}>Instruction</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{PRACTICE.instruction}</p>
            </div>
          </div>
          <ul className="mt-8 grid gap-4 md:grid-cols-3" aria-label="Photographs of the golf courses and practice range">
            {PHOTOS.golf.map((p) => (
              <li key={p.src}>
                <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.src} alt={p.alt} width={p.width} height={p.height} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
                  <figcaption className="px-4 py-3 text-sm text-slate-600">{p.caption} <span className="text-slate-500">{PHOTO_CREDIT}</span></figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Club life */}
      <section id="club" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="ibis-club">
        <div className={wrap}>
          <p className={eyebrow}>Beyond golf</p>
          <h2 id="ibis-club" className={h2}>Dining, the CORE, racquets and the social calendar</h2>
          <p className={lead}>
            These come with every membership category. Where the club’s own sites give different figures, we show
            each one instead of choosing.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Photographs of the club">
            {PHOTOS.clubLife.map((p) => (
              <li key={p.src}>
                <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.src} alt={p.alt} width={p.width} height={p.height} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
                  <figcaption className="px-4 py-3 text-sm text-slate-600">{p.caption} <span className="text-slate-500">{PHOTO_CREDIT}</span></figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {CLUB_LIFE.map((c) => (
              <li key={c.name} className={card}>
                <h3 className="font-serif text-xl font-semibold text-slate-900">{c.name}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-700">{c.body}</p>
                {c.open && <p className="mt-3 border-l-2 border-report-gold pl-4 text-sm leading-6 text-slate-600">{c.open}</p>}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-7 text-slate-600">{AWARDS}</p>
        </div>
      </section>

      {/* Location */}
      <section id="location" className={`scroll-mt-24 ${section}`} aria-labelledby="ibis-location">
        <div className={wrap}>
          <p className={eyebrow}>Location</p>
          <h2 id="ibis-location" className={h2}>Where Ibis is, and the trade-offs</h2>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_minmax(0,24rem)] lg:items-start">
            <dl className="space-y-6">
              {TRADE_OFFS.map((t) => (
                <div key={t.title}>
                  <dt className="font-serif text-xl font-semibold text-slate-900">{t.title}</dt>
                  <dd className="mt-2 leading-7 text-slate-600">{t.body}</dd>
                </div>
              ))}
            </dl>
            <div className={card}>
              <h3 className="font-serif text-xl font-semibold text-slate-900">Approximate road miles from the clubhouse</h3>
              <dl className="mt-4 divide-y divide-slate-100 text-sm leading-6">
                {DISTANCES.map((d) => (
                  <div key={d.to} className="flex justify-between gap-4 py-2.5">
                    <dt className="text-slate-700">{d.to}</dt>
                    <dd className="flex-shrink-0 font-semibold text-slate-900">{d.miles}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs leading-5 text-slate-500">
                Estimates by the fastest mapped route, rounded. Add the distance from your home to the gate you
                would use, and drive it yourself at the hours you would travel.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Costs */}
      <section id="costs" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="ibis-costs">
        <div className={wrap}>
          <p className={eyebrow}>Ownership costs</p>
          <h2 id="ibis-costs" className={h2}>Who you pay, and the full cost of a specific home</h2>
          <p className={lead}>
            An Ibis owner pays the club, the master association and a neighborhood association, plus the costs of
            the house. There is no single “Ibis HOA fee”: the neighborhood part changes from one neighborhood to the
            next. Get every figure for the address you are weighing.
          </p>
          <dl className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {ASSOCIATIONS.map((a) => (
              <div key={a.name} className={card}>
                <dt className="font-semibold text-slate-900">{a.name}</dt>
                <dd className="mt-2 text-sm leading-6 text-slate-600">{a.body}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {COSTS.map((g) => (
              <div key={g.group} className={card}>
                <h3 className="font-semibold text-slate-900">{g.group}</h3>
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
                {DUE_DILIGENCE.map((b, i) => (
                  <li key={b.item} className="flex gap-4">
                    <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-navy-950 text-xs font-semibold text-white" aria-hidden="true">{i + 1}</span>
                    <div>
                      <p className="font-semibold text-slate-900">{b.item}</p>
                      <p className="text-sm leading-6 text-slate-600">{b.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-sm leading-7 text-slate-600">
                Look up any address on <ExtLink href={URLS.fema} {...ext} className={textLink}>FEMA’s flood map ↗</ExtLink>, its
                taxes on the <ExtLink href={URLS.papa} {...ext} className={textLink}>Property Appraiser’s site ↗</ExtLink>, and its
                schools with the district’s <ExtLink href={URLS.schoolFinder} {...ext} className={textLink}>Find My School tool ↗</ExtLink>.
                School assignment is by address and can change.
              </p>
            </div>
            <aside className="rounded-3xl bg-navy-950 p-7 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">One address, every line</p>
              <p className="mt-2 font-serif text-2xl font-semibold leading-tight">Your total cost to own a specific Ibis home</p>
              <p className="mt-3 text-sm leading-7 text-white/90">
                Send us the address. We gather the club’s schedule, the three association budgets, a tax estimate
                at your price and the insurance questions for that roof.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <InquiryLink type="ownership-costs" className={btnPrimary}>{CTA.costs}</InquiryLink>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Recent sales */}
      <section id="sales" className={`scroll-mt-24 ${section}`} aria-labelledby="ibis-sales">
        <div className={wrap}>
          <p className={eyebrow}>Live MLS feed · Ibis only</p>
          <h2 id="ibis-sales" className={h2}>Recently sold in The Club at Ibis</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            The most recent closed sales inside the gates, newest first, with the sold price and date. These are
            Ibis sales, not West Palm Beach averages, and the list updates itself from the MLS as homes close.
          </p>
          <ExtLink href={ibisSoldSearchUrl()} {...ext} className={`mt-3 inline-block text-sm ${textLink}`}>
            See every Ibis sale in the full search →
          </ExtLink>
          <div className="mt-6">
            <SoldListings search={ibisSoldSearch(12)} count={6} community={SHORT} fullSearchUrl={ibisSoldSearchUrl()} />
          </div>
          <div className="mt-8 rounded-3xl bg-slate-50 p-7 sm:flex sm:items-center sm:justify-between sm:gap-8">
            <p className="max-w-2xl text-sm leading-7 text-slate-700">
              A sold price does not show the home’s condition, what is behind the lot, or what the buyer paid the
              club. Ask us for the sales in the neighborhoods you are considering, with what we know about each.
            </p>
            <InquiryLink type="neighborhood-match" className={`mt-5 flex-shrink-0 sm:mt-0 ${btnOutline}`}>Request Sales for My Shortlist</InquiryLink>
          </div>
        </div>
      </section>

      {/* Compare */}
      <section id="compare" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="ibis-compare">
        <div className={wrap}>
          <p className={eyebrow}>Compare</p>
          <h2 id="ibis-compare" className={h2}>Ibis beside other northern Palm Beach County clubs</h2>
          <p className={lead}>{COMPARE_NOTE}</p>
          <p className="mt-3 text-sm text-slate-700">
            <Link href="/palm-beach-county-country-clubs" className="font-semibold text-navy-950 underline underline-offset-4">
              Compare all Palm Beach County country clubs →
            </Link>
          </p>
          <p className="mt-3 text-sm text-slate-700">
            The county records place the Ibis plats on the west side of{' '}
            <Link href="/communities/rustic-lakes" className="font-semibold text-navy-950 underline underline-offset-4">Rustic Lakes</Link>,
            an acreage neighborhood in the City of Palm Beach Gardens, in the same section.
          </p>
          <ul className="mt-6 space-y-3 md:hidden">
            {COMPARE.map((c) => (
              <li key={c.name} className={card}>
                <p className="font-serif text-lg font-semibold text-slate-900">
                  {c.href ? <Link href={c.href} className={textLink}>{c.name} →</Link> : c.name}
                </p>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{c.where}</p>
                <p className="mt-2 text-sm leading-6 text-slate-700"><span className="font-semibold">Golf: </span>{c.golf}</p>
                <p className="text-sm leading-6 text-slate-700"><span className="font-semibold">Membership: </span>{c.membership}</p>
              </li>
            ))}
          </ul>
          <ScrollTable label="Ibis compared with other clubs" className="mt-6 hidden md:block">
            <table className="w-full min-w-[48rem]">
              <caption className="sr-only">The Club at Ibis compared with ten other private club communities in northern Palm Beach County</caption>
              <thead className="bg-slate-100">
                <tr>
                  <th scope="col" className={th}>Community</th>
                  <th scope="col" className={th}>City</th>
                  <th scope="col" className={th}>Golf</th>
                  <th scope="col" className={th}>Membership and the home</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {COMPARE.map((c) => (
                  <tr key={c.name} className={c.name === NAME ? 'bg-report-gold/10' : ''}>
                    <th scope="row" className={`${td} text-left font-semibold text-slate-900`}>
                      {c.href ? <Link href={c.href} className={textLink}>{c.name}</Link> : c.name}
                    </th>
                    <td className={td}>{c.where}</td>
                    <td className={td}>{c.golf}</td>
                    <td className={td}>{c.membership}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
          <p className="mt-4 text-xs leading-6 text-slate-500">
            Linked names open our own guide to that community. “Confirm with the club” means we have not verified
            the rule from the club’s own material. Checked {REVIEWED.facts}.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <InquiryLink type="club-options" className={btnPrimary} />
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <details className="group w-full">
              <summary className={summaryCls}>Ibis history, year by year</summary>
              <dl className="mt-5 max-w-3xl space-y-3 text-sm leading-6">
                {HISTORY.map((h) => (
                  <div key={h.year} className="flex gap-5">
                    <dt className="w-24 flex-shrink-0 font-semibold text-slate-900">{h.year}</dt>
                    <dd className="text-slate-600">{h.what}</dd>
                  </div>
                ))}
              </dl>
            </details>
            <details className="group w-full">
              <summary className={summaryCls}>Ibis quick facts, with sources</summary>
              <div className="mt-4">
                <ClubQuickFacts facts={facts} caption="The Club at Ibis quick facts, each with its source" />
              </div>
            </details>
          </div>
        </div>
      </section>

      <SchoolsEducation slug="ibis" parentCitySlug="west-palm-beach" />

      {/* FAQs */}
      <section id="faqs" className={`scroll-mt-24 ${section}`} aria-labelledby="ibis-faqs">
        <div className={wrap}>
          <p className={eyebrow}>Buyer questions</p>
          <h2 id="ibis-faqs" className={h2}>The Club at Ibis FAQs</h2>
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

      {/* The buyer guide and the one form */}
      <section id={INQUIRY_ID} className={`scroll-mt-24 bg-navy-950 ${section}`} aria-labelledby="ibis-inquiry">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_minmax(0,28rem)] lg:items-start`}>
          <div className="text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">Ask DO Homes Group</p>
            <h2 id="ibis-inquiry" className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl">
              {BUYER_GUIDE.title}
              <span className="mt-2 block text-xl font-normal text-white/90">{BUYER_GUIDE.subtitle}</span>
            </h2>
            <ul className="mt-6 space-y-3 text-sm leading-6 text-white/90">
              {BUYER_GUIDE.includes.map((i) => <li key={i} className="flex gap-3">{bullet}<span>{i}</span></li>)}
            </ul>
            <p className="mt-4 text-sm leading-6 text-white/85">{BUYER_GUIDE.note}</p>
            <p className="mt-6 text-sm leading-6 text-white/90">
              Or pick one thing from the menu: current membership fees, a cost breakdown for one address, help
              choosing a neighborhood, new listings, or a showing with gate access arranged. Your phone number is optional.
            </p>
            <p className="mt-6 text-sm text-white/85">
              Would you rather talk? Call{' '}
              <a href="tel:+15617837733" className="font-semibold text-white underline underline-offset-4">(561) 783-7733</a>.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-card sm:p-8">
            <ClubInquiry
              community={NAME}
              defaultType="buyer-guide"
              types={['buyer-guide', 'membership-fees', 'ownership-costs', 'neighborhood-match', 'membership-check', 'private-showing', 'listing-alerts', 'club-options']}
              labels={{
                'buyer-guide': CTA.guide,
                'membership-fees': CTA.feesGuide,
                'ownership-costs': CTA.costs,
                'neighborhood-match': CTA.match,
                'private-showing': CTA.showing,
                'listing-alerts': IBIS_LEAD_CTA,
              }}
              addressTypes={['ownership-costs', 'membership-check', 'neighborhood-match']}
            />
          </div>
        </div>
      </section>

      {/* Who wrote it */}
      <section className={section} aria-labelledby="ibis-authors">
        <div className={wrap}>
          <p className={eyebrow}>Who is behind this guide</p>
          <h2 id="ibis-authors" className={h2}>Researched and reviewed by DO Homes Group</h2>
          <div className="mt-5">
            <ReviewedBy community={NAME} reviewed={REVIEWED.facts} />
          </div>
        </div>
      </section>

      {/* Sources */}
      <section id="sources" className={`scroll-mt-24 border-t border-slate-200 ${section}`} aria-labelledby="ibis-sources">
        <div className={wrap}>
          <p className={eyebrow}>Research and sources</p>
          <h2 id="ibis-sources" className={h2}>Where this page’s facts come from</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            Neighborhood counts, lot sizes, settings and distances come from Palm Beach County records read {REVIEWED.facts}.
            Club facts come from the club’s own sites and from trade coverage, and where they disagree we say so.
            Listings and sales come live from the MLS.
          </p>
          <details className="group mt-5">
            <summary className={summaryCls}>Sources and what we could not confirm</summary>
            <div className="mt-6">
              <SourceRegister groups={SOURCES} notVerified={NOT_VERIFIED} reviewed={REVIEWED.facts} recordsDate={REVIEWED.facts} />
            </div>
          </details>
          <p className="mt-10 text-xs leading-6 text-slate-500">
            This page is for information only and is not legal, tax, insurance or financial advice. Club rules,
            membership terms, fees, capital plans, association assessments and leasing rules change. Verify anything
            that matters to your decision with the club, the associations and your own advisers before you sign. DO
            Homes Group is not affiliated with The Club at Ibis or The Club at Ibis Property Owners’ Association. DO
            Homes Group at Premier Brokers International is committed to Equal Housing Opportunity.
          </p>
        </div>
      </section>
    </div>
  )
}
