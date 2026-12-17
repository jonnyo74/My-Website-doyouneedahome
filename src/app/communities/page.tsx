import ExtLink from '@/components/ExtLink'
import Link from 'next/link'
import CommunityCard from '@/components/CommunityCard'
import LeadMagnetCTA from '@/components/leadMagnet/LeadMagnetCTA'
import { cities, neighborhoods } from '@/lib/communities'

export const metadata = {
  title: 'Communities | DO Homes Group',
  description:
    'Explore Palm Beach County cities, neighborhoods, and gated communities — with local expertise from DO Homes Group at Premier Brokers International.',
  alternates: { canonical: '/communities' },
}

export default function CommunitiesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-sky-50 via-blue-50 to-white px-6 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold-600">
            Communities
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-slate-900 sm:text-5xl">
            Explore Palm Beach County
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            From the beaches of Jupiter to the horse country of Wellington, we help buyers and sellers
            across Palm Beach County and the Treasure Coast. Pick a city or neighborhood below, and ask
            us about any that catch your eye.
          </p>
        </div>
      </section>

      {/* Cities */}
      <section className="bg-white px-6 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-gold-600">Cities</p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-slate-900 sm:text-3xl">
                {cities.length} Markets, Deep Local Knowledge
              </h2>
            </div>
            <p className="text-sm text-slate-500">Each city page includes neighborhoods, pricing, and lifestyle details.</p>
          </div>
          {/* TODO(boca-raton): add to the Boca Raton "What's new" roundup when that
              pass happens — Carmine's Gourmet Market is coming to Boca Raton (Glades
              station) in 2027. Source and exact site still to be verified. */}
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {cities.map((community) => (
              <CommunityCard key={community.slug} community={community} />
            ))}
          </div>
        </div>
      </section>

      {/* Country club comparison */}
      <section className="px-6 pb-10 sm:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl border border-slate-200 bg-slate-50 p-7 sm:flex sm:items-center sm:justify-between sm:gap-8">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-slate-900">Comparing country clubs?</h2>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600">
              See which Palm Beach County club communities require membership, and how their golf, boating and
              home types differ.
            </p>
          </div>
          <Link
            href="/palm-beach-county-country-clubs"
            className="mt-5 inline-block flex-shrink-0 rounded-full bg-report-gold px-6 py-3 text-sm font-semibold text-navy-950 transition hover:bg-report-gold-light sm:mt-0"
          >
            Compare Country Clubs
          </Link>
        </div>
      </section>

      {/* Estates and acreage */}
      <section className="px-6 pb-10 sm:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl border border-slate-200 bg-slate-50 p-7 sm:flex sm:items-center sm:justify-between sm:gap-8">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-slate-900">Looking for acreage or a large estate lot?</h2>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600">
              Compare Palm Beach County estate and acreage communities side by side: lot sizes, gates, golf and
              what to ask before you buy.
            </p>
          </div>
          <Link
            href="/palm-beach-county-estates-and-acreage"
            className="mt-5 inline-block flex-shrink-0 rounded-full bg-report-gold px-6 py-3 text-sm font-semibold text-navy-950 transition hover:bg-report-gold-light sm:mt-0"
          >
            Compare Estates &amp; Acreage
          </Link>
        </div>
      </section>

      {/* Market report CTA */}
      <section className="px-6 pb-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <LeadMagnetCTA selection="palm-beach-county-market-report" variant="inline" pageCategory="communities-index" />
        </div>
      </section>

      {/* Neighborhoods */}
      <section className="bg-slate-50 px-6 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-gold-600">
                Neighborhoods &amp; Communities
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-slate-900 sm:text-3xl">
                Gated Communities &amp; Planned Developments
              </h2>
            </div>
            <p className="text-sm text-slate-500">
              Click any neighborhood to explore amenities, home types, and active listings.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {neighborhoods.map((community) => (
              <CommunityCard key={community.slug} community={community} />
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-white px-6 py-16 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold-600">Not sure where to start?</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-slate-900">
            Let Us Match You to the Right Community
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-600">
            Tell us what matters to you, like your commute, your budget and how you like to spend a
            weekend. Christine or John will help you narrow down where to look. Selling first? We can
            help with that too.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full bg-gold-500 px-8 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-gold-600"
            >
              Talk to an Agent
            </Link>
            <ExtLink
              href="https://search.doyouneedahome.com/search?s[orderBy]=sourceCreationDate%2Cdesc&s[page]=1&s[locations][0][state]=FL&s[minPrice]=400000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full border border-slate-300 px-8 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-gold-500 hover:text-gold-600"
            >
              Search All Listings
            </ExtLink>
          </div>
        </div>
      </section>
    </div>
  )
}
