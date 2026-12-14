import Link from 'next/link'
import { btnOutline, btnPrimary } from '@/components/clubCommunity/ui'
import { schoolsPlace, type DistrictKey } from '@/lib/schools'

// The seller path on a city page: the existing valuation form, the selling page
// and the county's market report. No new form, and no claims about fees or results.

const COUNTY_REPORTS: Partial<Record<DistrictKey, { href: string; label: string }>> = {
  'palm-beach': { href: '/palm-beach-county-market-report', label: 'Palm Beach County market report' },
  martin: { href: '/martin-county-market-report', label: 'Martin County market report' },
  'st-lucie': { href: '/st-lucie-county-market-report', label: 'St. Lucie County market report' },
}

export function cityCountyReport(slug: string) {
  const place = schoolsPlace(slug)
  return place ? COUNTY_REPORTS[place.district] : undefined
}

export default function CitySeller({ city, slug }: { city: string; slug: string }) {
  const report = cityCountyReport(slug)
  return (
    <section id="sell" className="scroll-mt-24 px-6 pt-10 sm:px-8" aria-labelledby="city-sell-heading">
      <div className="mx-auto max-w-7xl rounded-3xl border border-slate-200 bg-slate-50 p-7 sm:p-9">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-600">For owners</p>
        <h2 id="city-sell-heading" className="mt-2 font-serif text-2xl font-semibold text-slate-900 sm:text-3xl">
          Thinking of Selling in {city}?
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
          Start with what comparable homes near yours actually closed for, then talk through pricing, timing and
          preparation with Christine or John.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Link href="/value" className={btnPrimary}>Request a home valuation</Link>
          <Link href="/sell" className={btnOutline}>How we sell homes</Link>
          {report && (
            <Link href={report.href} className="text-sm font-semibold text-gold-600 underline-offset-4 hover:underline sm:ml-2">
              {report.label} →
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
