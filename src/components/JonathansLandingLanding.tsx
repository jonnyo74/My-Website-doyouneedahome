import ExtLink from '@/components/ExtLink'
import Link from 'next/link'
import YlopoInit from '@/components/YlopoInit'
import DeferredContactCta from '@/components/DeferredContactCta'
import ClubInquiry from '@/components/clubCommunity/ClubInquiry'
import InquiryLink from '@/components/clubCommunity/InquiryLink'
import ScrollTable from '@/components/clubCommunity/ScrollTable'
import ReviewedBy from '@/components/clubCommunity/ReviewedBy'
import SoldListings from '@/components/clubCommunity/SoldListings'
import SourceRegister from '@/components/clubCommunity/SourceRegister'
import ComparisonTable, { type CompareRow } from '@/components/jonathansLanding/ComparisonTable'
import JonathansLandingListings from '@/components/jonathansLanding/JonathansLandingListings'
import VillageActive from '@/components/jonathansLanding/VillageActive'
import VillageMap from '@/components/jonathansLanding/VillageMap'
import { INQUIRY_ID, btnGhostDark, btnOutline, btnPrimary, card, eyebrow, h2, h3, lead, section, summaryCls, td, textLink, th, wrap } from '@/components/clubCommunity/ui'
import { scopeSearch } from '@/lib/abacoaScopes'
import { agentQuotes } from '@/lib/agentQuotes'
import {
  BOAT_CHECKLIST, BRIDGES, COMPARE, COMPARE_SELF, CONDO_CHECKS, CONDO_LAW, COSTS, COST_NOTE, COUNTS, COURSES, DATA, DRIVES, FAQS,
  GLANCE, HISTORY, HISTORY_NOTE, INLET_NOTE, JURISDICTION, LIFESTYLE, MAP_DESCRIPTION, MARINA, MASTER_RULES, MEMBERSHIP_COLUMNS,
  MEMBERSHIP_POINTS, MEMBERSHIP_QUESTIONS, MEMBERSHIP_ROWS, NOT_VERIFIED, OLD_TRAIL, PHOTOS, REVIEWED, ROUTE_NOTE, SOURCES, URLS, WATER_TYPES,
  money, record, type Summary,
} from '@/lib/jonathansLanding'
import { JL_SCOPE, JL_SLUG, SEARCHES, jlSearchUrl, jlSoldSearch, jlSoldSearchUrl, villageScope } from '@/lib/jonathansLandingScope'
import { GROUP_LABEL, VILLAGES, villageAnchor, type Village, type VillageGroup } from '@/lib/jonathansLandingVillages'
import { SITE_URL } from '@/lib/site'
import SchoolsEducation from '@/components/SchoolsEducation'

// One page for the whole of Jonathan's Landing, villages included: there are no
// village URLs. Copy reads lib/jonathansLanding and lib/jonathansLandingVillages,
// every listing surface reads lib/jonathansLandingScope, and county and sales
// figures come from the generated data file. Section order follows the buyer:
// what it is, what is for sale, which village, then club, water, cost and checks.

/** The name sent to the CRM; display copy uses the typographic apostrophe. */
const CRM_NAME = "Jonathan's Landing"
const NAME = 'Jonathan’s Landing'
const PAGE = `${SITE_URL}/communities/${JL_SLUG}`
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

const GUIDE_CTA = 'Get the Complete Jonathan’s Landing Buyer Guide'
const MEMBERSHIP_CTA = 'Request the Current Jonathan’s Landing Membership Guide'
const BOAT_CTA = 'Find Jonathan’s Landing Homes With Verified Boating Access'

const JUMP: [string, string][] = [
  ['#listings', 'Homes for sale'],
  ['#map', 'Map'],
  ['#villages', '27 villages'],
  ['#compare-villages', 'Compare villages'],
  ['#golf', 'Golf'],
  ['#membership', 'Membership'],
  ['#boating', 'Boating'],
  ['#lifestyle', 'Club life'],
  ['#costs', 'Costs'],
  ['#condos', 'Condos'],
  ['#market', 'Market'],
  ['#compare', 'Other communities'],
  ['#location', 'Location'],
  ['#faqs', 'FAQs'],
]

const ORDER: VillageGroup[] = ['estate', 'single', 'attached', 'condo']

const MAINTENANCE: Record<VillageGroup, string> = {
  estate: 'Mostly owner; verify',
  single: 'By village; verify',
  attached: 'Often shared; verify',
  condo: 'Condo association; verify',
}

const bullet = <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-report-gold" aria-hidden="true" />

const builtText = (slug: string) => {
  const { first, last, median } = record(slug).built
  return first === last ? String(first) : `${first}–${last}, mostly around ${median}`
}

const areaText = (slug: string) => {
  const { low, high } = record(slug).livingArea
  return low === high
    ? `${low.toLocaleString('en-US')} sq ft`
    : `${low.toLocaleString('en-US')} to ${high.toLocaleString('en-US')} sq ft`
}

const floodText = (slug: string) => {
  const f = record(slug).flood
  const high = Object.entries(f).filter(([z]) => /^(A|V)/.test(z)).reduce((a, [, n]) => a + n, 0)
  const total = Object.values(f).reduce((a, n) => a + n, 0)
  if (!high) return 'No home parcel mapped in a high-risk (A or V) zone; check the address'
  return `${high} of ${total} home parcels mapped in a high-risk (A or V) zone`
}

