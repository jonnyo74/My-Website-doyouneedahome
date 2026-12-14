import ExtLink from '@/components/ExtLink'
import Image from 'next/image'
import Link from 'next/link'
import YlopoInit from '@/components/YlopoInit'
import DeferredContactCta from '@/components/DeferredContactCta'
import AbacoaListings from '@/components/AbacoaListings'
import AltonMapLazy from '@/components/altonMap/AltonMapLazy'
import ClubInquiry from '@/components/clubCommunity/ClubInquiry'
import InquiryLink from '@/components/clubCommunity/InquiryLink'
import CommunitySoldSection from '@/components/CommunitySoldSection'
import SchoolsEducation from '@/components/SchoolsEducation'
import ReviewedBy from '@/components/clubCommunity/ReviewedBy'
import ScrollTable from '@/components/clubCommunity/ScrollTable'
import { btnOutline, btnPrimary, card, eyebrow, h2, lead, section, summaryCls, td, textLink, th, wrap } from '@/components/clubCommunity/ui'
import { scopeSearch } from '@/lib/abacoaScopes'
import { ALTON_HOMES_SCOPE, ALTON_TOWNHOMES_SCOPE, altonSearchUrl } from '@/lib/altonScope'
import { ALTON_SOLD } from '@/lib/altonSold'
import { MAP_HEADING, mapDescription } from '@/lib/altonMap'
import {
  ARTICLE_LINKS, BUYER_POINTS, CLUB, COMPARE, COST_LINKS, COSTS, DATE_MODIFIED, DISTINCTIONS, FAQS, HOUSING, LOCATION, LOCATION_NOTE,
  META, NAME, OVERVIEW, PATH, PHOTOS, PHOTO_CREDIT, PLAT_SECTIONS, MAP_NOTE, MODEL_GALLERIES, MODEL_NOTE, MODEL_PHOTOS, QUICK_FACTS, SELLER_POINTS, SOURCES, TOWN_CENTER, photoFor,
  type AltonPhoto,
} from '@/lib/alton'
import { SITE_URL } from '@/lib/site'

const PAGE = `${SITE_URL}${PATH}`

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const
const INQUIRY = 'club-inquiry'

const JUMP: [string, string][] = [
  ['#listings', 'Homes for sale'],
  ['#overview', 'Overview'],
  ['#map', 'Map'],
  ['#homes', 'Homes'],
  ['#club', 'The Club'],
  ['#town-center', 'Town Center'],
  ['#location', 'Location'],
  ['#costs', 'Ownership costs'],
  ['#buyers', 'Buying'],
  ['#sellers', 'Selling'],
  ['#sold', 'Recently sold'],
  ['#compare', 'Compare'],
  ['#faqs', 'FAQs'],
]

/** One original photograph with its credit. Renders nothing until the slot has a photo. */
function Photo({ p, sizes, priority = false, className = '', ratio = 'aspect-[3/2]' }: { p?: AltonPhoto; sizes: string; priority?: boolean; className?: string; ratio?: string }) {
  if (!p) return null
  return (
    <figure className={`overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card ${className}`}>
      <Image
        src={p.src}
        alt={p.alt}
        width={p.width}
        height={p.height}
        sizes={sizes}
        {...(priority ? { priority: true, fetchPriority: 'high' as const } : { loading: 'lazy' as const })}
        className={`${ratio} w-full object-cover`}
      />
      <figcaption className="px-4 py-2 text-xs leading-5 text-slate-600">{p.caption} {PHOTO_CREDIT}.</figcaption>
    </figure>
  )
}

