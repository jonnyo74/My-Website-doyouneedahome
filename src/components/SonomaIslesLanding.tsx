import ExtLink from '@/components/ExtLink'
import Image from 'next/image'
import Link from 'next/link'
import YlopoInit from '@/components/YlopoInit'
import DeferredContactCta from '@/components/DeferredContactCta'
import AbacoaListings from '@/components/AbacoaListings'
import CommunityVideo from '@/components/CommunityVideo'
import SchoolsEducation from '@/components/SchoolsEducation'
import SonomaIslesMapLazy from '@/components/sonomaIslesMap/SonomaIslesMapLazy'
import ClubInquiry from '@/components/clubCommunity/ClubInquiry'
import InquiryLink from '@/components/clubCommunity/InquiryLink'
import CommunitySoldSection from '@/components/CommunitySoldSection'
import ReviewedBy from '@/components/clubCommunity/ReviewedBy'
import ScrollTable from '@/components/clubCommunity/ScrollTable'
import { btnOutline, btnPrimary, card, eyebrow, h2, lead, section, summaryCls, td, textLink, th, wrap } from '@/components/clubCommunity/ui'
import { scopeSearch } from '@/lib/abacoaScopes'
import { SONOMA_HOMES_SCOPE, sonomaSearchUrl } from '@/lib/sonomaIslesScope'
import { SONOMA_SOLD } from '@/lib/sonomaIslesSold'
import { MAP_HEADING, mapDescription } from '@/lib/sonomaIslesMap'
import {
  AERIAL_CREDIT, AERIAL_FULL, AMENITIES, AMENITY_NOTE, ARTICLE_LINKS, BUYER_POINTS, COMPARE, COMPARE_NOTE, COST_LINKS, DATE_MODIFIED, DISTINCTIONS, FAQS,
  HERO, HOMES, LOCATION, LOCATION_NOTE, MAP_NOTE, META, MODEL_NOTE, MODEL_PHOTOS, NAME, OVERVIEW, PATH, PHOTO_CREDIT, PHOTO_OG, PLANS, PLAN_SOURCES,
  PLAT_SECTIONS, QUICK_FACTS, SELLER_POINTS, SELL_COPY, SOURCES, VIDEO, VIDEO_TEXT, type Photo,
} from '@/lib/sonomaIsles'
import { SITE_URL } from '@/lib/site'

const PAGE = `${SITE_URL}${PATH}`
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const
const INQUIRY = 'club-inquiry'

const JUMP: [string, string][] = [
  ['#listings', 'Homes for sale'],
  ['#overview', 'Overview'],
  ['#map', 'Map'],
  ['#homes', 'Homes & floor plans'],
  ['#amenities', 'Clubhouse & video'],
  ['#location', 'Location'],
  ['#buyers', 'Buying'],
  ['#sold', 'Recently sold'],
  ['#sellers', 'Selling'],
  ['#compare', 'Compare'],
  ['#schools-education', 'Schools'],
  ['#faqs', 'FAQs'],
]

function Figure({ p, sizes, credit = PHOTO_CREDIT, className = '', ratio = 'aspect-[4/3]' }: { p: Photo; sizes: string; credit?: string; className?: string; ratio?: string }) {
  return (
    <figure className={`overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card ${className}`}>
      <Image src={p.src} alt={p.alt} width={p.width} height={p.height} sizes={sizes} loading="lazy" className={`${ratio} w-full object-cover`} />
      <figcaption className="px-4 py-2 text-xs leading-5 text-slate-600">{p.caption} {credit}.</figcaption>
    </figure>
  )
}

