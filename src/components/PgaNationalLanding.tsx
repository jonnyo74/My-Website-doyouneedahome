import ExtLink from '@/components/ExtLink'
import Image from 'next/image'
import Link from 'next/link'
import ClubInquiry from '@/components/clubCommunity/ClubInquiry'
import ClubQuickFacts from '@/components/clubCommunity/ClubQuickFacts'
import InquiryLink from '@/components/clubCommunity/InquiryLink'
import ReviewedBy from '@/components/clubCommunity/ReviewedBy'
import ScrollTable from '@/components/clubCommunity/ScrollTable'
import SourceRegister from '@/components/clubCommunity/SourceRegister'
import { INQUIRY_ID, btnGhostDark, btnOutline, btnPrimary, card, eyebrow, h2, h3, lead, section, td, textLink, th, wrap } from '@/components/clubCommunity/ui'
import PgaCompare from '@/components/pga/PgaCompare'
import PgaListings from '@/components/pga/PgaListings'
import PgaMapSection from '@/components/pgaMap/PgaMapSection'
import type { ClubInquiryType } from '@/lib/clubInquiry'
import { HUB_PATH as CLUBS_HUB_PATH } from '@/lib/countryClubs'
import {
  AMENITIES,
  COURSES,
  FORMS,
  GOLF_NOTES,
  GUIDE_GROUPS,
  GUIDE_LIST,
  HEROES,
  HUB_BANDS,
  HUB_FACTS,
  HUB_FAQS,
  HUB_HISTORY,
  HUB_INTRO,
  HUB_META,
  HUB_NAME,
  HUB_PATH,
  HUB_SEARCH_URL,
  HUB_SOURCE_GROUPS,
  MEMBERSHIP,
  NEARBY,
  REVIEWED,
  SMALL_SAMPLE,
  SOURCES,
  formOf,
  golfExposure,
  hubBandSearchUrl,
  moneyShort,
  saleRange,
  waterExposure,
  yearsBuilt,
} from '@/lib/pgaNational'
import type { CompareRow } from '@/lib/pgaCompare'
import { NEIGHBORHOODS, TOTAL_HOMES } from '@/lib/pgaNationalMap'
import { SITE_URL } from '@/lib/site'
import SchoolsEducation from '@/components/SchoolsEducation'

// The PGA National hub. Facts and copy live in lib/pgaNational; counts, sizes,
// sales and the map come from county records through lib/pgaNationalMap. Built
// from the Abacoa hub (components/AbacoaLanding) and the club-community
// components, so it shares their hero, type, tables, form and source register.

const PAGE = `${SITE_URL}${HUB_PATH}`
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

const JUMP: [string, string][] = [
  ['#listings', 'Homes for sale'],
  ['#pga-map', 'Map'],
  ['#guides', 'All neighborhoods'],
  ['#compare', 'Compare'],
  ['#golf', 'Golf'],
  ['#membership', 'Membership & costs'],
  ['#amenities', 'Amenities'],
  ['#history', 'History'],
  ['#faqs', 'FAQs'],
]

const FORM_TYPES: ClubInquiryType[] = ['neighborhood-match', 'listing-alerts', 'private-showing', 'membership-fees', 'ownership-costs', 'recent-sales', 'home-valuation']
const FORM_LABELS: Partial<Record<ClubInquiryType, string>> = {
  'neighborhood-match': 'Help Me Choose a PGA National Neighborhood',
  'listing-alerts': 'Get New PGA National Listings by Email',
  'private-showing': 'Schedule a PGA National Showing',
  'recent-sales': 'Request Recent Sales for a Neighborhood',
  'home-valuation': 'Request a PGA National Home Valuation',
}

const GALLERY = [
  { src: '/images/pga-national/pga-national-sign-wide.jpg', alt: 'Stone PGA National sign wall with crossed-club medallions and palms behind', caption: 'A PGA National entrance sign. Photo by John Oliver, retouched to remove utility poles.' },
  { src: '/images/pga-national/pga-national-006.jpg', alt: 'Two-storey condominium building with a tile roof and screened balconies at PGA National', caption: 'A condominium building inside PGA National. Photo by John Oliver.' },
  { src: '/images/pga-national/pga-national-sign-closeup.jpg', alt: 'Close view of a PGA National stone sign wall', caption: 'PGA National sign wall. Photo by John Oliver, retouched to remove utility poles.' },
]

