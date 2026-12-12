import ExtLink from '@/components/ExtLink'
import Link from 'next/link'
import Image from 'next/image'
import ArtistryMapLazy from '@/components/artistryMap/ArtistryMapLazy'
import { MAP_DESCRIPTION } from '@/lib/artistryMap'
import YlopoInit from '@/components/YlopoInit'
import DeferredContactCta from '@/components/DeferredContactCta'
import ArtistryListings from '@/components/ArtistryListings'
import ClubInquiry from '@/components/clubCommunity/ClubInquiry'
import InquiryLink from '@/components/clubCommunity/InquiryLink'
import ScrollTable from '@/components/clubCommunity/ScrollTable'
import ReviewedBy from '@/components/clubCommunity/ReviewedBy'
import CommunitySoldSection from '@/components/CommunitySoldSection'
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
import { ARTISTRY_HOMES_SCOPE, ARTISTRY_SLUG, artistrySearchUrl } from '@/lib/artistryScope'
import { ARTISTRY_SOLD } from '@/lib/artistrySold'
import {
  AMENITIES,
  AMENITIES_NOTE,
  COMPARE,
  COMPARE_NOTES,
  COSTS,
  DISTANCES,
  DOCS_TO_REVIEW,
  FAIR_HOUSING_FOOTER,
  FAQS,
  FLOOR_PLANS,
  HOME_NOTES,
  JUMP,
  LOCATION_PARAS,
  META,
  MORE_READING,
  NAME,
  PLANS_NOTE,
  QUICK_FACTS,
  SELLING,
  SOURCES,
  BUYING,
} from '@/lib/artistry'
import { getAgentQuotes } from '@/lib/agentQuotes'
import { SITE_URL } from '@/lib/site'
import SchoolsEducation from '@/components/SchoolsEducation'

// The Artistry page, on the community template used by the other community
// guides. Facts and copy live in lib/artistry, listing scopes in
// lib/artistryScope. There is no original Artistry photography on the site yet,
// so the opening is typographic and no photograph is borrowed from anywhere
// else. docs/artistry-photo-shot-list.md says what to shoot.

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const
const PAGE = `${SITE_URL}/communities/${ARTISTRY_SLUG}`

const HERO_PHOTO = {
  file: 'artistry-model-residence-b-exterior.jpg',
  alt: 'Artistry Residence B model home in Palm Beach Gardens with a black garage door, stone accents and a paver driveway',
}