export default function SonomaIslesLanding() {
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
    dateModified: DATE_MODIFIED,
    primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE_URL}${PHOTO_OG}`, caption: HERO.alt },
    about: {
      '@type': 'Place',
      name: NAME,
      address: { '@type': 'PostalAddress', addressLocality: 'Jupiter', addressRegion: 'FL', postalCode: '33478', addressCountry: 'US' },
      containedInPlace: { '@type': 'City', name: 'Jupiter', url: `${SITE_URL}/communities/jupiter` },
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

      <DeferredContactCta untilPast="sonoma-jump-links" />

      {/* Hero: bright, no overlay. Phones crop the sides a little; wider screens show the whole frame. */}
      <section id="sonoma-hero" className="border-b border-slate-200 bg-gradient-to-b from-sky-50 via-amber-50/50 to-white">
        <div className="relative aspect-[16/9] w-full sm:aspect-[1920/798] sm:max-h-[600px]">
          <Image src={HERO.src} alt={HERO.alt} fill priority fetchPriority="high" sizes="(max-width: 639px) 135vw, 100vw" className="object-cover object-[50%_65%]" />
          <p className="absolute bottom-2 right-3 rounded bg-white/85 px-2 py-0.5 text-[11px] text-slate-700">{PHOTO_CREDIT}</p>
        </div>
        <div className={`${wrap} px-6 pb-12 pt-10 sm:px-8 sm:pt-14`}>
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <li><Link href="/" className="hover:text-slate-900">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/communities" className="hover:text-slate-900">Communities</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/communities/jupiter" className="hover:text-slate-900">Jupiter</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-slate-900">{NAME}</li>
            </ol>
          </nav>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-start">
            <div>
              <p className={eyebrow}>Jupiter, Florida · Gated lakefront community</p>
              <h1 className="mt-3 max-w-4xl font-serif text-4xl font-semibold leading-[1.08] text-slate-900 sm:text-5xl xl:text-6xl">
                Sonoma Isles Homes for Sale in Jupiter, Florida
              </h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">
                Sonoma Isles is a gated community of 275 single-family homes on the water in west Jupiter, with its own clubhouse, pool and
                fitness center. This is a local Realtor’s guide to how it lives, what to ask before you buy or sell, and what is for sale right now.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <a href="#listings" className={btnPrimary}>View Homes for Sale</a>
                <InquiryLink type="private-tour" className={btnOutline}>Request a showing</InquiryLink>
                <InquiryLink type="home-valuation" className={btnOutline}>What is my Sonoma Isles home worth?</InquiryLink>
              </div>
            </div>
            <dl className={`${card} grid gap-4`}>
              {QUICK_FACTS.map((f) => (
                <div key={f.label}>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-600">{f.label}</dt>
                  <dd className="mt-1 text-sm leading-6 text-slate-800">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <nav id="sonoma-jump-links" aria-label="On this page" className="mt-10 border-t border-slate-200 pt-5">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-700">
              {JUMP.map(([href, label]) => (
                <li key={href}><ExtLink href={href} className="underline-offset-4 hover:text-slate-900 hover:underline">{label}</ExtLink></li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* Listings: directly after the introduction (community page placement standard). */}
      <section id="listings" className={`scroll-mt-24 ${section}`} aria-labelledby="sonoma-listings">
        <div className={wrap}>
          <p className={eyebrow}>Live MLS feed</p>
          <h2 id="sonoma-listings" className={h2}>Homes for Sale in Sonoma Isles</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            Limited to the names the MLS uses for Sonoma Isles, in Jupiter. Listings update from the MLS each time the page opens.
          </p>
          <YlopoInit city="Jupiter" />
          <ul className="mt-6 flex flex-wrap gap-3">
            <li><ExtLink href={sonomaSearchUrl()} {...ext} className="inline-flex rounded-full bg-report-gold px-4 py-2 text-sm font-semibold text-navy-950">All Sonoma Isles homes →</ExtLink></li>
            <li><ExtLink href={sonomaSearchUrl({ sold: true })} {...ext} className="inline-flex rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-report-gold-dark">Recently sold →</ExtLink></li>
          </ul>
          <div className="mt-8">
            <AbacoaListings slug={SONOMA_HOMES_SCOPE.slug} scope={SONOMA_HOMES_SCOPE} noun="homes" areaNote="Sonoma Isles, Jupiter" inquiryType="current-inventory" submitLabel="Request Current Sonoma Isles Homes">
              <div className="YLOPO_resultsWidget overflow-hidden rounded-2xl" data-search={JSON.stringify(scopeSearch(SONOMA_HOMES_SCOPE))} />
            </AbacoaListings>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section id="overview" className={`scroll-mt-24 ${section}`} aria-labelledby="sonoma-overview">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]`}>
          <div>
            <p className={eyebrow}>The community</p>
            <h2 id="sonoma-overview" className={h2}>Living in Sonoma Isles</h2>
            <div className="mt-5 space-y-4 leading-8 text-slate-700">
              {OVERVIEW.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
            <p className="mt-5 text-sm leading-7 text-slate-700">
              More on the town: the <Link href="/communities/jupiter" className={textLink}>Jupiter guide</Link>, the neighboring{' '}
              <Link href="/communities/jupiter-country-club" className={textLink}>Jupiter Country Club</Link> and{' '}
              <Link href="/communities/abacoa" className={textLink}>Abacoa</Link>.
            </p>
          </div>
          <div>
            <Figure p={AERIAL_FULL} credit={AERIAL_CREDIT} sizes="(min-width: 1024px) 40vw, 100vw" ratio="aspect-[900/865]" className="mb-8" />
            <h3 className="font-serif text-2xl font-semibold text-slate-900">What sets Sonoma Isles apart</h3>
            <ul className="mt-4 space-y-4">
              {DISTINCTIONS.map((d) => (
                <li key={d.t}>
                  <p className="font-semibold text-slate-900">{d.t}</p>
                  <p className="mt-1 text-sm leading-7 text-slate-700">{d.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Map */}
      <section id="map" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="sonoma-map">
        <div className={wrap}>
          <p className={eyebrow}>Map</p>
          <h2 id="sonoma-map" className={h2}>{MAP_HEADING}</h2>
          <p className={lead}>{MAP_NOTE}</p>
          <figure className="mt-8">
            <SonomaIslesMapLazy description={mapDescription()} />
            <figcaption className="sr-only">{mapDescription()}</figcaption>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-700" aria-label="Map key">
              <li className="flex items-center gap-2"><span aria-hidden="true" className="inline-block h-4 w-8 rounded-sm border-2 border-report-gold bg-report-gold/40" />Residential plat (tap for streets and lot count)</li>
              <li className="flex items-center gap-2"><span aria-hidden="true" className="inline-block h-4 w-8 rounded-sm bg-[#1f7a74]/70" />Clubhouse and amenity center</li>
              <li className="flex items-center gap-2"><span aria-hidden="true" className="inline-block h-4 w-8 rounded-sm bg-[#3b82c4]/60" />Lake</li>
              <li className="flex items-center gap-2"><span aria-hidden="true" className="inline-block h-3.5 w-3.5 rounded-full border-2 border-navy-950 bg-white" />Gate on Sonoma Isles Boulevard</li>
              <li className="flex items-center gap-2"><span aria-hidden="true" className="inline-block h-3.5 w-3.5 rounded-full border-2 border-slate-600 bg-slate-200" />Jupiter Country Club Grand Clubhouse (separate community)</li>
            </ul>
          </figure>
          <div className="mt-8">
            <ScrollTable label="Sonoma Isles residential plats">
              <table className="min-w-[720px] w-full divide-y divide-slate-200 text-left">
                <thead className="bg-slate-50"><tr><th className={th}>Plat</th><th className={th}>Lots</th><th className={th}>Streets</th><th className={th}>Notes</th></tr></thead>
                <tbody className="divide-y divide-slate-100">
                  {PLAT_SECTIONS.map((p) => (
                    <tr key={p.key}><td className={`${td} font-semibold text-slate-900`}>{p.name}</td><td className={td}>{p.lots}</td><td className={td}>{p.streets}</td><td className={td}>{p.note}</td></tr>
                  ))}
                </tbody>
              </table>
            </ScrollTable>
          </div>
          <details className="group mt-6">
            <summary className={summaryCls}>Map data and basemap credits</summary>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600">
              Plat outlines, roads and lakes come from Palm Beach County GIS (parcels, centerlines and water bodies). The gate position is from
              OpenStreetMap. Basemap tiles are © OpenStreetMap contributors. Outlines are approximate and show no school zone or association
              boundary for any address.
            </p>
          </details>
        </div>
      </section>

      {/* Homes and floor plans */}
      <section id="homes" className={`scroll-mt-24 ${section}`} aria-labelledby="sonoma-homes">
        <div className={wrap}>
          <p className={eyebrow}>Real estate guide</p>
          <h2 id="sonoma-homes" className={h2}>Homes, architecture and floor plans</h2>
          <p className={lead}>{HOMES.intro}</p>
          <div className="mt-8">
            <ScrollTable label="Sonoma Isles floor plans from the builder">
              <table className="min-w-[960px] w-full divide-y divide-slate-200 text-left">
                <thead className="bg-slate-50">
                  <tr><th className={th}>Floor plan</th><th className={th}>Living area</th><th className={th}>Bedrooms</th><th className={th}>Baths</th><th className={th}>Garage</th><th className={th}>Stories</th><th className={th}>Builder’s features</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {PLANS.map((p) => (
                    <tr key={p.name}>
                      <th scope="row" className={`${td} font-semibold text-slate-900`}>
                        <ExtLink href={PLAN_SOURCES[p.source]} {...ext} className={textLink}>{p.name}<span className="sr-only"> (builder’s plan page, opens in a new tab)</span></ExtLink>
                      </th>
                      <td className={td}>{p.living}</td><td className={td}>{p.beds}</td><td className={td}>{p.baths}</td><td className={td}>{p.garage}</td><td className={td}>{p.stories}</td><td className={td}>{p.features}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ScrollTable>
          </div>
          <p className="mt-3 max-w-4xl text-xs leading-6 text-slate-600">{HOMES.plansNote}</p>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-slate-900">Architecture and how plans repeat</h3>
              <p className="mt-3 leading-8 text-slate-700">{HOMES.styles}</p>
            </div>
            <div>
              <h3 className="font-serif text-2xl font-semibold text-slate-900">Builder specification and owner changes</h3>
              <p className="mt-3 leading-8 text-slate-700">{HOMES.originalNote}</p>
            </div>
          </div>
          <div className="mt-12">
            <h3 className="font-serif text-2xl font-semibold text-slate-900">Inside a Sonoma Isles model home</h3>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{MODEL_NOTE}</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {MODEL_PHOTOS.map((p) => <Figure key={p.src} p={p} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />)}
            </div>
          </div>
        </div>
      </section>

      {/* Clubhouse, amenities and video */}
      <section id="amenities" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="sonoma-amenities">
        <div className={wrap}>
          <p className={eyebrow}>Clubhouse, amenities and lifestyle</p>
          <h2 id="sonoma-amenities" className={h2}>The Sonoma Isles clubhouse, pool and fitness center</h2>
          <p className={lead}>{AMENITY_NOTE}</p>
          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
            <ul className="grid gap-4 sm:grid-cols-2">
              {AMENITIES.map((a) => (
                <li key={a.t} className={card}>
                  <p className="font-semibold text-slate-900">{a.t}</p>
                  <p className="mt-1 text-sm leading-7 text-slate-700">{a.d}</p>
                </li>
              ))}
            </ul>
            <div>
              <CommunityVideo video={VIDEO} communityName={NAME} eyebrow="Video tour of the clubhouse, pool and fitness center" />
              <p className="mt-4 text-sm leading-7 text-slate-700">{VIDEO_TEXT}</p>
              <p className="mt-2 text-xs leading-6 text-slate-600">
                <ExtLink href={`https://www.youtube.com/watch?v=${VIDEO.id}`} {...ext} className={textLink}>Watch on YouTube<span className="sr-only"> (opens in a new tab)</span></ExtLink>
                {' '}for captions and full-screen controls.
              </p>
            </div>
          </div>
          <div className="mt-6"><InquiryLink type="ownership-costs" className={btnOutline}>Ask what the association dues cover</InquiryLink></div>
        </div>
      </section>

      {/* Location */}
      <section id="location" className={`scroll-mt-24 ${section}`} aria-labelledby="sonoma-location">
        <div className={wrap}>
          <p className={eyebrow}>Location</p>
          <h2 id="sonoma-location" className={h2}>Where Sonoma Isles sits</h2>
          <p className={lead}>{LOCATION_NOTE}</p>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {LOCATION.map((l) => (
              <li key={l.place} className={card}>
                <p className="font-semibold text-slate-900">{l.place}</p>
                <p className="mt-1 text-sm leading-7 text-slate-700">{l.where}</p>
                {l.link && <Link href={l.link.href} className={`mt-2 inline-block text-sm ${textLink}`}>{l.link.label} →</Link>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Buyers */}
      <section id="buyers" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="sonoma-buyers">
        <div className={wrap}>
          <p className={eyebrow}>Buying in Sonoma Isles</p>
          <h2 id="sonoma-buyers" className={h2}>What a local Realtor looks at</h2>
          <p className={lead}>
            Most Sonoma Isles houses look alike from the street. The differences that decide whether a home suits you are on the lot and in the
            documents. Here is what we check, the good and the less good.
          </p>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {BUYER_POINTS.map((b) => (
              <li key={b.t} className={card}>
                <p className="font-semibold text-slate-900">{b.t}</p>
                <p className="mt-1 text-sm leading-7 text-slate-700">{b.d}</p>
              </li>
            ))}
          </ul>
          <div className={`${card} mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between`}>
            <div>
              <p className="font-semibold text-slate-900">See how the sun falls on a specific lot</p>
              <p className="mt-1 text-sm leading-7 text-slate-700">Our free Sun &amp; Shade Analyzer shows light and shadow on any address through the day and the seasons.</p>
            </div>
            <Link href="/sun-shade" className={btnOutline}>Open the Sun &amp; Shade Analyzer</Link>
          </div>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <ExtLink href={COST_LINKS.propertyAppraiser} {...ext} className={textLink}>Palm Beach County Property Appraiser →</ExtLink>
            <ExtLink href={COST_LINKS.nonAdValorem} {...ext} className={textLink}>Non-ad valorem assessments, explained →</ExtLink>
            <ExtLink href={COST_LINKS.flood} {...ext} className={textLink}>FEMA flood map →</ExtLink>
            <InquiryLink type="home-costs" className={textLink}>Request current ownership costs</InquiryLink>
          </p>
        </div>
      </section>

      <CommunitySoldSection config={SONOMA_SOLD} name="Sonoma Isles" id="sold" headingId="sonoma-sold" homeNoun="single-family homes" />

      <section className="border-y border-slate-200 bg-amber-50/60 px-6 py-8 sm:px-8" aria-label="Sonoma Isles home valuation">
        <div className={`${wrap} flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between`}>
          <p className="max-w-2xl font-semibold text-slate-900">Own in Sonoma Isles? See what the recent sales mean for your home.</p>
          <InquiryLink type="home-valuation" className={btnPrimary}>Request your Sonoma Isles home valuation</InquiryLink>
        </div>
      </section>

      {/* Sell */}
      <section id="sellers" className={`scroll-mt-24 ${section}`} aria-labelledby="sonoma-sell">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]`}>
          <div>
            <p className={eyebrow}>Selling in Sonoma Isles</p>
            <h2 id="sonoma-sell" className={h2}>What shapes the value of a Sonoma Isles home</h2>
            <ul className="mt-6 space-y-4">
              {SELLER_POINTS.map((b) => (
                <li key={b.t}><p className="font-semibold text-slate-900">{b.t}</p><p className="mt-1 text-sm leading-7 text-slate-700">{b.d}</p></li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-navy-950 p-8 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">How we price it</p>
            <h3 className="mt-2 font-serif text-3xl font-semibold leading-tight">What is your Sonoma Isles home worth?</h3>
            <p className="mt-4 leading-8 text-white/90">{SELL_COPY}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <InquiryLink type="home-valuation" className={btnPrimary}>Request your valuation</InquiryLink>
              <Link href="/sell" className="inline-flex items-center justify-center rounded-full border border-white/50 px-7 py-3.5 text-center text-sm font-semibold text-white transition hover:border-white hover:bg-white/10">How we sell homes</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Compare */}
      <section id="compare" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="sonoma-compare">
        <div className={wrap}>
          <p className={eyebrow}>Compare</p>
          <h2 id="sonoma-compare" className={h2}>Sonoma Isles and nearby communities</h2>
          <p className={lead}>{COMPARE_NOTE}</p>
          <div className="mt-8">
            <ScrollTable label="Sonoma Isles compared with nearby communities">
              <table className="min-w-[1000px] w-full divide-y divide-slate-200 text-left">
                <thead className="bg-slate-50">
                  <tr><th className={th}>Community</th><th className={th}>Homes</th><th className={th}>Gated</th><th className={th}>Club, golf and amenities</th><th className={th}>Location</th><th className={th}>Age</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {COMPARE.map((r) => (
                    <tr key={r.name}>
                      <th scope="row" className={`${td} font-semibold text-slate-900`}>{r.href ? <Link href={r.href} className={textLink}>{r.name}</Link> : r.name}</th>
                      <td className={td}>{r.homes}</td><td className={td}>{r.gated}</td><td className={td}>{r.club}</td><td className={td}>{r.location}</td><td className={td}>{r.age}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ScrollTable>
          </div>
          <h3 className="mt-12 font-serif text-2xl font-semibold text-slate-900">More Jupiter reading</h3>
          <ul className="mt-4 grid gap-3 md:grid-cols-2">
            {ARTICLE_LINKS.map((a) => (
              <li key={a.href} className={card}>
                <Link href={a.href} className={textLink}>{a.label}</Link>
                <p className="mt-1 text-sm leading-6 text-slate-600">{a.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SchoolsEducation slug="sonoma-isles" parentCitySlug="jupiter" />

      {/* FAQs */}
      <section id="faqs" className={`scroll-mt-24 border-t border-slate-200 bg-slate-50 ${section}`} aria-labelledby="sonoma-faqs">
        <div className={wrap}>
          <p className={eyebrow}>FAQs</p>
          <h2 id="sonoma-faqs" className={h2}>Questions about Sonoma Isles</h2>
          <div className="mt-8 space-y-3">
            {FAQS.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
                <summary className="cursor-pointer list-none font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">{f.q}</summary>
                <p className="mt-3 leading-8 text-slate-700">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry */}
      <section id={INQUIRY} className={`scroll-mt-24 bg-navy-950 text-white ${section}`} aria-labelledby="sonoma-inquiry">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]`}>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">Ask us</p>
            <h2 id="sonoma-inquiry" className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl">Tell us what you are weighing</h2>
            <p className="mt-4 max-w-xl leading-8 text-white/90">
              Pick what you need. For a specific home, put the address or listing link in the message. Your phone number is optional.
            </p>
            <p className="mt-6 text-sm text-white/85">
              Would you rather talk? Call{' '}
              <a href="tel:+15617837733" className="font-semibold text-white underline underline-offset-4">(561) 783-7733</a>.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 text-slate-900 shadow-card sm:p-8">
            <ClubInquiry
              community={NAME}
              defaultType="private-tour"
              types={['private-tour', 'current-inventory', 'home-costs', 'ownership-costs', 'recent-sales', 'home-valuation']}
              labels={{ 'private-tour': 'Request a showing' }}
            />
          </div>
        </div>
      </section>

      <section className={section} aria-labelledby="sonoma-authors">
        <div className={wrap}>
          <p className={eyebrow}>Who is behind this guide</p>
          <h2 id="sonoma-authors" className={h2}>Local guidance from DO Homes Group</h2>
          <div className="mt-5"><ReviewedBy community={NAME} reviewed={new Date(`${DATE_MODIFIED}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })} compareLink={false} /></div>
        </div>
      </section>

      <section id="sources" className={`scroll-mt-24 border-t border-slate-200 ${section}`} aria-labelledby="sonoma-sources">
        <div className={wrap}>
          <h2 id="sonoma-sources" className="font-serif text-2xl font-semibold text-slate-900">Sources and references</h2>
          <details className="group mt-4">
            <summary className={summaryCls}>Builder, county and community sources</summary>
            <ul className="mt-5 space-y-2.5 text-sm leading-6">
              {SOURCES.map((s) => (
                <li key={s.url}><ExtLink href={s.url} {...ext} className={`font-medium ${textLink}`}>{s.label}</ExtLink></li>
              ))}
            </ul>
          </details>
          <p className="mt-10 text-xs leading-6 text-slate-500">
            This page is for information only and is not legal, tax, insurance or financial advice. Prices, availability, amenities, fees and
            assessments change. Confirm anything that matters to your decision with the association and your own advisers before you sign.
            DO Homes Group is not affiliated with Sonoma Isles, DiVosta, PulteGroup or any Sonoma Isles association. DO Homes Group at Premier
            Brokers International is committed to Equal Housing Opportunity.
          </p>
        </div>
      </section>
    </div>
  )
}