const jump = 'rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:border-report-gold-dark'

const COMPARE_ROWS: CompareRow[] = GUIDE_GROUPS.flatMap((group, i) =>
  group.guides.map((g) => {
    const condo = formOf(g) === 'condo'
    const size = g.n.livingArea
    const lot = condo ? null : g.n.lotAcres
    const s = g.n.sales
    return {
      slug: g.slug,
      path: g.path,
      name: g.n.name,
      group: i,
      homes: `${g.n.homes} ${g.noun ?? FORMS[formOf(g)].many}, built ${yearsBuilt(g.n)}`,
      median: s.median,
      salesRange: saleRange(g.n),
      salesNote: s.n === 0 ? 'No median' : `median ${moneyShort(s.median)} · ${s.n} ${s.n === 1 ? 'sale' : 'sales'}${s.n < SMALL_SAMPLE ? ' (small sample)' : ''}`,
      sales: s.n,
      sizeMedian: size?.median ?? null,
      sizeText: size ? `${size.p10.toLocaleString('en-US')} to ${size.p90.toLocaleString('en-US')}` : 'Not available',
      sizeNote: size ? `median ${size.median.toLocaleString('en-US')}${condo ? ', county total area' : ''}` : '',
      lotText: lot ? `${lot.p10.toFixed(2)} to ${lot.p90.toFixed(2)}, median ${lot.median.toFixed(2)}` : 'Condominium: no lot',
      golfWater: g.n.onGolf == null ? 'Condominium: no lot' : `${golfExposure(g.n)}; ${waterExposure(g.n)}`,
      gate: g.gateShort,
      association: `${g.association.replace(/\.$/, '')}. Ask us for current dues.`,
      distinguishing: g.distinguishing,
    }
  }),
)

