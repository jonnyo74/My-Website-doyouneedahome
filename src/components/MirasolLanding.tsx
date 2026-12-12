import ExtLink from '@/components/ExtLink'
import Image from 'next/image'
import Link from 'next/link'
import YlopoInit from '@/components/YlopoInit'
import DeferredContactCta from '@/components/DeferredContactCta'
import ClubInquiry from '@/components/clubCommunity/ClubInquiry'
import ClubMembershipCta from '@/components/clubCommunity/ClubMembershipCta'
import InquiryLink from '@/components/clubCommunity/InquiryLink'
import ReviewedBy from '@/components/clubCommunity/ReviewedBy'
import ScrollTable from '@/components/clubCommunity/ScrollTable'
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
import MapDetail from '@/components/mirasol/MapDetail'
import MirasolListings from '@/components/mirasol/MirasolListings'
import MirasolMapLazy from '@/components/mirasol/MirasolMapLazy'
import MirasolCompactContact from '@/components/mirasol/MirasolCompactContact'
import StreetDirectory, { type DirectoryEntry } from '@/components/mirasol/StreetDirectory'
import type { ClubInquiryType } from '@/lib/clubInquiry'
import { scopeSearch } from '@/lib/abacoaScopes'
import {
  BEFORE_OFFER,
  CATEGORIES,
  COMPARE,
  CONFIRM,
  FACILITIES,
  FAQS,
  FEATURED,
  GOLF_FIRST,
  HOMES_TOTAL,
  INTRO,
  MEMBERSHIP_TABLE,
  MONEY,
  NOT_VERIFIED,
  GALLERIES,
  GALLERY_NOTE,
  PHOTOS,
  PRESERVE_ACRES,
  PRIORITIES,
  PUBLISHED,
  RECORDS_DATE,
  REVIEWED,
  SOURCES,
  STREETS,
  VIEW_CTA,
  URLS,
  lotText,
  milesText,
  sampleText,
  settingsText,
  vizcayaCompare,
  type StreetEntry,
} from '@/lib/mirasol'
import {
  MIRASOL_SCOPE,
  PRICE_BANDS,
  mirasolSearchUrl,
  mirasolSoldSearch,
  mirasolSoldSearchUrl,
} from '@/lib/mirasolScope'
import { CURRENT, type WatchSale } from '@/lib/mirasolStreetWatch'
import { SITE_URL } from '@/lib/site'
import SchoolsEducation from '@/components/SchoolsEducation'

// The Mirasol page: the page a buyer uses to decide which streets to tour and an
// owner uses to see what has sold on theirs. Order: what is for sale, the street
// map and guide, membership and ownership cost, recorded sales, comparisons and
// questions, then one form. Facts live in lib/mirasol, street figures in
// lib/mirasolStreets.generated.json, listing scopes in lib/mirasolScope.

const NAME = 'Mirasol'
const PAGE = `${SITE_URL}/communities/mirasol`
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

const JUMP: [string, string][] = [
  ['#listings', 'Homes for Sale'],
  ['#street-map', 'Street Map'],
  ['#street-guide', 'Street Guide'],
  ['#photos', 'Photos'],
  ['#membership', 'Membership and Costs'],
  ['#sales', 'Sales and Street Watch'],
  ['#faqs', 'FAQs'],
]

const FEES_LABEL = 'Request Current Membership Fees'
const CHECK_LABEL = 'Check Membership for This Home'
const SHOWING_LABEL = 'Arrange a Private Showing'
const OWNER_LABEL = 'What Have Homes on My Street Sold For?'

const FORM_TYPES: ClubInquiryType[] = ['membership-fees', 'membership-check', 'private-showing', 'street-sales', 'listing-alerts', 'ownership-costs']
const ADDRESS_TYPES: ClubInquiryType[] = ['membership-check', 'private-showing', 'street-sales', 'ownership-costs']

