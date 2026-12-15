import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import DeferredContactCta from '@/components/DeferredContactCta'
import ExtLink from '@/components/ExtLink'
import PrivateSchoolDirectory, { type AreaGroup, type Band, type SchoolEntry } from '@/components/privateSchools/PrivateSchoolDirectory'
import { btnGhostDark, btnOutline, btnPrimary, card, eyebrow, h2, lead, section, textLink, wrap } from '@/components/clubCommunity/ui'
import {
  AFFILIATION_GROUPS,
  AREAS,
  AREA_ORDER,
  DATA,
  GRADE_BANDS,
  SCHOOLS,
  affiliationGroup,
  areaOf,
  describe,
  formatStreet,
  servesBand,
  type Campus,
  type GradeBand,
} from '@/lib/privateSchools'
import { DISTRICTS } from '@/lib/schools'
import { SITE_URL } from '@/lib/site'

// The private school research directory. Facts and official links only; see
// docs/private-schools-directory.md for scope, sources and the re-check routine,
// and docs/schools-education.md for why no page on this site ranks, rates or
// assigns schools.

const PATH = '/private-schools'
const PAGE = `${SITE_URL}${PATH}`
const TITLE = 'Private Schools in Palm Beach & Martin Counties'

// Generic stock classroom, not a local school. Provenance: docs/private-schools-directory.md.
const HERO = {
  src: '/images/private-schools/private-school-classroom.webp',
  alt: 'Sunlit, empty classroom with rows of wooden desks and chairs beside tall windows',
  credit: 'Illustrative stock photo by 2y.kang on Unsplash, not a school in this directory',
  creditUrl: 'https://unsplash.com/photos/an-empty-classroom-with-wooden-desks-and-windows-dFohf_GUZJ0',
}
const OG_IMAGE = { url: '/images/private-schools/private-school-classroom-og.jpg', width: 1200, height: 630, alt: 'Empty classroom with wooden desks: private school directory for Palm Beach and Martin counties' }

const title = 'Private Schools in Palm Beach & Martin County | K–12 Directory'
const description =
  `${SCHOOLS.length} private K–12 schools in Palm Beach and Martin counties, with grades, campus addresses, program types and each school's own admissions and tuition pages. Filter by area, grade and program.`

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: PATH },
  // Next replaces the layout's openGraph and twitter objects, so the default share image is repeated here.
  openGraph: { title, description, url: PATH, siteName: 'DO Homes Group', type: 'website', images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE.url] },
}

// City pages on this site, by directory area. Navigation only: these are the
// community guides for the same part of the county, not a suggestion that any
// school goes with any neighborhood.
const CITY_PAGES: Record<string, [string, string][]> = {
  'north-county': [['jupiter', 'Jupiter'], ['tequesta', 'Tequesta'], ['juno-beach', 'Juno Beach'], ['north-palm-beach', 'North Palm Beach'], ['palm-beach-gardens', 'Palm Beach Gardens']],
  central: [['west-palm-beach', 'West Palm Beach'], ['palm-beach', 'Palm Beach'], ['singer-island', 'Singer Island'], ['lake-worth-beach', 'Lake Worth Beach']],
  western: [['wellington', 'Wellington'], ['royal-palm-beach', 'Royal Palm Beach'], ['loxahatchee', 'Loxahatchee'], ['westlake', 'Westlake']],
  'south-county': [['boynton-beach', 'Boynton Beach'], ['ocean-ridge', 'Ocean Ridge'], ['manalapan', 'Manalapan'], ['delray-beach', 'Delray Beach'], ['boca-raton', 'Boca Raton']],
  glades: [],
  martin: [['hobe-sound', 'Hobe Sound'], ['stuart', 'Stuart'], ['palm-city', 'Palm City'], ['port-salerno', 'Port Salerno']],
}

const campusLine = (c: Campus) => `${c.label ? `${c.label}: ` : ''}${formatStreet(c.street)}, ${c.city}, FL${c.zip ? ` ${c.zip}` : ''}`