const GALLERY = [
  { file: 'artistry-model-residence-d-exterior.jpg', caption: 'Residence D, a two-story model home', alt: 'Two-story white Artistry model home with a stone-clad entry, black-framed windows and a dark garage door' },
  { file: 'artistry-model-residence-1-street.jpg', caption: 'Residence 1 from the street', alt: 'Single-story Artistry Residence 1 model home seen from the street, with a paver driveway and a lamp post' },
  { file: 'artistry-model-pool-spa-preserve-view.jpg', caption: 'Pool and raised spa backing to preserve', alt: 'Backyard pool with a tiled raised spa, loungers and tall palms backing to a preserve at an Artistry model home' },
  { file: 'artistry-model-pool-raised-lake-view.jpg', caption: 'Raised pool with lake and preserve views', alt: 'Raised backyard pool with a black fence overlooking a lake and preserve at an Artistry model home' },
  { file: 'artistry-model-pool-rear-elevation.jpg', caption: 'Rear elevation with pool and covered balcony', alt: 'Rear of a two-story Artistry model home with a freeform pool, loungers and an upstairs balcony' },
  { file: 'artistry-model-pool-overhead-stepping-stones.jpg', caption: 'Pool and spa from the upper level', alt: 'Overhead view of a freeform pool with stepping stones, a round spa and travertine deck at an Artistry model home' },
  { file: 'artistry-model-pool-reflections.jpg', caption: 'Travertine pool deck with lounge seating', alt: 'Pool reflecting palms beside a travertine deck and outdoor lounge seating at an Artistry model home' },
  { file: 'artistry-model-foyer.jpg', caption: 'Double-height foyer with glass entry doors', alt: 'Two-story foyer in an Artistry model home with a glass chandelier and double entry doors' },
  { file: 'artistry-model-kitchen.jpg', caption: 'Kitchen with beamed ceiling and island seating', alt: 'Kitchen in an Artistry model home with dark cabinetry, a beamed ceiling and a stone island with four stools' },
  { file: 'artistry-model-dining-room.jpg', caption: 'Formal dining room with floor-to-ceiling glass', alt: 'Dining room in an Artistry model home set for eight beneath a crystal chandelier' },
  { file: 'artistry-model-breakfast-nook.jpg', caption: 'Breakfast nook overlooking the pool area', alt: 'Round breakfast table beneath a chandelier in an Artistry model home with garden views' },
  { file: 'artistry-model-office.jpg', caption: 'Home office with built-in shelving', alt: 'Home office in an Artistry model home with wood-wall built-ins and a tray ceiling' },
  { file: 'artistry-model-primary-bath-vanity.jpg', caption: 'Primary bath with dual vessel sinks', alt: 'Primary bath vanity in an Artistry model home with two vessel sinks and a mosaic tile wall' },
  { file: 'artistry-model-guest-bath-vanity.jpg', caption: 'Bath vanity with mosaic tile backsplash', alt: 'Double vanity in an Artistry model home with a hexagon tile wall and quartz counters' },
  { file: 'artistry-model-pool-spa-outdoor-kitchen.jpg', caption: 'Pool, raised spa and outdoor kitchen', alt: 'Backyard pool with a raised spa, water jets and an outdoor grill at an Artistry model home' },
  { file: 'artistry-model-pool-tanning-ledge.jpg', caption: 'Pool with tanning ledge and tiled spa', alt: 'Backyard pool with a tanning ledge and a tiled raised spa surrounded by palms at an Artistry model home' },
  { file: 'artistry-model-covered-lanai.jpg', caption: 'Covered lanai off the living areas', alt: 'Covered lanai in an Artistry model home with wicker chairs and sliding glass doors' },
]