const bullet = <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-report-gold" aria-hidden="true" />
const money = (n: number) => `$${n.toLocaleString('en-US')}`
const day = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

function EntryBody({ s }: { s: StreetEntry }) {
  const watched = CURRENT.streets.find((w) => w.id === s.id)
  const address = s.streets[0]
  const rows: [string, React.ReactNode][] = [
    ['Homes and lots', lotText(s)],
    ['Home size and age', sampleText(s)],
    ['Setting', settingsText(s)],
    [
      'By road from the village entrance',
      `Clubhouse ${milesText(s.miles.clubhouse)}; Mirasol Boulevard gate ${milesText(s.miles.westGate)}; Mirasol Way gate ${milesText(s.miles.eastGate)}. The entrance is where the village meets ${s.connectsTo.join(' or ').replace(/\bDr\b/g, 'Drive').replace(/\bBlvd\b/g, 'Boulevard')}.`,
    ],
    ['Home types', s.types],
    ['In the market', s.market],
    ['Confirm before touring', s.confirm],
  ]
  return (
    <>
      <figure>
        <MapDetail id={s.id} label={`Map detail of ${s.title}: its lots, with nearby roads, water, preserve land and golf holes`} />
        <figcaption className="mt-1.5 text-xs leading-5 text-slate-500">
          Map detail, not a photograph: this street’s lots in gold, water in blue, preserve in green, golf holes dashed.
        </figcaption>
      </figure>
      <dl className="mt-4 space-y-3 text-sm leading-6">
        {rows
          .filter(([, v]) => v)
          .map(([k, v]) => (
            <div key={k}>
              <dt className="font-semibold text-slate-900">{k}</dt>
              <dd className="text-slate-600">{v}</dd>
            </div>
          ))}
      </dl>
      {watched && (
        <p className="mt-3 text-sm">
          <a href="#street-watch" className={textLink}>
            {watched.sales.length} recorded sales in Street Watch →
          </a>
        </p>
      )}
      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        <InquiryLink type="membership-check" address={address} className={textLink}>{CHECK_LABEL} →</InquiryLink>
        <InquiryLink type="private-showing" address={address} className={textLink}>{SHOWING_LABEL} →</InquiryLink>
        <InquiryLink type="street-sales" address={address} className={textLink}>I own here: what has sold? →</InquiryLink>
      </div>
    </>
  )
}

function SalesRows({ sales }: { sales: WatchSale[] }) {
  return (
    <>
      <ul className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
        {sales.map((r) => (
          <li key={`${r.number}-${r.date}`} className="px-4 py-3 text-sm leading-6">
            <p className="flex flex-wrap justify-between gap-x-4">
              <span className="font-semibold text-slate-900">Number {r.number}</span>
              <span className="font-semibold text-slate-900">{money(r.price)}</span>
            </p>
            <p className="text-slate-600">
              {day(r.date)} · {r.area.toLocaleString('en-US')} sq ft · {r.lot} acre · {r.stories === '1' ? '1 story' : `${r.stories} stories`} · built {r.built}
              {r.water ? ' · beside water' : ''}
            </p>
          </li>
        ))}
      </ul>
    </>
  )
}