export default function PgaNationalLanding() {
  const hero = HEROES.bearTrap
  const names = Object.fromEntries(NEIGHBORHOODS.map((n) => [n.key, n.name]))

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      ['Home', `${SITE_URL}/`],
      ['Palm Beach Gardens', `${SITE_URL}/communities/palm-beach-gardens`],
      [HUB_NAME, PAGE],
    ].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
  }
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HUB_FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  const listSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'PGA National neighborhood guides',
    itemListElement: GUIDE_LIST.map((g, i) => ({ '@type': 'ListItem', position: i + 1, name: g.n.name, url: `${SITE_URL}${g.path}` })),
  }
  const placeSchema = {
    '@context': 'https://schema.org',
    '@type': 'Place',
    name: HUB_NAME,
    url: PAGE,
    description: HUB_META.description,
    address: { '@type': 'PostalAddress', addressLocality: 'Palm Beach Gardens', addressRegion: 'FL', postalCode: '33418', addressCountry: 'US' },
    geo: { '@type': 'GeoCoordinates', latitude: 26.826, longitude: -80.146 },
  }

  const emptyState = (
    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <InquiryLink type="listing-alerts" className={btnPrimary}>Send Me PGA National Listings</InquiryLink>
      <ExtLink href={HUB_SEARCH_URL} {...ext} className={btnOutline}>Open the PGA National search</ExtLink>
    </div>
  )

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(placeSchema) }} />

      {/* Hero: same frame and overlay as the Abacoa hub */}
      <section className="relative isolate flex min-h-[560px] items-end overflow-hidden bg-navy-950 lg:min-h-[620px]">
        <Image src={hero.src} alt={hero.alt} fill priority sizes="100vw" className="-z-10 object-cover object-[50%_52%]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/65 to-navy-950/25" />
        <div className="mx-auto w-full max-w-7xl px-6 pb-12 pt-28 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-white/85">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/communities/palm-beach-gardens" className="hover:text-white">Palm Beach Gardens</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">{HUB_NAME}</li>
            </ol>
          </nav>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-report-gold-light">Golf community · Palm Beach Gardens, Florida</p>
          <h1 className="mt-3 font-serif text-5xl font-semibold leading-[1.05] text-white sm:text-6xl">{HUB_META.heading}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-white/90">
            {NEIGHBORHOODS.length} neighborhoods around five golf courses, mapped from county records, with what is for sale in each today.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <a href="#listings" className={btnPrimary}>View Homes for Sale</a>
            <a href="#pga-map" className={btnGhostDark}>Explore the Neighborhood Map</a>
          </div>
          <p className="mt-5 text-xs text-white/75">{hero.caption}</p>
        </div>
      </section>

      {/* Listings */}
      <section id="listings" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="pga-listings">
        <div className={wrap}>
          <p className={eyebrow}>Live MLS feed</p>
          <h2 id="pga-listings" className={h2}>PGA National homes for sale</h2>
          <p className={lead}>
            Every active listing at a PGA National address, highest price first. Each card names its neighborhood. Filter by price here, or
            open a neighborhood guide for that neighborhood’s homes alone.
          </p>
          <div className="mt-8">
            <PgaListings
              name={HUB_NAME}
              bands={HUB_BANDS}
              pageSize={9}
              names={names}
              fullSearchUrl={HUB_SEARCH_URL}
              fullSearchLabel="Open the PGA National search on our search site"
              empty={emptyState}
            />
          </div>
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm font-semibold text-slate-900">Search PGA National by price on our full search site</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {HUB_BANDS.map((b) => (
                <li key={b.label}>
                  <ExtLink href={hubBandSearchUrl(b)} {...ext} className="inline-flex rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-report-gold hover:text-gold-600">
                    {b.label}
                  </ExtLink>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs leading-6 text-slate-500">
              The search site finds homes by the community name the listing agent typed, so it can miss a home entered under a neighborhood
              or plat name. The cards above are matched by address and do not have that gap.
            </p>
          </div>
        </div>
      </section>

      {/* Jump links */}
      <nav aria-label="On this page" className="border-b border-slate-200 bg-white px-6 py-3 sm:px-8">
        <ul className={`${wrap} flex gap-x-5 gap-y-2 overflow-x-auto whitespace-nowrap text-sm font-semibold text-slate-700 sm:flex-wrap`}>
          {JUMP.map(([href, label]) => (
            <li key={href}><ExtLink href={href} className="hover:text-gold-700">{label}</ExtLink></li>
          ))}
        </ul>
      </nav>

      {/* Intro and at a glance */}
      <section id="overview" className={`scroll-mt-24 ${section}`} aria-labelledby="pga-overview">
        <div className={wrap}>
          <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
            <div>
              <p className={eyebrow}>The community</p>
              <h2 id="pga-overview" className={h2}>What PGA National is</h2>
              <div className="mt-5 space-y-4 leading-8 text-slate-600">
                {HUB_INTRO.map((p) => (<p key={p.slice(0, 32)}>{p}</p>))}
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <InquiryLink type="neighborhood-match" className={btnPrimary}>Help Me Choose a Neighborhood</InquiryLink>
                <a href="#compare" className={btnOutline}>Compare All {GUIDE_LIST.length} Neighborhoods</a>
              </div>
            </div>
            <div>
              <p className={eyebrow}>At a glance</p>
              <h2 className={h2}>PGA National at a glance</h2>
              <div className="mt-6">
                <ClubQuickFacts facts={HUB_FACTS} caption="PGA National quick facts, each with its source" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className={section} aria-labelledby="pga-map-h">
        <div className={wrap}>
          <p className={eyebrow}>Community map</p>
          <h2 id="pga-map-h" className={h2}>Where each neighborhood is</h2>
          <p className={lead}>
            Drawn from Palm Beach County parcels, road centerlines and waterbodies. All {GUIDE_LIST.length} neighborhoods are outlined in gold. Tap an
            outline for its name and guide, or use the labels.
          </p>
          <div className="mt-8">
            <PgaMapSection view={{ view: 'hub' }} id="pga-map" />
          </div>
        </div>
      </section>

      {/* Neighborhood guides: the full directory, by home type */}
      <section id="guides" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="pga-guides">
        <div id="directory" className={`scroll-mt-24 ${wrap}`}>
          <p className={eyebrow}>Neighborhood guides</p>
          <h2 id="pga-guides" className={h2}>All {GUIDE_LIST.length} PGA National neighborhoods</h2>
          <p className={lead}>
            {TOTAL_HOMES.toLocaleString('en-US')} homes in all. Each guide has that neighborhood’s own listings, its map, home sizes from
            county records, 24 months of recorded sales, its gate and its association. They are grouped by home type.
          </p>
          <nav aria-label="Jump to a home type" className="mt-5 flex flex-wrap gap-2">
            {GUIDE_GROUPS.map((group, i) => (
              <ExtLink key={group.label} href={`#guides-${i}`} className={jump}>{group.label} ({group.guides.length})</ExtLink>
            ))}
          </nav>
          {GUIDE_GROUPS.map((group, i) => (
            <div key={group.label} id={`guides-${i}`} className="mt-10 scroll-mt-32">
              <h3 className={h3}>{group.label}</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                {group.guides.map((g) => (
                  <li key={g.slug}>
                    <Link href={g.path} className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-card transition hover:border-report-gold-dark sm:p-6">
                      <span className="font-serif text-xl font-semibold text-slate-900 group-hover:text-gold-700 sm:text-2xl">{g.n.name}</span>
                      <span className="mt-2 hidden text-sm leading-7 text-slate-600 sm:block">{g.tagline}</span>
                      <span className="mt-1 text-xs leading-5 text-slate-500 sm:mt-auto sm:pt-4">
                        {g.n.homes} {g.noun ?? FORMS[formOf(g)].many} · built {yearsBuilt(g.n)} · median recorded sale {g.n.sales.median ? moneyShort(g.n.sales.median) : 'n/a'}
                        {g.n.sales.n < SMALL_SAMPLE ? ` (${g.n.sales.n} ${g.n.sales.n === 1 ? 'sale' : 'sales'})` : ''}
                      </span>
                      <span className="mt-3 hidden text-sm font-semibold text-gold-600 sm:block">{g.n.name} homes and guide →</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className="mt-8 max-w-3xl text-xs leading-6 text-slate-500">
            Names follow the PGA Property Owners Association’s list. Home counts are county residential parcels and can differ slightly
            from an association’s own count. Devonshire, a life-care campus with its own gate, and the commercial parcels are inside PGA
            National but are not listed. Grouping is ours, from the association’s description of each neighborhood and the county land use.
          </p>
        </div>
      </section>

      {/* Comparison */}
      <section id="compare" className={`scroll-mt-24 ${section}`} aria-labelledby="pga-compare">
        <div className={wrap}>
          <p className={eyebrow}>Side by side</p>
          <h2 id="pga-compare" className={h2}>Compare the neighborhoods</h2>
          <p className={lead}>
            Filter by home type or budget, then sort. Budgets go by the median of warranty deeds recorded from {REVIEWED.salesFrom} to{' '}
            {REVIEWED.salesTo}. Sizes show the middle 80 percent of homes; condominium sizes are county total area, which is not the same
            as area under air.
          </p>
          <PgaCompare rows={COMPARE_ROWS} groups={GUIDE_GROUPS.map((g) => g.label)} />
          <p className="mt-4 max-w-3xl text-xs leading-6 text-slate-500">
            Source: Palm Beach County parcel and Property Appraiser records read {REVIEWED.records}; gates and associations from the PGA
            Property Owners Association and the City of Palm Beach Gardens. “Touch” means the lot shares a boundary with a golf course parcel
            or a county-mapped lake or canal. A median from fewer than {SMALL_SAMPLE} sales describes those sales only.
          </p>
          <InquiryLink type="neighborhood-match" className={`mt-6 ${btnPrimary}`}>Help Me Choose a Neighborhood</InquiryLink>
        </div>
      </section>

      {/* Golf */}
      <section id="golf" className={`scroll-mt-24 ${section}`} aria-labelledby="pga-golf">
        <div className={wrap}>
          <p className={eyebrow}>Golf</p>
          <h2 id="pga-golf" className={h2}>The golf courses</h2>
          <p className={lead}>
            The resort lists five courses on site. A sixth, several miles away, is being rebuilt as a separate private club. Names have
            changed more than once, so older descriptions may not match.
          </p>
          <ScrollTable label="PGA National golf courses" className="mt-8">
            <table className="w-full min-w-[56rem]">
              <caption className="sr-only">PGA National golf courses: designer, year opened, par and yardage, location and notes</caption>
              <thead className="bg-slate-100">
                <tr>
                  {['Course', 'Designer', 'Opened', 'Card', 'Where', 'Notes'].map((c) => (
                    <th key={c} scope="col" className={th}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {COURSES.map((c) => (
                  <tr key={c.name}>
                    <th scope="row" className={`${td} text-left font-semibold text-slate-900`}>{c.name}</th>
                    <td className={td}>{c.designer}</td>
                    <td className={td}>{c.opened}</td>
                    <td className={td}>{c.card}</td>
                    <td className={td}>{c.where}</td>
                    <td className={td}>{c.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {GOLF_NOTES.map((t, i) => (
              <div key={t.slice(0, 24)} className={card}>
                <h3 className="font-serif text-xl font-semibold text-slate-900">{['The Bear Trap', 'Who can play', 'Living on the course'][i]}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{t}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-slate-500">
            Course details from the resort’s course list, read {REVIEWED.facts}. Verify tee-time and guest policies with the club.
          </p>
          <p className="mt-2 text-xs text-slate-500">
            The rebuilt Estate course runs through a separate community, <Link href="/communities/bay-hill-estates" className={textLink}>Bay Hill Estates</Link>, which has its own guide and is not part of PGA National.
          </p>
        </div>
      </section>

      {/* Membership and costs */}
      <section id="membership" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="pga-membership">
        <div className={wrap}>
          <p className={eyebrow}>Membership and ownership</p>
          <h2 id="pga-membership" className={h2}>Club membership and what owners pay</h2>
          <div className="mt-5 max-w-3xl space-y-4 leading-8 text-slate-600">
            {MEMBERSHIP.intro.map((p) => (<p key={p.slice(0, 32)}>{p}</p>))}
          </div>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {MEMBERSHIP.layers.map((l, i) => (
              <div key={l.title} className={card}>
                <h3 className={h3}>{i + 1}. {l.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{l.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-3xl rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-7 text-slate-700">{MEMBERSHIP.disclaimer}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <InquiryLink type="membership-fees" className={btnPrimary}>Request Current Membership Fees</InquiryLink>
            <InquiryLink type="ownership-costs" className={btnOutline}>Request Ownership Costs for a Home</InquiryLink>
          </div>
          <p className="mt-6 text-sm text-slate-600">
            Weighing clubs where membership comes with the home?{' '}
            <Link href={CLUBS_HUB_PATH} className={textLink}>Compare Palm Beach County country club communities →</Link>
          </p>
        </div>
      </section>

      {/* Amenities */}
      <section id="amenities" className={`scroll-mt-24 ${section}`} aria-labelledby="pga-amenities">
        <div className={wrap}>
          <p className={eyebrow}>Amenities and lifestyle</p>
          <h2 id="pga-amenities" className={h2}>What is here, and who can use it</h2>
          <p className={lead}>
            Owning a home in PGA National gives you the address, the gates and the POA parks. The courses, courts and resort pool belong to
            the resort and its club, and each has its own rule about who may use it.
          </p>
          <ScrollTable label="PGA National amenities and who can use each" className="mt-8">
            <table className="w-full min-w-[46rem]">
              <caption className="sr-only">PGA National amenities, who has access to each, and details</caption>
              <thead className="bg-slate-100">
                <tr>
                  {['Amenity', 'Who can use it', 'Details'].map((c) => (<th key={c} scope="col" className={th}>{c}</th>))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {AMENITIES.map((a) => (
                  <tr key={a.name}>
                    <th scope="row" className={`${td} w-44 text-left font-semibold text-slate-900`}>{a.name}</th>
                    <td className={`${td} w-56`}>{a.who}</td>
                    <td className={td}>{a.text}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
          <ul className="mt-10 grid gap-4 sm:grid-cols-3">
            {GALLERY.map((p) => (
              <li key={p.src}>
                <figure>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
                  </div>
                  <figcaption className="mt-2 text-xs leading-5 text-slate-500">{p.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-slate-500">
            Schools: assignment follows the address and boundaries change. Check any home with the{' '}
            <ExtLink href={SOURCES.schools} {...ext} className="underline underline-offset-2 hover:text-slate-700">School District of Palm Beach County boundary maps</ExtLink>.
          </p>
        </div>
      </section>

      {/* History */}
      <section id="history" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="pga-history">
        <div className={wrap}>
          <p className={eyebrow}>History and development</p>
          <h2 id="pga-history" className={h2}>How PGA National came to be</h2>
          <p className={lead}>
            The community was built through the 1980s and 1990s around a resort that was, for four decades, the home of the PGA of America.
            The association left in 2022; the name, the courses and the tournament stayed.
          </p>
          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {HUB_HISTORY.map((e) => (
              <li key={e.year} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
                <span className="w-24 flex-shrink-0 font-serif text-lg font-semibold text-report-gold-text">{e.year}</span>
                <span className="text-sm leading-7 text-slate-700">{e.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Nearby */}
      <section id="nearby" className={`scroll-mt-24 ${section}`} aria-labelledby="pga-nearby">
        <div className={wrap}>
          <p className={eyebrow}>Keep exploring</p>
          <h2 id="pga-nearby" className={h2}>Communities buyers compare with PGA National</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {NEARBY.map((c) => (
              <li key={c.slug}>
                <Link href={`/communities/${c.slug}`} className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-card transition hover:border-report-gold-dark">
                  <span className="font-serif text-lg font-semibold text-slate-900 group-hover:text-gold-700">{c.name}</span>
                  <span className="mt-1.5 text-sm leading-6 text-slate-600">{c.note}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-slate-600">
            <Link href={CLUBS_HUB_PATH} className={textLink}>Compare every Palm Beach County country club community →</Link>
          </p>
        </div>
      </section>

      <SchoolsEducation slug="pga-national" parentCitySlug="palm-beach-gardens" />

      {/* FAQ */}
      <section id="faqs" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="pga-faq">
        <div className="mx-auto max-w-4xl">
          <h2 id="pga-faq" className={h2}>Questions about PGA National</h2>
          <dl className="mt-8 space-y-4">
            {HUB_FAQS.map((f) => (
              <div key={f.q} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
                <dt className="font-semibold text-slate-900">{f.q}</dt>
                <dd className="mt-2 text-sm leading-7 text-slate-600">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* The one form on the page */}
      <section id={INQUIRY_ID} className={`scroll-mt-24 ${section}`} aria-labelledby="pga-form">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div>
            <p className={eyebrow}>Ask us</p>
            <h2 id="pga-form" className={h2}>Ask about PGA National</h2>
            <p className="mt-4 leading-8 text-slate-600">
              Buying, selling or just narrowing it down: pick what you need and it comes to John Oliver and Christine Dekant of DO Homes
              Group at Premier Brokers International. We answer personally, usually the same day.
            </p>
            <ul className="mt-6 space-y-2 text-sm leading-7 text-slate-600">
              <li>A short list of neighborhoods that fit your budget and how you would use the club</li>
              <li>New listings by email, for the whole community or one neighborhood</li>
              <li>Current club and association costs for a specific home</li>
              <li>A valuation if you own here</li>
            </ul>
            <p className="mt-6 text-sm text-slate-600">
              Selling? <Link href="/sell" className={textLink}>See how we sell homes →</Link>
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
            <ClubInquiry
              community={HUB_NAME}
              defaultType="neighborhood-match"
              types={FORM_TYPES}
              labels={FORM_LABELS}
              addressTypes={['home-valuation', 'ownership-costs', 'private-showing']}
              requiredAddressTypes={['home-valuation']}
            />
          </div>
        </div>
      </section>

      {/* Who wrote this, and the sources */}
      <section className={`bg-slate-50 ${section}`} aria-labelledby="pga-about">
        <div className={wrap}>
          <p className={eyebrow}>About this guide</p>
          <h2 id="pga-about" className={h2}>Who wrote this, and where the facts come from</h2>
          <div className="mt-6">
            <ReviewedBy community={HUB_NAME} reviewed={REVIEWED.facts} />
          </div>
          <div className="mt-12">
            <SourceRegister groups={HUB_SOURCE_GROUPS} reviewed={REVIEWED.facts} recordsDate={REVIEWED.records} />
          </div>
          <p className="mt-10 text-xs leading-6 text-slate-500">
            Association rules, fees, gate procedures, club terms, course names and school assignments change and are given for information
            only. Verify anything that matters to your decision with the association, the club, the School District and the City of Palm
            Beach Gardens. DO Homes Group at Premier Brokers International is not affiliated with PGA National Resort, its club, the PGA of
            America, the PGA Tour or any association. Equal Housing Opportunity.
          </p>
        </div>
      </section>
    </div>
  )
}
