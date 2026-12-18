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
import HeroSearch from '@/components/HeroSearch'
import HomeClickTracker from '@/components/HomeClickTracker'
import { getRecentArticles } from '@/lib/articles'
import { CITY_REGIONS, FEATURED_COMMUNITIES, LIFESTYLE } from '@/lib/homeSections'
import { OFFICE_ADDRESS, SAME_AS, SISTER_SITE_URL, SITE_URL } from '@/lib/site'

// Next replaces the layout's openGraph and twitter objects wholesale, so a page that
// sets its own title there has to carry the default share image itself.
const OG_IMAGE = { url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'DO Homes Group — Palm Beach County Real Estate' }
const TITLE = 'Palm Beach County Homes & Neighborhood Research | DO Homes Group'
const DESCRIPTION =
  'Search Palm Beach County and Treasure Coast homes, compare neighborhoods and country clubs, and research them with REALTORS® Christine Dekant and John Oliver.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/', siteName: 'DO Homes Group', type: 'website', images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [OG_IMAGE.url] },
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

// "Research Palm Beach County Like a Local": existing guides and tools only.
// Descriptions follow each page's own meta description; no counts that go stale.
const RESEARCH: { title: string; href: string; text: string; more?: { label: string; href: string }[] }[] = [
  {
    title: 'Neighborhood guides',
    href: '/communities',
    text: 'Maps, county sales and listings matched to each neighborhood, not just the city.',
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
    title: 'Estates and acreage compared',
    href: '/palm-beach-county-estates-and-acreage',
    text: 'Lot sizes, gates, golf and what to ask before you buy, side by side for Palm Beach County estate and acreage communities.',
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
  {
    title: 'Private school directory',
    href: '/private-schools',
    text: 'Private K–12 schools across Palm Beach and Martin counties, with grades, campus addresses and links to each school’s own admissions pages.',
  },
  {
    title: 'Jupiter beach access',
    href: '/blog/jupiter-beach-access-guide',
    text: 'Free parking, the numbered dune crossovers, ADA-accessible crossovers, lifeguarded areas and the dog beach along Jupiter’s shore.',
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
  // Newest article from each of three different cities: many share an update
  // date, so a plain top three is often one city three times.
  const latest = getRecentArticles(60)
    .filter((a, i, all) => all.findIndex((b) => b.citySlug === a.citySlug) === i)
    .slice(0, 3)
  const cityBySlug = new Map(cities.map((c) => [c.slug, c]))

  return (
    <>
      <HomeClickTracker />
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
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
            <div className="min-w-0 space-y-8">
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
                We&apos;re Christine Dekant and John Oliver, local REALTORS®. Buying or selling in Palm
                Beach County or on the Treasure Coast? Tell us your plans and we&apos;ll talk them through.
              </p>
              {/* The search box. Until December 2026 this was a bare widget div
                  with no script behind it, so the hero showed no search at all. */}
              <HeroSearch fallbackHref={SEARCH_URL} />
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
              body="Search homes for sale across Palm Beach County and the Treasure Coast. When one catches your eye, Christine or John can help you size it up."
              href={SEARCH_URL}
              external
              cta="Search Listings"
              accent="blue"
            />
            <CtaCard
              eyebrow="Selling"
              title="List Your Home With Us"
              body="See what comparable homes near yours actually sold for, then talk through pricing, timing and preparation with Christine or John."
              href="/sell"
              cta="Learn More"
              accent="green"
            />
            <CtaCard
              eyebrow="Valuation"
              title="Get a Free Home Valuation"
              body="Wondering what your home is worth in today's market? Tell us about it and we'll put together a personal analysis."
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

      {/* ── Featured master communities: the completed hubs, each linking
          to its own research page. Photos are the ones those pages publish. ── */}
      <section className="bg-slate-50 px-6 py-20 sm:px-8" aria-labelledby="featured-heading">
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold-600">Community Guides</p>
              <h2 id="featured-heading" className="font-serif text-3xl font-semibold text-slate-900 sm:text-4xl">
                Featured Master Communities
              </h2>
              <p className="max-w-2xl leading-7 text-slate-600">
                See the maps, neighborhoods, club details, live listings and recent sales. Then ask us how one compares with another.
              </p>
            </div>
            <Link href="/communities" className="text-sm font-semibold text-gold-600 transition hover:text-gold-700">
              All neighborhood guides →
            </Link>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_COMMUNITIES.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/communities/${c.slug}`}
                  data-home-section="featured"
                  data-home-item={c.slug}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card transition hover:-translate-y-1 hover:border-gold-500/40 hover:shadow-card-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-600"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <Image
                      src={c.photo}
                      alt={c.photoAlt}
                      fill
                      sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-600">{c.city}</p>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-slate-900 transition group-hover:text-gold-600">{c.name}</h3>
                    <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{c.text}</p>
                    <span className="mt-5 text-sm font-semibold text-gold-600">Explore {c.name} →</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Research tools: plain links into the guides and tools that
          show the depth of the site, so visitors reach them from the front
          page. Text only, existing card styles. ── */}
      <section className="bg-white px-6 py-20 sm:px-8" aria-labelledby="research-heading">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold-600">Research</p>
          <h2 id="research-heading" className="mt-3 font-serif text-3xl font-semibold text-slate-900 sm:text-4xl">
            Research Palm Beach County Like a Local
          </h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {RESEARCH.map((r) => (
              <li key={r.href} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-gold-500">
                <Link
                  href={r.href}
                  data-home-section="research"
                  data-home-item={r.href}
                  className="font-serif text-xl font-semibold text-slate-900 transition hover:text-gold-600"
                >
                  {r.title} →
                </Link>
                <p className="mt-2 text-sm leading-7 text-slate-600">{r.text}</p>
                {r.more && (
                  <p className="mt-auto pt-3 text-sm">
                    {r.more.map((m, i) => (
                      <span key={m.href}>
                        {i > 0 && <span className="text-slate-400"> · </span>}
                        <Link
                          href={m.href}
                          data-home-section="research"
                          data-home-item={m.href}
                          className="font-semibold text-gold-600 transition hover:text-gold-700"
                        >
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

      {/* ── Explore by lifestyle: county-wide Ylopo searches on filters
          checked in src/lib/homeSections.ts, plus the historic districts page. ── */}
      <section className="bg-slate-50 px-6 py-20 sm:px-8" aria-labelledby="lifestyle-heading">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold-600">Search by Lifestyle</p>
          <h2 id="lifestyle-heading" className="mt-3 font-serif text-3xl font-semibold text-slate-900 sm:text-4xl">
            Explore Homes by Lifestyle
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-slate-600">
            Live searches across Palm Beach County from $400,000, newest listings first.
          </p>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {LIFESTYLE.map((l) => (
              <li key={l.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-gold-500">
                {l.external ? (
                  <ExtLink
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-home-section="lifestyle"
                    data-home-item={l.id}
                    className="font-serif text-xl font-semibold text-slate-900 transition hover:text-gold-600"
                  >
                    {l.title} ↗<span className="sr-only"> (search opens in a new tab)</span>
                  </ExtLink>
                ) : (
                  <Link
                    href={l.href}
                    data-home-section="lifestyle"
                    data-home-item={l.id}
                    className="font-serif text-xl font-semibold text-slate-900 transition hover:text-gold-600"
                  >
                    {l.title} →
                  </Link>
                )}
                <p className="mt-2 text-sm leading-7 text-slate-600">{l.text}</p>
                {l.more && (
                  <p className="mt-auto pt-3 text-sm">
                    <Link
                      href={l.more.href}
                      data-home-section="lifestyle"
                      data-home-item={`${l.id}:more`}
                      className="font-semibold text-gold-600 transition hover:text-gold-700"
                    >
                      {l.more.label}
                    </Link>
                  </p>
                )}
              </li>
            ))}
          </ul>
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
      </section>

      {/* ── Cities and towns, grouped by region (src/lib/homeSections.ts) ── */}
      <section className="bg-slate-50 px-6 py-20 sm:px-8" aria-labelledby="cities-heading">
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold-600">Cities &amp; Towns</p>
              <h2 id="cities-heading" className="font-serif text-3xl font-semibold text-slate-900 sm:text-4xl">
                Explore Palm Beach County &amp; the Treasure Coast
              </h2>
            </div>
            <Link href="/communities" className="text-sm font-semibold text-gold-600 transition hover:text-gold-700">
              All communities →
            </Link>
          </div>
          {CITY_REGIONS.map((r) => (
            <div key={r.id} className="space-y-5">
              <h3 className="border-b border-slate-200 pb-3 font-serif text-2xl font-semibold text-slate-900">{r.label}</h3>
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {r.slugs.map((slug) => {
                  const city = cityBySlug.get(slug)
                  return city ? <CommunityCard key={slug} community={city} headingLevel={4} /> : null
                })}
              </div>
            </div>
          ))}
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
                We&apos;re Christine Dekant and John Oliver, the REALTORS® behind DO Homes Group at Premier
                Brokers International. With more than two decades of combined real estate experience, we bring
                firsthand knowledge of Palm Beach County&apos;s neighborhoods, communities and housing market.
                Whether you&apos;re buying or selling, you&apos;ll work directly with us from the first conversation
                through closing.
              </p>
              <Link
                href="/team"
                className="inline-flex rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-gold-500 hover:text-gold-600"
              >
                Get to Know Christine &amp; John
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <AgentCard
                name="Christine Dekant"
                photo="/images/christine.jpg"
                credentials="RENE · GRI · CLA · CPRES"
                phone="(561) 778-7042"
                phoneHref="tel:+15617787042"
                email="christine@doyouneedahome.com"
              />
              <AgentCard
                name="John Oliver"
                photo="/images/john.jpg"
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
                <p className="flex-1 text-sm leading-7 text-slate-600">&ldquo;{t.quote}&rdquo;</p>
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

      {/* ── Latest local insights: recently updated published articles,
          one per city, so this never needs hand-editing. ── */}
      {latest.length > 0 && (
        <section className="bg-white px-6 pt-20 sm:px-8" aria-labelledby="insights-heading">
          <div className="mx-auto max-w-7xl space-y-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-3">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold-600">Local Insights</p>
                <h2 id="insights-heading" className="font-serif text-3xl font-semibold text-slate-900 sm:text-4xl">
                  Latest from the Blog
                </h2>
              </div>
              <Link href="/blog" className="text-sm font-semibold text-gold-600 transition hover:text-gold-700">
                All articles →
              </Link>
            </div>
            <ul className="grid gap-6 md:grid-cols-3">
              {latest.map((a) => (
                <li key={a.slug} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-gold-500">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-600">{a.cityName}</p>
                  <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-slate-900">
                    <Link href={`/blog/${a.slug}`} className="transition hover:text-gold-600">{a.h1}</Link>
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{a.metaDescription}</p>
                  <p className="mt-4 text-xs text-slate-500">
                    Updated{' '}
                    <time dateTime={a.updated}>
                      {new Date(`${a.updated}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}
                    </time>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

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
              Buying, selling or still deciding? Call us at (561) 783-7733 or send a message. We respond
              the same day.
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
  name, photo, credentials, phone, phoneHref, email,
}: {
  name: string; photo: string; credentials: string; phone: string; phoneHref: string; email: string
}) {
  return (
    <div className="space-y-3 rounded-2xl bg-slate-50 p-5">
      <Image
        src={photo}
        alt={`Portrait of ${name}, REALTOR® with DO Homes Group`}
        width={96}
        height={96}
        sizes="96px"
        className="h-24 w-24 rounded-full object-cover object-[center_28%] ring-2 ring-white shadow-sm"
      />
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
