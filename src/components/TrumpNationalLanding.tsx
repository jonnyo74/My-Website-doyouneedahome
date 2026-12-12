import ExtLink from '@/components/ExtLink'
import Image from 'next/image'
import Link from 'next/link'
import YlopoInit from '@/components/YlopoInit'
import DeferredContactCta from '@/components/DeferredContactCta'
import TrumpNationalListings from '@/components/TrumpNationalListings'
import ClubInquiry from '@/components/clubCommunity/ClubInquiry'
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
  TNJ_HOME_STREETS,
  TNJ_SCOPE,
  TNJ_SLUG,
  tnjCollectionUrl,
  tnjSearchUrl,
  tnjSoldSearch,
  tnjSoldSearchUrl,
} from '@/lib/trumpNationalScope'
import {
  AERIAL_CREDIT,
  AMENITIES,
  BEARS_COMPARE,
  COLLECTIONS,
  COLLECTION_COMMON,
  COMPARE,
  COMPARE_AXES,
  COSTS,
  DUE_DILIGENCE,
  FAQS,
  GALLERY,
  GOLF_TABLE,
  GUEST_ROOMS,
  HERO_POINTS,
  IDENTITY,
  IMG,
  LOCATION,
  LOCATION_NOTE,
  MANAGEMENT_NOTE,
  MAP_DESCRIPTION,
  MAP_PINS,
  MAP_SVG,
  MARKET,
  MARKET_NOTES,
  MARKET_PERIOD,
  MARKET_ROWS,
  MEMBERSHIP_COLUMNS,
  MEMBERSHIP_OPEN,
  MEMBERSHIP_ROWS,
  NAME,
  NOT_VERIFIED,
  PICKLEBALL_NOTE,
  PRACTICE,
  PROXIMITY,
  QUICK_FACTS,
  RECIPROCAL,
  REVIEWED,
  RULES,
  SEASONAL_FIT,
  SERVICES,
  SOLD_NOTES,
  SOURCES,
  TIMELINE,
  TOWN_FILINGS,
  money,
  priceRange,
} from '@/lib/trumpNational'
import { SITE_URL } from '@/lib/site'
import SchoolsEducation from '@/components/SchoolsEducation'

// The Trump National Jupiter and Eagle Tree guide, built from the club
// template (docs/country-club-page-playbook.md). One page for both names.
// Facts live in lib/trumpNational, listing scope in lib/trumpNationalScope,
// the map and market figures in lib/trumpNationalData.generated.json.

const PAGE = `${SITE_URL}/communities/${TNJ_SLUG}`
/** The name the CRM records. Matches the community entry. */
export const TNJ_CRM_NAME = 'Trump National Jupiter'
export const TNJ_GUIDE_PATH = '/trump-national-jupiter-eagle-tree-buyer-guide'
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

const MEMBERSHIP_LABEL = 'Request Current Trump National Jupiter Membership Fees & Availability'
const COSTS_LABEL = 'Request the Current Eagle Tree Ownership Cost & POA Fee Schedule'
const VALUATION_LABEL = 'Request a Confidential Home Valuation'
const CONSULT_LABEL = 'Request a Confidential Consultation'

const FORM_TYPES: ClubInquiryType[] = [
  'membership-fees',
  'ownership-costs',
  'private-showing',
  'listing-alerts',
  'closed-sales',
  'collection-comparison',
  'villas-interest',
  'residences-interest',
  'estates-interest',
  'estate-valuation',
  'private-consultation',
]
const ADDRESS_TYPES: ClubInquiryType[] = ['ownership-costs', 'private-showing', 'estate-valuation']
const FORM_LABELS: Partial<Record<ClubInquiryType, string>> = {
  'membership-fees': 'Request Membership Fees & Availability',
  'ownership-costs': 'Request Ownership Costs & POA Fees',
  'estate-valuation': VALUATION_LABEL,
  'private-consultation': CONSULT_LABEL,
}

const INTEREST: Record<string, ClubInquiryType> = {
  villas: 'villas-interest',
  residences: 'residences-interest',
  estates: 'estates-interest',
}

const JUMP: [string, string][] = [
  ['#listings', 'Homes'],
  ['#sales', 'Sales'],
  ['#story', 'Eagle Tree'],
  ['#map', 'Map'],
  ['#collections', 'Collections'],
  ['#services', 'Home Care'],
  ['#golf', 'Golf'],
  ['#membership', 'Membership'],
  ['#club', 'Amenities'],
  ['#costs', 'Costs & Rules'],
  ['#compare', 'Compare'],
  ['#faqs', 'FAQs'],
]