const AFF_LABEL: Record<string, string> = { none: 'No religious affiliation stated' }

const entries: SchoolEntry[] = SCHOOLS.map((s) => ({
  id: s.id,
  name: s.name,
  area: areaOf(s) ?? 'other',
  gradeLabel: s.gradeLabel,
  bands: (Object.keys(GRADE_BANDS) as GradeBand[]).filter((b) => servesBand(s, b)) as Band[],
  campuses: s.campuses.map(campusLine),
  models: s.models,
  affiliation: s.affiliation,
  affiliationGroup: affiliationGroup(s),
  description: describe(s),
  website: s.website,
  admissionsUrl: s.admissionsUrl,
  tuitionUrl: s.tuitionUrl,
})).sort((a, b) => a.name.localeCompare(b.name))

const areas: AreaGroup[] = AREA_ORDER.filter((k) => entries.some((e) => e.area === k)).map((k) => ({
  key: k,
  label: AREAS[k].label,
  blurb: AREAS[k].blurb,
  cityLinks: CITY_PAGES[k].map(([slug, label]) => ({ href: `/communities/${slug}`, label })),
}))

const models = [...new Set(SCHOOLS.flatMap((s) => s.models))].sort((a, b) => a.localeCompare(b))
const presentGroups = new Set(entries.map((e) => e.affiliationGroup))
const affiliationGroups = AFFILIATION_GROUPS.filter((g) => presentGroups.has(g)).map((g) => ({ id: g, label: AFF_LABEL[g] ?? g }))

const verified = new Date(`${DATA.verifiedOn}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

const pbc = DISTRICTS['palm-beach']
const martin = DISTRICTS.martin
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

const FAQS: { q: string; a: string }[] = [
  {
    q: 'Does buying a home near a private school affect admission?',
    a: 'Private schools admit students through their own application process, not by home address. Each school sets its own admissions steps, deadlines and tuition, so check the details directly with the school.',
  },
  {
    q: 'How is this different from public school attendance zones?',
    a: `Public school assignment follows the attendance boundaries drawn by each county's school district, by property address. Use the ${pbc.name} or ${martin.name} address lookup to see the current assignment for a specific property, and confirm it with the district before you rely on it.`,
  },
  {
    q: 'Does a Jupiter, Tequesta or Hobe Sound mailing address mean Palm Beach County schools?',
    a: 'Not necessarily. Mailing addresses near the county line do not follow it: some Jupiter and Tequesta addresses sit in Martin County, and Hobe Sound is in Martin County. The public school district follows the county the property is in, so check the address with the district.',
  },
  {
    q: 'How do I compare schools across several cities before a move?',
    a: 'Use the area links above the listings to move between the six areas, or type a city into the search box: a search for Stuart or Boca Raton lists every school with a campus there, including schools with a second campus elsewhere. Grades can differ by campus, so check the campus line and the school’s own site.',
  },
  {
    q: 'Why are tuition amounts not listed?',
    a: 'Schools set tuition, fees and aid each year, often by grade, and the figures change faster than a directory can. Where a school publishes a tuition or financial aid page, the listing links to it; where it does not, contact the school.',
  },
  {
    q: 'How are schools chosen for the directory?',
    a: `Schools with a physical campus in Palm Beach or Martin County serving any of kindergarten through grade 12, and an official website we could check, drawn from the Florida Department of Education's private school survey. They appear alphabetically within each area. Inclusion is not an endorsement, and leaving a school out is not a judgment about it.`,
  },
]

