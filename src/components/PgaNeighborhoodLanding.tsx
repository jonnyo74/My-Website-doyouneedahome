import Image from 'next/image'
import Link from 'next/link'
import ClubInquiry from '@/components/clubCommunity/ClubInquiry'
import InquiryLink from '@/components/clubCommunity/InquiryLink'
import { INQUIRY_ID, btnGhostDark, btnOutline, btnPrimary, card, eyebrow, h2, h3, lead, section, textLink, wrap } from '@/components/clubCommunity/ui'
import PgaListings from '@/components/pga/PgaListings'
import PgaMapSection from '@/components/pgaMap/PgaMapSection'
import type { ClubInquiryType } from '@/lib/clubInquiry'
import {
  FORMS,
  GUIDE_LIST,
  HEROES,
  HUB_NAME,
  HUB_PATH,
  MEMBERSHIP,
  REVIEWED,
  SMALL_SAMPLE,
  SOURCES,
  countySummary,
  formOf,
  getGuide,
  money,
  moneyShort,
} from '@/lib/pgaNational'
import { SITE_URL } from '@/lib/site'

// One template for every PGA National neighborhood page. All copy and figures
// come from lib/pgaNational (hand-written, sourced) and lib/pgaNationalMap
// (county records); nothing about a neighborhood is written in this file.
// Built on the Abacoa village page (components/AbacoaVillageLanding) and the
// club-community components.

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

const CHECKLIST = [
  'The neighborhood association’s current budget, dues and what they cover',
  'The master association’s current assessment and any amount due at closing',
  'Reserves, and any special assessment passed or under discussion',
  'Rental, pet, vehicle and exterior-change rules in the neighborhood’s documents',
  'The application: who must approve the sale, the fee and how long it takes',
  'Club membership, if you want it: category, joining fee, dues and any waiting list',
]

const longDate = (iso: string | null) =>
  iso ? new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }) : 'none'