export default function AltonLanding() {
  const ld = (o: unknown) => ({ __html: JSON.stringify(o).replace(/</g, '\\u003c') })
  const hero = photoFor('hero')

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
    dateModified: DATE_MODIFIED,
    ...(PHOTOS[0] ? { primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE_URL}${PHOTOS[0].src}`, caption: PHOTOS[0].alt } } : {}),
    about: {
      '@type': 'Place',
      name: NAME,
      address: { '@type': 'PostalAddress', addressLocality: 'Palm Beach Gardens', addressRegion: 'FL', addressCountry: 'US' },
      containedInPlace: { '@type': 'City', name: 'Palm Beach Gardens', url: `${SITE_URL}/communities/palm-beach-gardens` },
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

      <DeferredContactCta untilPast="alton-jump-links" />

      {/* Hero: bright, no dark overlay. The photograph is the first original Alton photo with the slot "hero". */}
      <section id="alton-hero" className="border-b border-slate-200 bg-gradient-to-b from-sky-50 via-amber-50/50 to-white">
        {hero && (
          <div className="relative h-[320px] w-full sm:h-[460px] lg:h-[560px]">
            <Image src={hero.src} alt={hero.alt} fill priority fetchPriority="high" sizes="100vw" className="object-cover" />
            <p className="absolute bottom-2 right-3 rounded bg-white/85 px-2 py-0.5 text-[11px] text-slate-700">{PHOTO_CREDIT}</p>
          </div>
        )}
        <div className={`${wrap} px-6 pb-12 pt-10 sm:px-8 sm:pt-14`}>
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <li><Link href="/" className="hover:text-slate-900">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/communities" className="hover:text-slate-900">Communities</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/communities/palm-beach-gardens" className="hover:text-slate-900">Palm Beach Gardens</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-slate-900">{NAME}</li>
            </ol>
          </nav>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-start">
            <div>
              <p className={eyebrow}>Palm Beach Gardens, Florida · Master-planned neighborhood</p>
              <h1 className="mt-3 max-w-4xl font-serif text-4xl font-semibold leading-[1.08] text-slate-900 sm:text-5xl xl:text-6xl">
                Alton Palm Beach Gardens: Homes, Townhomes and Town Center
              </h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">
                Alton is the newest large neighborhood in Palm Beach Gardens: single-family homes and townhomes on connected streets, a
                residents’ club in the middle and Alton Town Center at the north edge. This is a local Realtor’s guide to how it lives, what to
                ask before you buy and what is for sale right now.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <a href="#listings" className={btnPrimary}>Search Alton homes</a>
                <InquiryLink type="private-tour" className={btnOutline}>Request a showing</InquiryLink>
                <InquiryLink type="home-valuation" className={btnOutline}>What is my Alton home worth?</InquiryLink>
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
          <nav id="alton-jump-links" aria-label="On this page" className="mt-10 border-t border-slate-200 pt-5">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-700">
              {JUMP.map(([href, label]) => (
                <li key={href}><ExtLink href={href} className="underline-offset-4 hover:text-slate-900 hover:underline">{label}</ExtLink></li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* Listings */}
      <section id="listings" className={`scroll-mt-24 ${section}`} aria-labelledby="alton-listings">
        <div className={wrap}>
          <p className={eyebrow}>Live MLS feed</p>
          <h2 id="alton-listings" className={h2}>Homes for Sale in Alton</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            Limited to the names the MLS uses for Alton, in Palm Beach Gardens. Listings update from the MLS each time the page opens.
          </p>
          <YlopoInit city="Palm Beach Gardens" />
          <ul className="mt-6 flex flex-wrap gap-3">
            <li><ExtLink href={altonSearchUrl()} {...ext} className="inline-flex rounded-full bg-report-gold px-4 py-2 text-sm font-semibold text-navy-950">All Alton homes →</ExtLink></li>
            <li><ExtLink href={altonSearchUrl({ propertyTypes: ['house'] })} {...ext} className="inline-flex rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-report-gold-dark">Single-family →</ExtLink></li>
            <li><ExtLink href={altonSearchUrl({ propertyTypes: ['townhouse'] })} {...ext} className="inline-flex rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-report-gold-dark">Townhomes →</ExtLink></li>
            <li><ExtLink href={altonSearchUrl({ sold: true })} {...ext} className="inline-flex rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-report-gold-dark">Recently sold →</ExtLink></li>
          </ul>
          <div className="mt-8 grid gap-10">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-slate-900">Single-family homes</h3>
              <div className="mt-4">
                <AbacoaListings slug={ALTON_HOMES_SCOPE.slug} scope={ALTON_HOMES_SCOPE} noun="homes" areaNote="Alton, Palm Beach Gardens" inquiryType="current-inventory" submitLabel="Request Current Alton Homes">
                  <div className="YLOPO_resultsWidget overflow-hidden rounded-2xl" data-search={JSON.stringify(scopeSearch(ALTON_HOMES_SCOPE))} />
                </AbacoaListings>
              </div>
            </div>
            <div>
              <h3 className="font-serif text-2xl font-semibold text-slate-900">Townhomes</h3>
              <div className="mt-4">
                <AbacoaListings slug={ALTON_TOWNHOMES_SCOPE.slug} scope={ALTON_TOWNHOMES_SCOPE} noun="townhomes" areaNote="Alton, Palm Beach Gardens" inquiryType="current-inventory" submitLabel="Request Current Alton Townhomes">
                  <div className="YLOPO_resultsWidget overflow-hidden rounded-2xl" data-search={JSON.stringify(scopeSearch(ALTON_TOWNHOMES_SCOPE))} />
                </AbacoaListings>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section id="overview" className={`scroll-mt-24 ${section}`} aria-labelledby="alton-overview">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]`}>
          <div>
            <p className={eyebrow}>The neighborhood</p>
            <h2 id="alton-overview" className={h2}>What Alton is like</h2>
            <div className="mt-5 space-y-4 leading-8 text-slate-700">
              {OVERVIEW.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
            <p className="mt-5 text-sm leading-7 text-slate-700">
              More on the City: the{' '}
              <Link href="/communities/palm-beach-gardens" className={textLink}>Palm Beach Gardens guide</Link>,{' '}
              <Link href="/communities/avenir" className={textLink}>Avenir</Link> and{' '}
              <Link href="/communities/abacoa" className={textLink}>Abacoa</Link>.
            </p>
          </div>
          <div>
            <Photo p={photoFor('overview')} sizes="(min-width: 1024px) 40vw, 100vw" />
            <h3 className="mt-0 font-serif text-2xl font-semibold text-slate-900">What sets Alton apart</h3>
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
        {(photoFor('streets') || photoFor('aerial')) && (
          <div className={`${wrap} mt-10 grid gap-6 sm:grid-cols-2`}>
            <Photo p={photoFor('streets')} sizes="(min-width: 640px) 50vw, 100vw" />
            <Photo p={photoFor('aerial')} sizes="(min-width: 640px) 50vw, 100vw" />
          </div>
        )}
      </section>

      {/* Map */}
      <section id="map" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="alton-map">
        <div className={wrap}>
          <p className={eyebrow}>Map</p>
          <h2 id="alton-map" className={h2}>{MAP_HEADING}</h2>
          <p className={lead}>{MAP_NOTE}</p>
          <figure className="mt-8">
            <AltonMapLazy description={mapDescription()} />
            <figcaption className="sr-only">{mapDescription()}</figcaption>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-700" aria-label="Map key">
              <li className="flex items-center gap-2"><span aria-hidden="true" className="inline-block h-4 w-8 rounded-sm border-2 border-report-gold bg-report-gold/40" />Residential plat (tap for streets and home types)</li>
              <li className="flex items-center gap-2"><span aria-hidden="true" className="inline-block h-4 w-8 rounded-sm bg-[#a56bb5]/60" />Alton Town Center parcels</li>
              <li className="flex items-center gap-2"><span aria-hidden="true" className="inline-block h-4 w-8 rounded-sm bg-[#1f7a74]/70" />The Club at Alton parcel</li>
              <li className="flex items-center gap-2"><span aria-hidden="true" className="inline-block h-4 w-8 rounded-sm bg-[#3b82c4]/60" />Lake</li>
              <li className="flex items-center gap-2"><span aria-hidden="true" className="inline-block h-3.5 w-3.5 rounded-full border-2 border-navy-950 bg-white" />Alton Road meets Donald Ross Road (north) and Hood Road (south)</li>
            </ul>
          </figure>
          <div className="mt-8">
            <ScrollTable label="Alton residential plats">
              <table className="min-w-[720px] w-full divide-y divide-slate-200 text-left">
                <thead className="bg-slate-50"><tr><th className={th}>Plat</th><th className={th}>Home types</th><th className={th}>Main streets</th><th className={th}>Notes</th></tr></thead>
                <tbody className="divide-y divide-slate-100">
                  {PLAT_SECTIONS.map((p) => (
                    <tr key={p.key}><td className={`${td} font-semibold text-slate-900`}>{p.name}</td><td className={td}>{p.homes}</td><td className={td}>{p.streets}</td><td className={td}>{p.note}</td></tr>
                  ))}
                </tbody>
              </table>
            </ScrollTable>
          </div>
          <details className="group mt-6">
            <summary className={summaryCls}>Map data and basemap credits</summary>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600">
              Plat, Town Center and club outlines, roads and lakes come from Palm Beach County GIS. Basemap tiles are © OpenStreetMap contributors.
              Outlines are approximate and show no gate, school zone or association boundary for any address.
            </p>
          </details>
        </div>
      </section>

      {/* Homes */}
      <section id="homes" className={`scroll-mt-24 ${section}`} aria-labelledby="alton-homes">
        <div className={wrap}>
          <p className={eyebrow}>Real estate guide</p>
          <h2 id="alton-homes" className={h2}>Single-family homes and townhomes in Alton</h2>
          <p className={lead}>{HOUSING.intro}</p>
          <div className="mt-8">
            <ScrollTable label="Single-family homes compared with townhomes">
              <table className="min-w-[640px] w-full divide-y divide-slate-200 text-left">
                <thead className="bg-slate-50"><tr><th className={th}> </th><th className={th}>Single-family homes</th><th className={th}>Townhomes</th></tr></thead>
                <tbody className="divide-y divide-slate-100">
                  {HOUSING.rows.map((r) => (
                    <tr key={r.k}><th scope="row" className={`${td} font-semibold text-slate-900`}>{r.k}</th><td className={td}>{r.sf}</td><td className={td}>{r.th}</td></tr>
                  ))}
                </tbody>
              </table>
            </ScrollTable>
          </div>
          <p className="mt-3 max-w-3xl text-xs leading-6 text-slate-600">{HOUSING.sizeNote}</p>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div>
              <Photo p={photoFor('homes')} sizes="(min-width: 1024px) 50vw, 100vw" className="mb-5" />
              <h3 className="font-serif text-2xl font-semibold text-slate-900">Single-family homes</h3>
              <p className="mt-3 leading-8 text-slate-700">{HOUSING.singleFamily}</p>
              <p className="mt-3 leading-8 text-slate-700">{HOUSING.styles}</p>
              <ExtLink href={altonSearchUrl({ propertyTypes: ['house'] })} {...ext} className={`mt-4 inline-block ${textLink}`}>Search Alton single-family homes →</ExtLink>
            </div>
            <div>
              <Photo p={photoFor('townhomes')} sizes="(min-width: 1024px) 50vw, 100vw" className="mb-5" />
              <h3 className="font-serif text-2xl font-semibold text-slate-900">Townhomes</h3>
              <p className="mt-3 leading-8 text-slate-700">{HOUSING.townhome}</p>
              <ExtLink href={altonSearchUrl({ propertyTypes: ['townhouse'] })} {...ext} className={`mt-4 inline-block ${textLink}`}>Search Alton townhomes →</ExtLink>
            </div>
          </div>
          {MODEL_PHOTOS.length > 0 && (
            <div className="mt-12">
              <h3 className="font-serif text-2xl font-semibold text-slate-900">Inside an Alton home</h3>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{MODEL_NOTE}</p>
              {MODEL_GALLERIES.map((g) => {
                const ph = MODEL_PHOTOS.filter((p) => p.gallery === g.id)
                if (!ph.length) return null
                return (
                  <div key={g.id} className="mt-8">
                    <h4 className="font-semibold text-slate-900">{g.title}</h4>
                    <div className="mt-3 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {ph.map((p) => <Photo key={p.src} p={p} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" ratio="aspect-[4/3]" />)}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* Club */}
      <section id="club" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="alton-club">
        <div className={wrap}>
          <p className={eyebrow}>Amenities</p>
          <h2 id="alton-club" className={h2}>The Club at Alton</h2>
          <p className={lead}>{CLUB.intro}</p>
          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <ul className="grid gap-4 sm:grid-cols-2">
              {CLUB.amenities.map((a) => (
                <li key={a.t} className={card}>
                  <p className="font-semibold text-slate-900">{a.t}</p>
                  <p className="mt-1 text-sm leading-7 text-slate-700">{a.d}</p>
                </li>
              ))}
            </ul>
            <div className="grid gap-5">
              <Photo p={photoFor('club')} sizes="(min-width: 1024px) 40vw, 100vw" />
              <Photo p={photoFor('pool')} sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
          </div>
          <p className="mt-6 max-w-3xl text-sm leading-7 text-slate-600">{CLUB.access}</p>
          <div className="mt-5"><InquiryLink type="ownership-costs" className={btnOutline}>Ask what the club costs</InquiryLink></div>
        </div>
      </section>

      {/* Town Center */}
      <section id="town-center" className={`scroll-mt-24 ${section}`} aria-labelledby="alton-town">
        <div className={`${wrap} grid gap-10 lg:grid-cols-2`}>
          <div>
            <p className={eyebrow}>Everyday lifestyle</p>
            <h2 id="alton-town" className={h2}>Alton Town Center</h2>
            <p className={lead}>{TOWN_CENTER.intro}</p>
            <p className="mt-4 leading-8 text-slate-700">
              At {TOWN_CENTER.address}, the center includes a Publix supermarket, a home-improvement store, a fitness club, a pet store and a mix of
              restaurants and services. Tenants change, so the official directory is the current list.
            </p>
            <p className="mt-4 leading-8 text-slate-700">{TOWN_CENTER.walk}</p>
            <div className="mt-5 flex flex-wrap gap-4">
              <ExtLink href={TOWN_CENTER.directory} {...ext} className={textLink}>Official Town Center directory →</ExtLink>
              <Link href="/blog/best-places-to-eat-drink-hang-out-in-palm-beach-gardens-florida" className={textLink}>Where to eat in Palm Beach Gardens →</Link>
            </div>
          </div>
          <div className="grid gap-5">
            <Photo p={photoFor('town-center')} sizes="(min-width: 1024px) 45vw, 100vw" />
            <Photo p={photoFor('parks')} sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
        </div>
      </section>

      {/* Location */}
      <section id="location" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="alton-location">
        <div className={wrap}>
          <p className={eyebrow}>Location</p>
          <h2 id="alton-location" className={h2}>Where Alton sits</h2>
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

      <SchoolsEducation slug="alton" parentCitySlug="palm-beach-gardens" />

      {/* Costs */}
      <section id="costs" className={`scroll-mt-24 ${section}`} aria-labelledby="alton-costs">
        <div className={wrap}>
          <p className={eyebrow}>Ownership</p>
          <h2 id="alton-costs" className={h2}>What it costs to own in Alton</h2>
          <p className={lead}>
            Dues, assessments and rules differ by home type and change over time, so this page does not publish a number that would go stale.
            Ask for the current figures and documents for the specific home.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {COSTS.map((c) => (
              <div key={c.t} className={card}>
                <p className="font-semibold text-slate-900">{c.t}</p>
                <p className="mt-1 text-sm leading-7 text-slate-700">{c.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <ExtLink href={COST_LINKS.registry} {...ext} className={textLink}>City association registry →</ExtLink>
            <ExtLink href={COST_LINKS.nonAdValorem} {...ext} className={textLink}>Non-ad valorem assessments, explained →</ExtLink>
            <InquiryLink type="home-costs" className={textLink}>Request current ownership costs</InquiryLink>
          </p>
        </div>
      </section>

      {/* Buyers and sellers */}
      <section id="buyers" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="alton-buyers">
        <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
          <div>
            <p className={eyebrow}>Buying in Alton</p>
            <h2 id="alton-buyers" className={h2}>What to weigh as a buyer</h2>
            <ul className="mt-6 space-y-4">
              {BUYER_POINTS.map((b) => (
                <li key={b.t}><p className="font-semibold text-slate-900">{b.t}</p><p className="mt-1 text-sm leading-7 text-slate-700">{b.d}</p></li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href="#listings" className={btnPrimary}>See homes for sale</a>
              <InquiryLink type="private-tour" className={btnOutline}>Request a showing</InquiryLink>
            </div>
          </div>
          <div id="sellers" className="scroll-mt-24">
            <p className={eyebrow}>Selling in Alton</p>
            <h2 className={h2}>What matters if you own here</h2>
            <ul className="mt-6 space-y-4">
              {SELLER_POINTS.map((b) => (
                <li key={b.t}><p className="font-semibold text-slate-900">{b.t}</p><p className="mt-1 text-sm leading-7 text-slate-700">{b.d}</p></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CommunitySoldSection
        config={ALTON_SOLD}
        name="Alton"
        id="sold"
        headingId="alton-sold"
        homeNoun="single-family homes and townhomes"
      />

      {/* Sell */}
      <section id="sell" className={`scroll-mt-24 bg-navy-950 text-white ${section}`} aria-labelledby="alton-sell">
        <div className={`${wrap} lg:flex lg:items-center lg:justify-between lg:gap-10`}>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">Selling in Alton</p>
            <h2 id="alton-sell" className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl">What Is Your Alton Home Worth?</h2>
            <p className="mt-4 leading-8 text-white/90">
              Homes in Alton are built from repeating plans, so the details decide the price: single-family or townhome, lot position, pool,
              upgrades and condition. We compare your home with recent Alton sales of the same type and with what is for sale now, then
              give you a straight number.
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:flex-col">
            <InquiryLink type="home-valuation" className={btnPrimary}>Request your Alton home valuation</InquiryLink>
            <Link href="/sell" className="inline-flex items-center justify-center rounded-full border border-white/50 px-7 py-3.5 text-center text-sm font-semibold text-white transition hover:border-white hover:bg-white/10">How we sell homes</Link>
          </div>
        </div>
      </section>

      {/* Compare */}
      <section id="compare" className={`scroll-mt-24 ${section}`} aria-labelledby="alton-compare">
        <div className={wrap}>
          <p className={eyebrow}>Compare</p>
          <h2 id="alton-compare" className={h2}>Alton and nearby communities</h2>
          <p className={lead}>
            No community here is better in every way. They are built differently and suit different priorities, so compare them on what matters to you.
          </p>
          <div className="mt-8">
            <ScrollTable label="Alton compared with nearby communities">
              <table className="min-w-[960px] w-full divide-y divide-slate-200 text-left">
                <thead className="bg-slate-50">
                  <tr><th className={th}>Community</th><th className={th}>Homes</th><th className={th}>Amenities</th><th className={th}>Walkability</th><th className={th}>Design</th><th className={th}>Ownership</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {COMPARE.map((r) => (
                    <tr key={r.name}>
                      <th scope="row" className={`${td} font-semibold text-slate-900`}>
                        {r.href ? <Link href={r.href} className={textLink}>{r.name}</Link> : r.external ? <ExtLink href={r.external} {...ext} className={textLink}>{r.name}</ExtLink> : r.name}
                      </th>
                      <td className={td}>{r.homes}</td><td className={td}>{r.amenities}</td><td className={td}>{r.walkability}</td><td className={td}>{r.design}</td><td className={td}>{r.ownership}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ScrollTable>
          </div>
          <h3 className="mt-12 font-serif text-2xl font-semibold text-slate-900">More Palm Beach Gardens reading</h3>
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

      {/* FAQs */}
      <section id="faqs" className={`scroll-mt-24 border-t border-slate-200 bg-slate-50 ${section}`} aria-labelledby="alton-faqs">
        <div className={wrap}>
          <p className={eyebrow}>FAQs</p>
          <h2 id="alton-faqs" className={h2}>Questions about Alton</h2>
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
      <section id={INQUIRY} className={`scroll-mt-24 bg-navy-950 text-white ${section}`} aria-labelledby="alton-inquiry">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]`}>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">Ask us</p>
            <h2 id="alton-inquiry" className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl">Tell us what you are weighing</h2>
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

      <section className={section} aria-labelledby="alton-authors">
        <div className={wrap}>
          <p className={eyebrow}>Who is behind this guide</p>
          <h2 id="alton-authors" className={h2}>Local guidance from DO Homes Group</h2>
          <div className="mt-5"><ReviewedBy community={NAME} reviewed={new Date(`${DATE_MODIFIED}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })} compareLink={false} /></div>
        </div>
      </section>

      <section id="sources" className={`scroll-mt-24 border-t border-slate-200 ${section}`} aria-labelledby="alton-sources">
        <div className={wrap}>
          <h2 id="alton-sources" className="font-serif text-2xl font-semibold text-slate-900">Sources and references</h2>
          <details className="group mt-4">
            <summary className={summaryCls}>City, county and community sources</summary>
            <ul className="mt-5 space-y-2.5 text-sm leading-6">
              {SOURCES.map((s) => (
                <li key={s.url}><ExtLink href={s.url} {...ext} className={`font-medium ${textLink}`}>{s.label}</ExtLink></li>
              ))}
            </ul>
          </details>
          <p className="mt-10 text-xs leading-6 text-slate-500">
            This page is for information only and is not legal, tax, insurance or financial advice. Prices, availability, amenities, fees and
            assessments change. Confirm anything that matters to your decision with the associations and your own advisers before you sign.
            DO Homes Group is not affiliated with Alton, Kolter Homes or any Alton association. DO Homes Group at Premier Brokers International is
            committed to Equal Housing Opportunity.
          </p>
        </div>
      </section>
    </div>
  )
}
