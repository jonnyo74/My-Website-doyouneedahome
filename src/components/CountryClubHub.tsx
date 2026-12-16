import ExtLink from '@/components/ExtLink'
import Link from 'next/link'
import DeferredContactCta from '@/components/DeferredContactCta'
import ClubShortlistInquiry from '@/components/clubCommunity/ClubShortlistInquiry'
import InquiryLink from '@/components/clubCommunity/InquiryLink'
import ReviewedBy from '@/components/clubCommunity/ReviewedBy'
import ScrollTable from '@/components/clubCommunity/ScrollTable'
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
import {
  AREAS,
  BEFORE_OFFER,
  CHOOSING,
  CLUBS,
  FAQS,
  HUB_LEAD_NAME,
  HUB_PATH,
  MEMBERSHIP_GROUPS,
  NOT_VERIFIED,
  REVIEWED,
  clubsIn,
  clubsInGroup,
  groupLabel,
} from '@/lib/countryClubs'
import { SITE_URL } from '@/lib/site'

// The comparison page for the club communities that have a page on this site.
// Order follows the buyer's decision: must I join, how do they compare, what is
// each one like, then one form. Facts live in lib/countryClubs.

const PAGE = `${SITE_URL}${HUB_PATH}`
const TITLE = 'Palm Beach County Country Club Communities Compared'

const JUMP: [string, string][] = [
  ['#membership', 'Who requires membership'],
  ['#compare', 'Comparison table'],
  ['#clubs', 'Club by club'],
  ['#choosing', 'Choosing'],
  ['#faqs', 'FAQs'],
]

const areaId = (area: string) => area.toLowerCase().replace(/[^a-z]+/g, '-')
const clubHref = (slug: string) => `/communities/${slug}`
const byName = new Map(CLUBS.map((c) => [c.slug, c.name]))

const bullet = <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-report-gold" aria-hidden="true" />

