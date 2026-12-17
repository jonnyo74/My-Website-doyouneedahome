import type { Metadata } from 'next'
import { leadMagnets } from '@/lib/leadMagnets'
import LeadMagnetLanding from '@/components/leadMagnet/LeadMagnetLanding'
import { COLLECTIONS, MEMBERSHIP_QUESTIONS, REVIEWED } from '@/lib/bearsClub'

const magnet = leadMagnets['bears-club-buyer-guide']

export const metadata: Metadata = {
  title: magnet.metaTitle,
  description: magnet.metaDescription,
  alternates: { canonical: magnet.landingPage },
  openGraph: {
    title: magnet.title,
    description: magnet.ctaDescription,
    url: magnet.landingPage,
    images: [{ url: magnet.coverImageLarge, width: 960, height: 1242, alt: magnet.coverAlt }],
  },
}

export default function BearsClubGuidePage() {
  return (
    <LeadMagnetLanding magnet={magnet}>
      <section className="px-6 py-16 sm:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-serif text-2xl font-semibold text-slate-900 sm:text-3xl">The residence types, briefly</h2>
          <p className="mt-3 leading-8 text-slate-600">Home counts and names are current as of {REVIEWED.facts}.</p>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2">
            {COLLECTIONS.map((c) => (
              <li key={c.key} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
                <h3 className="text-sm font-semibold text-slate-900">{c.name}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{c.count}. {c.where}.</p>
              </li>
            ))}
          </ul>
          <h2 className="mt-12 font-serif text-2xl font-semibold text-slate-900 sm:text-3xl">Membership questions to settle</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-7 text-slate-700">
            {MEMBERSHIP_QUESTIONS.map((q) => <li key={q}>{q}</li>)}
          </ol>
        </div>
      </section>
    </LeadMagnetLanding>
  )
}