export default function ArtistryLanding() {
  const homesUrl = artistrySearchUrl()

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
    name: META.title,
    description: META.description,
    about: {
      '@type': 'Place',
      name: NAME,
      containedInPlace: { '@type': 'City', name: 'Palm Beach Gardens', url: `${SITE_URL}/communities/palm-beach-gardens` },
      address: { '@type': 'PostalAddress', addressLocality: 'Palm Beach Gardens', addressRegion: 'FL', postalCode: '33418', addressCountry: 'US' },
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

      <DeferredContactCta untilPast="artistry-jump-links" />

      {/* Opening */}
      <section id="artistry-hero" className="bg-gradient-to-br from-sky-50 via-white to-amber-50">
        <div className={`${wrap} grid gap-10 px-6 pb-12 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-center`}>
          <div>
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
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-report-gold-text">
              Palm Beach Gardens, Florida · Gated contemporary homes
            </p>
            <h1 className="mt-3 max-w-4xl font-serif text-4xl font-semibold leading-[1.08] text-navy-950 sm:text-5xl xl:text-6xl">
              Artistry Palm Beach Gardens Homes for Sale
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-700">
              A gated community of contemporary single-family homes built by Kolter Homes, with a lakeside clubhouse, private
              pools on generous homesites and the Gardens Mall, Alton Town Center and the beaches a short drive away. No golf
              membership is attached to the home.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <a href="#listings" className={btnPrimary}>See Artistry Homes for Sale</a>
              <InquiryLink type="private-tour" className={btnOutline}>Request a Private Showing</InquiryLink>
            </div>
            <nav id="artistry-jump-links" aria-label="On this page" className="mt-10 border-t border-slate-300 pt-5">
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-700">
                {JUMP.map(([href, label]) => (
                  <li key={href}>
                    <ExtLink href={href} className="underline-offset-4 hover:text-slate-950 hover:underline">{label}</ExtLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="space-y-6">
          <figure className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
            <Image
              src={`/images/artistry/${HERO_PHOTO.file}`}
              alt={HERO_PHOTO.alt}
              width={1600}
              height={1200}
              sizes="(min-width: 1024px) 24rem, 100vw"
              fetchPriority="high"
              className="aspect-[4/3] w-full object-cover"
            />
          </figure>
          <aside aria-label="Artistry at a glance" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
            <p className={eyebrow}>At a glance</p>
            <dl className="mt-4 space-y-4">
              {QUICK_FACTS.map((f) => (
                <div key={f.label}>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-600">{f.label}</dt>
                  <dd className="mt-0.5 text-sm leading-6 text-slate-900">{f.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
          </div>
        </div>
      </section>

      {/* Listings */}
      <section id="listings" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="artistry-listings">
        <div className={wrap}>
          <p className={eyebrow}>Live MLS feed</p>
          <h2 id="artistry-listings" className={h2}>Homes for Sale in Artistry</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            Every home below is filed in the MLS under an Artistry name, and listings from other communities with similar
            names are left out. The feed updates each time the page opens.
          </p>
          <YlopoInit city={NAME} />
          <ExtLink href={homesUrl} {...ext} className={`mt-3 inline-block text-sm ${textLink}`}>Open all Artistry homes in the full search →</ExtLink>
          <div className="mt-6">
            <ArtistryListings>
              <div className="YLOPO_resultsWidget overflow-hidden rounded-2xl" data-search={JSON.stringify(scopeSearch(ARTISTRY_HOMES_SCOPE))} />
            </ArtistryListings>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <InquiryLink type="private-tour" className={btnPrimary}>Request a Private Showing</InquiryLink>
            <InquiryLink type="current-inventory" className={btnOutline}>Ask About Current Artistry Homes</InquiryLink>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section id="overview" className={`scroll-mt-24 ${section}`} aria-labelledby="artistry-overview">
        <div className={`${wrap} max-w-4xl`}>
          <p className={eyebrow}>The community</p>
          <h2 id="artistry-overview" className={h2}>What sets Artistry apart in Palm Beach Gardens</h2>
          <div className="mt-5 space-y-5 leading-8 text-slate-700">
            <p>
              Most luxury addresses in Palm Beach Gardens come with a golf membership, a sprawling master plan or a long list of
              builders. Artistry is none of those. It is one builder’s gated neighborhood of contemporary single-family homes,
              with a residents’ clubhouse on a lake and no equity membership to buy, which keeps the ownership picture simple.
            </p>
            <p>
              Kolter Homes designed the homes in a Palm Beach Contemporary style and let each buyer choose from hundreds of
              structural and finish options, so two homes on the same street can feel quite different inside. The homesites are
              described as spacious enough for a private pool, an outdoor kitchen and gardens, and the streets are named for
              artists, from Artisan Circle to Renoir Place and Warhol Terrace.
            </p>
            <p>
              The location is the other draw. East of the Turnpike and north of PGA Boulevard, Artistry is close to Alton Town
              Center, downtown Palm Beach Gardens and The Gardens Mall, and a short drive from Juno Beach. It is a car-oriented
              enclave, not a walkable village, and it is a good fit if you want a gated single-family home with space for a pool
              without joining a club.
            </p>
          </div>
        </div>
      </section>

      {/* Recently sold: shared standard */}
      <CommunitySoldSection
        config={ARTISTRY_SOLD}
        name="Artistry"
        id="sold"
        headingId="artistry-sold"
        sellHref="#selling"
        scopeNote="Closings entered in the MLS on Artistry’s six streets. New homes sold directly by the builder outside the MLS may not appear."
      />

      {/* Floor plans and architecture */}
      <section id="homes" className={`scroll-mt-24 ${section}`} aria-labelledby="artistry-homes">
        <div className={wrap}>
          <p className={eyebrow}>Architecture and floor plans</p>
          <h2 id="artistry-homes" className={h2}>The Homes of Artistry</h2>
          <p className={lead}>
            Kolter’s Culture collection comes in five documented plans. They share a contemporary look and a three-car
            garage, and differ in size, bedroom count and the way the living areas meet the outdoors.
          </p>

          <div className="mt-8">
            <ScrollTable label="Artistry floor plans. Scrolls sideways on small screens.">
              <table className="min-w-full divide-y divide-slate-200 text-left">
                <caption className="sr-only">Artistry floor plans by Kolter Homes: living area, bedrooms, baths and garage</caption>
                <thead className="bg-slate-50">
                  <tr>
                    <th scope="col" className={th}>Plan</th>
                    <th scope="col" className={th}>Living area</th>
                    <th scope="col" className={th}>Beds</th>
                    <th scope="col" className={th}>Baths</th>
                    <th scope="col" className={th}>Garage</th>
                    <th scope="col" className={th}>Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {FLOOR_PLANS.map((p) => (
                    <tr key={p.name}>
                      <th scope="row" className={`${td} font-semibold text-slate-900`}>{p.name}</th>
                      <td className={`${td} whitespace-nowrap`}>{p.living}</td>
                      <td className={td}>{p.beds}</td>
                      <td className={td}>{p.baths}</td>
                      <td className={td}>{p.garage}</td>
                      <td className={`${td} min-w-[18rem]`}>{p.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ScrollTable>
            <p className="mt-3 max-w-3xl text-xs leading-6 text-slate-600">{PLANS_NOTE}</p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {HOME_NOTES.map((n) => (
              <div key={n.title} className={card}>
                <h3 className="font-serif text-xl font-semibold text-slate-900">{n.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">{n.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Model home gallery */}
      <section id="gallery" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="artistry-gallery">
        <div className={wrap}>
          <p className={eyebrow}>Photos</p>
          <h2 id="artistry-gallery" className={h2}>Photos of Artistry: Homes, Streets, Pools and Interiors</h2>
          <p className={lead}>
            Photographed by John Oliver of DO Homes Group at the Kolter model homes in 2019. Landscaping, furnishings,
            finishes and upgrades vary from home to home, and the community has matured since.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GALLERY.map((g) => (
              <li key={g.file} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <Image
                  src={`/images/artistry/${g.file}`}
                  alt={g.alt}
                  width={1600}
                  height={1200}
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <p className="px-3 py-2 text-sm text-slate-700">{g.caption}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Clubhouse */}
      <section id="amenities" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="artistry-amenities">
        <div className={wrap}>
          <p className={eyebrow}>Clubhouse and lifestyle</p>
          <h2 id="artistry-amenities" className={h2}>The Clubhouse and Community Amenities</h2>
          <p className={lead}>
            The clubhouse is a residents-only, lakeside building at the center of the community. It is part of the
            neighborhood your HOA dues support, not a separate club you apply to join, and there is no equity membership.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AMENITIES.map((a) => (
              <li key={a.name} className={card}>
                <h3 className="font-serif text-lg font-semibold text-slate-900">{a.name}</h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-700">{a.detail}</p>
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-3xl text-xs leading-6 text-slate-600">{AMENITIES_NOTE}</p>
        </div>
      </section>

      {/* Location */}
      <section id="location" className={`scroll-mt-24 ${section}`} aria-labelledby="artistry-location">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_minmax(0,26rem)] lg:items-start`}>
          <div>
            <p className={eyebrow}>Location</p>
            <h2 id="artistry-location" className={h2}>Where Artistry Sits in Palm Beach Gardens</h2>
            <div className="mt-5 space-y-5 leading-8 text-slate-700">
              {LOCATION_PARAS.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
              <p>
                For context, <Link href="/communities/alton" className={textLink}>Alton</Link> and its town center are close by,{' '}
                <Link href="/communities/avenir" className={textLink}>Avenir</Link> is across the city to the southwest, and the{' '}
                <Link href="/communities/pga-national" className={textLink}>PGA National</Link> corridor is south. Read the full{' '}
                <Link href="/communities/palm-beach-gardens" className={textLink}>Palm Beach Gardens guide</Link> or the{' '}
                <Link href="/palm-beach-county-treasure-coast-relocation-guide" className={textLink}>relocation guide</Link> for the wider picture.
              </p>
            </div>
            <p className="mt-6 text-sm leading-7 text-slate-700">
              See the community’s sales center, at 5513 Renoir Place, in{' '}
              <ExtLink href="https://www.google.com/maps/search/?api=1&query=5513+Renoir+Place+Palm+Beach+Gardens+FL+33418" {...ext} className={textLink}>
                Google Maps ↗
              </ExtLink>.
            </p>
          </div>
          <div>
            <ScrollTable label="Distances from Artistry. Scrolls sideways on small screens.">
              <table className="min-w-full divide-y divide-slate-200 text-left">
                <caption className="sr-only">Approximate distance in miles from Artistry to nearby destinations</caption>
                <thead className="bg-slate-50">
                  <tr>
                    <th scope="col" className={th}>Destination</th>
                    <th scope="col" className={th}>Miles</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {DISTANCES.map((d) => (
                    <tr key={d.place}>
                      <th scope="row" className={`${td} font-medium text-slate-900`}>{d.place}</th>
                      <td className={td}>{d.miles}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ScrollTable>
            <p className="mt-3 text-xs leading-6 text-slate-600">
              Distances are Kolter Homes’ measurements from its Artistry sales center. Your route and drive time will vary.
            </p>
          </div>
        </div>
        <div className={`${wrap} mt-10`}>
          <figure>
            <ArtistryMapLazy />
            <figcaption className="mt-3 text-sm leading-7 text-slate-700">
              <span className="sr-only">{MAP_DESCRIPTION} </span>
              Artistry sits between Florida’s Turnpike to the west and I-95 to the east, so both are close. Drag the map or use
              the arrow keys to look around; on a phone, use two fingers.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Ownership costs */}
      <section id="costs" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="artistry-costs">
        <div className={wrap}>
          <p className={eyebrow}>Ownership costs</p>
          <h2 id="artistry-costs" className={h2}>What It Costs to Own in Artistry</h2>
          <p className={lead}>
            Beyond the purchase price, a few recurring items shape the monthly cost of an Artistry home. Where a figure
            varies by property or year, the association’s own paperwork is the answer.
          </p>
          <dl className="mt-8 grid gap-6 md:grid-cols-2">
            {COSTS.map((c) => (
              <div key={c.title} className={card}>
                <dt className="font-serif text-xl font-semibold text-slate-900">{c.title}</dt>
                <dd className="mt-2 text-sm leading-7 text-slate-700">{c.body}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_minmax(0,22rem)] lg:items-start">
            <div>
              <h3 className={h3}>Documents to review before you buy</h3>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-7 text-slate-700">
                {DOCS_TO_REVIEW.map((d) => <li key={d}>{d}</li>)}
              </ol>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                Look up the parcel and its tax record on the{' '}
                <ExtLink href="https://www.pbcgov.org/papa/" {...ext} className={textLink}>Property Appraiser’s site ↗</ExtLink>.
              </p>
            </div>
            <aside className="rounded-3xl bg-navy-950 p-7 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">One request</p>
              <p className="mt-2 font-serif text-2xl font-semibold leading-tight">Written answers for the home you are weighing</p>
              <p className="mt-3 text-sm leading-7 text-white/90">
                Send us the address and we will ask for the association figures and the property’s tax bill.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <InquiryLink type="home-costs" />
                <InquiryLink type="private-tour" className={btnGhostDark} />
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Compare */}
      <section id="compare" className={`scroll-mt-24 ${section}`} aria-labelledby="artistry-compare">
        <div className={wrap}>
          <p className={eyebrow}>Compare</p>
          <h2 id="artistry-compare" className={h2}>Artistry Compared With Nearby Communities</h2>
          <p className={lead}>
            The communities below are residential neighborhoods and private golf clubs in the same part of Palm Beach Gardens.
            What matters is what you are buying into: a neighborhood, a master plan or a club.
          </p>
          <div className="mt-8">
            <ScrollTable label="Artistry compared with nearby communities. Scrolls sideways on small screens.">
              <table className="min-w-full divide-y divide-slate-200 text-left">
                <caption className="sr-only">Comparison of Artistry with Alton, Avenir, Mirasol and Old Palm Golf Club</caption>
                <thead className="bg-slate-50">
                  <tr>
                    <th scope="col" className={th}>Community</th>
                    <th scope="col" className={th}>Type</th>
                    <th scope="col" className={th}>Club and amenities</th>
                    <th scope="col" className={th}>Homes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {COMPARE.map((c) => (
                    <tr key={c.name}>
                      <th scope="row" className={`${td} font-semibold text-slate-900`}>
                        {c.href === `/communities/${ARTISTRY_SLUG}` ? c.name : <Link href={c.href} className={textLink}>{c.name}</Link>}
                      </th>
                      <td className={td}>{c.kind}</td>
                      <td className={`${td} min-w-[14rem]`}>{c.clubModel}</td>
                      <td className={`${td} min-w-[14rem]`}>{c.housing}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ScrollTable>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {COMPARE_NOTES.map((n) => (
              <div key={n.vs} className={card}>
                <h3 className="font-serif text-xl font-semibold text-slate-900">{n.vs}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">{n.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Buying */}
      <section id="buying" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="artistry-buying">
        <div className={wrap}>
          <p className={eyebrow}>Buying in Artistry</p>
          <h2 id="artistry-buying" className={h2}>How to Choose the Right Artistry Home</h2>
          <p className={lead}>
            Most of the value in an Artistry search comes from sorting homes by plan, lot and improvements, not by price per square foot.
          </p>
          <ol className="mt-8 grid gap-6 md:grid-cols-2">
            {BUYING.map((b, i) => (
              <li key={b.title} className={card}>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-report-gold-text">Step {i + 1}</p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-slate-900">{b.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">{b.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm leading-7 text-slate-700">
            Check how the afternoon sun hits a specific address with our{' '}
            <Link href="/sun-shade" className={textLink}>Sun &amp; Shade tool</Link>, and judge price against the recent
            closings above.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <InquiryLink type="private-consultation" className={btnPrimary}>Schedule a Buyer Consultation</InquiryLink>
            <InquiryLink type="private-tour" className={btnOutline}>Request a Private Showing</InquiryLink>
          </div>
        </div>
      </section>

      {/* Selling */}
      <section id="selling" className={`scroll-mt-24 bg-navy-950 text-white ${section}`} aria-labelledby="artistry-selling">
        <div className={wrap}>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">Selling in Artistry</p>
          <h2 id="artistry-selling" className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl">What Is Your Artistry Home Worth?</h2>
          <p className="mt-4 max-w-3xl leading-8 text-white/90">
            An accurate price for an Artistry home is more than a square-foot comparison. It reads your plan, your homesite and
            your improvements against the homes for sale and the recent closings.
          </p>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {SELLING.map((s) => (
              <li key={s.title} className="rounded-2xl border border-white/20 p-6">
                <h3 className="font-serif text-xl font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-7 text-white/90">{s.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-sm leading-7 text-white/90">
            Floor plan, homesite premium, lake or preserve view, orientation, a private pool, an outdoor kitchen, finishes,
            structural upgrades and condition each get their own line in the analysis.
          </p>
          <div className="mt-8">
            <InquiryLink type="home-valuation" className={btnPrimary}>Request your Artistry home valuation</InquiryLink>
          </div>
        </div>
      </section>

      <SchoolsEducation slug="artistry" parentCitySlug="palm-beach-gardens" />

      {/* FAQs */}
      <section id="faqs" className={`scroll-mt-24 ${section}`} aria-labelledby="artistry-faqs">
        <div className={wrap}>
          <p className={eyebrow}>Questions</p>
          <h2 id="artistry-faqs" className={h2}>Artistry Palm Beach Gardens FAQs</h2>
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
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* The one form */}
      <section id={INQUIRY_ID} className={`scroll-mt-24 bg-navy-950 ${section}`} aria-labelledby="artistry-inquiry">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_minmax(0,28rem)] lg:items-start`}>
          <div className="text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">Ask DO Homes Group</p>
            <h2 id="artistry-inquiry" className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl">
              A showing, ownership costs or a valuation
            </h2>
            <p className="mt-4 max-w-xl leading-8 text-white/90">
              Pick what you need. For a specific home, put the address or listing link in the message. Your phone number is
              optional.
            </p>
            <p className="mt-6 text-sm text-white/85">
              Would you rather talk? Call{' '}
              <a href="tel:+15617837733" className="font-semibold text-white underline underline-offset-4">(561) 783-7733</a>.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-card sm:p-8">
            <ClubInquiry
              community={NAME}
              defaultType="private-tour"
              types={['private-tour', 'current-inventory', 'home-costs', 'recent-sales', 'home-valuation', 'private-consultation']}
            />
          </div>
        </div>
      </section>

      {/* Keep reading */}
      <section className={`bg-slate-50 ${section}`} aria-labelledby="artistry-more">
        <div className={wrap}>
          <h2 id="artistry-more" className="font-serif text-2xl font-semibold text-slate-900">Keep exploring Palm Beach Gardens</h2>
          <ul className="mt-5 grid gap-3 text-sm leading-6 sm:grid-cols-2 lg:grid-cols-3">
            {MORE_READING.map((l) => (
              <li key={l.href}><Link href={l.href} className={textLink}>{l.label} →</Link></li>
            ))}
          </ul>
        </div>
      </section>

      {/* Who wrote it */}
      <section className={section} aria-labelledby="artistry-authors">
        <div className={wrap}>
          <p className={eyebrow}>Who is behind this guide</p>
          <h2 id="artistry-authors" className={h2}>Local guidance from DO Homes Group</h2>
          <div className="mt-5">
            <ReviewedBy community={NAME} quotes={getAgentQuotes(ARTISTRY_SLUG)} compareLink={false} />
          </div>
        </div>
      </section>

      {/* Sources */}
      <section id="sources" className={`scroll-mt-24 border-t border-slate-200 ${section}`} aria-labelledby="artistry-sources">
        <div className={wrap}>
          <h2 id="artistry-sources" className="font-serif text-2xl font-semibold text-slate-900">Sources and references</h2>
          <details className="group mt-4">
            <summary className={summaryCls}>Builder, county and state sources for this guide</summary>
            <div className="mt-5 space-y-6">
              {SOURCES.map((g) => (
                <div key={g.group}>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-700">{g.group}</h3>
                  <ul className="mt-3 space-y-2.5 text-sm leading-6">
                    {g.items.map((src) => (
                      <li key={src.url}>
                        <ExtLink href={src.url} {...ext} className={`font-medium ${textLink}`}>{src.label}</ExtLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </details>
          <p className="mt-10 text-xs leading-6 text-slate-500">{FAIR_HOUSING_FOOTER}</p>
        </div>
      </section>
    </div>
  )
}