export default function CountryClubHub() {
  const ld = (o: unknown) => ({ __html: JSON.stringify(o).replace(/</g, '\\u003c') })
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      ['Home', `${SITE_URL}/`],
      ['Communities', `${SITE_URL}/communities`],
      ['Country Club Communities', PAGE],
    ].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
  }
  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': PAGE,
    url: PAGE,
    name: TITLE,
    dateModified: REVIEWED.factsIso,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: CLUBS.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        url: `${SITE_URL}${clubHref(c.slug)}`,
      })),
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

      <DeferredContactCta untilPast="cc-jump-links" />

      {/* Hero: type on navy, so no one club's photograph stands for all of them. */}
      <section className="bg-gradient-to-br from-navy-950 via-navy-950 to-navy-800">
        <div className={`${wrap} w-full px-6 pb-12 pt-12 sm:px-8 sm:pt-16`}>
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-white/85">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/communities" className="hover:text-white">Communities</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">Country Club Communities</li>
            </ol>
          </nav>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-report-gold-light">
            Jupiter · Palm Beach Gardens · West Palm Beach · Boca Raton · Delray Beach
          </p>
          <h1 className="mt-3 max-w-4xl font-serif text-4xl font-semibold leading-[1.08] text-white sm:text-6xl">
            {TITLE}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/90">
            {CLUBS.length} club communities side by side: whether you have to join, the golf, the boating, the kinds
            of homes and what to settle before an offer. Membership rules differ more than the brochures suggest, so
            start there.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <InquiryLink type="club-options" className={btnPrimary}>Help Me Compare Clubs</InquiryLink>
            <a href="#compare" className={btnGhostDark}>See the Comparison Table</a>
          </div>
          <nav id="cc-jump-links" aria-label="On this page" className="mt-10 border-t border-white/15 pt-5">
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

      {/* Membership first */}
      <section id="membership" className={`scroll-mt-24 ${section}`} aria-labelledby="cc-membership">
        <div className={wrap}>
          <p className={eyebrow}>Start here</p>
          <h2 id="cc-membership" className={h2}>Do you have to join the club?</h2>
          <p className={lead}>
            This decides your budget and your options at resale. Each community is placed from a published source
            or our own confirmation, as of {REVIEWED.facts}. Rules change, so get the answer for your address in writing.
          </p>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {MEMBERSHIP_GROUPS.filter((g) => clubsInGroup(g.key).length > 0).map((g) => (
              <li key={g.key} className={card}>
                <h3 className="font-serif text-xl font-semibold text-slate-900">{g.label}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{g.body}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {clubsInGroup(g.key).map((c) => (
                    <li key={c.slug}>
                      <Link
                        href={clubHref(c.slug)}
                        className="inline-block rounded-full border border-slate-300 px-3.5 py-1.5 text-sm font-semibold text-slate-900 transition hover:border-slate-900"
                      >
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Table */}
      <section id="compare" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="cc-compare">
        <div className={wrap}>
          <p className={eyebrow}>Side by side</p>
          <h2 id="cc-compare" className={h2}>Location, membership, golf, boating and homes</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            Scroll sideways on a phone. “No marina described” reports what we read; it does not rule out water access
            at a particular home. We print no fees; ask and we will gather current ones.
          </p>
          <ScrollTable label="Country club community comparison" className="mt-6">
            <table className="w-full min-w-[60rem] border-collapse">
              <thead className="border-b border-slate-200 bg-white">
                <tr>
                  <th scope="col" className={`${th} sticky left-0 bg-white`}>Community</th>
                  <th scope="col" className={th}>Membership</th>
                  <th scope="col" className={th}>Golf</th>
                  <th scope="col" className={th}>Boating</th>
                  <th scope="col" className={th}>Homes</th>
                </tr>
              </thead>
              {AREAS.map((area) => (
                <tbody key={area} className="divide-y divide-slate-100">
                  <tr className="bg-slate-100">
                    <th scope="colgroup" colSpan={5} className="px-5 py-2.5 text-left font-serif text-lg font-semibold text-slate-900">
                      {area}
                    </th>
                  </tr>
                  {clubsIn(area).map((c) => (
                    <tr key={c.slug}>
                      <th scope="row" className={`${td} sticky left-0 w-32 bg-slate-50 text-left sm:w-44`}>
                        <Link href={clubHref(c.slug)} className={textLink}>{c.name}</Link>
                      </th>
                      <td className={`${td} w-36 font-semibold`}>{groupLabel(c.group)}</td>
                      <td className={td}>{c.golf}</td>
                      <td className={td}>{c.boating}</td>
                      <td className={td}>{c.homes}</td>
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </ScrollTable>
        </div>
      </section>

      {/* Club by club */}
      <section id="clubs" className={`scroll-mt-24 ${section}`} aria-labelledby="cc-clubs">
        <div className={wrap}>
          <p className={eyebrow}>Club by club</p>
          <h2 id="cc-clubs" className={h2}>Where each one is, and what to ask</h2>
          <nav aria-label="Areas" className="mt-5">
            <ul className="flex flex-wrap gap-2">
              {AREAS.map((area) => (
                <li key={area}>
                  <ExtLink href={`#${areaId(area)}`} className={`inline-block text-sm ${textLink}`}>{area} →</ExtLink>
                </li>
              ))}
            </ul>
          </nav>
          {AREAS.map((area) => (
            <div key={area} id={areaId(area)} className="mt-12 scroll-mt-24">
              <h3 className={h3}>{area}</h3>
              <ul className="mt-5 grid gap-5 lg:grid-cols-2">
                {clubsIn(area).map((c) => (
                  <li key={c.slug} className={`flex flex-col ${card}`}>
                    <p className="text-xs font-semibold uppercase tracking-wider text-report-gold-text">{groupLabel(c.group)}</p>
                    <h4 className="mt-1 font-serif text-xl font-semibold text-slate-900">{c.name}</h4>
                    <p className="mt-1 text-sm leading-6 text-slate-500">{c.location}</p>
                    <dl className="mt-4 flex-1 space-y-3 text-sm leading-6 text-slate-700">
                      <div>
                        <dt className="font-semibold text-slate-900">Membership</dt>
                        <dd>{c.membership}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-900">Club life</dt>
                        <dd>{c.lifestyle}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-900">Ask before you offer</dt>
                        <dd>{c.ask}</dd>
                      </div>
                    </dl>
                    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                      <Link href={clubHref(c.slug)} className={`text-sm ${textLink}`}>
                        {c.name} homes and guide →
                      </Link>
                      <ExtLink
                        href={`#${INQUIRY_ID}`}
                        data-inquiry="club-options"
                        data-club={c.slug}
                        aria-label={`Ask about ${c.name}`}
                        className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:border-slate-900"
                      >
                        Ask about this club
                      </ExtLink>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Choosing */}
      <section id="choosing" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="cc-choosing">
        <div className={wrap}>
          <p className={eyebrow}>Choosing</p>
          <h2 id="cc-choosing" className={h2}>Narrow the list by what you need</h2>
          <ul className="mt-8 grid gap-5 lg:grid-cols-3">
            {CHOOSING.map((x) => (
              <li key={x.title} className={card}>
                <h3 className="font-serif text-xl font-semibold text-slate-900">{x.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{x.body}</p>
                <ul className="mt-4 space-y-1.5 text-sm">
                  {x.slugs.map((s) => (
                    <li key={s}>
                      <Link href={clubHref(s)} className={textLink}>{byName.get(s)}</Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <div>
              <h3 className={h3}>Six questions for any club, before an offer</h3>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-700">
                {BEFORE_OFFER.map((q) => (
                  <li key={q} className="flex items-start gap-3">{bullet}{q}</li>
                ))}
              </ul>
            </div>
            <aside className="rounded-3xl bg-navy-950 p-7 text-white">
              <h3 className="font-serif text-2xl font-semibold">Current fees, for the clubs you choose</h3>
              <p className="mt-3 text-sm leading-7 text-white/90">
                Joining charges, dues and assessments differ by category and change. Tell us which clubs you are
                weighing and we will gather the current figures and what each source covers.
              </p>
              <InquiryLink type="membership-fees" className={`mt-5 ${btnPrimary}`} />
              <p className="mt-5 text-sm text-white/85">
                Selling in one of these communities?{' '}
                <Link href="/sell" className="font-semibold text-white underline underline-offset-4">Ask what your home is worth</Link>.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className={`scroll-mt-24 ${section}`} aria-labelledby="cc-faqs">
        <div className={wrap}>
          <p className={eyebrow}>Questions</p>
          <h2 id="cc-faqs" className={h2}>Country club buying questions</h2>
          <div className="mt-6 max-w-3xl divide-y divide-slate-200 border-y border-slate-200">
            {FAQS.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
                <p className="mt-3 text-sm leading-7 text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-sm leading-7 text-slate-600">
            Boating is the priority? See{' '}
            <Link href="/communities-with-kayak-launches" className={textLink}>communities with their own water access</Link>.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Want a larger lot more than a club membership? Compare{' '}
            <Link href="/palm-beach-county-estates-and-acreage" className={textLink}>Palm Beach County estate and acreage communities</Link>,
            including large-lot golf communities and acreage with no golf at all.
          </p>
        </div>
      </section>

      {/* The one form */}
      <section id={INQUIRY_ID} className={`scroll-mt-24 bg-navy-950 ${section}`} aria-labelledby="cc-inquiry">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_minmax(0,30rem)] lg:items-start`}>
          <div className="text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">Ask DO Homes Group</p>
            <h2 id="cc-inquiry" className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl">
              Tell us what you are comparing
            </h2>
            <p className="mt-4 max-w-xl leading-8 text-white/90">
              Tick the clubs, then say what matters: golf, the boat, the price range, whether you want to join. Your
              phone number is optional.
            </p>
            <p className="mt-6 text-sm text-white/85">
              Would you rather talk? Call{' '}
              <a href="tel:+15617837733" className="font-semibold text-white underline underline-offset-4">(561) 783-7733</a>.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-card sm:p-8">
            <ClubShortlistInquiry community={HUB_LEAD_NAME} clubs={CLUBS.map(({ slug, name }) => ({ slug, name }))} />
          </div>
        </div>
      </section>

      {/* Who wrote it */}
      <section className={section} aria-labelledby="cc-authors">
        <div className={wrap}>
          <p className={eyebrow}>Who is behind this comparison</p>
          <h2 id="cc-authors" className={h2}>Researched and reviewed by DO Homes Group</h2>
          <div className="mt-5">
            <ReviewedBy community="Palm Beach County club communities" reviewed={REVIEWED.facts} compareLink={false} />
          </div>
        </div>
      </section>

      {/* Sources */}
      <section id="sources" className={`scroll-mt-24 border-t border-slate-200 ${section}`} aria-labelledby="cc-sources">
        <div className={wrap}>
          <p className={eyebrow}>Research and sources</p>
          <h2 id="cc-sources" className={h2}>Where these facts come from</h2>
          <details className="group mt-5">
            <summary className={summaryCls}>Sources and what we could not confirm</summary>
            <div className="mt-6">
              <SourceRegister
                groups={CLUBS.map((c) => ({
                  group: c.name,
                  items: c.sources.map((s) => ({ ...s, used: `Read for ${c.name}` })),
                }))}
                notVerified={NOT_VERIFIED}
                reviewed={REVIEWED.facts}
              />
            </div>
          </details>
          <p className="mt-10 text-xs leading-6 text-slate-500">
            This page is for information only and is not legal, tax, insurance or financial advice. Club rules,
            membership terms, fees, association assessments and leasing rules change. Verify anything that matters to
            your decision with the club, the associations and your own advisers before you sign. DO Homes Group is
            not affiliated with any club or association named here.
          </p>
          <p className="mt-6">
            <Link href="/communities" className={btnOutline}>All Communities</Link>
          </p>
        </div>
      </section>
    </div>
  )
}
