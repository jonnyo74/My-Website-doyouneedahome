import ExtLink from '@/components/ExtLink'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { SITE_URL, SISTER_SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'John Oliver | REALTOR® | DO Homes Group',
  description:
    'John Oliver, Co-Founder of DO Homes Group and REALTOR® with Premier Brokers International: from a Connecticut town with two traffic lights to Palm Beach Gardens, Singer Island and the rest of South Florida.',
  alternates: { canonical: '/team/john-oliver' },
  openGraph: {
    title: 'John Oliver | REALTOR® | DO Homes Group',
    url: '/team/john-oliver',
    images: [{ url: '/images/john-oliver-og.jpg', width: 1200, height: 630, alt: 'John Oliver, REALTOR® and Co-Founder of DO Homes Group' }],
  },
  twitter: { card: 'summary_large_image', images: ['/images/john-oliver-og.jpg'] },
}

const link =
  'font-medium text-gold-600 underline decoration-gold-300 underline-offset-2 transition hover:text-gold-700'
const h2 = 'mt-14 font-serif text-2xl font-semibold text-slate-900 sm:text-3xl'
const p = 'mt-5 text-base leading-8 text-slate-700'

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE_URL}/team/john-oliver#person`,
  name: 'John Oliver',
  jobTitle: 'REALTOR®, Co-Founder of DO Homes Group',
  description:
    'REALTOR® and Co-Founder of DO Homes Group in Palm Beach Gardens, Florida, serving Palm Beach Gardens, Jupiter, Singer Island and the rest of Palm Beach County.',
  image: `${SITE_URL}/images/john.jpg`,
  worksFor: { '@type': 'Organization', name: 'Premier Brokers International' },
  url: `${SITE_URL}/team/john-oliver`,
  telephone: '+1-561-786-3630',
  email: 'john@doyouneedahome.com',
  colleague: { '@type': 'Person', name: 'Christine Dekant', url: `${SITE_URL}/team` },
  knowsAbout: [
    'Palm Beach Gardens real estate',
    'Jupiter real estate',
    'Golf and country club communities',
    'Luxury homes',
    'Waterfront condominiums',
    'Palm Beach County history',
  ],
  hasCredential: [
    { '@type': 'EducationalOccupationalCredential', credentialCategory: 'ABR', name: "Accredited Buyer's Representative" },
    { '@type': 'EducationalOccupationalCredential', credentialCategory: 'SRS', name: 'Seller Representative Specialist' },
    { '@type': 'EducationalOccupationalCredential', credentialCategory: 'RENE', name: 'Real Estate Negotiation Expert' },
    { '@type': 'EducationalOccupationalCredential', credentialCategory: 'RSPS', name: 'Resort and Second-Home Property Specialist' },
  ],
  sameAs: ['https://www.zillow.com/profile/johnoliverpbg', `${SISTER_SITE_URL}/about/john-oliver`],
}

