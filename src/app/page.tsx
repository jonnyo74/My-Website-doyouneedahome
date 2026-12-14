import ExtLink from '@/components/ExtLink'
import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import { cities } from '@/lib/communities'
import { getActiveListings, getRecentlySoldListings } from '@/lib/listings'
import CommunityCard from '@/components/CommunityCard'
import ListingCard from '@/components/ListingCard'
import RecentlySold from '@/components/RecentlySold'
import LeadMagnetCTA from '@/components/leadMagnet/LeadMagnetCTA'
import { OFFICE_ADDRESS, SAME_AS, SISTER_SITE_URL, SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

// No location filter — a bare state=FL param breaks Ylopo's search (returns
// zero results); omitting locations entirely falls back to the account's
// configured default market area, which actually works.
const SEARCH_URL = 'https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[minPrice]=400000'

const testimonials = [
  { quote: 'Christine listed and sold my home within 3 days.', author: 'Dave H.', role: 'Seller', agent: 'Christine Dekant' },
  { quote: 'A true professional! This is the third time we have worked with her.', author: 'Nancy F.', role: 'Seller', agent: 'Christine Dekant' },
  { quote: "She isn't just trying to sell you a house, she is helping find a home.", author: 'Joel A.', role: 'Buyer', agent: 'Christine Dekant' },
  { quote: 'John made the entire process remarkably smooth and stress-free.', author: 'Nancy M.', role: 'Out-of-State Buyer — South Palm Beach', agent: 'John Oliver' },
  { quote: 'John is fair, honest & has your best interest.', author: 'Michelle P.', role: 'Seller & Buyer', agent: 'John Oliver' },
  { quote: "We didn't just buy a condo, we have a new friend.", author: 'William W.', role: 'Buyer', agent: 'John Oliver' },
]

const stripPhotos = [
  { src: '/images/ibis/ibis-photos-001.png', label: 'Ibis G&CC', slug: 'ibis' },
  { src: '/images/jupiter/jupiter-003.jpg', label: 'Jupiter', slug: 'jupiter' },
  { src: '/images/west-palm-beach/waterfront-024.jpg', label: 'West Palm Beach', slug: 'west-palm-beach' },
  { src: '/images/singer-island/singer-island-0035.jpeg', label: 'Singer Island', slug: 'singer-island' },
  { src: '/images/juno-beach/juno-beach-025.jpg', label: 'Juno Beach', slug: 'juno-beach' },
]

// "Research Palm Beach County Like a Local": existing guides and tools only.
// Descriptions follow each page's own meta description; no counts that go stale.
const RESEARCH: { title: string; href: string; text: string; more?: { label: string; href: string }[] }[] = [
  {
    title: 'Neighborhood guides',
    href: '/communities',
    text: 'Maps from recorded plats, county sales and listings matched to each neighborhood, not just the city.',
    more: [
      { label: 'PGA National', href: '/communities/pga-national' },
      { label: 'Avenir', href: '/communities/avenir' },
      { label: 'Abacoa', href: '/communities/abacoa' },
      { label: 'Historic WPB', href: '/communities/historic-west-palm-beach' },
    ],
  },
  {
    title: 'Country clubs compared',
    href: '/palm-beach-county-country-clubs',
    text: 'Which club communities require membership, what golf and boating come with them, home types and what to ask.',
  },
  {
    title: 'Sun & Shade Analyzer',
    href: '/sun-shade',
    text: 'See how sun and shadow move across a property through the day and the seasons before you buy.',
  },
  {
    title: 'Kayak and water access',
    href: '/communities-with-kayak-launches',
    text: 'Which communities give residents real water access, and which call a retention pond waterfront.',
    more: [{ label: 'Public launches in Jupiter & Tequesta', href: '/kayak-launches-jupiter-tequesta' }],
  },
  {
    title: 'County market reports',
    href: '/palm-beach-county-market-report',
    text: 'Palm Beach County single-family and condo medians and months of supply, with year-over-year tables in a free PDF.',
    more: [
      { label: 'Martin County', href: '/martin-county-market-report' },
      { label: 'St. Lucie County', href: '/st-lucie-county-market-report' },
    ],
  },
  {
    title: 'Buyer checklists',
    href: '/florida-condo-buyers-due-diligence-checklist',
    text: 'Condo reserves, milestone inspections, assessments and insurance: the questions to ask before an offer.',
    more: [{ label: 'Relocation decision guide', href: '/palm-beach-county-treasure-coast-relocation-guide' }],
  },
]

// Same business facts the lead-magnet landing pages already publish, and the
// same office number the footer shows. Emitted once, on the home page.
// Typed as both: RealEstateAgent is already a kind of Organization, and naming
// Organization outright makes this the one entity node `sameAs` hangs from.
const agencySchema = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'RealEstateAgent'],
  '@id': `${SITE_URL}/#agency`,
  name: 'DO Homes Group',
  url: SITE_URL,
  telephone: '+1-561-783-7733',
  email: 'info@doyouneedahome.com',
  image: `${SITE_URL}/images/og-image.jpg`,
  address: OFFICE_ADDRESS.jsonLd,
  areaServed: 'Palm Beach County, Martin County and St. Lucie County, FL',
  parentOrganization: { '@type': 'Organization', name: 'Premier Brokers International' },
  // Our sister site and the profiles the footer links to (src/lib/site.ts).
  sameAs: SAME_AS,
}