const LEGEND: { swatch: React.CSSProperties; label: string }[] = [
  { swatch: { background: '#E8B4A0', border: '1px solid #9C4F36' }, label: 'Villas, White Pelican Way' },
  { swatch: { background: '#F2DC9B', border: '1px solid #8A6D1F' }, label: 'Residences, Red Hawk Drive' },
  { swatch: { background: '#B9C8EA', border: '1px solid #35508F' }, label: 'Estates, Bald Eagle Drive' },
  { swatch: { background: '#D9C2E8', border: '1px solid #6B4488' }, label: 'Larger lot outside the Villas plat' },
  { swatch: { background: '#D9EACB' }, label: 'Golf course land' },
  { swatch: { background: '#C3D5B4' }, label: 'Preserve and common area' },
  { swatch: { background: '#9CC3DF' }, label: 'Lakes and water' },
  { swatch: { background: '#E5E7EB', border: '1px dashed #475569' }, label: 'Condominium parcels (not among the 82)' },
  { swatch: { background: '#E2E8F0' }, label: 'The Bear’s Club (separate)' },
]

const bullet = <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-report-gold" aria-hidden="true" />

function Bullets({ items, className = 'mt-4' }: { items: string[]; className?: string }) {
  return (
    <ul className={`${className} space-y-2.5 text-sm leading-6 text-slate-700`}>
      {items.map((s) => <li key={s} className="flex gap-3">{bullet}<span>{s}</span></li>)}
    </ul>
  )
}