export default function MirasolLanding() {
  const allUrl = mirasolSearchUrl()
  const soldUrl = mirasolSoldSearchUrl()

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
    name: 'Mirasol Homes for Sale, Palm Beach Gardens: street map and membership',
    dateModified: REVIEWED.factsIso,
    primaryImageOfPage: `${SITE_URL}${PHOTOS.hero.src}`,
    about: {
      '@type': 'Place',
      name: NAME,
      address: { '@type': 'PostalAddress', addressLocality: 'Palm Beach Gardens', addressRegion: 'FL', postalCode: '33418', addressCountry: 'US' },
    },
    author: [
      { '@type': 'Person', name: 'John Oliver', jobTitle: 'REALTOR®', url: `${SITE_URL}/team` },
      { '@type': 'Person', name: 'Christine Dekant', jobTitle: 'REALTOR®', url: `${SITE_URL}/team` },
    ],
    publisher: { '@type': 'RealEstateAgent', name: 'DO Homes Group', url: SITE_URL },
  }

  const priorities = PRIORITIES.map(({ id, label, rule }) => ({ id, label, rule }))
  const entries: DirectoryEntry[] = STREETS.map((s) => ({
    anchor: s.anchor,
    marker: s.marker,
    title: s.title,
    serves: s.serves,
    knownFor: s.knownFor,
    priorities: PRIORITIES.filter((p) => p.test(s)).map((p) => p.id),
    body: <EntryBody s={s} />,
  }))
  const mapStreets = STREETS.map((s) => ({
    id: s.id,
    anchor: s.anchor,
    marker: s.marker,
    label: s.village ?? s.streets[0],
    title: s.title,
    position: s.position,
    featured: FEATURED.includes(s.id),
  }))

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(breadcrumbSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(pageSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(faqSchema)} />

      <DeferredContactCta untilPast="mi-jump-links" />
      <MirasolCompactContact />

      {/* Hero. The photograph sits beside the text, whole, so neither the sign nor the fountain is cropped away on a phone. */}
      <section id="mi-hero" className="bg-navy-950">
        <div className={`${wrap} px-6 pb-12 pt-10 sm:px-8 sm:pt-14`}>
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
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-report-gold-light">Palm Beach Gardens, Florida · Golf club community</p>
              <h1 className="mt-3 font-serif text-4xl font-semibold leading-[1.08] text-white sm:text-6xl">Mirasol Homes for Sale</h1>
              <p className="mt-5 text-lg leading-8 text-white/90">{INTRO}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <a href="#listings" className={btnPrimary}>See Mirasol Homes for Sale</a>
                <a href="#street-map" className={btnGhostDark}>Explore the Street Map</a>
              </div>
              <p className="mt-4 text-sm text-white/85">
                <InquiryLink type="membership-fees" className="font-semibold text-report-gold-light underline underline-offset-4 hover:text-white">
                  {FEES_LABEL} →
                </InquiryLink>
              </p>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src={PHOTOS.hero.src} alt={PHOTOS.hero.alt} fill priority sizes="(min-width: 1024px) 40rem, 100vw" className="object-cover" />
            </div>
          </div>
          <nav id="mi-jump-links" aria-label="On this page" className="mt-10 border-t border-white/15 pt-5">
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

      {/* Active listings */}
      <section id="listings" className={`scroll-mt-24 ${section}`} aria-labelledby="mi-listings">
        <div className={wrap}>
          <p className={eyebrow}>Live MLS feed · Mirasol only</p>
          <h2 id="mi-listings" className={h2}>Mirasol homes for sale now</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            Active listings on Mirasol’s village streets, including those the MLS files under a village or county plat
            name. Mirabella and other neighbors outside Mirasol’s club and association are left out.
          </p>
          <ExtLink href={allUrl} {...ext} className={`mt-3 inline-block text-sm ${textLink}`}>Open all Mirasol homes in the full search →</ExtLink>
          <div className="mt-6">
            <YlopoInit city="Mirasol" />
            <MirasolListings>
              <div className="YLOPO_resultsWidget overflow-hidden rounded-2xl" data-search={JSON.stringify(scopeSearch(MIRASOL_SCOPE))} />
            </MirasolListings>
          </div>

          <h3 className={`mt-12 ${h3}`}>Search by price</h3>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRICE_BANDS.map((b) => (
              <li key={b.label}>
                <ExtLink href={mirasolSearchUrl(b.filter)} {...ext} className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-card transition hover:border-report-gold-dark">
                  <span className="font-serif text-lg font-semibold text-slate-900">{b.label}</span>
                  <span className="mt-3 text-sm font-semibold text-gold-600">Search →</span>
                </ExtLink>
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-3xl bg-slate-50 p-7 lg:flex lg:items-center lg:justify-between lg:gap-8">
            <p className="max-w-2xl text-sm leading-7 text-slate-700">
              A listing does not reliably tell you which membership comes with the home. {GOLF_FIRST}
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:flex-shrink-0">
              <InquiryLink type="membership-check" className={btnPrimary}>{CHECK_LABEL}</InquiryLink>
              <InquiryLink type="private-showing" className={btnOutline}>{SHOWING_LABEL}</InquiryLink>
            </div>
          </div>
        </div>
      </section>

      {/* Street map and guide */}
      <section id="street-map" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="mi-map">
        <div className={wrap}>
          <p className={eyebrow}>{HOMES_TOTAL.toLocaleString('en-US')} homes · {STREETS.length} entries</p>
          <h2 id="mi-map" className={h2}>Mirasol street map and guide</h2>
          <p className={lead}>
            Shaded shapes are the county’s recorded lots. Select a label to open that street’s entry. Gold marks the six
            this guide starts with. The clubhouse pin is approximate, placed on the club’s parcel.
          </p>
          <div className="mt-8">
            <MirasolMapLazy streets={mapStreets} />
          </div>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-700" aria-label="Map key">
            <li className="flex items-center gap-2"><span aria-hidden="true" className="h-3 w-6 rounded-sm bg-report-gold" />Featured street lots</li>
            <li className="flex items-center gap-2"><span aria-hidden="true" className="h-3 w-6 rounded-sm bg-slate-400" />Other village lots</li>
            <li className="flex items-center gap-2"><span aria-hidden="true" className="w-6 border-t-2 border-dashed border-orange-700" />Sunrise Course holes</li>
            <li className="flex items-center gap-2"><span aria-hidden="true" className="w-6 border-t-2 border-dashed border-violet-700" />Sunset Course holes</li>
            <li className="flex items-center gap-2"><span aria-hidden="true" className="h-1 w-6 rounded bg-navy-950" />Main internal roads (Mirasol Boulevard, Way and Drive)</li>
          </ul>
          <p className="mt-2 text-xs leading-6 text-slate-500">
            Lots and roads from Palm Beach County GIS, golf holes, courts and gates from OpenStreetMap, read {REVIEWED.facts}. On
            a phone, pinch to zoom; the numbers match the entries below.
          </p>
          <details className="group mt-4">
            <summary className={summaryCls}>Numbered list of streets on the map</summary>
            <ol className="mt-4 grid gap-x-8 gap-y-1.5 text-sm sm:grid-cols-2 lg:grid-cols-3">
              {STREETS.map((s) => (
                <li key={s.id}>
                  <ExtLink href={`#${s.anchor}`} className={textLink}>
                    {s.marker}. {s.title}
                  </ExtLink>
                  {s.village && <span className="text-slate-500"> · {s.village}</span>}
                </li>
              ))}
            </ol>
          </details>

          <div id="street-guide" className="mt-14 scroll-mt-24">
            <h3 className={h3}>Which streets to tour</h3>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">
              Filter by what matters to you, then open a street. Distances are along county roads, not straight lines, and
              say nothing about sidewalks or cart paths. Home sizes come from a sample of county records. Golf counts are a
              floor: they include only lots measured close to mapped play.
            </p>
            <div className="mt-6">
              <StreetDirectory entries={entries} priorities={priorities} />
            </div>
            <p className="mt-4 text-xs leading-6 text-slate-500">
              The club reports 23 neighborhoods. We list county streets, which makes {STREETS.length} entries with Vizcaya
              Estates and Villa Vizcaya shown separately. Mirabella, Portofino at Mirasol and Mirasol Walk are not included.
            </p>
          </div>

          <div id="vizcaya" className="mt-12 scroll-mt-24">
            <h3 className={h3}>Vizcaya Estates and Villa Vizcaya</h3>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">
              Two names that are easy to confuse, side by side near the Mirasol Way gate. County streets and home counts
              separate them.
            </p>
            <ScrollTable label="Vizcaya Estates and Villa Vizcaya compared" className="mt-5">
              <table className="w-full bg-white [&_td]:!px-3 [&_th]:!px-3 sm:[&_td]:!px-5 sm:[&_th]:!px-5">
                <caption className="sr-only">Vizcaya Estates compared with Villa Vizcaya</caption>
                <thead className="bg-slate-100">
                  <tr>
                    <td className={th} />
                    <th scope="col" className={th}><a href="#street-vizcaya-estates" className={textLink}>Vizcaya Estates</a></th>
                    <th scope="col" className={th}><a href="#street-villa-vizcaya" className={textLink}>Villa Vizcaya</a></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {vizcayaCompare().map((r) => (
                    <tr key={r.row}>
                      <th scope="row" className={`${td} w-24 text-left font-semibold text-slate-900 sm:w-40`}>{r.row}</th>
                      <td className={td}>{r.estates}</td>
                      <td className={td}>{r.villa}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ScrollTable>
          </div>

          <div id="amenities" className="mt-14 grid scroll-mt-24 gap-8 lg:grid-cols-2 lg:items-start">
            <div>
              <h3 className={h3}>At the club</h3>
              <dl className="mt-5 space-y-3 text-sm leading-6">
                {FACILITIES.map((f) => (
                  <div key={f.name} className="border-l-2 border-report-gold pl-4">
                    <dt className="font-semibold text-slate-900">{f.name}</dt>
                    <dd className="text-slate-600">{f.detail}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                About {PRESERVE_ACRES} acres of mapped preserve parcels sit on the county rolls inside Mirasol’s plats; the
                club puts total habitat and preserve at about 850 acres. Access to each facility depends on the membership
                category.
              </p>
            </div>
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image src={PHOTOS.roundabout.src} alt={PHOTOS.roundabout.alt} fill sizes="(min-width: 1024px) 40rem, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-2 text-xs leading-5 text-slate-500">{PHOTOS.roundabout.caption} Photo: John Oliver.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Photo galleries: a swipeable row on phones, a grid on wider screens. */}
      <section id="photos" className={`scroll-mt-24 border-b border-slate-200 ${section}`} aria-labelledby="mi-photos">
        <div className={wrap}>
          <p className={eyebrow}>Photos by John Oliver</p>
          <h2 id="mi-photos" className={h2}>A look at Mirasol homes</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">{GALLERY_NOTE}</p>
          {GALLERIES.map((g) => (
            <div key={g.id} className="mt-10">
              <h3 className={h3}>{g.title}</h3>
              <ul
                // Focusable so keyboard users can scroll the phone-width photo row.
                // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
                tabIndex={0}
                aria-label={`${g.title} photos`}
                className={`mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 ${g.photos.length === 4 ? '' : 'lg:grid-cols-3'}`}
              >
                {g.photos.map((p) => (
                  <li key={p.src} className="w-[85%] shrink-0 snap-start sm:w-auto">
                    <figure>
                      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                        <Image src={p.src} alt={p.alt} fill sizes={g.photos.length === 4 ? '(min-width: 1280px) 40rem, (min-width: 640px) 50vw, 85vw' : '(min-width: 1280px) 27rem, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 85vw'} className="object-cover" />
                      </div>
                      <figcaption className="mt-2 text-xs leading-5 text-slate-500">{p.caption}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="mt-10">
            <InquiryLink type="listing-alerts" askAboutPhotos className={btnPrimary}>{VIEW_CTA.button}</InquiryLink>
          </div>
        </div>
      </section>

      {/* Membership and total ownership cost */}
      <section id="membership" className={`scroll-mt-24 ${section}`} aria-labelledby="mi-membership">
        <div className={wrap}>
          <p className={eyebrow}>The club</p>
          <h2 id="mi-membership" className={h2}>Membership and total ownership cost</h2>
          <p className="mt-5 max-w-3xl rounded-2xl border-l-4 border-report-gold bg-slate-50 p-5 text-base font-semibold leading-7 text-slate-900">{GOLF_FIRST}</p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <InquiryLink type="membership-fees" className={btnPrimary}>{FEES_LABEL}</InquiryLink>
            <InquiryLink type="membership-check" className={btnOutline}>{CHECK_LABEL}</InquiryLink>
          </div>

          <h3 id="membership-schedule" className={`mt-12 scroll-mt-24 ${h3}`}>Golf, Sports and Social compared</h3>
          <ul className="mt-5 space-y-4 md:hidden">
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
          <ScrollTable label="Mirasol membership categories compared" className="mt-5 hidden md:block">
            <table className="w-full min-w-[44rem]">
              <caption className="sr-only">What each Mirasol membership category includes, as the club publishes it</caption>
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
            From the club’s membership page, membership brochure and contract addendum, read {REVIEWED.facts}. The club can
            change any of it.
          </p>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div className={card}>
              <h3 className="font-serif text-xl font-semibold text-slate-900">What the club publishes</h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
                {PUBLISHED.map((p) => <li key={p} className="flex gap-3">{bullet}<span>{p}</span></li>)}
              </ul>
            </div>
            <div className={card}>
              <h3 className="font-serif text-xl font-semibold text-slate-900">What the membership office must confirm for the home</h3>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-slate-700">
                {CONFIRM.map((q) => <li key={q}>{q}</li>)}
              </ol>
            </div>
          </div>

          <div id="membership-costs" className="scroll-mt-24">
            <h3 id="equity-payment" className={`mt-12 scroll-mt-24 ${h3}`}>The money: at closing, each year and at resale</h3>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">
              We do not print amounts, because they change and depend on the category. Ask for the current schedule and put
              each question beside it.
            </p>
            <dl className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {MONEY.map((x) => (
                <div key={x.name} className={card}>
                  <dt className="font-semibold text-slate-900">{x.name}</dt>
                  <dd className="mt-2 text-sm leading-6 text-slate-600">{x.note}</dd>
                  <dd className="mt-2 text-sm leading-6 text-slate-800"><span className="font-semibold">Ask: </span>{x.ask}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div id="club-investment" className="mt-12 grid scroll-mt-24 gap-8 lg:grid-cols-[1fr_minmax(0,22rem)] lg:items-start">
            <div>
              <h3 className={h3}>Before you make an offer</h3>
              <ol className="mt-5 space-y-4">
                {BEFORE_OFFER.map((b, i) => (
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
                Look up any address on <ExtLink href={URLS.fema} {...ext} className={textLink}>FEMA’s flood map ↗</ExtLink> and its tax
                record on the <ExtLink href={URLS.pao} {...ext} className={textLink}>Property Appraiser’s site ↗</ExtLink>.
              </p>
            </div>
            <aside className="rounded-3xl bg-navy-950 p-7 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">One request</p>
              <p className="mt-2 font-serif text-2xl font-semibold leading-tight">Current fees and costs for the home you are weighing</p>
              <p className="mt-3 text-sm leading-7 text-white/90">We gather the club’s current schedule, the association figures and a tax estimate for the address.</p>
              <div className="mt-5 flex flex-col gap-3">
                <InquiryLink type="membership-fees" className={btnPrimary}>{FEES_LABEL}</InquiryLink>
                <InquiryLink type="ownership-costs" className={btnGhostDark} />
              </div>
            </aside>
          </div>

          <div className="mt-10">
            <ClubMembershipCta community={NAME} slug="mirasol" />
          </div>
        </div>
      </section>

      {/* Recorded sales and Street Watch */}
      <section id="sales" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="mi-sales">
        <div className={wrap}>
          <p className={eyebrow}>Closed sales</p>
          <h2 id="mi-sales" className={h2}>Recently sold in Mirasol, and Street Watch</h2>

          <div className="mt-6 rounded-3xl bg-navy-950 p-7 text-white lg:flex lg:items-center lg:justify-between lg:gap-8">
            <div className="max-w-2xl">
              <p className="font-serif text-2xl font-semibold leading-tight">Own in Mirasol?</p>
              <p className="mt-2 text-sm leading-7 text-white/90">
                Give us your street or address and DO Homes Group will review the relevant nearby sales with you: which are
                comparable to your home and which are not. A street average or a single sale is not a valuation of your home.
              </p>
            </div>
            <InquiryLink type="street-sales" className={`mt-5 flex-shrink-0 lg:mt-0 ${btnPrimary}`}>{OWNER_LABEL}</InquiryLink>
          </div>

          <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <h3 className={h3}>Latest closed sales</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">From the live MLS feed, newest first, with sold price and date.</p>
              <ExtLink href={soldUrl} {...ext} className={`mt-2 inline-block text-sm ${textLink}`}>See every Mirasol sale in the full search →</ExtLink>
              <div className="mt-5 [&>ul]:!grid-cols-1 sm:[&>ul]:!grid-cols-2">
                <SoldListings search={mirasolSoldSearch(12)} count={6} community={NAME} fullSearchUrl={soldUrl} askAboutStreet />
              </div>
            </div>

            <div id="street-watch" className="scroll-mt-24">
              <h3 className={h3}>Mirasol Street Watch</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                <strong>{CURRENT.label}.</strong> Sales over $100,000 recorded {day(CURRENT.from)} to {day(CURRENT.to)} on
                three streets, from Property Appraiser records. A recorded price can differ from a reported closing price, and
                a deed shows nothing about condition, furnishings or what was paid to the club.
              </p>
              {CURRENT.comparisons.map((c) => (
                <div key={c.title} className="mt-5 rounded-2xl border-l-4 border-report-gold bg-white p-5 shadow-card">
                  <h4 className="font-semibold text-slate-900">{c.title}</h4>
                  <p className="mt-2 text-sm leading-7 text-slate-700">{c.body}</p>
                </div>
              ))}
              <p className="mt-4 text-sm leading-7 text-slate-600">
                Membership category is not on the deed, so these comparisons cannot account for it. Before treating any sale
                as comparable, confirm which category went with it.
              </p>
              <div className="mt-5 space-y-3">
                {CURRENT.streets.map((w) => (
                  <details key={w.id} className="group">
                    <summary className={summaryCls}>
                      {w.street}: {w.sales.length} sales
                    </summary>
                    <p className="mb-3 mt-3 text-sm leading-7 text-slate-700">{w.read}</p>
                    <SalesRows sales={w.sales} />
                    <p className="mt-3 text-sm">
                      <InquiryLink type="street-sales" address={w.street} className={textLink}>I own on {w.street}: what is comparable? →</InquiryLink>
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>

          <figure className="mt-12">
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl sm:aspect-[21/9]">
              <Image src={PHOTOS.storm.src} alt={PHOTOS.storm.alt} fill sizes="(min-width: 1280px) 80rem, 100vw" className="object-cover object-[center_55%]" />
            </div>
            <figcaption className="mt-2 text-xs leading-5 text-slate-500">{PHOTOS.storm.caption} Photo: John Oliver.</figcaption>
          </figure>
        </div>
      </section>

      {/* Compare */}
      <section className={section} aria-labelledby="mi-compare">
        <div className={wrap}>
          <p className={eyebrow}>Choosing a club</p>
          <h2 id="mi-compare" className={h2}>Should you tour BallenIsles or PGA National too?</h2>
          <ul className="mt-6 grid gap-5 md:grid-cols-2">
            {COMPARE.map((c) => (
              <li key={c.href} className={card}>
                <Link href={c.href} className={`font-serif text-xl ${textLink}`}>{c.name} →</Link>
                <p className="mt-3 text-sm leading-6 text-slate-700">{c.when}</p>
                <p className="mt-3 text-sm leading-6 text-slate-600"><span className="font-semibold">Compare: </span>{c.check}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SchoolsEducation slug="mirasol" parentCitySlug="palm-beach-gardens" />

      {/* FAQs */}
      <section id="faqs" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="mi-faqs">
        <div className={wrap}>
          <p className={eyebrow}>Questions</p>
          <h2 id="mi-faqs" className={h2}>Mirasol FAQs</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-2 md:items-start">
            {FAQS.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-card">
                <summary className="cursor-pointer list-none font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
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
      <section id={INQUIRY_ID} className={`scroll-mt-24 bg-navy-950 ${section}`} aria-labelledby="mi-inquiry">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_minmax(0,28rem)] lg:items-start`}>
          <div className="text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">Ask DO Homes Group</p>
            <h2 id="mi-inquiry" className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl">Fees, a specific home, a showing or your street</h2>
            <p className="mt-4 max-w-xl leading-8 text-white/90">Pick what you need. Your phone number is optional.</p>
            <ul className="mt-5 space-y-2 text-sm leading-6 text-white/90">
              <li>· <strong>{FEES_LABEL}:</strong> the club’s current figures for the category you want</li>
              <li>· <strong>{CHECK_LABEL}:</strong> what the club will confirm for that address</li>
              <li>· <strong>{SHOWING_LABEL}:</strong> appointments and gate entry arranged</li>
              <li>· <strong>{OWNER_LABEL}</strong> a review of the relevant nearby sales</li>
            </ul>
            <p className="mt-6 text-sm text-white/85">
              Would you rather talk? Call <a href="tel:+15617837733" className="font-semibold text-white underline underline-offset-4">(561) 783-7733</a>.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-card sm:p-8">
            <ClubInquiry
              community={NAME}
              types={FORM_TYPES}
              addressTypes={ADDRESS_TYPES}
              photoAsk={VIEW_CTA}
              labels={{ 'membership-check': CHECK_LABEL, 'private-showing': SHOWING_LABEL, 'listing-alerts': 'Receive New Mirasol Listings' }}
            />
          </div>
        </div>
      </section>

      {/* Reviewers */}
      <section className={section} aria-labelledby="mi-authors">
        <div className={wrap}>
          <p className={eyebrow}>Who is behind this guide</p>
          <h2 id="mi-authors" className={h2}>Researched and reviewed by DO Homes Group</h2>
          <div className="mt-5">
            <ReviewedBy community={NAME} reviewed={REVIEWED.facts} />
          </div>
        </div>
      </section>

      {/* Sources */}
      <section id="sources" className={`scroll-mt-24 border-t border-slate-200 ${section}`} aria-labelledby="mi-sources">
        <div className={wrap}>
          <p className={eyebrow}>Research and sources</p>
          <h2 id="mi-sources" className={h2}>Where this page’s facts come from</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            Club rules come from the club’s own pages and documents. Street figures and distances are calculated from public
            records and map data. Listings and latest sales come live from the MLS. Reviewed {REVIEWED.facts}.
          </p>
          <details className="group mt-5">
            <summary className={summaryCls}>Sources and what we could not confirm</summary>
            <div className="mt-6">
              <SourceRegister groups={SOURCES} notVerified={NOT_VERIFIED} reviewed={REVIEWED.facts} recordsDate={day(RECORDS_DATE)} />
            </div>
          </details>
          <p className="mt-10 text-xs leading-6 text-slate-500">
            This page is for information only and is not legal, tax, insurance or financial advice. Club rules, membership
            terms, fees and assessments change. Verify anything that matters to your decision with the club, the
            associations and your own advisers before you sign. DO Homes Group is not affiliated with the Country Club at
            Mirasol or its associations. DO Homes Group at Premier Brokers International is committed to Equal Housing
            Opportunity.
          </p>
        </div>
      </section>
    </div>
  )
}