export default function Home() {
  const activeListings = getActiveListings()
  const recentlySold = getRecentlySoldListings()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(agencySchema) }}
      />
      {/* ── Hero ──────────────────────────────────────────────────── */}
      <section className="relative min-h-[88vh] overflow-hidden bg-slate-900">
        {/* Background photo */}
        <Image
          src="/images/olara/olara-hero.jpg"
          alt="Palm Beach County luxury real estate"
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="object-cover opacity-85"
        />
        {/* Gradient overlay — lighter so rendering shows through */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        <div className="relative mx-auto max-w-7xl px-6 pt-28 pb-20 sm:px-8 sm:pt-36 sm:pb-28">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="space-y-8">
              {/* gold-200 not gold-400: measured against the hero photo under
                  its overlay, gold-400 drops below 4.5:1 across ~40% of the
                  area this line covers. gold-200 clears it everywhere. */}
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold-200">
                Premier Brokers International
              </p>
              <h1 className="font-serif text-5xl font-semibold leading-tight text-white sm:text-6xl">
                Find Your Home<br />in Palm Beach County
              </h1>
              <p className="max-w-xl text-lg leading-8 text-white/80">
                Christine Dekant &amp; John Oliver — local REALTORS® helping buyers and sellers
                across Palm Beach County and the Treasure Coast.
              </p>
              <div className="YLOPO_searchWidget" />
              <div className="flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-white/40 px-8 py-3.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
                >
                  Contact Us
                </Link>
              </div>
              <div className="border-t border-white/20 pt-8">
                <Link
                  href="/testimonials"
                  className="inline-flex items-center justify-center rounded-full border border-white/40 px-8 py-3.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
                >
                  See What Our Clients Say →
                </Link>
              </div>
            </div>

            {/* Agent photos */}
            <div className="relative flex gap-4">
              <div className="relative aspect-[3/4] w-1/2 overflow-hidden rounded-3xl bg-slate-700 shadow-2xl ring-1 ring-white/10">
                <Image
                  src="/images/christine.jpg"
                  alt="Christine Dekant"
                  fill
                  className="object-cover object-top"
                  priority
                  sizes="(max-width: 1024px) 25vw, 20vw"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5">
                  <p className="font-semibold text-white">Christine Dekant</p>
                  <p className="text-xs text-white/80">REALTOR® · RENE · GRI · CLA · CPRES · REDM · C2EX</p>
                </div>
              </div>
              <div className="relative mt-10 aspect-[3/4] w-1/2 overflow-hidden rounded-3xl bg-slate-700 shadow-2xl ring-1 ring-white/10">
                <Image
                  src="/images/john.jpg"
                  alt="John Oliver"
                  fill
                  className="object-cover object-top"
                  priority
                  sizes="(max-width: 1024px) 25vw, 20vw"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5">
                  <p className="font-semibold text-white">John Oliver</p>
                  <p className="text-xs text-white/80">REALTOR® · ABR · RENE · RSPS · SRS</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Three CTA Cards ───────────────────────────────────────── */}
      <section className="bg-white px-6 py-20 sm:px-8" aria-labelledby="services-heading">
        <div className="mx-auto max-w-7xl">
          {/* Screen-reader heading so the card h3s sit under an h2 (WCAG 1.3.1 heading order). */}
          <h2 id="services-heading" className="sr-only">How we can help</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            <CtaCard
              eyebrow="Buying"
              title="Find Your Dream Home"
              body="Browse all active MLS listings across Palm Beach County and the Treasure Coast."
              href={SEARCH_URL}
              external
              cta="Search Listings"
              accent="blue"
            />
            <CtaCard
              eyebrow="Selling"
              title="List Your Home With Us"
              body="Our proven marketing strategy gets you maximum exposure and top dollar."
              href="/sell"
              cta="Learn More"
              accent="green"
            />
            <CtaCard
              eyebrow="Valuation"
              title="Get a Free Home Valuation"
              body="Find out what your home is worth in today's market with a personalized analysis."
              href="/sell#valuation"
              cta="Request Valuation"
              accent="blue"
            />
          </div>
        </div>
      </section>

      {/* ── Current Listings ─────────────────────────────────────── */}
      {activeListings.length > 0 && (
        <section className="bg-slate-50 px-6 py-20 sm:px-8">
          <div className="mx-auto max-w-7xl space-y-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-3">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold-600">Current Listings</p>
                <h2 className="font-serif text-3xl font-semibold text-slate-900 sm:text-4xl">
                  Homes We&apos;re Currently Marketing
                </h2>
              </div>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {activeListings.map((listing, i) => (
                <ListingCard key={listing.slug} listing={listing} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Recently Sold ─────────────────────────────────────────── */}
      <RecentlySold listings={recentlySold} />

      {/* ── Photo Strip ───────────────────────────────────────────── */}
      <section className="px-6 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-600">
              Palm Beach County
            </p>
            <Link href="/communities" className="text-xs font-semibold text-slate-500 transition hover:text-gold-600">
              Explore communities →
            </Link>
          </div>
          {/* Desktop bento — every tile links to its community page: the labels
              and hover-zoom read as clickable, so they have to be. */}
          <div className="hidden h-[400px] grid-cols-3 grid-rows-2 gap-1.5 overflow-hidden rounded-2xl md:grid">
            <Link
              href={`/communities/${stripPhotos[0].slug}`}
              className="group relative col-span-1 row-span-2 overflow-hidden rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-600"
            >
              {/* next/image, not <img>: the Ibis source is a 13.9 MB PNG. */}
              <Image src={stripPhotos[0].src} alt={stripPhotos[0].label} fill sizes="(min-width: 1280px) 420px, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
              <span className="absolute bottom-3 left-4 text-xs font-semibold text-white drop-shadow">{stripPhotos[0].label}</span>
            </Link>
            {stripPhotos.slice(1).map((p) => (
              <Link
                key={p.src}
                href={`/communities/${p.slug}`}
                className="group relative overflow-hidden rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-600"
              >
                <Image src={p.src} alt={p.label} fill sizes="(min-width: 1280px) 420px, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
                <span className="absolute bottom-2 left-3 text-xs font-semibold text-white drop-shadow">{p.label}</span>
              </Link>
            ))}
          </div>
          {/* Mobile 2-col */}
          <div className="grid grid-cols-2 gap-1.5 overflow-hidden rounded-2xl md:hidden">
            {stripPhotos.slice(0, 4).map((p) => (
              <Link
                key={p.src}
                href={`/communities/${p.slug}`}
                className="relative aspect-[4/3] overflow-hidden rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-600"
              >
                <Image src={p.src} alt={p.label} fill sizes="50vw" className="object-cover" />
                <span className="absolute bottom-2 left-3 text-xs font-semibold text-white drop-shadow">{p.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Market Reports ────────────────────────────────────────── */}
      <section className="bg-white px-6 py-20 sm:px-8">
        <div className="mx-auto max-w-5xl">
          <LeadMagnetCTA
            selection="palm-beach-county-market-report"
            variant="end-of-article"
            pageCategory="home"
          />
        </div>

        {/* ── Research tools: plain links into the guides and tools that
            show the depth of the site, so visitors reach them from the front
            page. Text only, existing card styles. ── */}
        <div className="mx-auto mt-16 max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold-600">Research</p>
          <h2 id="research-heading" className="mt-3 font-serif text-3xl font-semibold text-slate-900 sm:text-4xl">
            Research Palm Beach County Like a Local
          </h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {RESEARCH.map((r) => (
              <li key={r.href} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-gold-500">
                <Link href={r.href} className="font-serif text-xl font-semibold text-slate-900 transition hover:text-gold-600">
                  {r.title} →
                </Link>
                <p className="mt-2 text-sm leading-7 text-slate-600">{r.text}</p>
                {r.more && (
                  <p className="mt-auto pt-3 text-sm">
                    {r.more.map((m, i) => (
                      <span key={m.href}>
                        {i > 0 && <span className="text-slate-400"> · </span>}
                        <Link href={m.href} className="font-semibold text-gold-600 transition hover:text-gold-700">
                          {m.label}
                        </Link>
                      </span>
                    ))}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Featured Communities ──────────────────────────────────── */}
      <section className="bg-slate-50 px-6 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold-600">Communities</p>
              <h2 className="font-serif text-3xl font-semibold text-slate-900 sm:text-4xl">
                Explore Palm Beach County
              </h2>
            </div>
            <Link href="/communities" className="text-sm font-semibold text-gold-600 transition hover:text-gold-700">
              All communities →
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {cities.map((city) => (
              <CommunityCard key={city.slug} community={city} />
            ))}
          </div>
          <p className="text-sm leading-7 text-slate-600">
            Looking at condos in West Palm Beach or on Singer Island? We cover those building by
            building on our sister site,{' '}
            <ExtLink
              href={SISTER_SITE_URL}
              className="font-semibold text-gold-600 underline underline-offset-4 transition hover:text-gold-700"
            >
              CondoWPB.com
            </ExtLink>
            .
          </p>
        </div>
      </section>

      {/* ── Team ─────────────────────────────────────────────────── */}
      <section className="bg-white px-6 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 rounded-3xl border border-slate-200 bg-white p-10 shadow-card lg:grid-cols-2 lg:items-center">
            <div className="space-y-6">
              <div className="space-y-3">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold-600">Your Agents</p>
                <h2 className="font-serif text-3xl font-semibold text-slate-900">Meet the Team</h2>
              </div>
              <p className="leading-7 text-slate-600">
                Christine Dekant and John Oliver are licensed REALTORS® with Premier Brokers International,
                serving Palm Beach County with local expertise, direct communication, and a proven record
                of getting results.
              </p>
              <Link
                href="/team"
                className="inline-flex rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-gold-500 hover:text-gold-600"
              >
                Meet the Team
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <AgentCard
                name="Christine Dekant"
                credentials="RENE · GRI · CLA · CPRES"
                phone="(561) 778-7042"
                phoneHref="tel:+15617787042"
                email="christine@doyouneedahome.com"
              />
              <AgentCard
                name="John Oliver"
                credentials="ABR · RENE · RSPS · SRS"
                phone="(561) 786-3630"
                phoneHref="tel:+15617863630"
                email="john@doyouneedahome.com"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────────── */}
      <section className="bg-slate-50 px-6 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold-600">Client Reviews</p>
              <h2 className="font-serif text-3xl font-semibold text-slate-900 sm:text-4xl">
                What Our Clients Say
              </h2>
            </div>
            <Link href="/testimonials" className="text-sm font-semibold text-gold-600 transition hover:text-gold-700">
              All reviews →
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.author} className="flex flex-col gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
                <div className="flex gap-1 text-amber-400">
                  <span className="sr-only">Rated 5 out of 5 stars.</span>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <p className="flex-1 text-sm leading-7 text-slate-600">"{t.quote}"</p>
                <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{t.author}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                  <p className="text-xs font-medium text-gold-600">{t.agent}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ───────────────────────────────────────────── */}
      <section className="bg-white px-6 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Ends on gold-600 rather than gold-500: the pale blue copy below
              only clears 4.5:1 against the darker end of the gradient. */}
          <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-gold-700 to-gold-600 p-10 text-center shadow-lg">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-white">Get Started</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-white sm:text-4xl">
              Ready to Make Your Move?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white">
              Call us at (561) 783-7733 or send a message — we respond the same day.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a
                href="tel:+15617837733"
                className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-gold-700 shadow transition hover:bg-blue-50"
              >
                Call (561) 783-7733
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-white/40 px-8 py-3.5 text-sm font-semibold text-white transition hover:border-white/80 hover:bg-white/10"
              >
                Send a Message
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function CtaCard({
  eyebrow, title, body, href, external, cta, accent,
}: {
  eyebrow: string; title: string; body: string; href: string; external?: boolean; cta: string; accent: 'blue' | 'green'
}) {
  const borderColor = accent === 'green' ? 'border-brand-green/30 hover:border-brand-green/60' : 'border-gold-500/30 hover:border-gold-500/60'
  const eyebrowColor = accent === 'green' ? 'text-brand-green-dark' : 'text-gold-600'
  const ctaColor = accent === 'green' ? 'text-brand-green-dark hover:text-brand-green' : 'text-gold-600 hover:text-gold-700'

  return (
    <div className={`flex flex-col gap-5 rounded-3xl border border-slate-200 bg-white p-7 shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover ${borderColor}`}>
      <p className={`text-xs font-semibold uppercase tracking-[0.24em] ${eyebrowColor}`}>{eyebrow}</p>
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
      </div>
      {/* The card heading is a sibling, not part of the link, so on its own
          "Learn More" tells a screen-reader user nothing about where it goes.
          The hidden suffix carries the card title into the link's name. */}
      {external ? (
        <ExtLink href={href} target="_blank" rel="noopener noreferrer" className={`inline-flex text-sm font-semibold transition ${ctaColor}`}>
          {cta}<span className="sr-only"> — {title}</span> →
        </ExtLink>
      ) : (
        <ExtLink href={href} className={`inline-flex text-sm font-semibold transition ${ctaColor}`}>
          {cta}<span className="sr-only"> — {title}</span> →
        </ExtLink>
      )}
    </div>
  )
}

function AgentCard({
  name, credentials, phone, phoneHref, email,
}: {
  name: string; credentials: string; phone: string; phoneHref: string; email: string
}) {
  return (
    <div className="space-y-3 rounded-2xl bg-slate-50 p-5">
      <div>
        <p className="font-semibold text-slate-900">{name}</p>
        <p className="mt-0.5 text-xs font-medium text-gold-600">REALTOR®</p>
      </div>
      <p className="text-xs text-slate-500">{credentials}</p>
      {/* py-1 on each link: stacked 16–20px text links sat ~22px apart, which
          misses both the 24px target size and the 24px spacing exception
          (WCAG 2.2 — 2.5.8). Padding absorbs it without moving anything. */}
      <div className="border-t border-slate-200 pt-2">
        <ExtLink href={phoneHref} className="block py-1 text-sm text-slate-700 transition hover:text-gold-600">
          {phone}
        </ExtLink>
        <ExtLink href={`mailto:${email}`} className="block truncate py-1 text-xs text-slate-500 transition hover:text-gold-600">
          {email}
        </ExtLink>
      </div>
    </div>
  )
}