export default function JohnOliverPage() {
  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />

      <section className="bg-gradient-to-br from-sky-50 via-blue-50 to-white px-6 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-4xl items-center gap-10 md:grid-cols-[260px_1fr]">
          <div className="relative mx-auto aspect-square w-56 overflow-hidden rounded-3xl bg-slate-100 shadow-card md:w-full">
            <Image
              src="/images/john.jpg"
              alt="John Oliver"
              fill
              priority
              className="object-cover object-[center_30%]"
              sizes="(max-width: 768px) 224px, 260px"
            />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold-600">
              <Link href="/team" className="hover:text-gold-700">Our Team</Link>
            </p>
            <h1 className="mt-3 font-serif text-4xl font-semibold text-slate-900 sm:text-5xl">John Oliver</h1>
            <p className="mt-3 text-base font-medium text-slate-700">REALTOR® | ABR®, SRS, RENE, RSPS</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Co-Founder, DO Homes Group |{' '}
              <Link href="/" className={link}>DoYouNeedAHome.com</Link> |{' '}
              <ExtLink href="https://www.condowpb.com" className={link}>CondoWPB.com</ExtLink>
            </p>
            <p className="mt-1 text-sm text-slate-500">Premier Brokers International · License #3355676</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ExtLink
                href="tel:+15617863630"
                aria-label="Call John Oliver at (561) 786-3630"
                className="flex items-center justify-center rounded-full bg-gold-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-gold-600"
              >
                Call (561) 786-3630
              </ExtLink>
              <ExtLink
                href="mailto:john@doyouneedahome.com"
                aria-label="Email John Oliver at john@doyouneedahome.com"
                className="flex items-center justify-center rounded-full border border-slate-200 px-6 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-gold-500 hover:text-gold-600"
              >
                Send Email
              </ExtLink>
            </div>
          </div>
        </div>
      </section>

      <article className="px-6 pb-16 pt-12 sm:px-8">
        <div className="mx-auto max-w-2xl">
          <p className="text-lg leading-8 text-slate-700">
            John Oliver grew up in Wolcott, Connecticut, a small New England town he remembers having just
            two traffic lights. The energy, diversity and pace of South Florida are a world away from his
            childhood surroundings, and he wouldn&rsquo;t have it any other way.
          </p>

          <blockquote className="my-10 border-l-4 border-gold-500 pl-6 font-serif text-2xl leading-9 text-slate-900">
            His journey to Florida began in an unlikely place &mdash; Maui.
          </blockquote>

          <p className={p}>
            In 2003, John earned a trip to Hawaii after being recognized as one of Cingular Wireless&rsquo;s
            top five retail store managers in New England. While there, he met a couple from Palm Beach
            Gardens who would unknowingly change the course of his life.
          </p>
          <p className={p}>
            Seven weekend visits to{' '}
            <Link href="/communities/palm-beach-gardens" className={link}>Palm Beach Gardens</Link> over the
            following year were all it took. He was hooked.
          </p>
          <p className={p}>
            On June 1, 2007, John left East Haven, Connecticut, and crossed the Florida state line for good.
            He purchased his townhome in{' '}
            <Link href="/communities/garden-lakes" className={link}>Garden Lakes</Link> in Palm Beach Gardens
            in 2009, and he knows that neighborhood the way only a longtime resident can.
          </p>
          <p className={p}>
            In 2020, John had the opportunity to experience another side of South Florida, spending two years
            living directly on the beach at the Tiara on{' '}
            <Link href="/communities/singer-island" className={link}>Singer Island</Link>. The experience
            deepened his love for the ocean and gave him firsthand insight into the pleasures and practicalities
            of oceanfront condominium living.
          </p>
          <p className={p}>
            Nearly two decades after making the move to South Florida, John still finds himself looking around
            and thinking, <em>&ldquo;I can&rsquo;t believe I get to live here.&rdquo;</em>
          </p>

          <h2 className={h2}>Palm Beach Gardens and Jupiter, Up Close</h2>
          <p className={p}>
            Palm Beach Gardens is where John&rsquo;s South Florida story began, and{' '}
            <Link href="/communities/jupiter" className={link}>Jupiter</Link> is the other half of it: the
            inlet, the lighthouse and the small businesses that have been part of the town for decades. Those
            two cities are his home ground, and they are where much of his local knowledge comes from.
          </p>
          <p className={p}>
            That includes the luxury homes and{' '}
            <Link href="/palm-beach-county-country-clubs" className={link}>golf and country club communities</Link>{' '}
            the area is known for. John plays the game himself, so he can talk about what a round there is
            really like, and he helps buyers look past the brochure to how each club fits the way they
            actually want to spend their weekends.
          </p>

          <h2 className={h2}>A Career Built on Personal Service</h2>
          <p className={p}>
            John&rsquo;s work ethic started early with a paper route at age 12. By 22, he had worked his way
            from cleaning a local bowling center after school to managing the entire operation. A successful
            career in telecommunications, advertising sales and retail management followed, including seven
            years managing Sleep Number&rsquo;s Boca Raton location.
          </p>
          <p className={p}>
            Encouraged by a close friend and his cousin, John took the entrepreneurial leap into real estate in
            June 2016.
          </p>
          <p className={p}>
            A decade later, he still loves that no two days are alike. One day might find him showing waterfront
            condominiums along the Intracoastal, the next touring a private country club or exploring the
            architectural details of a historic West Palm Beach neighborhood.
          </p>
          <p className={p}>
            His experience spans luxury and waterfront properties, golf and country club communities,
            condominiums, new construction, investment properties, second homes and traditional residential
            real estate.
          </p>

          <h2 className={h2}>Helping You Discover the Why</h2>
          <p className={p}>
            Ask John about his approach to real estate, and he&rsquo;ll tell you he wants to show you{' '}
            <em>the why</em>.
          </p>
          <p className={p}>
            Where&rsquo;s the best beach access for a quiet afternoon? Which waterfront restaurants do the
            locals frequent? Where can you find a great little dive bar, enjoy a round of golf or catch an
            unforgettable sunset?
          </p>
          <p className={p}>
            John takes a concierge approach to real estate, getting to know his clients&rsquo; interests,
            routines and priorities so he can help them discover communities that genuinely fit the way they
            want to live.
          </p>
          <p className={p}>
            In many ways, he&rsquo;s carrying on what that couple from Palm Beach Gardens started in Maui more
            than two decades ago.
          </p>
          <p className={p}>
            Past clients frequently mention John&rsquo;s attention to the little details. His sellers hear from
            him at least once a week, while his buyers benefit from an ongoing review of the properties catching
            their attention. He offers candid feedback, researches the details and continually refines their
            searches as their preferences evolve.
          </p>
          <p className={p}>
            John believes his clients deserve honest answers, consistent communication and the confidence to
            make decisions at their own pace.
          </p>

          <h2 className={h2}>Bringing Local Knowledge Online</h2>
          <p className={p}>
            After years of working with traditional, template-based real estate websites, John felt the online
            experience fell short of what he and his business partner, <Link href="/team" className={link}>Christine Dekant</Link>, could offer their
            clients.
          </p>
          <p className={p}>
            Christine and John&rsquo;s partnership is the heart of DO Homes Group. She brings an analytical,
            numbers-first approach; he brings the local stories and the concierge touch. Clients get both.
          </p>
          <p className={p}>
            With more than a decade of original content, local research and firsthand experience to draw upon,
            they set out to build something better.
          </p>
          <p className={p}>
            Today,{' '}
            <Link href="/" className={link}>DoYouNeedAHome.com</Link> and{' '}
            <ExtLink href="https://www.condowpb.com" className={link}>CondoWPB.com</ExtLink> bring together
            detailed neighborhood and condominium guides, original photography and video, market research and
            interactive tools designed to help buyers and sellers explore South Florida with greater confidence.
          </p>
          <p className={p}>
            His time living at the Tiara brings an especially personal perspective to CondoWPB.com and the
            considerations that come with choosing an oceanfront or downtown condominium.{' '}
            <ExtLink href={`${SISTER_SITE_URL}/about/john-oliver`} data-bio-cta="condowpb-bio" className={link}>Read John&rsquo;s CondoWPB story</ExtLink>.
          </p>
          <p className={p}>
            John was recognized as a Platinum Producer by Premier Brokers International in 2018 and 2020 and has
            earned four professional real estate credentials.
          </p>
          <ul className="mt-5 space-y-2 pl-1 text-base leading-7 text-slate-700">
            <li><strong className="font-semibold text-slate-900">ABR®</strong> &mdash; Accredited Buyer&rsquo;s Representative</li>
            <li><strong className="font-semibold text-slate-900">SRS</strong> &mdash; Seller Representative Specialist</li>
            <li><strong className="font-semibold text-slate-900">RENE</strong> &mdash; Real Estate Negotiation Expert</li>
            <li><strong className="font-semibold text-slate-900">RSPS</strong> &mdash; Resort and Second-Home Property Specialist</li>
          </ul>

          <h2 className={h2}>A Fascination with Old Florida</h2>
          <p className={p}>
            Spend enough time with John and you&rsquo;re likely to get a little South Florida history lesson
            along the way.
          </p>
          <p className={p}>
            He has a particular fascination with the people, landmarks and often forgotten stories that shaped
            Palm Beach County. From the history of the Jupiter Inlet Lighthouse and Dr. James Munyon&rsquo;s
            island retreat to the influence of Paris Singer and Addison Mizner on Palm Beach, John has collected
            plenty of stories over the years.
          </p>
          <p className={p}>
            Ask him about the Celestial Railroad, the legendary Barefoot Mailman or the beginnings of some of
            South Florida&rsquo;s historic neighborhoods, and you might find yourself taking the scenic route
            home.
          </p>
          <p className={p}>
            For John, understanding how a community came to be is part of appreciating what makes it special
            today.
          </p>

          <div className="mt-14 grid grid-cols-2 gap-4">
            <figure>
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-slate-100">
                <Image src="/images/john-golf-tee.jpg" alt="John Oliver lining up a tee shot on a Florida golf course" fill className="object-cover" sizes="(max-width: 768px) 50vw, 330px" />
              </div>
              <figcaption className="mt-2 text-sm text-slate-500">Lining up a tee shot.</figcaption>
            </figure>
            <figure>
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-slate-100">
                <Image src="/images/john-golf-backswing.jpg" alt="John Oliver at the top of his backswing on a Florida golf course" fill className="object-cover" sizes="(max-width: 768px) 50vw, 330px" />
              </div>
              <figcaption className="mt-2 text-sm text-slate-500">Top of the backswing.</figcaption>
            </figure>
          </div>

          <h2 className={h2}>Life in Paradise</h2>
          <p className={p}>
            John shares his enthusiasm for the area through I Love Jupiter Florida, his growing social media
            platform celebrating local history, coastal living, local landmarks, hidden gems and the longtime
            restaurants and small businesses that give the community its character.
          </p>
          <p className={p}>
            When he&rsquo;s away from real estate, there&rsquo;s a good chance you&rsquo;ll find him with his
            feet in the sand, on the golf course or exploring another corner of South Florida.
          </p>
          <p className={p}>
            A Miami Dolphins season ticket holder for ten years, John jokes that he knows a thing or two about
            handling disappointment. He&rsquo;s also participating in his second Dolphins Cancer Challenge,
            supporting cancer research.
          </p>
          <p className={p}>
            At home, he shares his life with two inseparable feline brothers, Pedro and Jeffrey, affectionately
            known as <em>&ldquo;the bros.&rdquo;</em>
          </p>
          <p className={p}>
            From a small Connecticut town with two traffic lights to the shores of South Florida, John has never
            taken for granted that he gets to live in paradise. Helping others find their own little piece of it
            is one of the most rewarding parts of his career.
          </p>
        </div>
      </article>

      <section className="bg-slate-50 px-6 py-14 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-2xl font-semibold text-slate-900">Talk with John</h2>
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/contact"
              data-bio-cta="contact"
              className="inline-flex rounded-full bg-gold-500 px-8 py-3 text-sm font-semibold text-white transition hover:bg-gold-600"
            >
              Contact John
            </Link>
            <Link
              href="/sell/john"
              data-bio-cta="valuation"
              className="inline-flex rounded-full border border-slate-300 px-8 py-3 text-sm font-semibold text-slate-700 transition hover:border-gold-500 hover:text-gold-600"
            >
              Free Home Valuation
            </Link>
            <Link
              href="/testimonials"
              data-bio-cta="reviews"
              className="inline-flex rounded-full border border-slate-300 px-8 py-3 text-sm font-semibold text-slate-700 transition hover:border-gold-500 hover:text-gold-600"
            >
              Read Client Reviews
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
