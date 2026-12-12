import ExtLink from '@/components/ExtLink'
import Image from 'next/image'
import Link from 'next/link'
import YlopoInit from '@/components/YlopoInit'
import DeferredContactCta from '@/components/DeferredContactCta'
import FrenchmansCreekListings from '@/components/FrenchmansCreekListings'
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
  FRENCHMANS_CREEK_SCOPE,
  frenchmansCreekSearchUrl,
  frenchmansCreekSoldSearch,
  frenchmansCreekSoldSearchUrl,
} from '@/lib/frenchmansCreekScope'
import {
  ADDRESS_QUESTIONS,
  BEACH_POINTS,
  CLUBHOUSE_POINTS,
  COMPARE,
  COSTS,
  DOCK_CHECKS,
  FAQS,
  GOLF_NOTES,
  GOLF_TABLE,
  HOME_TYPES,
  INCLUDED_IN_DUES,
  LOT_CHECKS,
  MAP_DESCRIPTION,
  MEMBERSHIP_SETTLED,
  NOT_VERIFIED,
  QUICK_FACTS,
  REVIEWED,
  SECURITY,
  SHOWING_PRIVACY,
  SOURCES,
  PHOTOS,
} from '@/lib/frenchmansCreek'
import { SITE_URL } from '@/lib/site'
import SchoolsEducation from '@/components/SchoolsEducation'

// The Frenchman's Creek buyer guide, built from the Admirals Cove and
// BallenIsles club template (docs/country-club-page-playbook.md). Order follows
// the brief: what is for sale and what has sold, the Beach Club, golf and the
// clubhouse, the map and the home, privacy, cost, comparison, one form. Facts
// live in lib/frenchmansCreek, listing scope in lib/frenchmansCreekScope.

const NAME = 'Frenchman’s Creek'
const PAGE = `${SITE_URL}/communities/frenchmans-creek`
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

const COSTS_LABEL = 'Request Current Membership Costs'
const HOME_COSTS_LABEL = 'Check Costs for a Specific Home'
const TOUR_LABEL = 'Arrange a Private Tour'
const ALERTS_LABEL = 'Ask What Is Available'

const FORM_TYPES: ClubInquiryType[] = ['membership-fees', 'home-costs', 'private-tour', 'listing-alerts']
const ADDRESS_TYPES: ClubInquiryType[] = ['home-costs', 'private-tour']
const FORM_LABELS: Partial<Record<ClubInquiryType, string>> = {
  'membership-fees': COSTS_LABEL,
  'listing-alerts': ALERTS_LABEL,
}

/** Searches the MLS feed cannot filter reliably, so they go to a person. */
const BY_HAND: { title: string; body: string }[] = [
  { title: 'Dockable homes', body: 'The feed cannot confirm dock rights, depth or what fits under the road bridge.' },
  { title: 'Golf or lake frontage', body: 'View fields are entered unevenly, so we match frontage address by address.' },
  { title: 'Patio homes, villas or townhomes', body: 'The feed and county records do not separate the club’s home types cleanly.' },
]

const LEGEND: { swatch: React.CSSProperties; label: string }[] = [
  { swatch: { background: '#F1DFAE', border: '1px solid #B8975A' }, label: 'Home lots' },
  { swatch: { background: '#E6B8A2', border: '1px solid #A8664A' }, label: 'Townhomes (county record)' },
  { swatch: { background: '#C9D3E6', border: '1px solid #4E659A' }, label: 'Lots beside the northeast canals' },
  { swatch: { background: '#D5E5C8' }, label: 'Golf course land' },
  { swatch: { background: '#9CC3DF' }, label: 'Canals and Intracoastal' },
  { swatch: { background: '#D9E8F2' }, label: 'Lakes (not boating water)' },
  { swatch: { background: '#B91C1C', borderRadius: '9999px' }, label: 'Fixed bridge over the canal' },
  { swatch: { background: '#0B1929' }, label: 'Main clubhouse, marina' },
  { swatch: { border: '2px dashed #0B1929' }, label: 'Marina parcels, separately owned' },
]