export default function Page() {
  const ld = (o: unknown) => ({ __html: JSON.stringify(o).replace(/</g, '\\u003c') })
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      ['Home', `${SITE_URL}/`],
      ['Private School Directory', PAGE],
    ].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
  }
  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': PAGE,
    url: PAGE,
    name: TITLE,
    description,
    dateModified: DATA.verifiedOn,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: entries.length,
      itemListElement: entries.map((e, i) => {
        const s = SCHOOLS.find((x) => x.id === e.id)!
        const c = s.campuses[0]
        return {
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'School',
            name: e.name,
            url: e.website,
            address: { '@type': 'PostalAddress', streetAddress: formatStreet(c.street), addressLocality: c.city, addressRegion: 'FL', ...(c.zip && { postalCode: c.zip }), addressCountry: 'US' },
          },
        }
      }),
    },
    publisher: { '@type': 'RealEstateAgent', name: 'DO Homes Group', url: SITE_URL },
  }
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(breadcrumbSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(pageSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(faqSchema)} />

      <DeferredContactCta untilPast="ps-jump-links" />

      <section className="relative isolate overflow-hidden bg-navy-950">
        <Image src={HERO.src} alt={HERO.alt} fill priority fetchPriority="high" sizes="100vw" className="-z-10 object-cover object-[65%_50%]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/75 to-navy-950/45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/85 via-navy-950/40 to-transparent" />
        <div className={`${wrap} w-full px-6 pb-12 pt-12 sm:px-8 sm:pt-16 lg:pt-24`}>
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-white/85">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">Private School Directory</li>
            </ol>
          </nav>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-report-gold-light">Palm Beach County · Martin County</p>
          <h1 className="mt-3 max-w-4xl font-serif text-4xl font-semibold leading-[1.08] text-white sm:text-6xl">{TITLE}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/90">
            Explore private schools throughout Palm Beach and Martin counties. Compare grade levels, campus locations and
            educational programs, with direct links to official school websites and admissions and tuition information where
            available.
          </p>
          <p className="mt-3 hidden max-w-3xl leading-7 text-white/85 sm:block">
            {`${SCHOOLS.length} schools across two counties, `}grouped into six areas from Boca Raton to Stuart so you can compare
            the cities on your list. Every school sets its own admissions, tuition and calendar.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <a href="#directory" className={btnPrimary}>Explore Private Schools</a>
            <a href="#public-or-private" className={btnGhostDark}>Private Admissions vs. Public Zoning</a>
          </div>
          <nav id="ps-jump-links" aria-label="On this page" className="mt-10 border-t border-white/15 pt-5">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
              {[
                ['#public-or-private', 'Private vs. public'],
                ['#directory', 'Directory'],
                ['#method', 'How this list was built'],
                ['#faqs', 'FAQs'],
              ].map(([href, label]) => (
                <li key={href}><a href={href} className="underline-offset-4 hover:text-white hover:underline">{label}</a></li>
              ))}
            </ul>
          </nav>
          <p className="mt-6 text-xs text-white/70">
            <a href={HERO.creditUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:text-white hover:underline">
              {HERO.credit}<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </div>
      </section>

      <section id="public-or-private" className={`${section} scroll-mt-24`}>
        <div className={wrap}>
          <p className={eyebrow}>Before you start</p>
          <h2 className={h2}>Private admissions and public school zoning are separate questions</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className={card}>
              <h3 className="font-serif text-xl font-semibold text-slate-900">Private schools: apply to the school</h3>
              <p className="mt-3 leading-7 text-slate-600">
                A private school decides admission through its own application, and a home address does not reserve a place.
                Deadlines, entrance steps, tuition and financial aid are set by each school, so confirm them on the school&apos;s
                own pages, linked in every listing below.
              </p>
            </div>
            <div className={card}>
              <h3 className="font-serif text-xl font-semibold text-slate-900">Public schools: follow the property address</h3>
              <p className="mt-3 leading-7 text-slate-600">
                Public school assignment follows attendance boundaries set by the county school district, and boundaries can
                change. Check a specific property with the district before relying on it.
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <ExtLink href={pbc.locatorUrl} {...ext} className={textLink}>
                  {pbc.name} address lookup ↗<span className="sr-only"> (opens in a new tab)</span>
                </ExtLink>
                <ExtLink href={martin.locatorUrl} {...ext} className={textLink}>
                  {martin.name} attendance boundaries ↗<span className="sr-only"> (opens in a new tab)</span>
                </ExtLink>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                A Jupiter, Tequesta or Hobe Sound mailing address does not settle the county. The district follows where the
                property sits, not its mailing address.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="directory" className={`${section} scroll-mt-24 bg-white pt-0 sm:pt-0`}>
        <div className={wrap}>
          <p className={eyebrow}>The directory</p>
          <h2 className={h2}>Private schools by area</h2>
          <p className={lead}>
            Filter by area, the grades a school serves, its program type or a stated religious affiliation. Every school is
            listed alphabetically within its area, and none is featured.
          </p>
          <div className="mt-8">
            <PrivateSchoolDirectory schools={entries} areas={areas} models={models} affiliationGroups={affiliationGroups} />
          </div>
        </div>
      </section>

      <section id="method" className={`${section} scroll-mt-24 bg-slate-50`}>
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1.2fr_1fr]`}>
          <div>
            <p className={eyebrow}>Sources</p>
            <h2 className={h2}>How this list was built</h2>
            <ul className="mt-6 space-y-3 leading-7 text-slate-600">
              <li>
                The starting point is the Florida Department of Education&apos;s private school survey for Palm Beach and
                Martin counties. A few schools that file their survey under another campus, or not at all, were added after
                checking their own sites.
              </li>
              <li>
                Each listing was read against the school&apos;s own website: grades served at each campus, campus address,
                program type and any religious affiliation the school states. Where campuses serve different grades, each
                campus line says which. Descriptions are written from those facts, not copied from school marketing.
              </li>
              <li>
                Included: schools with a physical campus serving any of kindergarten through grade 12 and an official website.
                Not included: preschool-only programs, online-only schools, tutoring centers and home-education umbrella
                groups.
              </li>
              <li>Last checked {verified}. Listings are reviewed each quarter.</li>
            </ul>
          </div>
          <div className={card}>
            <h3 className="font-serif text-xl font-semibold text-slate-900">Something out of date?</h3>
            <p className="mt-3 leading-7 text-slate-600">
              If you represent a school and a listing needs a correction, or a school is missing, let us know and we will check it
              against the school&apos;s own site.
            </p>
            <Link href="/contact" className={`${btnOutline} mt-5`}>Send a Correction</Link>
          </div>
        </div>
      </section>

      <section id="faqs" className={`${section} scroll-mt-24`}>
        <div className={wrap}>
          <p className={eyebrow}>FAQs</p>
          <h2 className={h2}>Questions about schools when relocating</h2>
          <div className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200">
            {FAQS.map((f) => (
              <details key={f.q} className="group p-5 sm:p-6">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="text-xl leading-none text-report-gold-text transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-3xl leading-7 text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={`${section} pt-0 sm:pt-0`}>
        <div className={`${wrap} rounded-2xl border border-amber-200 bg-amber-50/60 p-6 sm:p-8`}>
          <h2 className="font-serif text-xl font-semibold text-slate-900">Disclaimer</h2>
          <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-700">
            Admissions requirements, tuition, financial aid, grades served, programs and campus locations may change at any time.
            Inclusion in this directory is not an endorsement or recommendation by DO Homes Group or Premier Brokers
            International, and the order of listings carries no meaning beyond the alphabet. Verify all information directly
            with each school. Private school admission is separate from public school attendance boundaries; verify public school
            assignments by property address with the applicable school district.
          </p>
        </div>
      </section>

      <section className="bg-navy-950 px-6 py-14 sm:px-8">
        <div className={`${wrap} flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between`}>
          <div>
            <h2 className="font-serif text-3xl font-semibold text-white">Looking at homes in Palm Beach or Martin County?</h2>
            <p className="mt-2 max-w-2xl text-white/85">Our community guides cover each city&apos;s neighborhoods, homes and prices.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/communities" className={btnPrimary}>Explore Communities</Link>
            <Link href="/contact" className={btnGhostDark}>Talk to Our Team</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