const soldText = (s: Summary | undefined) => {
  if (!s?.count) return `No sale matched to this village in the past year`
  if (s.count < DATA.market.minSample) return `${s.count} ${s.count === 1 ? 'sale' : 'sales'} in the past year: too few to summarize`
  return `${s.count} sales in the past year, ${money(s.low!)} to ${money(s.high!)}, median ${money(s.medianPrice!)}`
}

const compareRows: CompareRow[] = VILLAGES.map((v) => {
  const r = record(v.slug)
  const s = DATA.market.villages[v.slug]
  const scope = villageScope(v.slug, v.name)
  return {
    slug: v.slug,
    name: v.name,
    group: v.group,
    type: v.type,
    residences: v.residences,
    saltLots: r.saltLots,
    lots: r.lots,
    docks: v.dock === 'association',
    golf: v.golf,
    pool: v.villagePool,
    maintenance: MAINTENANCE[v.group],
    built: `${r.built.first}–${r.built.last}`,
    sold: {
      count: s?.count ?? 0,
      low: s?.low ? money(s.low) : undefined,
      high: s?.high ? money(s.high) : undefined,
    },
    soldSort: s?.count ?? 0,
    searchUrl: scope && jlSearchUrl(scope),
  }
})

function VillageCard({ v }: { v: Village }) {
  const r = record(v.slug)
  const scope = villageScope(v.slug, v.name)
  const water = r.saltLots
    ? `${r.saltLots} of ${r.lots} lots back onto salt water`
    : r.inlandLots
      ? `${r.inlandLots} of ${r.lots} lots back onto inland water`
      : 'No lot mapped against water'
  return (
    <article id={villageAnchor(v.slug)} className={`scroll-mt-40 ${card} target:border-report-gold-dark target:ring-2 target:ring-report-gold`}>
      <div className="flex items-baseline justify-between gap-3">
        <h4 className="font-serif text-xl font-semibold text-slate-900">
          <span className="mr-2 text-sm font-semibold text-report-gold-text" aria-label={`Map number ${r.n}`}>{r.n}</span>
          {v.name}
        </h4>
        <span className="flex-shrink-0 text-xs font-semibold uppercase tracking-wider text-slate-500">{v.residences} homes</span>
      </div>
      <p className="mt-1 text-sm font-semibold text-slate-700">{v.type}</p>
      <p className="mt-2 text-sm leading-7 text-slate-600">{v.description}</p>
      <ul className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
        {v.dock === 'association' && <li className="rounded-full bg-navy-950 px-3 py-1 text-white">Docks described</li>}
        {r.saltLots > 0 && <li className="rounded-full bg-sky-100 px-3 py-1 text-sky-900">Salt water lots</li>}
        {v.golf && <li className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-900">Golf setting</li>}
        {v.villagePool && <li className="rounded-full bg-slate-100 px-3 py-1 text-slate-800">Village pool</li>}
      </ul>
      <details className="group mt-4">
        <summary className={summaryCls} aria-label={`Details for ${v.name}`}>Village details</summary>
        <dl className="mt-4 space-y-3 text-sm leading-6">
          {(
            [
              ['Setting', r.lots
                ? `${v.setting}. County mapping: ${water.toLowerCase()}; ${r.golfLots ? `${r.golfLots} against the golf course` : 'none against the golf course'}.`
                : `${v.setting}. Condominium units have no lot line, so check the view unit by unit.`],
              ['Docks and boating', v.dockNote],
              ['Built', `${builtText(v.slug)} (county records)`],
              ['Living area', `Most homes ${areaText(v.slug)} in county records${v.poaSizes ? `. The association lists ${v.poaSizes}` : ''}`],
              ['Pool', v.villagePool ? 'The association describes a village pool and recreation area' : 'No village pool described; check the association and the home'],
              ['Maintenance and fees', `${MAINTENANCE[v.group]}. Management: ${v.manager}. Fees are not published`],
              ['Flood zone', floodText(v.slug)],
              ['Recent sales', `${soldText(DATA.market.villages[v.slug])}`],
              ['Check first', v.check],
            ] as const
          ).map(([k, val]) => (
            <div key={k}>
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">{k}</dt>
              <dd className="text-slate-700">{val}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-4 border-t border-slate-100 pt-4">
          <VillageActive slug={v.slug} name={v.name} searchUrl={scope && jlSearchUrl(scope)} />
          {scope && (
            <ExtLink href={jlSoldSearchUrl(scope)} {...ext} className={`mt-2 inline-block text-sm ${textLink}`} aria-label={`Sold homes in ${v.name}`}>
              Sold homes in {v.name} →
            </ExtLink>
          )}
          <InquiryLink type="listing-alerts" village={v.slug} className={`mt-2 block text-sm ${textLink}`}>
            Tell me when a {v.name} home lists →
          </InquiryLink>
        </div>
      </details>
    </article>
  )
}

export default function JonathansLandingLanding() {
  const allUrl = jlSearchUrl()
  const m = DATA.market

  const ld = (o: unknown) => ({ __html: JSON.stringify(o).replace(/</g, '\\u003c') })
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      ['Home', `${SITE_URL}/`],
      ['Communities', `${SITE_URL}/communities`],
      ['Jupiter', `${SITE_URL}/communities/jupiter`],
      [CRM_NAME, PAGE],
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
    name: 'Jonathan’s Landing Jupiter: homes for sale, golf, boating and community guide',
    dateModified: REVIEWED.factsIso,
    about: {
      '@type': 'Place',
      name: CRM_NAME,
      address: { '@type': 'PostalAddress', addressLocality: 'Jupiter', addressRegion: 'FL', postalCode: '33477', addressCountry: 'US' },
      containsPlace: VILLAGES.map((v) => ({ '@type': 'Place', name: `${v.name} at ${CRM_NAME}`, url: `${PAGE}#${villageAnchor(v.slug)}` })),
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

      {/* Hero. A stock photo, captioned as one: no cleared photograph of the community is on file. */}
      <DeferredContactCta untilPast="jl-hero-ctas" />
      <section className="relative isolate overflow-hidden bg-navy-950">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={PHOTOS.hero.src}
          alt={PHOTOS.hero.alt}
          width={PHOTOS.hero.width}
          height={PHOTOS.hero.height}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[75%_center]"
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
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-report-gold-light">Jupiter, Florida · Golf and boating community</p>
          <h1 className="mt-3 max-w-4xl font-serif text-3xl font-semibold leading-[1.12] text-white sm:text-5xl">
            {`${NAME} Jupiter — Homes for Sale, Golf, Boating & Community Guide`}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/90">
            An established gated golf and boating community between Alternate A1A and the Intracoastal Waterway,
            minutes from Jupiter’s beaches. About {COUNTS.poaResidences} residences in {COUNTS.villages} villages, from
            garden condominiums to island estates with docks. A golf course runs through it, two more belong to the same
            club, and joining is optional.
          </p>
          <div id="jl-hero-ctas" className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <a href="#listings" className={btnPrimary}>View {NAME} Homes for Sale</a>
            <a href="#villages" className={btnGhostDark}>Explore All 27 Villages</a>
            <InquiryLink type="membership-fees" className={btnGhostDark}>Request Current Membership Information</InquiryLink>
          </div>
          <dl className="mt-10 grid gap-x-8 gap-y-5 border-t border-white/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {GLANCE.map((g) => (
              <div key={g.label} className="border-l-2 border-report-gold pl-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-report-gold-light">{g.label}</dt>
                <dd className="mt-1 text-sm leading-6 text-white/90">{g.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-xs leading-5 text-white/85">
            {PHOTOS.hero.caption}{' '}
            <ExtLink href={PHOTOS.hero.creditUrl} {...ext} className="underline underline-offset-4 hover:text-white">{PHOTOS.hero.credit}</ExtLink>
          </p>
        </div>
      </section>

      <nav aria-label="On this page" className="sticky top-[73px] z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <ul className={`${wrap} flex gap-5 overflow-x-auto whitespace-nowrap px-6 py-3 text-sm font-medium text-slate-700 sm:px-8`}>
          {JUMP.map(([href, label]) => (
            <li key={href}>
              <ExtLink href={href} className="underline-offset-4 hover:text-slate-900 hover:underline">{label}</ExtLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Listings */}
      <section id="listings" className={`scroll-mt-32 ${section}`} aria-labelledby="jl-listings">
        <div className={wrap}>
          <p className={eyebrow}>Live MLS feed · {NAME} only</p>
          <h2 id="jl-listings" className={h2}>{NAME} homes for sale</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            Active listings in the community’s villages, at any price. The search includes village names, because some
            homes are filed only under their village.
          </p>
          <ExtLink href={allUrl} {...ext} className={`mt-3 inline-block text-sm ${textLink}`}>Open all {NAME} homes in the full search →</ExtLink>
          <div className="mt-6">
            <YlopoInit city="Jonathans Landing" />
            <JonathansLandingListings>
              <div className="YLOPO_resultsWidget overflow-hidden rounded-2xl" data-search={JSON.stringify(scopeSearch(JL_SCOPE))} />
            </JonathansLandingListings>
          </div>
          <h3 className={`mt-12 ${h3}`}>Search by what matters to you</h3>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SEARCHES.map((s) => (
              <li key={s.id} className={`flex flex-col ${card}`}>
                <p className="font-semibold text-slate-900">{s.label}</p>
                <p className="mt-1.5 flex-1 text-sm leading-6 text-slate-600">{s.note}</p>
                <ExtLink href={jlSearchUrl(JL_SCOPE, s.filter)} {...ext} className={`mt-3 text-sm ${textLink}`} aria-label={`Search: ${s.label}`}>Search →</ExtLink>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-slate-600">
            <ExtLink href={jlSoldSearchUrl()} {...ext} className={textLink}>Recently sold homes in the full search →</ExtLink>
          </p>
          <div className="mt-8 rounded-3xl bg-navy-950 p-7 text-white sm:flex sm:items-center sm:justify-between sm:gap-8">
            <div className="max-w-2xl">
              <p className="font-serif text-2xl font-semibold">The Complete {NAME} Buyer Guide: All 27 Villages Explained</p>
              <p className="mt-2 text-sm leading-7 text-white/85">Tell us how you would live here and we will send the guide with the villages that fit marked.</p>
            </div>
            <InquiryLink type="buyer-guide" className={`mt-5 flex-shrink-0 sm:mt-0 ${btnPrimary}`}>{GUIDE_CTA}</InquiryLink>
          </div>
        </div>
      </section>

      {/* Overview and history */}
      <section className={`bg-slate-50 ${section}`} aria-labelledby="jl-overview">
        <div className={wrap}>
          <p className={eyebrow}>Overview</p>
          <h2 id="jl-overview" className={h2}>What {NAME} is, and how it came to be</h2>
          <div className="mt-4 grid gap-10 lg:grid-cols-2">
            <div className="space-y-5 leading-8 text-slate-600">
              <p>
                {NAME} is not one kind of place. It is 27 villages with separate associations inside one set of gates,
                on about 606 acres laid out around water and fairways. Condominiums, golf villas, townhomes, lake homes
                and saltwater estates can be a few streets apart.
              </p>
              <p>
                The golf club has <strong className="text-slate-900">two campuses</strong>. The Village campus, with one
                18-hole course, the main clubhouse, racquets and wellness, is inside the community. The Old Trail campus,
                with the other two courses, is about 12 miles west in Martin County.
              </p>
              <p>
                And <strong className="text-slate-900">membership is optional</strong>. You can own a dock and never play
                golf, or join the club and never own a boat.
              </p>
              <p className="text-sm">{JURISDICTION}</p>
            </div>
            <div>
              <ol className="space-y-4 border-l-2 border-report-gold pl-5">
                {HISTORY.map((h) => (
                  <li key={h.when} className="text-sm leading-6 text-slate-700">
                    <span className="block font-serif text-lg font-semibold text-slate-900">{h.when}</span>
                    {h.what}
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-sm leading-7 text-slate-600">{HISTORY_NOTE}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section id="map" className={`scroll-mt-32 ${section}`} aria-labelledby="jl-map">
        <div className={wrap}>
          <p className={eyebrow}>Find your way around</p>
          <h2 id="jl-map" className={h2}>{NAME} community map</h2>
          <p className={lead}>
            All 27 villages by type, with salt water and fresh water drawn differently, the Village golf course, gates,
            clubhouse, racquets and fitness, marina and association office. Choose a number to read about that village.
          </p>
          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start">
            <figure>
              <VillageMap />
              <figcaption className="mt-3 text-xs leading-6 text-slate-500">
                Drawn by DO Homes Group from Palm Beach County parcel, water and street data ({REVIEWED.records}). Gate and
                racquet-area pins are approximate. Not a survey, and water shading says nothing about depth or access.
              </figcaption>
              <p className="sr-only">{MAP_DESCRIPTION}</p>
            </figure>
            <div>
              <h3 className={h3}>Villages by number</h3>
              <ol className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
                {VILLAGES.map((v) => ({ v, n: record(v.slug).n })).sort((a, b) => a.n - b.n).map(({ v, n }) => (
                  <li key={v.slug}>
                    <ExtLink href={`#${villageAnchor(v.slug)}`} className="text-slate-700 underline-offset-4 hover:text-slate-900 hover:underline">
                      <span className="mr-1.5 font-semibold text-report-gold-text">{n}</span>{v.name}
                    </ExtLink>
                  </li>
                ))}
              </ol>
              <h3 className={`mt-8 ${h3}`}>The two campuses</h3>
              <figure className="mt-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/jonathans-landing/old-trail-inset.svg"
                  alt={`Regional sketch showing the residential community and Village golf campus in Jupiter, and the separate Old Trail golf campus about 12 miles to the west in Martin County`}
                  width={540}
                  height={450}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full rounded-2xl border border-slate-200"
                />
                <figcaption className="mt-2 text-xs leading-6 text-slate-500">Schematic, not to scale for roads. The Medal and Match courses are not inside {NAME}.</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Village directory */}
      <section id="villages" className={`scroll-mt-32 bg-slate-50 ${section}`} aria-labelledby="jl-villages">
        <div className={wrap}>
          <p className={eyebrow}>Village directory</p>
          <h2 id="jl-villages" className={h2}>All 27 villages explained</h2>
          <p className={lead}>
            Start with the kind of home, then check water, golf and upkeep. Residence counts and descriptions follow the
            property owners association; years, sizes, water and flood zones come from county records. Open a village for
            the detail and what is for sale.
          </p>
          <nav aria-label="Village groups" className="mt-6 flex flex-wrap gap-3">
            {ORDER.map((g) => (
              <ExtLink key={g} href={`#group-${g}`} className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:border-slate-900">
                {GROUP_LABEL[g]} ({VILLAGES.filter((v) => v.group === g).length})
              </ExtLink>
            ))}
          </nav>
          {ORDER.map((g) => (
            <div key={g} id={`group-${g}`} className="mt-12 scroll-mt-32">
              <h3 className={h3}>{GROUP_LABEL[g]}</h3>
              <div className="mt-5 grid items-start gap-5 md:grid-cols-2 xl:grid-cols-3">
                {VILLAGES.filter((v) => v.group === g).map((v) => <VillageCard key={v.slug} v={v} />)}
              </div>
            </div>
          ))}
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <InquiryLink type="village-comparison">Request a Village Comparison</InquiryLink>
            <InquiryLink type="home-valuation" className={btnOutline}>Own here? Request a Home Valuation</InquiryLink>
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section id="compare-villages" className={`scroll-mt-32 ${section}`} aria-labelledby="jl-compare-villages">
        <div className={wrap}>
          <p className={eyebrow}>Side by side</p>
          <h2 id="jl-compare-villages" className={h2}>Compare the villages</h2>
          <p className={lead}>
            Residences and descriptions are the association’s. Salt-water lots and build years are county records.
            “Docks described” means the association mentions them for the village, never that a given home has one. “Verify” means
            no source we read settles it. Sales run {REVIEWED.salesFrom} to {REVIEWED.salesTo}; a range appears only with{' '}
            {DATA.market.minSample} or more.
          </p>
          <div className="mt-6">
            <ComparisonTable rows={compareRows} minSample={DATA.market.minSample} />
          </div>
        </div>
      </section>

      {/* Golf */}
      <section id="golf" className={`scroll-mt-32 bg-slate-50 ${section}`} aria-labelledby="jl-golf">
        <div className={wrap}>
          <p className={eyebrow}>Three courses, two campuses</p>
          <h2 id="jl-golf" className={h2}>Golf at {NAME}</h2>
          <ScrollTable label="The three golf courses compared" className="mt-8">
            <table className="w-full min-w-[52rem]">
              <caption className="sr-only">The three courses of the Jonathan’s Landing Golf Club compared</caption>
              <thead className="bg-slate-100">
                <tr>
                  {['Course', 'Where', 'Designer', 'Latest work', 'Par', 'Yards', 'Rating / slope'].map((x) => <th key={x} scope="col" className={th}>{x}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {COURSES.map((c) => (
                  <tr key={c.id}>
                    <th scope="row" className={`${td} text-left font-semibold text-slate-900`}><ExtLink href={`#${c.id}`} className={textLink}>{c.name}</ExtLink></th>
                    <td className={td}>{c.id === 'village-course' ? 'Inside the community' : 'Old Trail, Martin County'}</td>
                    <td className={td}>{c.designer}</td>
                    <td className={td}>{c.work}</td>
                    <td className={td}>{c.par}</td>
                    <td className={td}>{c.yards}</td>
                    <td className={td}>{c.rating}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
          <p className="mt-2 text-xs text-slate-500">From the club’s scorecards. Yardage ranges across five or more tee sets.</p>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {COURSES.map((c) => (
              <article key={c.id} id={c.id} className={`scroll-mt-32 ${card}`}>
                <h3 className="font-serif text-2xl font-semibold text-slate-900">{c.name}</h3>
                <p className="mt-1 text-xs text-slate-500">{c.where}</p>
                {c.story.map((p) => <p key={p} className="mt-3 text-sm leading-7 text-slate-700">{p}</p>)}
              </article>
            ))}
          </div>
          <div className={`mt-8 ${card}`}>
            <h3 className={h3}>The Old Trail campus</h3>
            {OLD_TRAIL.map((p) => <p key={p} className="mt-3 max-w-3xl text-sm leading-7 text-slate-700">{p}</p>)}
          </div>
        </div>
      </section>

      {/* Membership */}
      <section id="membership" className={`scroll-mt-32 ${section}`} aria-labelledby="jl-membership">
        <div className={wrap}>
          <p className={eyebrow}>The club</p>
          <h2 id="jl-membership" className={h2}>{NAME} membership is optional</h2>
          <p className={lead}>
            <strong className="text-slate-900">Non-golfers can buy here without joining anything.</strong> Buying the home
            and joining the Jonathan’s Landing Golf Club are two separate decisions, with separate costs.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MEMBERSHIP_POINTS.map((p) => (
              <div key={p.title} className={card}>
                <h3 className="font-semibold text-slate-900">{p.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{p.body}</p>
              </div>
            ))}
          </div>
          <h3 className={`mt-12 ${h3}`}>Membership categories compared</h3>
          <ScrollTable label="Membership categories compared" className="mt-5">
            <table className="w-full min-w-[46rem]">
              <caption className="sr-only">What each membership category includes</caption>
              <thead className="bg-slate-100">
                <tr>
                  <th scope="col" className={th}>Benefit</th>
                  {MEMBERSHIP_COLUMNS.map((c) => <th key={c} scope="col" className={th}>{c}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MEMBERSHIP_ROWS.map((r) => (
                  <tr key={r.benefit}>
                    <th scope="row" className={`${td} text-left font-semibold text-slate-900`}>{r.benefit}</th>
                    {r.cells.map((c, i) => <td key={i} className={td}>{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
          <p className="mt-3 max-w-3xl text-xs leading-6 text-slate-500">
            As described in the club’s membership brochure dated 2024, checked {REVIEWED.facts}. The current website says
            there are four memberships and details Golf and Executive. Names, benefits and availability can change; “Ask”
            means no source we read states it. We publish no fee figures: older brochures are not today’s price.
          </p>
          <details className="group mt-6">
            <summary className={summaryCls}>Eight questions for the membership office</summary>
            <ol className="mt-4 max-w-3xl list-decimal space-y-2 pl-5 text-sm leading-7 text-slate-700">
              {MEMBERSHIP_QUESTIONS.map((q) => <li key={q}>{q}</li>)}
            </ol>
          </details>
          <InquiryLink type="membership-fees" className={`mt-8 ${btnPrimary}`}>{MEMBERSHIP_CTA}</InquiryLink>
        </div>
      </section>

      {/* Boating */}
      <section id="boating" className={`scroll-mt-32 bg-slate-50 ${section}`} aria-labelledby="jl-boating">
        <div className={wrap}>
          <p className={eyebrow}>On the water</p>
          <h2 id="jl-boating" className={h2}>{NAME} boating and marina guide</h2>
          <p className={lead}>
            Waterfront is not the same as ocean access. Before a boat decides the house, find out which of these you are
            actually buying.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WATER_TYPES.map((w) => (
              <div key={w.title} className={card}>
                <h3 className="font-semibold text-slate-900">{w.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{w.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="min-w-0">
              <h3 className={h3}>The marina</h3>
              <dl className="mt-4 space-y-3 text-sm leading-6">
                {MARINA.map((x) => (
                  <div key={x.label} className="border-l-2 border-report-gold pl-4">
                    <dt className="font-semibold text-slate-900">{x.label}</dt>
                    <dd className="text-slate-700">{x.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-xs leading-6 text-slate-500">
                Operator details as listed {REVIEWED.facts}. Directories give different slip sizes; confirm fit with the marina.
              </p>
            </div>
            <div className="min-w-0">
              <h3 className={h3}>The run to the ocean</h3>
              <p className="mt-4 text-sm leading-7 text-slate-700">{ROUTE_NOTE}</p>
              <ScrollTable label="Drawbridges on the route to Jupiter Inlet" className="mt-4">
                <table className="w-full min-w-[30rem]">
                  <caption className="sr-only">Bridges between the community’s stretch of Intracoastal and Jupiter Inlet</caption>
                  <thead className="bg-slate-100">
                    <tr>
                      <th scope="col" className={th}>Bridge</th>
                      <th scope="col" className={th}>Clearance</th>
                      <th scope="col" className={th}>Opens</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {BRIDGES.map((b) => (
                      <tr key={b.name}>
                        <th scope="row" className={`${td} text-left`}>
                          <span className="font-semibold text-slate-900">{b.name}</span>
                          <span className="mt-1 block text-xs font-normal text-slate-600">{b.type}</span>
                        </th>
                        <td className={td}>{b.clearance}</td>
                        <td className={td}>{b.opens}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </ScrollTable>
              <p className="mt-4 text-sm leading-7 text-slate-700">{INLET_NOTE}</p>
              <p className="mt-2 text-xs text-slate-500">
                <ExtLink href={URLS.coastPilotInlet} {...ext} className="underline">NOAA Coast Pilot</ExtLink> ·{' '}
                <ExtLink href={URLS.bridgeRule} {...ext} className="underline">33 CFR 117.261</ExtLink> ·{' '}
                <ExtLink href={URLS.poaPier} {...ext} className="underline">Association pier guidelines</ExtLink>
              </p>
            </div>
          </div>
          <details className="group mt-8">
            <summary className={summaryCls}>Boating buyer’s checklist</summary>
            <dl className="mt-5 grid gap-x-8 gap-y-4 md:grid-cols-2 lg:grid-cols-4">
              {BOAT_CHECKLIST.map((c) => (
                <div key={c.item} className="border-l-2 border-report-gold pl-4">
                  <dt className="text-sm font-semibold text-slate-900">{c.item}</dt>
                  <dd className="text-sm leading-6 text-slate-600">{c.why}</dd>
                </div>
              ))}
            </dl>
          </details>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <InquiryLink type="boat-fit">{BOAT_CTA}</InquiryLink>
            <InquiryLink type="boating-guide" className={btnOutline}>Request the Waterfront &amp; Boating Guide</InquiryLink>
          </div>
        </div>
      </section>

      {/* Clubhouses and lifestyle */}
      <section id="lifestyle" className={`scroll-mt-32 ${section}`} aria-labelledby="jl-lifestyle">
        <div className={wrap}>
          <p className={eyebrow}>Day to day</p>
          <h2 id="jl-lifestyle" className={h2}>What comes with the home, and what takes a membership</h2>
          <p className={lead}>Not every resident can use every facility. This is the line.</p>
          {LIFESTYLE.map((g) => (
            <div key={g.group} className="mt-10">
              <h3 className={h3}>{g.group}</h3>
              <p className="mt-1 text-sm text-slate-500">{g.who}</p>
              <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {g.items.map((i) => (
                  <div key={i.title} className={card}>
                    <p className="font-semibold text-slate-900">{i.title}</p>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{i.body}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Costs */}
      <section id="costs" className={`scroll-mt-32 bg-slate-50 ${section}`} aria-labelledby="jl-costs">
        <div className={wrap}>
          <p className={eyebrow}>Ownership</p>
          <h2 id="jl-costs" className={h2}>{NAME} HOA fees, associations and the cost of owning</h2>
          <p className={lead}>{COST_NOTE}</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COSTS.map((g) => (
              <div key={g.group} className={card}>
                <h3 className="font-semibold text-slate-900">{g.group}</h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-report-gold-text">{g.owed}</p>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
                  {g.items.map((i) => <li key={i} className="flex gap-3">{bullet}<span>{i}</span></li>)}
                </ul>
              </div>
            ))}
          </div>
          <h3 className={`mt-12 ${h3}`}>Community-wide rules buyers ask about</h3>
          <dl className="mt-5 grid gap-x-8 gap-y-5 md:grid-cols-2 lg:grid-cols-3">
            {MASTER_RULES.map((r) => (
              <div key={r.title} className="border-l-2 border-report-gold pl-4">
                <dt className="text-sm font-semibold text-slate-900">{r.title}</dt>
                <dd className="text-sm leading-6 text-slate-600">{r.body}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 max-w-3xl text-sm leading-7 text-slate-600">
            <ExtLink href={URLS.poaRules} {...ext} className={textLink}>Association rules ↗</ExtLink>{' · '}
            <ExtLink href={URLS.poaTransferFee} {...ext} className={textLink}>Transfer fee amendment ↗</ExtLink>{' · '}
            <ExtLink href={URLS.floodMaps} {...ext} className={textLink}>FEMA flood maps ↗</ExtLink>. A sale resets the assessed value for
            property tax, so do not budget from the seller’s bill.
          </p>
          <InquiryLink type="ownership-costs" className={`mt-6 ${btnPrimary}`} />
        </div>
      </section>

      {/* Condos */}
      <section id="condos" className={`scroll-mt-32 ${section}`} aria-labelledby="jl-condos">
        <div className={wrap}>
          <p className={eyebrow}>Condominium villages</p>
          <h2 id="jl-condos" className={h2}>Condo due diligence: Southporte, The Anchorage, Waterbend, Trader’s Crossing and West Bay</h2>
          <div className="mt-4 max-w-3xl space-y-4 leading-8 text-slate-600">
            {CONDO_LAW.map((p) => <p key={p}>{p}</p>)}
            <p className="text-sm">
              <ExtLink href={URLS.milestone} {...ext} className={textLink}>Florida Statutes 553.899 ↗</ExtLink>{' · '}
              <ExtLink href={URLS.condoAct} {...ext} className={textLink}>718.112 ↗</ExtLink>{' · '}
              <ExtLink href={URLS.dbpr} {...ext} className={textLink}>State inspection summary ↗</ExtLink> · Read {REVIEWED.facts}; have your attorney confirm how it applies.
            </p>
          </div>
          <dl className="mt-8 grid gap-x-8 gap-y-4 md:grid-cols-2 lg:grid-cols-4">
            {CONDO_CHECKS.map((c) => (
              <div key={c.item} className="border-l-2 border-report-gold pl-4">
                <dt className="text-sm font-semibold text-slate-900">{c.item}</dt>
                <dd className="text-sm leading-6 text-slate-600">{c.why}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <InquiryLink type="condo-checklist">Request the Condo Buyer Checklist</InquiryLink>
            <ExtLink href={jlSearchUrl(JL_SCOPE, { propertyTypes: ['condo'] })} {...ext} className={btnOutline}>Search condos for sale</ExtLink>
          </div>
        </div>
      </section>

      {/* Market */}
      <section id="market" className={`scroll-mt-32 bg-slate-50 ${section}`} aria-labelledby="jl-market">
        <div className={wrap}>
          <p className={eyebrow}>{NAME} only</p>
          <h2 id="jl-market" className={h2}>The {NAME} market, past twelve months</h2>
          <p className={lead}>
            {m.all.count} closed sales from {REVIEWED.salesFrom} to {REVIEWED.salesTo}, from the MLS feed behind our search.
            These are community figures, not Jupiter averages. Active inventory is the live count above.
          </p>
          <ScrollTable label="Closed sales by home type" className="mt-8">
            <table className="w-full min-w-[40rem]">
              <caption className="sr-only">Closed sales in Jonathan’s Landing by home type</caption>
              <thead className="bg-slate-100">
                <tr>
                  {['Home type', 'Sales', 'Median price', 'Median per sq ft', 'Median days, listing to close'].map((x) => <th key={x} scope="col" className={th}>{x}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {([['All homes', m.all], ['Single-family', m.byType.single], ['Villas and townhomes', m.byType.attached], ['Condominiums', m.byType.condo]] as const).map(([label, s]) => (
                  <tr key={label}>
                    <th scope="row" className={`${td} text-left font-semibold text-slate-900`}>{label}</th>
                    <td className={td}>{s.count}</td>
                    <td className={td}>{money(s.medianPrice)}</td>
                    <td className={td}>{money(s.medianPpsf)}</td>
                    <td className={td}>{s.medianDays}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
          <p className="mt-3 max-w-3xl text-xs leading-6 text-slate-500">
            Home type follows the village. A home entered in several MLS systems is counted once.{' '}
            {m.unassigned ? `${m.unassigned} sales could not be placed in a village. ` : ''}Small groups swing widely, and a median
            is not a value for any one home.
          </p>
          <h3 className={`mt-12 ${h3}`}>Recently sold in {NAME}</h3>
          <div className="mt-5">
            <SoldListings search={jlSoldSearch(12)} count={6} community={CRM_NAME} scope={JL_SCOPE} fullSearchUrl={jlSoldSearchUrl()} />
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <InquiryLink type="closed-sales">Request Recent Closed Sales by Village</InquiryLink>
            <ExtLink href={jlSoldSearchUrl()} {...ext} className={btnOutline}>All sales in the full search</ExtLink>
          </div>
        </div>
      </section>

      {/* Compare */}
      <section id="compare" className={`scroll-mt-32 ${section}`} aria-labelledby="jl-compare">
        <div className={wrap}>
          <p className={eyebrow}>Compare</p>
          <h2 id="jl-compare" className={h2}>{NAME} compared with nearby communities</h2>
          <p className={lead}>The difference that matters most to many buyers: coastal gated living with boating and golf, and no required golf membership.</p>
          <ScrollTable label="Nearby communities compared" className="mt-8">
            <table className="w-full min-w-[56rem]">
              <caption className="sr-only">Jonathan’s Landing compared with nearby golf and waterfront communities</caption>
              <thead className="bg-slate-100">
                <tr>
                  {['Community', 'Membership', 'Golf', 'Boating', 'Homes', 'How it differs'].map((x) => <th key={x} scope="col" className={th}>{x}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr className="bg-report-gold/10">
                  <th scope="row" className={`${td} text-left font-semibold text-slate-900`}>{NAME}</th>
                  {[COMPARE_SELF.membership, COMPARE_SELF.golf, COMPARE_SELF.boating, COMPARE_SELF.homes, COMPARE_SELF.note].map((x) => <td key={x} className={td}>{x}</td>)}
                </tr>
                {COMPARE.map((c) => (
                  <tr key={c.name}>
                    <th scope="row" className={`${td} text-left`}><Link href={c.href} className={textLink}>{c.name}</Link></th>
                    <td className={td}>{c.membership}</td>
                    <td className={td}>{c.golf}</td>
                    <td className={td}>{c.boating}</td>
                    <td className={td}>{c.homes}</td>
                    <td className={td}>{c.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
          <p className="mt-3 max-w-3xl text-xs leading-6 text-slate-500">
            A summary from each community’s public material and our own guides, checked {REVIEWED.facts}. Membership rules,
            fees, beach access and maintenance differ; confirm each in writing.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
            <InquiryLink type="club-options" className={btnOutline} />
            <Link href="/communities/jupiter" className={`text-sm ${textLink}`}>All Jupiter communities →</Link>
          </div>
        </div>
      </section>

      {/* Location */}
      <section id="location" className={`scroll-mt-32 bg-slate-50 ${section}`} aria-labelledby="jl-location">
        <div className={wrap}>
          <p className={eyebrow}>Location</p>
          <h2 id="jl-location" className={h2}>Beaches, Riverwalk and the airport</h2>
          <p className={lead}>Approximate road distance and driving time without traffic, from the middle of the community. Your village and gate will change the short trips.</p>
          <ul className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {DRIVES.map((d) => (
              <li key={d.place} className="flex justify-between gap-4 border-b border-slate-200 py-3 text-sm">
                {d.href ? <Link href={d.href} className={textLink}>{d.place}</Link> : <span className="text-slate-900">{d.place}</span>}
                <span className="whitespace-nowrap text-slate-600">{d.miles} mi · {d.minutes} min</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-sm leading-7 text-slate-600">
            {JURISDICTION} School assignments follow the address and can change:{' '}
            <ExtLink href={URLS.schools} {...ext} className={textLink}>Find My School ↗</ExtLink>
          </p>
        </div>
      </section>

      <SchoolsEducation slug="jonathans-landing" parentCitySlug="jupiter" />

      {/* FAQs */}
      <section id="faqs" className={`scroll-mt-32 ${section}`} aria-labelledby="jl-faqs">
        <div className={wrap}>
          <p className={eyebrow}>Buyer questions</p>
          <h2 id="jl-faqs" className={h2}>{NAME} FAQs</h2>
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
                {f.varies && <p className="mt-2 text-xs font-semibold text-report-gold-text">Depends on the property, association or date: confirm it.</p>}
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* The one form */}
      <section id={INQUIRY_ID} className={`scroll-mt-32 bg-navy-950 ${section}`} aria-labelledby="jl-inquiry">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_minmax(0,30rem)] lg:items-start`}>
          <div className="text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">Ask DO Homes Group</p>
            <h2 id="jl-inquiry" className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl">Which village fits you?</h2>
            <p className="mt-4 max-w-xl leading-8 text-white/90">
              Tell us the home, the golf and the boat you have in mind. We will narrow the villages, gather the current
              documents and arrange the showings.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-white/90">
              <li>· The buyer guide to all 27 villages</li>
              <li>· Current membership information</li>
              <li>· Homes checked against your boat</li>
              <li>· Recent sales, condo checklist or a private tour</li>
            </ul>
            <p className="mt-6 text-sm text-white/85">
              Would you rather talk? Call <a href="tel:+15617837733" className="font-semibold text-white underline underline-offset-4">(561) 783-7733</a>.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-card sm:p-8">
            <ClubInquiry
              community={CRM_NAME}
              defaultType="buyer-guide"
              types={['buyer-guide', 'membership-fees', 'boat-fit', 'boating-guide', 'village-comparison', 'closed-sales', 'condo-checklist', 'ownership-costs', 'club-options', 'private-tour', 'listing-alerts', 'home-valuation']}
              addressTypes={['home-valuation', 'private-tour']}
              labels={{ 'buyer-guide': GUIDE_CTA, 'membership-fees': MEMBERSHIP_CTA, 'boat-fit': BOAT_CTA, 'listing-alerts': 'Receive New Jonathan’s Landing Listings', 'club-options': 'Compare Clubs and Communities' }}
            />
          </div>
        </div>
      </section>

      <section className={section} aria-labelledby="jl-authors">
        <div className={wrap}>
          <p className={eyebrow}>Who is behind this guide</p>
          <h2 id="jl-authors" className={h2}>Researched and reviewed by DO Homes Group</h2>
          <div className="mt-5">
            <ReviewedBy community={NAME} reviewed={REVIEWED.facts} quotes={agentQuotes[JL_SLUG]} />
          </div>
        </div>
      </section>

      <section id="sources" className={`scroll-mt-32 border-t border-slate-200 ${section}`} aria-labelledby="jl-sources">
        <div className={wrap}>
          <p className={eyebrow}>Research and sources</p>
          <h2 id="jl-sources" className={h2}>Where this page’s facts come from</h2>
          <details className="group mt-5">
            <summary className={summaryCls}>Sources and what we could not confirm</summary>
            <div className="mt-6">
              <SourceRegister groups={SOURCES} notVerified={NOT_VERIFIED} reviewed={REVIEWED.facts} recordsDate={REVIEWED.records} />
            </div>
          </details>
          <p className="mt-10 text-xs leading-6 text-slate-500">
            This page is for information only and is not legal, tax, insurance, engineering or financial advice. Club
            terms, association rules and assessments, flood maps, bridge schedules and school assignments change. Verify
            anything that matters with the club, the association, the marina, your insurer and your own advisers before
            you sign. DO Homes Group is not affiliated with the Jonathan’s Landing Golf Club, the property owners
            association or the marina. DO Homes Group at Premier Brokers International is committed to Equal Housing
            Opportunity.
          </p>
        </div>
      </section>
    </div>
  )
}