const JUMP: [string, string][] = [
  ['#listings', 'Listings'],
  ['#beach-club', 'Beach Club'],
  ['#golf', 'Golf & Clubhouse'],
  ['#map', 'Map & Homes'],
  ['#privacy', 'Privacy'],
  ['#costs', 'Membership & Costs'],
  ['#faqs', 'FAQs'],
]

const bullet = <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-report-gold" aria-hidden="true" />

export default function FrenchmansCreekLanding() {
  const allUrl = frenchmansCreekSearchUrl()
  const soldUrl = frenchmansCreekSoldSearchUrl()

  const ld = (o: unknown) => ({ __html: JSON.stringify(o).replace(/</g, '\\u003c') })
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
    name: 'Frenchman’s Creek Homes for Sale, Palm Beach Gardens: golf, Beach Club, homes and costs',
    dateModified: REVIEWED.factsIso,
    about: {
      '@type': 'Place',
      name: NAME,
      address: { '@type': 'PostalAddress', addressLocality: 'Palm Beach Gardens', addressRegion: 'FL', postalCode: '33410', addressCountry: 'US' },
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

      <DeferredContactCta untilPast="fc-jump-links" />

      {/* Hero. A stock photo, captioned as one: no cleared photograph of the community is on file. */}
      <section id="fc-hero" className="relative isolate overflow-hidden bg-navy-950">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={PHOTOS.hero.src}
          alt={PHOTOS.hero.alt}
          width={PHOTOS.hero.width}
          height={PHOTOS.hero.height}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_25%]"
        />
        {/* Phones get an even tint (the text runs full width); wider screens fade to the photo on the right. */}
        <div className="absolute inset-0 -z-10 bg-navy-950/80 sm:hidden" aria-hidden="true" />
        <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-navy-950 via-navy-950/80 to-navy-950/25 sm:block" aria-hidden="true" />
        {/* Below xl the copy stays in a narrow column so it clears the flag in the photo. */}
        <div className={`${wrap} w-full px-6 pb-12 pt-12 sm:px-8 sm:pt-16`}>
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-white/85">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/communities" className="hover:text-white">Communities</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/communities/palm-beach-gardens" className="hover:text-white">Palm Beach Gardens</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">{NAME}</li>
            </ol>
          </nav>
          <p className="max-w-xl text-sm font-semibold uppercase tracking-[0.22em] text-report-gold-light xl:max-w-none">
            Golf and homes in Palm Beach Gardens · Private Beach Club in Juno Beach
          </p>
          <h1 className="mt-3 max-w-xl xl:max-w-4xl font-serif text-4xl font-semibold leading-[1.08] text-white sm:text-6xl">
            Frenchman’s Creek Homes for Sale
          </h1>
          <p className="mt-5 max-w-xl xl:max-w-3xl text-lg leading-8 text-white/90">
            Two distinct golf courses, a new main clubhouse that opened in February 2026, and gated privacy with
            staffed security: that is life inside Frenchman’s Creek Beach &amp; Country Club in Palm Beach Gardens.
            Members also have a separate private Beach Club on the ocean in Juno Beach. Membership is mandatory, so
            you are buying a home and a club together.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <a href="#listings" className={btnPrimary}>See Frenchman’s Creek Homes</a>
            <InquiryLink type="membership-fees" className={btnGhostDark}>{COSTS_LABEL}</InquiryLink>
          </div>
          <nav id="fc-jump-links" aria-label="On this page" className="mt-10 border-t border-white/15 pt-5">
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
      <section id="listings" className={`scroll-mt-24 ${section}`} aria-labelledby="fc-listings">
        <div className={wrap}>
          <p className={eyebrow}>Live MLS feed · club community only</p>
          <h2 id="fc-listings" className={h2}>Homes for sale in Frenchman’s Creek</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            Active listings inside the club community, every home type and price. Frenchman’s Reserve, Frenchman’s
            Harbor, the Azure condominiums and other neighbors are left out. A listing entered under an unusual
            subdivision name can be missed, so ask if you are looking for a particular address.
          </p>
          <ExtLink href={allUrl} {...ext} className={`mt-3 inline-block text-sm ${textLink}`}>
            Open all Frenchman’s Creek homes in the full search →
          </ExtLink>
          <div className="mt-6">
            <YlopoInit city="FrenchmansCreek" />
            <FrenchmansCreekListings>
              <div
                className="YLOPO_resultsWidget overflow-hidden rounded-2xl"
                data-search={JSON.stringify(scopeSearch(FRENCHMANS_CREEK_SCOPE))}
              />
            </FrenchmansCreekListings>
          </div>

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
      <section id="sales" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="fc-sales">
        <div className={wrap}>
          <p className={eyebrow}>Closed sales · same search area</p>
          <h2 id="fc-sales" className={h2}>Recently sold in Frenchman’s Creek</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            The newest MLS closings in the club community. Judge price from sales like the home you are weighing:
            type, frontage, condition and what the membership payment included.
          </p>
          <div className="mt-7">
            <SoldListings search={frenchmansCreekSoldSearch(12)} count={6} community={NAME} fullSearchUrl={soldUrl} />
          </div>
          <ExtLink href={soldUrl} {...ext} className={`mt-5 inline-block text-sm ${textLink}`}>
            See every Frenchman’s Creek sale in the full search →
          </ExtLink>
        </div>
      </section>

      {/* Beach Club */}
      <section id="beach-club" className={`scroll-mt-24 ${section}`} aria-labelledby="fc-beach">
        <div className={`${wrap} grid gap-10 lg:grid-cols-2`}>
          <div>
            <p className={eyebrow}>400 Celestial Way · Juno Beach</p>
            <h2 id="fc-beach" className={h2}>The private oceanfront Beach Club</h2>
            <p className={lead}>
              The club bought its oceanfront property and built the Beach Club in 1986. It gives a golf community
              in Palm Beach Gardens its own place on the sand.
            </p>
            <dl className="mt-7 space-y-5">
              {BEACH_POINTS.map((p) => (
                <div key={p.title} className="border-l-2 border-report-gold pl-4">
                  <dt className="font-semibold text-slate-900">{p.title}</dt>
                  <dd className="mt-1 text-sm leading-7 text-slate-600">{p.body}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figure className="self-center">
            <Image
              src="/images/juno-beach/juno-beach-wide-sand.webp"
              alt="A wide stretch of sand and Atlantic surf on the Juno Beach shoreline under a partly cloudy sky"
              width={1400}
              height={1050}
              sizes="(min-width: 1024px) 40rem, 100vw"
              className="w-full rounded-3xl object-cover"
            />
            <figcaption className="mt-3 text-xs leading-5 text-slate-500">
              The Juno Beach shoreline, shown for the setting. It is not a picture of the club’s facility or its reserved
              beach. Photo by John Oliver.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Golf and clubhouse */}
      <section id="golf" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="fc-golf">
        <div className={wrap}>
          <p className={eyebrow}>36 holes</p>
          <h2 id="fc-golf" className={h2}>North Course and South Course</h2>
          <p className={lead}>
            Both opened in the 1970s and have been reworked since. They differ in design and in the grass under your
            ball.
          </p>
          <ScrollTable label="North and South courses compared" className="mt-7">
            <table className="w-full [&_td]:px-3 [&_th]:px-3 sm:[&_td]:px-5 sm:[&_th]:px-5">
              <caption className="sr-only">Frenchman’s Creek North and South courses: design and turf</caption>
              <thead className="bg-slate-100">
                <tr>
                  <td className={th} />
                  <th scope="col" className={th}>North</th>
                  <th scope="col" className={th}>South</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {GOLF_TABLE.map((r) => (
                  <tr key={r.row}>
                    <th scope="row" className={`${td} w-24 text-left font-semibold text-slate-900 sm:w-36`}>{r.row}</th>
                    <td className={td}>{r.north}</td>
                    <td className={td}>{r.south}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
          <ul className="mt-5 max-w-3xl space-y-2 text-sm leading-7 text-slate-600">
            {GOLF_NOTES.map((n) => <li key={n} className="flex gap-3">{bullet}<span>{n}</span></li>)}
          </ul>

          <h3 className={`mt-14 ${h3}`}>The new main clubhouse</h3>
          <p className="mt-3 max-w-3xl leading-8 text-slate-600">
            It opened in February 2026 and took Golf Inc.’s first place for a new clubhouse that year.
          </p>
          <ul className="mt-6 grid gap-5 md:grid-cols-2">
            {CLUBHOUSE_POINTS.map((p) => (
              <li key={p.title} className={card}>
                <p className="font-serif text-lg font-semibold text-slate-900">{p.title}</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">{p.body}</p>
              </li>
            ))}
          </ul>

          <figure className="mt-10 max-w-3xl border-l-4 border-report-gold pl-6">
            <blockquote className="font-serif text-xl leading-9 text-slate-900">
              “I try to tour the country clubs as often as I can to keep up with the latest. The memory I have of
              Frenchman’s Creek is that five members of the staff said hello to me by name. And I was just a Realtor
              on a tour.”
            </blockquote>
            <figcaption className="mt-3 text-sm text-slate-600">John Oliver, DO Homes Group</figcaption>
          </figure>
        </div>
      </section>

      {/* Map, home types, lots, docks */}
      <section id="map" className={`scroll-mt-24 ${section}`} aria-labelledby="fc-map">
        <div className={wrap}>
          <p className={eyebrow}>County parcel records</p>
          <h2 id="fc-map" className={h2}>Where the golf, the water and the homes are</h2>
          <figure className="mt-7">
            {/* A scrollable region must be keyboard-focusable (WCAG 2.1.1). */}
            <div
              role="region"
              aria-label="Map of Frenchman’s Creek, scrollable sideways on a small screen"
              // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
              tabIndex={0}
              className="overflow-x-auto rounded-2xl border border-slate-200 bg-slate-50"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/frenchmans-creek/frenchmans-creek-map.svg"
                alt="Map of Frenchman’s Creek showing the North and South courses, main clubhouse, key streets, lakes, canals, home lots and the fixed Prosperity Farms Road bridge"
                aria-describedby="fc-map-text"
                width={1000}
                height={704}
                loading="lazy"
                className="block h-auto w-full min-w-[720px]"
              />
            </div>
            <p className="mt-2 text-xs text-slate-500 md:hidden">Swipe the map sideways to see all of it.</p>
          </figure>

          <ul aria-label="Map legend" className="mt-5 grid gap-x-6 gap-y-2.5 text-sm text-slate-700 sm:grid-cols-2 lg:grid-cols-3">
            {LEGEND.map((l) => (
              <li key={l.label} className="flex items-center gap-3">
                <span className="h-3.5 w-5 flex-shrink-0" style={l.swatch} aria-hidden="true" />
                {l.label}
              </li>
            ))}
          </ul>

          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <figure>
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/frenchmans-creek/frenchmans-creek-beach-inset.svg"
                  alt="Juno Beach inset: the homes and golf in Palm Beach Gardens on the west, and the Beach Club at 400 Celestial Way on the ocean to the east"
                  width={1000}
                  height={504}
                  loading="lazy"
                  className="block h-auto w-full"
                />
              </div>
              <figcaption className="mt-2 text-xs leading-5 text-slate-500">
                Juno Beach inset. The dashed line is straight-line distance, not a driving route.
              </figcaption>
            </figure>
            <div>
              <h3 className="font-serif text-xl font-semibold text-slate-900">The map in words</h3>
              <p id="fc-map-text" className="mt-3 text-sm leading-7 text-slate-600">{MAP_DESCRIPTION}</p>
              <p className="mt-3 text-xs leading-5 text-slate-500">
                Drawn from Palm Beach County parcel, water and road data. Course labels are approximate. It is not a
                survey and shows no dock, depth or property right.
              </p>
            </div>
          </div>

          <h3 className={`mt-14 ${h3}`}>Townhomes, villas, patio homes and custom estates</h3>
          <ul className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {HOME_TYPES.map((t) => (
              <li key={t.type} className={card}>
                <p className="font-serif text-lg font-semibold text-slate-900">{t.type}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{t.known}</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">{t.care}</p>
                <p className="mt-3 text-sm leading-6 text-slate-700"><span className="font-semibold">Check: </span>{t.check}</p>
              </li>
            ))}
          </ul>

          <h3 className={`mt-12 ${h3}`}>Compare the lot, not just the house</h3>
          <dl className="mt-5 grid gap-x-8 gap-y-5 md:grid-cols-2 lg:grid-cols-3">
            {LOT_CHECKS.map((c) => (
              <div key={c.item} className="border-l-2 border-report-gold pl-4">
                <dt className="text-sm font-semibold text-slate-900">{c.item}</dt>
                <dd className="text-sm leading-6 text-slate-600">{c.look}</dd>
              </div>
            ))}
          </dl>

          <div id="docks" className="mt-12 scroll-mt-24 rounded-3xl bg-slate-50 p-7 sm:p-9">
            <h3 className={h3}>Buying a dockable home: check the exact address</h3>
            <dl className="mt-5 grid gap-x-10 gap-y-4 md:grid-cols-2">
              {DOCK_CHECKS.map((c) => (
                <div key={c.item}>
                  <dt className="text-sm font-semibold text-slate-900">{c.item}</dt>
                  <dd className="text-sm leading-6 text-slate-600">{c.why}</dd>
                </div>
              ))}
            </dl>
            <InquiryLink type="home-costs" className={`mt-6 ${btnOutline}`}>{HOME_COSTS_LABEL}</InquiryLink>
          </div>
        </div>
      </section>

      {/* Privacy */}
      <section id="privacy" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="fc-privacy">
        <div className={wrap}>
          <p className={eyebrow}>Security and privacy</p>
          <h2 id="fc-privacy" className={h2}>What the gate covers, and what the lot has to</h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className={card}>
              <h3 className="font-serif text-xl font-semibold text-slate-900">Community security and homeowner services</h3>
              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-slate-700">
                {SECURITY.map((s) => <li key={s} className="flex gap-3">{bullet}<span>{s}</span></li>)}
              </ul>
              <p className="mt-4 text-xs leading-5 text-slate-500">
                As listed in the club’s services sheet dated September 7, 2023. Ask for the current one.
              </p>
            </div>
            <div className={card}>
              <h3 className="font-serif text-xl font-semibold text-slate-900">Check privacy on the showing</h3>
              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-slate-700">
                {SHOWING_PRIVACY.map((s) => <li key={s} className="flex gap-3">{bullet}<span>{s}</span></li>)}
              </ul>
              <InquiryLink type="private-tour" className={`mt-5 ${btnPrimary}`}>{TOUR_LABEL}</InquiryLink>
            </div>
          </div>
        </div>
      </section>

      {/* Membership and costs */}
      <section id="costs" className={`scroll-mt-24 ${section}`} aria-labelledby="fc-costs">
        <div className={wrap}>
          <p className={eyebrow}>Membership and ownership costs</p>
          <h2 id="fc-costs" className={h2}>Mandatory equity membership, and what a home costs to own</h2>
          <ul className="mt-6 max-w-3xl space-y-2.5 text-sm leading-7 text-slate-700">
            {MEMBERSHIP_SETTLED.map((s) => <li key={s} className="flex gap-3">{bullet}<span>{s}</span></li>)}
          </ul>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600">
            We print no amounts: the club publishes no current fee schedule, and older figures circulating online
            disagree with each other.
          </p>

          <div className="mt-9 grid gap-6 lg:grid-cols-3">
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

          <h3 className={`mt-12 ${h3}`}>What dues covered on the last dated sheet</h3>
          <ScrollTable label="Items included in club dues, September 2023" className="mt-5">
            <table className="w-full min-w-[30rem]">
              <caption className="sr-only">Included in annual club dues according to the club sheet dated September 7, 2023</caption>
              <thead className="bg-slate-100">
                <tr>
                  <th scope="col" className={th}>Area</th>
                  <th scope="col" className={th}>Included</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {INCLUDED_IN_DUES.map((r) => (
                  <tr key={r.area}>
                    <th scope="row" className={`${td} w-36 text-left font-semibold text-slate-900`}>{r.area}</th>
                    <td className={td}>{r.items}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
          <p className="mt-3 max-w-3xl text-xs leading-6 text-slate-500">
            Club sheet dated September 7, 2023, which predates the new clubhouse. The same sheet puts cable
            television, internet, gate security, common landscaping and reserves in the association fee for all homes.
          </p>

          <div className={`mt-10 ${card}`}>
            <h3 className="font-serif text-xl font-semibold text-slate-900">Questions to answer in writing for the address</h3>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-700">
              {ADDRESS_QUESTIONS.map((q) => <li key={q}>{q}</li>)}
            </ol>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <InquiryLink type="membership-fees" className={btnPrimary}>{COSTS_LABEL}</InquiryLink>
              <InquiryLink type="home-costs" className={btnOutline}>{HOME_COSTS_LABEL}</InquiryLink>
            </div>
          </div>
        </div>
      </section>

      {/* Compare */}
      <section id="compare" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="fc-compare">
        <div className={wrap}>
          <p className={eyebrow}>Nearby clubs</p>
          <h2 id="fc-compare" className={h2}>Frenchman’s Creek compared</h2>
          <p className={lead}>
            Frenchman’s Creek pairs 36 holes and a mandatory equity membership with its own oceanfront Beach Club.
            Here is where four neighbors differ.
          </p>
          <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {COMPARE.map((c) => (
              <li key={c.name} className={`flex flex-col ${card}`}>
                <h3 className="font-serif text-xl font-semibold text-slate-900">
                  <Link href={c.href} className="hover:underline">{c.name}</Link>
                </h3>
                <dl className="mt-3 flex-1 space-y-2 text-sm leading-6">
                  {([['Where', c.where], ['Golf', c.golf], ['Water', c.water], ['Membership', c.membership]] as const).map(([k, v]) => (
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
          <p className="mt-4 text-xs leading-6 text-slate-500">
            Comparison facts are those on each community’s guide on this site, with its own sources and review date.
          </p>
        </div>
      </section>

      <SchoolsEducation slug="frenchmans-creek" parentCitySlug="palm-beach-gardens" />

      {/* FAQs */}
      <section id="faqs" className={`scroll-mt-24 ${section}`} aria-labelledby="fc-faqs">
        <div className="mx-auto max-w-3xl">
          <p className={eyebrow}>FAQs</p>
          <h2 id="fc-faqs" className={h2}>Buyer questions</h2>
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
      <section id={INQUIRY_ID} className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="fc-form">
        <div className={`${wrap} grid gap-10 lg:grid-cols-2`}>
          <div>
            <p className={eyebrow}>John Oliver &amp; Christine Dekant</p>
            <h2 id="fc-form" className={h2}>Costs, a specific home, or a private tour</h2>
            <p className={lead}>
              Choose what you need. For a specific home, add the address and we will put the questions above to the
              seller’s side and the club.
            </p>
          </div>
          <div className={card}>
            <ClubInquiry community={NAME} types={FORM_TYPES} labels={FORM_LABELS} addressTypes={ADDRESS_TYPES} />
          </div>
        </div>
      </section>

      {/* Facts, authors, sources */}
      <section className={section} aria-labelledby="fc-about">
        <div className={wrap}>
          <p className={eyebrow}>About this guide</p>
          <h2 id="fc-about" className={h2}>Who wrote it and what it rests on</h2>
          <div className="mt-6">
            <ReviewedBy community={NAME} reviewed={REVIEWED.facts} />
          </div>
          <details className="group mt-10">
            <summary className={summaryCls}>Quick facts, with sources</summary>
            <div className="mt-5">
              <ClubQuickFacts facts={QUICK_FACTS} caption="Frenchman’s Creek quick facts" />
            </div>
          </details>
          <details className="group mt-5">
            <summary className={summaryCls}>Sources and what we could not verify</summary>
            <div className="mt-7">
              <SourceRegister groups={SOURCES} notVerified={NOT_VERIFIED} reviewed={REVIEWED.facts} recordsDate={REVIEWED.facts} />
            </div>
          </details>
          <p className="mt-10 max-w-4xl text-xs leading-6 text-slate-500">
            DO Homes Group is not affiliated with Frenchman’s Creek Beach &amp; Country Club or its associations.
            Club facts can change; confirm anything that matters to a purchase in writing. Listing data comes from
            the MLS feed and is not guaranteed. Equal Housing Opportunity.
          </p>
        </div>
      </section>
    </div>
  )
}