export default function PgaNeighborhoodLanding({ slug }: { slug: string }) {
  const g = getGuide(slug)
  if (!g) return null
  const n = g.n
  const hero = HEROES[g.hero]
  const page = `${SITE_URL}${g.path}`
  const related = g.related.map((s) => getGuide(s)).filter((x): x is NonNullable<typeof x> => Boolean(x))
  const s = n.sales
  const small = s.n < SMALL_SAMPLE
  const form = formOf(g)
  const condo = form === 'condo'
  const homeForm = FORMS[form]
  const checklist = [...CHECKLIST, ...(g.checklist ?? [])]

  const INFO_LABEL = 'Request Neighborhood Information'
  const formTypes: ClubInquiryType[] = ['neighborhood-match', 'listing-alerts', 'private-showing', 'recent-sales', 'ownership-costs', 'membership-fees', 'home-valuation']
  const formLabels: Partial<Record<ClubInquiryType, string>> = {
    'neighborhood-match': INFO_LABEL,
    'listing-alerts': `Get New ${n.name} Listings by Email`,
    'private-showing': `Schedule a ${n.name} Showing`,
    'recent-sales': `Request Recent ${n.name} Sales`,
    'home-valuation': `Request a ${n.name} Home Valuation`,
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      ['Home', `${SITE_URL}/`],
      ['Palm Beach Gardens', `${SITE_URL}/communities/palm-beach-gardens`],
      [HUB_NAME, `${SITE_URL}${HUB_PATH}`],
      [n.name, page],
    ].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
  }
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: g.allFaqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  const placeSchema = {
    '@context': 'https://schema.org',
    '@type': 'Place',
    name: `${n.name} at PGA National`,
    url: page,
    description: g.tagline,
    geo: { '@type': 'GeoCoordinates', latitude: n.position[1], longitude: n.position[0] },
    address: { '@type': 'PostalAddress', addressLocality: 'Palm Beach Gardens', addressRegion: 'FL', postalCode: '33418', addressCountry: 'US' },
    containedInPlace: { '@type': 'Place', name: HUB_NAME, url: `${SITE_URL}${HUB_PATH}` },
  }

  const emptyState = (
    <div className="mt-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <InquiryLink type="listing-alerts" className={btnPrimary}>Tell Me When {/^[AEIOU]/.test(n.name) ? 'an' : 'a'} {n.name} Home Is Listed</InquiryLink>
        <InquiryLink type="neighborhood-match" className={btnOutline}>Talk Through {n.name} With Us</InquiryLink>
      </div>
      <p className="mt-6 text-sm font-semibold text-slate-900">Similar neighborhoods to look at now</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {related.map((r) => (
          <li key={r.slug}>
            <Link href={`${r.path}#listings`} className="inline-flex rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-semibold text-slate-800 transition hover:border-report-gold hover:text-gold-600">
              {r.n.name}
            </Link>
          </li>
        ))}
        <li>
          <Link href={`${HUB_PATH}#listings`} className="inline-flex rounded-full bg-slate-900 px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-slate-700">
            All PGA National homes for sale →
          </Link>
        </li>
      </ul>
    </div>
  )

  const stats: { label: string; value: string; sub?: string }[] = [
    { label: 'Sales recorded', value: String(s.n), sub: `${REVIEWED.salesFrom} to ${REVIEWED.salesTo}` },
    { label: 'Median sale price', value: s.median ? money(s.median) : 'No sales', sub: small && s.n > 0 ? `Of ${s.n} ${s.n === 1 ? 'sale' : 'sales'}` : undefined },
    { label: 'Range of sale prices', value: s.n > 1 ? `${moneyShort(s.min)} to ${moneyShort(s.max)}` : s.n === 1 ? money(s.median) : 'No sales' },
    { label: 'Median price per sq ft', value: s.medianPpsf ? money(s.medianPpsf) : 'Not available', sub: condo ? 'Of county total area' : 'Of area under air' },
    { label: 'Latest recorded sale', value: longDate(s.latest) },
  ]

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(placeSchema) }} />

      {/* Hero: same frame, overlay and type as the Abacoa village pages. */}
      <section className="relative isolate flex min-h-[520px] items-end overflow-hidden bg-navy-950 lg:min-h-[560px]">
        <Image src={hero.src} alt={hero.alt} fill priority sizes="100vw" className="-z-10 object-cover" style={{ objectPosition: g.heroPosition }} />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/60 to-navy-950/20" />
        <div className="mx-auto w-full max-w-7xl px-6 pb-12 pt-28 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-white/85">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/communities/palm-beach-gardens" className="hover:text-white">Palm Beach Gardens</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href={HUB_PATH} className="hover:text-white">{HUB_NAME}</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">{n.name}</li>
            </ol>
          </nav>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-report-gold-light">
            A PGA National neighborhood · Palm Beach Gardens, Florida
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold leading-[1.08] text-white sm:text-6xl">{g.heading}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-white/90">{g.tagline}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <a href="#listings" className={btnPrimary}>View Homes for Sale</a>
            <InquiryLink type="neighborhood-match" className={btnGhostDark}>{INFO_LABEL}</InquiryLink>
          </div>
          <p className="mt-5 text-xs text-white/75">{hero.caption}</p>
        </div>
      </section>

      {/* Overview and at a glance */}
      <section className={section} aria-labelledby="pga-n-overview">
        <div className={`${wrap} grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]`}>
          <div>
            <p className={eyebrow}>Overview</p>
            <h2 id="pga-n-overview" className={h2}>About {n.name}</h2>
            <div className="mt-5 space-y-4 leading-8 text-slate-600">
              {g.story.map((p) => (<p key={p.slice(0, 32)}>{p}</p>))}
              <p>{countySummary(n, form, g.noun)}</p>
            </div>
            <p className="mt-5 text-sm">
              <Link href={HUB_PATH} className={textLink}>See how {n.name} fits into PGA National →</Link>
            </p>
          </div>
          <div>
            <p className={eyebrow}>At a glance</p>
            <h2 className={h2}>{n.name} at a glance</h2>
            <dl className="mt-6 grid gap-3 sm:grid-cols-2">
              {g.facts.map((f) => (
                <div key={f.label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
                  <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-report-gold-text">{f.label}</dt>
                  <dd className="mt-1.5 text-sm leading-6 text-slate-700">{f.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs leading-6 text-slate-500">
              Counts, sizes, years and sales are from Palm Beach County parcel and Property Appraiser records read {REVIEWED.records}. Sizes
              show the middle 80 percent of {condo ? 'units' : 'homes'}.
            </p>
          </div>
        </div>
      </section>

      {/* Listings: this neighborhood only, with its own price filters */}
      <section id="listings" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="pga-n-listings">
        <div className={wrap}>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className={eyebrow}>Live MLS feed</p>
              <h2 id="pga-n-listings" className={h2}>Homes for sale in {n.name}</h2>
              <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">
                Only homes at {n.name} addresses appear here. Filter by price with the buttons; the ranges are set from what {n.name} homes
                have actually sold for.
              </p>
            </div>
          </div>
          <PgaListings
            key={slug}
            neighborhood={slug}
            name={n.name}
            bands={g.bands}
            fullSearchUrl={g.fullSearchUrl}
            fullSearchLabel={`Open a ${n.name} search on our search site`}
            empty={emptyState}
          />
          <p className="mt-4 text-sm text-slate-600">
            Looking beyond {n.name}?{' '}
            <Link href={`${HUB_PATH}#listings`} className={textLink}>Browse all PGA National homes for sale →</Link>
          </p>
        </div>
      </section>

      {/* Location */}
      <section className={section} aria-labelledby="pga-n-location">
        <div className={wrap}>
          <p className={eyebrow}>Location</p>
          <h2 id="pga-n-location" className={h2}>Where {n.name} is</h2>
          <div className="mt-8">
            <PgaMapSection view={{ view: 'neighborhood', slug }} id="neighborhood-map" />
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className={card}>
              <h3 className="font-serif text-xl font-semibold text-slate-900">Where it sits</h3>
              <ul className="mt-4 space-y-2.5 text-sm leading-7 text-slate-600">
                {g.location.map((l) => (
                  <li key={l} className="flex items-start gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-report-gold" aria-hidden="true" />
                    {l}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-slate-500">
                Drive times to the resort, PGA Boulevard, I-95 and the beaches depend on the address and the gate you use, so we time them
                with you on a tour instead of printing an average.
              </p>
            </div>
            <div className={card}>
              <h3 className="font-serif text-xl font-semibold text-slate-900">Gate, golf and schools</h3>
              <ul className="mt-4 space-y-2.5 text-sm leading-7 text-slate-600">
                <li><span className="font-semibold text-slate-900">Gate. </span>{g.gate}</li>
                <li><span className="font-semibold text-slate-900">Golf. </span>{g.golfNote}</li>
                <li>
                  <span className="font-semibold text-slate-900">Schools. </span>Assignment follows the address and boundaries change. Check any home with the{' '}
                  <a href={SOURCES.schools} {...ext} className="underline underline-offset-2 hover:text-slate-900">School District of Palm Beach County boundary maps</a>.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Market */}
      <section id="market" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="pga-n-market">
        <div className={wrap}>
          <p className={eyebrow}>Market overview</p>
          <h2 id="pga-n-market" className={h2}>What {n.name} homes have sold for</h2>
          <p className={lead}>
            Recorded sales in {n.name} over the 24 months from {REVIEWED.salesFrom} to {REVIEWED.salesTo}, from the Palm Beach County Property
            Appraiser.
          </p>
          <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {stats.map((st) => (
              <div key={st.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-report-gold-text">{st.label}</dt>
                <dd className="mt-2 font-serif text-2xl font-semibold text-slate-900">{st.value}</dd>
                {st.sub && <dd className="mt-1 text-xs text-slate-500">{st.sub}</dd>}
              </div>
            ))}
          </dl>
          {small && (
            <p className="mt-6 max-w-3xl rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-7 text-amber-950">
              <strong>Small sample.</strong>{' '}
              {s.n === 0
                ? `No sales were recorded in ${n.name} in this period, so there is no median to report.`
                : `Only ${s.n} ${s.n === 1 ? 'sale was' : 'sales were'} recorded in ${n.name} in this period. One unusual home can move every figure above, so treat them as a description of those sales and not as the value of any other home.`}
            </p>
          )}
          <p className="mt-6 max-w-3xl text-sm leading-7 text-slate-600">
            How these are counted: warranty-deed sales recorded for {n.name}’s {n.homes} county parcels. Deeds far below or above the rest
            (under 40 percent or over four times the neighborhood median), which are usually partial interests or transfers between related
            parties, are left out. The county records a sale some weeks after closing, so the most recent closings may be missing. These
            figures are not an appraisal and do not account for condition, renovation, lot or view.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <InquiryLink type="recent-sales" className={btnPrimary}>Request Recent {n.name} Sales</InquiryLink>
            <InquiryLink type="home-valuation" className={btnOutline}>Own Here? Request a Home Valuation</InquiryLink>
          </div>
        </div>
      </section>

      {/* Ownership and association */}
      {g.ownership && (
        <section id="ownership" className={`scroll-mt-24 ${section}`} aria-labelledby="pga-n-ownership">
          <div className={wrap}>
            <p className={eyebrow}>Ownership and association</p>
            <h2 id="pga-n-ownership" className={h2}>How ownership works in {n.name}</h2>
            <p className={lead}>{g.ownership.intro}</p>
            <dl className="mt-8 grid gap-4 md:grid-cols-2">
              {g.ownership.items.map((item) => (
                <div key={item.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
                  <dt className="font-serif text-lg font-semibold text-slate-900">{item.label}</dt>
                  <dd className="mt-2 text-sm leading-7 text-slate-600">{item.text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs leading-6 text-slate-500">
              Checked {REVIEWED.facts}. Recorded documents, board rules and budgets control, and they change; read the current ones for
              the home you are buying. This is general information, not legal advice.
            </p>
          </div>
        </section>
      )}

      {/* Ownership costs */}
      <section id="costs" className={`scroll-mt-24 ${g.ownership ? 'bg-slate-50 ' : ''}${section}`} aria-labelledby="pga-n-costs">
        <div className={wrap}>
          <p className={eyebrow}>Ownership costs</p>
          <h2 id="pga-n-costs" className={h2}>What it costs to own in {n.name}</h2>
          <p className={lead}>
            Three layers, and only the first two come with the home. Ask us for current dues at {n.name}; the club does not publish its
            prices.
          </p>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            <div className={card}>
              <h3 className={h3}>1. {g.association.replace(/,? Inc\.?$/, '')}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                The neighborhood association, managed by {g.manager} on the master association’s list dated November 25, 2025. Its budget
                sets the dues and decides what they cover. Ask for the current budget, the reserve schedule and the rules before you
                make an offer.
              </p>
            </div>
            <div className={card}>
              <h3 className={h3}>2. PGA Property Owners Association</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {MEMBERSHIP.layers[0].text}
                {g.gate.includes('Championship') ? ' Homes inside the Eagleton gate also fund the Championship Property Owners Association for the shared gatehouse, roads and lighting.' : ''}
              </p>
            </div>
            <div className={card}>
              <h3 className={h3}>3. The club, if you join</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{MEMBERSHIP.layers[2].text}</p>
            </div>
          </div>
          <p className="mt-8 text-sm font-semibold text-slate-900">Ask for these on any {n.name} home:</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {checklist.map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-7 text-slate-700 shadow-card">
                <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-report-gold" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-sm leading-7 text-slate-600">
            Property tax and insurance are specific to the home: its assessed value, roof age, windows and elevation. We gather all of it
            for a home you are serious about.
          </p>
          <InquiryLink type="ownership-costs" className={`mt-6 ${btnPrimary}`}>Request Current Ownership Costs</InquiryLink>
        </div>
      </section>

      {/* Similar neighborhoods */}
      <section className={`${g.ownership ? '' : 'bg-slate-50 '}${section}`} aria-labelledby="pga-n-similar">
        <div className={wrap}>
          <p className={eyebrow}>Keep exploring</p>
          <h2 id="pga-n-similar" className={h2}>Neighborhoods like {n.name}</h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={r.path} className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-card transition hover:border-report-gold-dark">
                  <span className="font-serif text-xl font-semibold text-slate-900 group-hover:text-gold-700">{r.n.name}</span>
                  <span className="mt-2 text-sm leading-6 text-slate-600">{r.distinguishing}</span>
                  <span className="mt-auto pt-4 text-xs text-slate-500">
                    {r.n.homes} {r.noun ?? FORMS[formOf(r)].many} · median recorded sale {r.n.sales.median ? moneyShort(r.n.sales.median) : 'n/a'}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-3">
            {GUIDE_LIST.filter((x) => x.slug !== slug && !g.related.includes(x.slug)).map((x) => (
              <li key={x.slug}>
                <Link href={x.path} className="inline-flex rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-card transition hover:border-report-gold hover:text-gold-600">
                  {x.n.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href={`${HUB_PATH}#compare`} className="inline-flex rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700">
                Compare all {GUIDE_LIST.length} neighborhood guides →
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section id="faqs" className={`scroll-mt-24 ${g.ownership ? 'bg-slate-50 ' : ''}${section}`} aria-labelledby="pga-n-faq">
        <div className="mx-auto max-w-4xl">
          <h2 id="pga-n-faq" className={h2}>Questions about {n.name}</h2>
          <dl className="mt-8 space-y-4">
            {g.allFaqs.map((f) => (
              <div key={f.q} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
                <dt className="font-semibold text-slate-900">{f.q}</dt>
                <dd className="mt-2 text-sm leading-7 text-slate-600">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Buyer and seller calls to action */}
      <section className="bg-navy-950 px-6 py-14 text-white sm:px-8" aria-label={`Buying or selling in ${n.name}`}>
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl font-semibold">Buying in {n.name}</h2>
            <p className="mt-3 text-white/90">
              Tell us what matters and we will send every {n.name} home as it is listed, with the association documents and the costs
              for that address.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <InquiryLink type="listing-alerts" className={btnPrimary}>Get New {n.name} Listings</InquiryLink>
              <InquiryLink type="private-showing" className={btnGhostDark}>Schedule a Showing</InquiryLink>
            </div>
          </div>
          <div>
            <h2 className="font-serif text-3xl font-semibold">Selling in {n.name}</h2>
            <p className="mt-3 text-white/90">
              We price from the sales in {homeForm.sellFrom}, and show you the work.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <InquiryLink type="home-valuation" className={btnPrimary}>Request a Home Valuation</InquiryLink>
              <Link href="/sell" className={btnGhostDark}>How We Sell Homes</Link>
            </div>
          </div>
        </div>
      </section>

      {/* The one form on the page */}
      <section id={INQUIRY_ID} className={`scroll-mt-24 ${section}`} aria-labelledby="pga-n-form">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div>
            <p className={eyebrow}>Ask us</p>
            <h2 id="pga-n-form" className={h2}>Ask about {n.name}</h2>
            <p className="mt-4 leading-8 text-slate-600">
              Pick what you need and it comes to John Oliver and Christine Dekant of DO Homes Group at Premier Brokers International.
              We answer personally, usually the same day. We are not affiliated with the club or any association.
            </p>
            <ul className="mt-6 space-y-2 text-sm leading-7 text-slate-600">
              <li>New {n.name} listings as they reach the MLS</li>
              <li>Recent sales {condo ? 'in a specific building' : 'on a specific street'}</li>
              <li>Current association and club costs for one home</li>
              <li>A valuation if you own here</li>
            </ul>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
            <ClubInquiry
              community={`${n.name} at PGA National`}
              defaultType="neighborhood-match"
              types={formTypes}
              labels={formLabels}
              addressTypes={['home-valuation', 'ownership-costs', 'private-showing']}
              requiredAddressTypes={['home-valuation']}
            />
          </div>
        </div>
      </section>

      {/* Sources */}
      <section className="bg-slate-50 px-6 py-12 sm:px-8" aria-labelledby="pga-n-sources">
        <div className="mx-auto max-w-6xl">
          <div>
            <h2 id="pga-n-sources" className="text-sm font-semibold uppercase tracking-wider text-slate-700">Sources for this page</h2>
            <ul className="mt-3 grid gap-x-10 gap-y-2 text-sm leading-6 lg:grid-cols-2">
              <li><a href={SOURCES.poaCommunities} {...ext} className={textLink}>PGA Property Owners Association: communities</a><span className="text-slate-600">. The association’s description of {n.name}.</span></li>
              <li><a href={SOURCES.poaGates} {...ext} className={textLink}>PGA POA: gate access</a><span className="text-slate-600">. Which gates register guests, and when.</span></li>
              <li><a href={SOURCES.poaManagers} {...ext} className={textLink}>PGA POA: management companies, November 25, 2025</a><span className="text-slate-600">. The association’s manager.</span></li>
              <li><a href={SOURCES.poaLease} {...ext} className={textLink}>PGA POA: lease application package</a><span className="text-slate-600">. Master leasing rules.</span></li>
              <li><a href={SOURCES.cityHoaList} {...ext} className={textLink}>City of Palm Beach Gardens: association list</a><span className="text-slate-600">. The association’s legal name.</span></li>
              <li><a href={SOURCES.countyParcels} {...ext} className={textLink}>Palm Beach County parcel layer</a><span className="text-slate-600">. Home count, streets, lot sizes, golf and lake adjacency, the map outline.</span></li>
              <li><a href={SOURCES.propertyAppraiser} {...ext} className={textLink}>Palm Beach County Property Appraiser</a><span className="text-slate-600">. Year built, {condo ? 'total area' : 'area under air'} and recorded sales.</span></li>
              <li><a href={SOURCES.resortMembership} {...ext} className={textLink}>PGA National Resort: membership</a><span className="text-slate-600">. Membership categories.</span></li>
              {g.sources?.map((x) => (
                <li key={x.url + x.label}><a href={x.url} {...ext} className={textLink}>{x.label}</a><span className="text-slate-600">. {x.used}.</span></li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mx-auto mt-10 max-w-6xl text-xs leading-6 text-slate-500">
          Association, club and government sources were read {REVIEWED.facts}; county records {REVIEWED.records}. Association rules, fees,
          gate procedures, club terms and school assignments change and are given for information only. Verify anything that matters to
          your decision with the association, the club, the School District and the City of Palm Beach Gardens. This guide is written by
          John Oliver and Christine Dekant of DO Homes Group at Premier Brokers International, who are not affiliated with PGA National
          Resort, its club or any association. Equal Housing Opportunity.
        </p>
      </section>
    </div>
  )
}