/** A county aerial with its source printed under it. */
function Aerial({ file, alt, caption, priority = false }: { file: string; alt: string; caption?: string; priority?: boolean }) {
  return (
    <figure>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${IMG}/${file}.webp`}
        srcSet={`${IMG}/${file}-800.webp 800w, ${IMG}/${file}.webp ${file === 'aerial-community' ? 2000 : 1600}w`}
        sizes="(min-width: 1024px) 40rem, 100vw"
        alt={alt}
        width={1600}
        height={file === 'aerial-community' ? 1000 : 1067}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className="h-auto w-full rounded-2xl"
      />
      <figcaption className="mt-2 text-xs leading-5 text-slate-500">{caption ? `${caption}. ` : ''}{AERIAL_CREDIT}</figcaption>
    </figure>
  )
}

export default function TrumpNationalLanding() {
  const allUrl = tnjSearchUrl()
  const soldUrl = tnjSoldSearchUrl()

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
    name: `${NAME}: luxury homes for sale in Jupiter`,
    dateModified: REVIEWED.factsIso,
    primaryImageOfPage: `${SITE_URL}${IMG}/og-aerial.jpg`,
    about: {
      '@type': 'Place',
      name: 'Eagle Tree at Trump National Jupiter',
      alternateName: ['Trump National Jupiter', 'Eagle Tree', 'The Ritz-Carlton Golf Club & Spa, Jupiter (former name)'],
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

      <DeferredContactCta untilPast="tnj-jump-links" />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy-950">
        <Image src={`${IMG}/aerial-community.webp`} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy-950/85 to-navy-950/55" aria-hidden="true" />
        <div className={`${wrap} w-full px-6 pb-10 pt-12 sm:px-8 sm:pt-16`}>
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-white/85">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/communities" className="hover:text-white">Communities</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/communities/jupiter" className="hover:text-white">Jupiter</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">Trump National Jupiter</li>
            </ol>
          </nav>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-report-gold-light">Jupiter, Florida · Donald Ross Road</p>
          <h1 className="mt-3 max-w-4xl font-serif text-4xl font-semibold leading-[1.08] text-white sm:text-6xl">
            Trump National Jupiter &amp; Eagle Tree — Luxury Homes for Sale
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/90">
            Eagle Tree is the 82-home residential community beside Trump National Golf Club Jupiter. Ritz-Carlton
            built it; the property owners’ association runs it today, with its own home-care team. Club membership
            is optional.
          </p>
          <ul className="mt-6 flex max-w-4xl flex-wrap gap-2">
            {HERO_POINTS.map((p) => (
              <li key={p} className="rounded-full border border-white/30 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white">{p}</li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <a href="#listings" className={btnPrimary}>View Available Homes</a>
            <InquiryLink type="membership-fees" className={btnGhostDark}>Request Current Membership Information</InquiryLink>
          </div>
          <nav id="tnj-jump-links" aria-label="On this page" className="mt-10 border-t border-white/15 pt-5">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
              {JUMP.map(([href, label]) => (
                <li key={href}><ExtLink href={href} className="underline-offset-4 hover:text-white hover:underline">{label}</ExtLink></li>
              ))}
            </ul>
          </nav>
          <p className="mt-5 text-xs text-white/75">Background: {AERIAL_CREDIT}</p>
        </div>
      </section>

      {/* Stays in reach while reading; scrolls sideways on a phone. */}
      <nav aria-label="Sections" className="sticky top-[73px] z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <ul className={`${wrap} flex gap-5 overflow-x-auto whitespace-nowrap px-6 py-3 text-sm font-medium text-slate-700 sm:px-8`}>
          {JUMP.map(([href, label]) => (
            <li key={href}><ExtLink href={href} className="hover:text-slate-900 hover:underline">{label}</ExtLink></li>
          ))}
          <li><ExtLink href={`#${INQUIRY_ID}`} className="font-semibold text-report-gold-text hover:underline">Contact</ExtLink></li>
        </ul>
      </nav>

      {/* Listings */}
      <section id="listings" className={`scroll-mt-32 ${section}`} aria-labelledby="tnj-listings">
        <div className={wrap}>
          <p className={eyebrow}>Live MLS feed · community names only</p>
          <h2 id="tnj-listings" className={h2}>Trump National Jupiter and Eagle Tree homes for sale</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            Active listings filed under the community’s names, newest first. Results can include the detached
            condominium residences on Royal Tern Court, which are not among the 82 Eagle Tree homes. Check the
            street: the homes are on White Pelican Way, Red Hawk Drive and Bald Eagle Drive.
          </p>
          <ExtLink href={allUrl} {...ext} className={`mt-3 inline-block text-sm ${textLink}`}>Open all community homes in the full search →</ExtLink>
          <div className="mt-6">
            <YlopoInit city="TrumpNationalJupiter" />
            <TrumpNationalListings>
              <div className="YLOPO_resultsWidget overflow-hidden rounded-2xl" data-search={JSON.stringify(scopeSearch(TNJ_SCOPE))} />
            </TrumpNationalListings>
          </div>

          <h3 className={`mt-12 ${h3}`}>Search by collection</h3>
          <ul className="mt-5 grid gap-4 md:grid-cols-3">
            {COLLECTIONS.map((c) => (
              <li key={c.key} className={`flex flex-col ${card}`}>
                <p className="font-semibold text-slate-900">{c.name}</p>
                <p className="mt-1.5 flex-1 text-sm leading-6 text-slate-600">{c.street}</p>
                <ExtLink href={tnjCollectionUrl(c.key)} {...ext} className={`mt-3 text-sm ${textLink}`}>Open the plat-name search →</ExtLink>
              </li>
            ))}
          </ul>
          <p className="mt-3 max-w-3xl text-xs leading-6 text-slate-500">
            A collection search matches the plat name agents enter, so it can miss a home filed another way; the
            full search above is the wider one. There is no golf-front filter: the association says every home has
            golf views.
          </p>
        </div>
      </section>

      {/* Quick facts */}
      <section className="px-6 pt-12 sm:px-8" aria-label="Quick facts">
        <div className={wrap}>
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {QUICK_FACTS.map((f) => (
              <div key={f.label} className={card}>
                <dt className={eyebrow}>{f.label}</dt>
                <dd className="mt-2 text-sm leading-6 text-slate-800">{f.value}</dd>
                <dd className="mt-3 text-xs text-slate-500">{f.source}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-slate-500">Last verified {REVIEWED.facts}. Sources are listed at the foot of the page.</p>
        </div>
      </section>

      {/* Sales and market */}
      <section id="sales" className={`scroll-mt-32 bg-slate-50 ${section}`} aria-labelledby="tnj-sales">
        <div className={wrap}>
          <p className={eyebrow}>Closed sales · the three home streets</p>
          <h2 id="tnj-sales" className={h2}>Recently sold in Eagle Tree</h2>
          <div className="mt-7">
            <SoldListings
              search={tnjSoldSearch(10)}
              count={6}
              community={NAME}
              fullSearchUrl={soldUrl}
              streets={TNJ_HOME_STREETS}
              notes={SOLD_NOTES}
            />
          </div>
          <ExtLink href={soldUrl} {...ext} className={`mt-5 inline-block text-sm ${textLink}`}>
            See every sale in the full search (includes condominium residences) →
          </ExtLink>

          <h3 className={`mt-12 ${h3}`}>Community market snapshot</h3>
          <p className="mt-2 text-sm text-slate-600">
            Closed MLS sales of the 82 homes, {MARKET_PERIOD}. Active home listings on that date: {MARKET.activeHomes}.
          </p>
          <ScrollTable label="Closed sales summary by collection" className="mt-5">
            <table className="w-full min-w-[40rem]">
              <caption className="sr-only">Closed sales of Eagle Tree homes by collection, {MARKET_PERIOD}</caption>
              <thead className="bg-slate-100">
                <tr>
                  {['Group', 'Sales', 'Price range', 'Median price', 'Median $/sq ft', 'Median days on market'].map((x) => (
                    <th key={x} scope="col" className={th}>{x}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {MARKET_ROWS.map((r) => {
                  const s = MARKET[r.key]
                  return (
                    <tr key={r.key}>
                      <th scope="row" className={`${td} text-left font-semibold text-slate-900`}>{r.label}</th>
                      <td className={td}>{s.count}</td>
                      <td className={td}>{s.count > 1 ? `${money(s.low)} – ${money(s.high)}` : money(s.low)}</td>
                      <td className={td}>{money(s.medianPrice)}</td>
                      <td className={td}>{money(s.medianPerSqFt)}</td>
                      <td className={td}>{s.medianDays == null ? 'Not available' : `${s.medianDays} (${s.daysCount} ${s.daysCount === 1 ? 'sale' : 'sales'})`}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </ScrollTable>
          <Bullets items={MARKET_NOTES} />
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <InquiryLink type="closed-sales" className={btnPrimary}>Request Recent Closed Sales</InquiryLink>
            <InquiryLink type="listing-alerts" className={btnOutline}>Get New Listing Alerts</InquiryLink>
            <InquiryLink type="estate-valuation" className={btnOutline}>{VALUATION_LABEL}</InquiryLink>
          </div>
        </div>
      </section>

      {/* Identity and history */}
      <section id="story" className={`scroll-mt-32 ${section}`} aria-labelledby="tnj-story">
        <div className={wrap}>
          <p className={eyebrow}>Two names, one address</p>
          <h2 id="tnj-story" className={h2}>Eagle Tree, Trump National and the Ritz-Carlton years</h2>
          <ul className="mt-8 grid gap-5 lg:grid-cols-3">
            {IDENTITY.map((x) => (
              <li key={x.name} className={card}>
                <h3 className="font-serif text-xl font-semibold text-slate-900">{x.name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{x.what}</p>
                <p className="mt-3 text-xs font-semibold text-slate-700">{x.who}</p>
              </li>
            ))}
          </ul>
          <ol className="mt-10 max-w-3xl space-y-4">
            {TIMELINE.map((t) => (
              <li key={t.year} className="border-l-2 border-report-gold pl-4">
                <p className="text-sm font-semibold text-slate-900">{t.year}</p>
                <p className="text-sm leading-6 text-slate-600">{t.event}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-3xl rounded-2xl bg-slate-50 p-5 text-sm leading-7 text-slate-700">{MANAGEMENT_NOTE}</p>
        </div>
      </section>

      {/* Map */}
      <section id="map" className={`scroll-mt-32 bg-slate-50 ${section}`} aria-labelledby="tnj-map">
        <div className={wrap}>
          <p className={eyebrow}>County parcel records</p>
          <h2 id="tnj-map" className={h2}>Eagle Tree community map</h2>
          <p className="mt-3 text-sm text-slate-600">Select a colored collection to jump to its section.</p>
          <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] [&>*]:min-w-0">
            <div>
              {/* A scrollable region must be keyboard-focusable (WCAG 2.1.1). */}
              <div
                role="region"
                aria-label="Community map, scrollable sideways on a small screen"
                // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
                tabIndex={0}
                className="overflow-x-auto rounded-2xl border border-slate-200 bg-white"
              >
                <div className="min-w-[620px] [&_a:focus-visible]:outline [&_a:focus-visible]:outline-2 [&_a:hover_path]:brightness-90" dangerouslySetInnerHTML={{ __html: MAP_SVG }} />
              </div>
              <ExtLink href={`${IMG}/eagle-tree-community-map.svg`} {...ext} className={`mt-3 inline-block text-sm ${textLink}`}>Open the map full screen →</ExtLink>
              <p className="mt-2 text-xs leading-5 text-slate-500">
                Drawn from Palm Beach County parcel, water and road data; numbered amenity positions were read from the
                county’s aerial. Not a survey. It identifies no resident.
              </p>
            </div>
            <div>
              <h3 className="font-serif text-xl font-semibold text-slate-900">Legend</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                {LEGEND.map((l) => (
                  <li key={l.label} className="flex items-center gap-3">
                    <span className="h-3.5 w-5 flex-shrink-0" style={l.swatch} aria-hidden="true" />{l.label}
                  </li>
                ))}
                {MAP_PINS.map((p) => (
                  <li key={p.n} className="flex items-center gap-3">
                    <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-navy-950 text-[11px] font-bold text-white">{p.n}</span>{p.label}
                  </li>
                ))}
              </ul>
              <h3 className="mt-8 font-serif text-xl font-semibold text-slate-900">How close is each collection?</h3>
              <Bullets items={PROXIMITY} />
              <details className="group mt-6">
                <summary className={summaryCls}>The map in words</summary>
                <p className="mt-4 text-sm leading-7 text-slate-600">{MAP_DESCRIPTION}</p>
              </details>
            </div>
          </div>
        </div>
      </section>

      {/* Collections */}
      <section id="collections" className={`scroll-mt-32 ${section}`} aria-labelledby="tnj-collections">
        <div className={wrap}>
          <p className={eyebrow}>82 homes</p>
          <h2 id="tnj-collections" className={h2}>The three home collections</h2>
          <Bullets items={COLLECTION_COMMON} className="mt-5 max-w-3xl" />
          {COLLECTIONS.map((c) => (
            <article key={c.id} id={c.id} className="mt-14 grid scroll-mt-32 gap-8 lg:grid-cols-2 [&>*]:min-w-0">
              <div>
                <p className={eyebrow}>{c.street} · {c.count}</p>
                <h3 className={`mt-2 ${h3}`}>{c.name}</h3>
                <p className="mt-3 leading-8 text-slate-600">{c.lead}</p>
                <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                  {([['Living area', c.livingArea], ['Bedrooms', c.bedrooms], ['Lots (county)', c.lots], ['Closed sales', priceRange(c.key)]] as const).map(([k, v]) => (
                    <div key={k} className="border-l-2 border-report-gold pl-4">
                      <dt className="text-sm font-semibold text-slate-900">{k}</dt>
                      <dd className="text-sm leading-6 text-slate-600">{v}</dd>
                    </div>
                  ))}
                </dl>
                <Bullets items={c.points} />
                <details className="group mt-5">
                  <summary className={summaryCls}>What to check before offering</summary>
                  <Bullets items={c.check} />
                </details>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <InquiryLink type={INTEREST[c.key]} className={btnPrimary}>Ask About {c.name.replace('The ', 'the ')}</InquiryLink>
                  <ExtLink href={tnjCollectionUrl(c.key)} {...ext} className={btnOutline}>Search {c.street}</ExtLink>
                </div>
              </div>
              <div className="self-center">
                {c.images.map((i) => <Aerial key={i.file} file={i.file} alt={i.alt} caption={c.street} />)}
              </div>
            </article>
          ))}

          <h3 className={`mt-16 ${h3}`}>Collections side by side</h3>
          <ScrollTable label="The three collections compared" className="mt-5">
            <table className="w-full min-w-[44rem]">
              <caption className="sr-only">Villas, Residences and Estates compared</caption>
              <thead className="bg-slate-100">
                <tr>
                  <td className={th} />
                  {COLLECTIONS.map((c) => <th key={c.key} scope="col" className={th}>{c.name}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {([
                  ['Homes', COLLECTIONS.map((c) => c.count)],
                  ['Street', COLLECTIONS.map((c) => c.street)],
                  ['Living area', COLLECTIONS.map((c) => c.livingArea)],
                  ['Bedrooms', COLLECTIONS.map((c) => c.bedrooms)],
                  ['Lots', COLLECTIONS.map((c) => c.lots)],
                  ['Maintenance', COLLECTIONS.map(() => 'Association landscaping; owner keeps the house. Dues differ by collection')],
                  ['Golf views', COLLECTIONS.map(() => 'Yes, per the association')],
                  ['Position', ['South of the preserve', 'Northeast, among lakes', 'North of the preserve']],
                  ['Closed sales in window', COLLECTIONS.map((c) => priceRange(c.key))],
                ] as [string, string[]][]).map(([row, values]) => (
                  <tr key={row}>
                    <th scope="row" className={`${td} w-36 text-left font-semibold text-slate-900`}>{row}</th>
                    {values.map((v, i) => <td key={COLLECTIONS[i].key} className={td}>{v}</td>)}
                  </tr>
                ))}
                <tr>
                  <th scope="row" className={`${td} text-left font-semibold text-slate-900`}>Listings</th>
                  {COLLECTIONS.map((c) => (
                    <td key={c.key} className={td}><ExtLink href={tnjCollectionUrl(c.key)} {...ext} className={textLink}>Search →</ExtLink></td>
                  ))}
                </tr>
              </tbody>
            </table>
          </ScrollTable>
          <p className="mt-3 text-xs text-slate-500">Sales period: {MARKET_PERIOD}. A past sale range is not an asking price.</p>
          <InquiryLink type="collection-comparison" className={`mt-5 ${btnOutline}`}>Compare the Collections With Us</InquiryLink>
        </div>
      </section>

      {/* Services */}
      <section id="services" className={`scroll-mt-32 bg-slate-50 ${section}`} aria-labelledby="tnj-services">
        <div className={wrap}>
          <p className={eyebrow}>Eagle Tree residential services</p>
          <h2 id="tnj-services" className={h2}>Maintenance, home care and concierge support</h2>
          <p className={lead}>{SEASONAL_FIT}</p>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <div key={s.title} className={card}>
                <h3 className="font-serif text-xl font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-1 text-xs text-slate-500">{s.note}</p>
                <Bullets items={s.items} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Golf */}
      <section id="golf" className={`scroll-mt-32 ${section}`} aria-labelledby="tnj-golf">
        <div className={`${wrap} grid gap-10 lg:grid-cols-2 [&>*]:min-w-0`}>
          <div>
            <p className={eyebrow}>Golf at the adjoining club</p>
            <h2 id="tnj-golf" className={h2}>The Jack Nicklaus Signature course</h2>
            <ScrollTable label="Golf course facts" className="mt-6">
              <table className="w-full">
                <caption className="sr-only">Trump National Golf Club Jupiter course facts</caption>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {GOLF_TABLE.map((r) => (
                    <tr key={r.row}>
                      <th scope="row" className={`${td} w-32 text-left font-semibold text-slate-900`}>{r.row}</th>
                      <td className={td}>{r.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ScrollTable>
            <h3 className="mt-8 font-serif text-xl font-semibold text-slate-900">Practice and instruction</h3>
            <Bullets items={PRACTICE} />
            <p className="mt-5 text-sm leading-7 text-slate-600">
              Next door, <Link href="/communities/bears-club" className={textLink}>The Bear’s Club</Link> pairs an
              18-hole Nicklaus course with a nine-hole par-3 under separate membership terms.
            </p>
          </div>
          <div className="self-center">
            <Aerial file="aerial-golf-lakes" alt="County aerial view of fairways and lakes at Trump National Jupiter" caption="Fairways and lakes" />
          </div>
        </div>
      </section>

      {/* Membership */}
      <section id="membership" className={`scroll-mt-32 bg-slate-50 ${section}`} aria-labelledby="tnj-membership">
        <div className={wrap}>
          <p className={eyebrow}>Optional membership</p>
          <h2 id="tnj-membership" className={h2}>You can own the home without joining the club</h2>
          <p className={lead}>
            The association says homeowners are not required to join. The reverse matters too: buying a home does
            not give you the golf course, clubhouse, dining, spa, fitness, tennis or pool. Those come with a
            membership the club approves.
          </p>
          <ScrollTable label="Membership categories compared" className="mt-7">
            <table className="w-full min-w-[46rem]">
              <caption className="sr-only">Membership categories as listed by the club, read {REVIEWED.facts}</caption>
              <thead className="bg-slate-100">
                <tr>
                  <th scope="col" className={th}>Privilege</th>
                  {MEMBERSHIP_COLUMNS.map((c) => <th key={c} scope="col" className={th}>{c}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {MEMBERSHIP_ROWS.map((r) => (
                  <tr key={r.row}>
                    <th scope="row" className={`${td} w-48 text-left font-semibold text-slate-900`}>{r.row}</th>
                    {r.values.map((v, i) => <td key={MEMBERSHIP_COLUMNS[i]} className={td}>{v}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
          <div className="mt-9 grid gap-6 lg:grid-cols-2">
            <div className={card}>
              <h3 className="font-serif text-xl font-semibold text-slate-900">Confirm directly before you count on it</h3>
              <Bullets items={MEMBERSHIP_OPEN} />
              <p className="mt-4 text-xs leading-5 text-slate-500">We print no fees: the club publishes none on its membership page, and older figures online are not current terms.</p>
            </div>
            <div className={card}>
              <h3 className="font-serif text-xl font-semibold text-slate-900">Reciprocal golf</h3>
              <Bullets items={RECIPROCAL} />
            </div>
          </div>
          <InquiryLink type="membership-fees" className={`mt-8 ${btnPrimary}`}>{MEMBERSHIP_LABEL}</InquiryLink>
        </div>
      </section>

      {/* Club amenities, guest rooms, gallery */}
      <section id="club" className={`scroll-mt-32 ${section}`} aria-labelledby="tnj-club">
        <div className={wrap}>
          <p className={eyebrow}>For members</p>
          <h2 id="tnj-club" className={h2}>Clubhouse, dining, spa, tennis and pool</h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {AMENITIES.map((a) => (
              <li key={a.title} className={card}>
                <h3 className="font-serif text-lg font-semibold text-slate-900">{a.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{a.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-600">{PICKLEBALL_NOTE}</p>

          <h3 className={`mt-12 ${h3}`}>Guest accommodations, and what they are not</h3>
          <dl className="mt-5 grid gap-5 md:grid-cols-3">
            {GUEST_ROOMS.map((g) => (
              <div key={g.title} className={card}>
                <dt className="font-semibold text-slate-900">{g.title}</dt>
                <dd className="mt-2 text-sm leading-6 text-slate-600">{g.body}</dd>
              </div>
            ))}
          </dl>

          <h3 className={`mt-12 ${h3}`}>Photo galleries</h3>
          <div className="mt-5 space-y-4">
            {GALLERY.map((g) => (
              <details key={g.title} className="group">
                <summary className={summaryCls}>{g.title} ({g.images.length} aerials)</summary>
                <div className="mt-5 grid gap-6 md:grid-cols-2">
                  {g.images.map((i) => <Aerial key={i.file} file={i.file} alt={i.alt} caption={i.caption} />)}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Costs, rules, due diligence */}
      <section id="costs" className={`scroll-mt-32 bg-slate-50 ${section}`} aria-labelledby="tnj-costs">
        <div className={wrap}>
          <p className={eyebrow}>Ownership</p>
          <h2 id="tnj-costs" className={h2}>What a home here costs to own, and the rules that come with it</h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {COSTS.map((g) => (
              <div key={g.group} className={card}>
                <h3 className="font-serif text-xl font-semibold text-slate-900">{g.group}</h3>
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
          <InquiryLink type="ownership-costs" className={`mt-7 ${btnPrimary}`}>{COSTS_LABEL}</InquiryLink>

          <h3 className={`mt-12 ${h3}`}>Association rules to read early</h3>
          <dl className="mt-5 grid gap-x-8 gap-y-5 md:grid-cols-2">
            {RULES.map((r) => (
              <div key={r.title} className="border-l-2 border-report-gold pl-4">
                <dt className="text-sm font-semibold text-slate-900">{r.title}</dt>
                <dd className="text-sm leading-6 text-slate-600">{r.body}</dd>
              </div>
            ))}
          </dl>

          <details className="group mt-10">
            <summary className={summaryCls}>Due-diligence checklist for a specific home</summary>
            <dl className="mt-5 grid gap-x-8 gap-y-4 md:grid-cols-2">
              {DUE_DILIGENCE.map((d) => (
                <div key={d.item}>
                  <dt className="text-sm font-semibold text-slate-900">{d.item}</dt>
                  <dd className="text-sm leading-6 text-slate-600">{d.ask}</dd>
                </div>
              ))}
            </dl>
          </details>

          <div className={`mt-8 ${card}`}>
            <h3 className="font-serif text-xl font-semibold text-slate-900">On file with the Town of Jupiter</h3>
            <Bullets items={TOWN_FILINGS} />
          </div>
        </div>
      </section>

      {/* Compare */}
      <section id="compare" className={`scroll-mt-32 ${section}`} aria-labelledby="tnj-compare">
        <div className={wrap}>
          <p className={eyebrow}>Nearby luxury golf communities</p>
          <h2 id="tnj-compare" className={h2}>Trump National Jupiter compared</h2>
          <h3 className={`mt-8 ${h3}`}>Next door: The Bear’s Club</h3>
          <ScrollTable label="Eagle Tree compared with The Bear’s Club" className="mt-5">
            <table className="w-full min-w-[36rem]">
              <caption className="sr-only">Eagle Tree and The Bear’s Club compared</caption>
              <thead className="bg-slate-100">
                <tr>
                  <td className={th} />
                  <th scope="col" className={th}>Eagle Tree / Trump National</th>
                  <th scope="col" className={th}>The Bear’s Club</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {BEARS_COMPARE.map((r) => (
                  <tr key={r.row}>
                    <th scope="row" className={`${td} w-36 text-left font-semibold text-slate-900`}>{r.row}</th>
                    <td className={td}>{r.here}</td>
                    <td className={td}>{r.bears}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>

          <h3 className={`mt-12 ${h3}`}>Ten communities at a glance</h3>
          <ScrollTable label="Nearby golf communities compared" className="mt-5">
            <table className="w-full min-w-[60rem]">
              <caption className="sr-only">Location, golf, membership, homes and water at ten golf communities</caption>
              <thead className="bg-slate-100">
                <tr>{['Community', 'Where', 'Golf', 'Membership', 'Homes', 'Water and boating'].map((x) => <th key={x} scope="col" className={th}>{x}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {COMPARE.map((c) => (
                  <tr key={c.name}>
                    <th scope="row" className={`${td} w-44 text-left font-semibold text-slate-900`}>
                      {c.href ? <Link href={c.href} className="underline underline-offset-2 hover:text-gold-700">{c.name}</Link> : c.name}
                    </th>
                    {[c.where, c.golf, c.membership, c.homes, c.water].map((v, i) => <td key={i} className={td}>{v}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
          <p className="mt-3 text-xs leading-6 text-slate-500">
            A summary, not an offer of terms. Linked communities have their own guides with sources and review dates;
            confirm every club’s current rules before choosing.
          </p>
          <dl className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {COMPARE_AXES.map((a) => (
              <div key={a.title} className={card}>
                <dt className="font-semibold text-slate-900">{a.title}</dt>
                <dd className="mt-2 text-sm leading-6 text-slate-600">{a.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Location */}
      <section id="location" className={`scroll-mt-32 bg-slate-50 ${section}`} aria-labelledby="tnj-location">
        <div className={`${wrap} grid gap-10 lg:grid-cols-2 [&>*]:min-w-0`}>
          <div>
            <p className={eyebrow}>East of the Turnpike</p>
            <h2 id="tnj-location" className={h2}>Beaches, town centers and airports</h2>
            <p className={lead}>{LOCATION_NOTE}</p>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              For the town around it, see the <Link href="/communities/jupiter" className={textLink}>Jupiter guide</Link> and{' '}
              <Link href="/communities/abacoa" className={textLink}>Abacoa</Link>.
            </p>
          </div>
          <ScrollTable label="Approximate distances and drive times">
            <table className="w-full">
              <caption className="sr-only">Approximate distance and drive time from the Donald Ross Road entrance</caption>
              <thead className="bg-slate-100">
                <tr>{['Place', 'Miles', 'Minutes'].map((x) => <th key={x} scope="col" className={th}>{x}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {LOCATION.map((l) => (
                  <tr key={l.place}>
                    <th scope="row" className={`${td} text-left font-medium text-slate-900`}>{l.place}</th>
                    <td className={td}>{l.miles}</td>
                    <td className={td}>{l.minutes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
        </div>
      </section>

      {/* Guide */}
      <section className={section} aria-labelledby="tnj-guide">
        <div className={`${wrap} rounded-3xl bg-navy-950 p-7 text-white sm:p-10`}>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">Free PDF guide</p>
          <h2 id="tnj-guide" className="mt-2 font-serif text-2xl font-semibold leading-tight sm:text-3xl">
            The Complete Trump National Jupiter &amp; Eagle Tree Buyer and Ownership Guide
          </h2>
          <p className="mt-4 max-w-3xl leading-8 text-white/90">
            The map, the three collections, membership questions, home care, golf, ownership costs, recent sales and
            neighboring clubs in one document to read before a showing.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <Link href={TNJ_GUIDE_PATH} className={btnPrimary}>Get the Buyer Guide</Link>
            <InquiryLink type="private-consultation" className={btnGhostDark}>{CONSULT_LABEL}</InquiryLink>
          </div>
        </div>
      </section>

      <SchoolsEducation slug="trump-national-jupiter" parentCitySlug="jupiter" />

      {/* FAQs */}
      <section id="faqs" className={`scroll-mt-32 ${section}`} aria-labelledby="tnj-faqs">
        <div className="mx-auto max-w-3xl">
          <p className={eyebrow}>FAQs</p>
          <h2 id="tnj-faqs" className={h2}>Buyer and owner questions</h2>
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
      <section id={INQUIRY_ID} className={`scroll-mt-32 bg-slate-50 ${section}`} aria-labelledby="tnj-form">
        <div className={`${wrap} grid gap-10 lg:grid-cols-2 [&>*]:min-w-0`}>
          <div>
            <p className={eyebrow}>John Oliver &amp; Christine Dekant</p>
            <h2 id="tnj-form" className={h2}>Membership, costs, a showing or your home’s value</h2>
            <p className={lead}>
              Choose what you need. Buyers and owners both: for a specific home, add the address and we will gather
              what the association, the club and the records can confirm.
            </p>
          </div>
          <div className={card}>
            <ClubInquiry community={TNJ_CRM_NAME} types={FORM_TYPES} labels={FORM_LABELS} addressTypes={ADDRESS_TYPES} />
          </div>
        </div>
      </section>

      {/* Authors and sources */}
      <section className={section} aria-labelledby="tnj-about">
        <div className={wrap}>
          <p className={eyebrow}>About this guide</p>
          <h2 id="tnj-about" className={h2}>Who wrote it and what it rests on</h2>
          <div className="mt-6">
            <ReviewedBy community={NAME} reviewed={REVIEWED.facts} />
          </div>
          <details className="group mt-10">
            <summary className={summaryCls}>Sources and what we could not verify</summary>
            <div className="mt-7">
              <SourceRegister groups={SOURCES} notVerified={NOT_VERIFIED} reviewed={REVIEWED.facts} recordsDate={REVIEWED.facts} />
            </div>
          </details>
          <p className="mt-10 max-w-4xl text-xs leading-6 text-slate-500">
            DO Homes Group is not affiliated with Trump National Golf Club Jupiter, any Trump or Ritz-Carlton company,
            or the Eagle Tree associations. Names are used to identify the places. Facts can change; confirm anything
            that matters to a purchase in writing. Listing data comes from the MLS feed and is not guaranteed. Equal
            Housing Opportunity.
          </p>
        </div>
      </section>
    </div>
  )
}
