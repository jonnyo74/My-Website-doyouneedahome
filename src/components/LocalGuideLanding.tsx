import ExtLink from '@/components/ExtLink'
import Image from 'next/image'
import Link from 'next/link'
import YlopoInit from '@/components/YlopoInit'
import DeferredContactCta from '@/components/DeferredContactCta'
import AbacoaListings from '@/components/AbacoaListings'
import SchoolsEducation from '@/components/SchoolsEducation'
import CommunitySoldSection from '@/components/CommunitySoldSection'
import LeadMagnetCTA from '@/components/leadMagnet/LeadMagnetCTA'
import LocalGuideMap from '@/components/localGuide/LocalGuideMap'
import GuideDirectory from '@/components/localGuide/GuideDirectory'
import ClubMembershipCta from '@/components/clubCommunity/ClubMembershipCta'
import ClubInquiry from '@/components/clubCommunity/ClubInquiry'
import InquiryLink from '@/components/clubCommunity/InquiryLink'
import ReviewedBy from '@/components/clubCommunity/ReviewedBy'
import ScrollTable from '@/components/clubCommunity/ScrollTable'
import { HistoricListings, HistoricSold } from '@/components/historicWpb/HistoricListings'
import { btnOutline, btnPrimary, card, eyebrow, h2, lead, section, summaryCls, td, textLink, th, wrap } from '@/components/clubCommunity/ui'
import { scopeFullSearchUrl, scopeSearch, type AbacoaScope } from '@/lib/abacoaScopes'
import type { LeadMagnetSelection } from '@/lib/leadMagnets'
import { isNoLinkUrl } from '@/lib/outbound'
import type { GuidePhoto, GuideSection, LocalGuide } from '@/lib/localGuides/types'
import { SITE_URL } from '@/lib/site'
import { DISTRICTS } from '@/lib/historicWpb/content'
import { nearbyDistricts } from '@/lib/historicWpb/nearby'
import GuideTracker from '@/components/localGuide/GuideTracker'
import type { ClubInquiryType } from '@/lib/clubInquiry'

/** Hub district names by City id, for the district-matched listing blocks. */
const DISTRICT_NAMES = Object.fromEntries(DISTRICTS.map((d) => [d.id, d.name]))
const HUB = '/communities/historic-west-palm-beach'

const INQUIRY = 'club-inquiry'
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

function A({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return href.startsWith('/') || href.startsWith('#') ? (
    <Link href={href} className={className}>{children}</Link>
  ) : (
    <ExtLink href={href} {...ext} className={className}>{children}</ExtLink>
  )
}

function Figure({ p }: { p: GuidePhoto }) {
  if (p.placeholder) {
    return (
      <figure className="overflow-hidden rounded-2xl border-2 border-dashed border-slate-400 bg-slate-50">
        <div role="img" aria-label={`Photo placeholder: ${p.alt}`} className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-1 px-4 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-700">Photo placeholder</p>
          <p className="text-sm leading-6 text-slate-700">{p.alt}</p>
        </div>
        <figcaption className="px-4 py-2 text-xs leading-5 text-slate-600">{p.caption}</figcaption>
      </figure>
    )
  }
  return (
    <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
      <Image src={p.src} alt={p.alt} width={p.width} height={p.height} sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw" loading="lazy" className="aspect-[4/3] w-full object-cover" />
      <figcaption className="px-4 py-2 text-xs leading-5 text-slate-600">{p.caption ? `${p.caption} ` : ''}{p.credit}.</figcaption>
    </figure>
  )
}

export default function LocalGuideLanding({
  guide,
  magnet,
}: {
  guide: LocalGuide
  magnet: LeadMagnetSelection
}) {
  const { name, slug, listings } = guide
  const path = `/communities/${slug}`
  const page = `${SITE_URL}${path}`
  const district = guide.historicDistrict
  const fullSearch = listings.scope ? scopeFullSearchUrl(listings.scope) : null
  const land = district ? undefined : guide.land
  // One Ylopo script for the page, and only where a section still uses the results widget.
  const ylopoCity = [listings.scope, land?.scope].find((sc) => sc && !sc.paged)?.locations[0].city
  const ld = (o: unknown) => ({ __html: JSON.stringify(o).replace(/</g, '\\u003c') })
  const jumpId = `${slug}-jump-links`
  const parent = guide.breadcrumbParent === undefined ? { label: guide.cityName, href: `/communities/${guide.citySlug}` } : guide.breadcrumbParent
  const inquiryTypes = [...new Set<ClubInquiryType>([
    ...(guide.club ? (['membership-fees', 'membership-check'] as const) : []),
    ...(guide.inquiryTypes ?? []),
    ...(guide.heroInquiry ? [guide.heroInquiry.type] : []),
    ...guide.sections.flatMap((s) => (s.inquiry ? [s.inquiry.type] : [])),
    'private-showing', 'listing-alerts', 'ownership-costs', 'recent-sales', 'home-valuation',
  ])]
  // Historic district guides keep the hero short so the listings start high; the
  // rest of the introduction, the facts and the section links follow the listings.
  const [firstSentence, ...more] = guide.intro.split(/(?<=[.!?]) (?=[A-Z“])/)
  const restOfIntro = more.join(' ')
  const nearby = district ? nearbyDistricts(district) : []

  const navOf = (s: GuideSection): [string, string][] => (s.nav ? [[`#${s.id}`, s.nav]] : [])
  const jump: [string, string][] = [
    ['#listings', `${listings.noun === 'condos' ? 'Condos' : 'Homes'} for sale`],
    // In page order: land sits after the first content section.
    ...guide.sections.slice(0, 1).flatMap(navOf),
    ...(land ? [['#land', 'Land & homesites'] as [string, string]] : []),
    ...guide.sections.slice(1).flatMap(navOf),
    ['#sold', 'Recently sold'],
    ['#sellers', 'Selling'],
    ['#schools-education', 'Schools'],
    ['#faqs', 'FAQs'],
  ]

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      ['Home', `${SITE_URL}/`],
      ['Communities', `${SITE_URL}/communities`],
      ...(parent ? [[parent.label, `${SITE_URL}${parent.href}`]] : []),
      [name, page],
    ].map(([n, item], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item })),
  }
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: guide.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': page,
    url: page,
    name: guide.meta.title,
    description: guide.meta.description,
    dateModified: guide.dateModified,
    ...(guide.hero.placeholder ? {} : { primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE_URL}${encodeURI(guide.hero.src)}`, caption: guide.hero.alt } }),
    about: {
      '@type': 'Place',
      name,
      address: { '@type': 'PostalAddress', addressLocality: guide.locality, addressRegion: 'FL', postalCode: guide.postalCode, addressCountry: 'US' },
    },
    publisher: { '@type': 'RealEstateAgent', name: 'DO Homes Group', url: SITE_URL },
  }

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(breadcrumbSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(pageSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(faqSchema)} />

      <DeferredContactCta untilPast={jumpId} />
      <GuideTracker community={slug} />

      <section className="border-b border-slate-200 bg-gradient-to-b from-sky-50 via-amber-50/50 to-white">
        <div className={`relative w-full sm:aspect-[21/9] ${district ? 'aspect-[2/1] sm:max-h-[420px]' : 'aspect-[4/3] sm:max-h-[560px]'}`}>
          {guide.hero.placeholder ? (
            <div role="img" aria-label={`Photo placeholder: ${guide.hero.alt}`} className="absolute inset-0 flex flex-col items-center justify-center gap-2 border-2 border-dashed border-slate-400 bg-slate-100 px-6 text-center">
              <p className="text-sm font-bold uppercase tracking-widest text-slate-700">Hero photo placeholder</p>
              <p className="max-w-xl text-base leading-7 text-slate-700">{guide.hero.alt}</p>
            </div>
          ) : (
            <>
              <Image src={guide.hero.src} alt={guide.hero.alt} fill priority fetchPriority="high" sizes="100vw" className="object-cover" style={guide.hero.position ? { objectPosition: guide.hero.position } : undefined} />
              <p className="absolute bottom-2 right-3 max-w-[92%] rounded bg-white/85 px-2 py-0.5 text-[11px] text-slate-700">
                {guide.hero.caption ? `${guide.hero.caption} ` : ''}{guide.hero.credit}
              </p>
            </>
          )}
        </div>
        <div className={`${wrap} px-6 sm:px-8 ${district ? 'pb-6 pt-5 sm:pt-8' : 'pb-10 pt-8 sm:pt-12'}`}>
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <li><Link href="/" className="hover:text-slate-900">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/communities" className="hover:text-slate-900">Communities</Link></li>
              <li aria-hidden="true">/</li>
              {parent && (
                <>
                  <li><Link href={parent.href} className="hover:text-slate-900">{parent.label}</Link></li>
                  <li aria-hidden="true">/</li>
                </>
              )}
              <li aria-current="page" className="text-slate-900">{name}</li>
            </ol>
          </nav>
          <p className={eyebrow}>{guide.eyebrow}</p>
          <h1 className="mt-3 max-w-4xl font-serif text-4xl font-semibold leading-[1.08] text-slate-900 sm:text-5xl">{guide.h1}</h1>
          {district ? (
            <>
              <p className="mt-3 max-w-3xl leading-7 text-slate-700">{firstSentence}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
                <a href="#listings" className={btnPrimary}>View Homes for Sale</a>
                <InquiryLink type="listing-alerts" className={`text-sm ${textLink}`}>Get new listing alerts</InquiryLink>
              </div>
            </>
          ) : (
            <>
              <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700">{guide.intro}</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <a href="#listings" className={btnPrimary}>View Homes for Sale</a>
                <InquiryLink type="private-showing" className={btnOutline}>Request a showing</InquiryLink>
                {guide.heroInquiry
                  ? <InquiryLink type={guide.heroInquiry.type} className={btnOutline}>{guide.heroInquiry.label}</InquiryLink>
                  : <InquiryLink type="home-valuation" className={btnOutline}>What is my {name} home worth?</InquiryLink>}
              </div>
              {!guide.factsBelowListings && <Overview guide={guide} jump={jump} jumpId={jumpId} />}
            </>
          )}
        </div>
      </section>

      <section id="listings" className={`scroll-mt-24 ${section}`} aria-labelledby="listings-heading">
        <div className={wrap}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className={eyebrow}>Live MLS feed · Active</p>
              <h2 id="listings-heading" className={h2}>
                {listings.noun === 'condos' ? `${name} Condos for Sale` : `${name} Homes for Sale`}
              </h2>
            </div>
            {fullSearch ? (
              <ExtLink href={fullSearch} {...ext} data-track="view-all" className={`text-sm ${textLink}`}>{viewAllLabel(listings.scope!)}</ExtLink>
            ) : (
              <Link href={`${HUB}#listings`} className={`text-sm ${textLink}`}>All historic district listings →</Link>
            )}
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">{listings.intro}</p>
          <div className="mt-6">
            {district ? (
              <HistoricListings
                names={DISTRICT_NAMES}
                only={district}
                empty={
                  <>
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                      <InquiryLink type="listing-alerts" className={btnPrimary}>Email me new {name} listings</InquiryLink>
                      <Link href={`${HUB}#listings`} className={btnOutline}>See homes in the other historic districts</Link>
                    </div>
                    <p className="mt-5 text-sm leading-7 text-slate-600">
                      Nearby historic districts:{' '}
                      {nearby.map((n, i) => (
                        <span key={n.href}>
                          <Link href={n.href} className={textLink}>{n.name}</Link>
                          {i < nearby.length - 1 ? ', ' : ''}
                        </span>
                      ))}
                    </p>
                  </>
                }
              />
            ) : listings.scope && (
              <>
                {ylopoCity && <YlopoInit city={ylopoCity} />}
                <AbacoaListings slug={slug} scope={listings.scope} areaNote={listings.areaNote} noun={listings.noun}>
                  {!listings.scope.paged && <div className="YLOPO_resultsWidget overflow-hidden rounded-2xl" data-search={JSON.stringify(scopeSearch(listings.scope))} />}
                </AbacoaListings>
              </>
            )}
          </div>
          {guide.searches && (
            <ul className="mt-6 flex flex-wrap gap-3">
              {guide.searches.map((s) => (
                <li key={s.href}>
                  <ExtLink href={s.href} {...ext} className="inline-flex rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-900">{s.label}</ExtLink>
                </li>
              ))}
              <li><InquiryLink type="listing-alerts" className="inline-flex rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-900">Email me new {name} listings</InquiryLink></li>
            </ul>
          )}
        </div>
      </section>

      {guide.factsBelowListings && !district && (
        <div className={`border-t border-slate-200 pb-8 ${wrap}`}>
          <Overview guide={guide} jump={jump} jumpId={jumpId} />
        </div>
      )}
      {district && (
        <div className={`${wrap} px-6 pt-10 sm:px-8`}>
          {restOfIntro && <p className="max-w-3xl text-lg leading-8 text-slate-700">{restOfIntro}</p>}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <InquiryLink type="private-showing" className={btnOutline}>Request a showing</InquiryLink>
            <InquiryLink type="home-valuation" className={btnOutline}>What is my {name} home worth?</InquiryLink>
          </div>
          <div className="pb-10">
            <Overview guide={guide} jump={jump} jumpId={jumpId} />
          </div>
        </div>
      )}

      {guide.sections.slice(0, 1).map((s) => <Section key={s.id} s={s} guide={guide} shaded />)}
      {land && <LandSection guide={guide} land={land} />}
      {/* With a land section between, the shading shifts by one so neighbours still alternate. */}
      {guide.sections.slice(1).map((s, i) => <Section key={s.id} s={s} guide={guide} shaded={(i + 1 + (land ? 1 : 0)) % 2 === 0} />)}

      {district ? (
        <section id="sold" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="sold-heading">
          <div className={wrap}>
            <p className={eyebrow}>Live MLS feed · Closed sales</p>
            <h2 id="sold-heading" className={h2}>Recently Sold Homes in {name}</h2>
            {guide.soldNote && <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">{guide.soldNote}</p>}
            <div className="mt-8"><HistoricSold names={DISTRICT_NAMES} only={district} /></div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <InquiryLink type="recent-sales" className={btnOutline}>Ask for the full {name} sales history</InquiryLink>
              <a href="#sellers" className={`self-center text-sm ${textLink}`}>See what your {name} home is worth</a>
            </div>
          </div>
        </section>
      ) : guide.sold && (
        <CommunitySoldSection config={guide.sold} name={name} homeNoun={guide.soldNoun} sellHref="#sellers" scopeNote={guide.soldNote} />
      )}

      <section id="sellers" className={`scroll-mt-24 ${section}`} aria-labelledby="sellers-heading">
        <div className={wrap}>
          <p className={eyebrow}>For owners</p>
          <h2 id="sellers-heading" className={h2}>{guide.sell.title}</h2>
          {guide.sell.paragraphs.map((p) => <p key={p} className={lead}>{p}</p>)}
          <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {guide.sell.points.map((p) => (
              <li key={p.title} className={card}>
                <h3 className="font-serif text-lg font-semibold text-slate-900">{p.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{p.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <InquiryLink type="home-valuation" className={btnPrimary}>Request your valuation</InquiryLink>
            <Link href="/sell" className={btnOutline}>How we sell homes</Link>
          </div>
        </div>
      </section>

      <section className={`bg-slate-50 ${section}`} aria-labelledby="related-heading">
        <div className={wrap}>
          <p className={eyebrow}>Nearby</p>
          <h2 id="related-heading" className={h2}>Related communities and reading</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[...guide.related, ...guide.reading].map((r) => (
              <li key={r.href} className={card}>
                <A href={r.href} className={textLink}>{r.label}</A>
                {r.note && <p className="mt-1 text-sm leading-6 text-slate-600">{r.note}</p>}
              </li>
            ))}
          </ul>
          <LeadMagnetCTA selection={magnet} variant="inline" pageCategory="community" />
        </div>
      </section>

      <SchoolsEducation slug={slug} parentCitySlug={guide.citySlug} />

      <section id="faqs" className={`scroll-mt-24 border-t border-slate-200 bg-slate-50 ${section}`} aria-labelledby="faqs-heading">
        <div className={wrap}>
          <p className={eyebrow}>FAQs</p>
          <h2 id="faqs-heading" className={h2}>Questions about {name}</h2>
          <div className="mt-8 space-y-3">
            {guide.faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
                <summary className="cursor-pointer list-none font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">{f.q}</summary>
                <p className="mt-3 leading-8 text-slate-700">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id={INQUIRY} className={`scroll-mt-24 bg-navy-950 text-white ${section}`} aria-labelledby="inquiry-heading">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]`}>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">Ask us</p>
            <h2 id="inquiry-heading" className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl">Questions about {name}?</h2>
            <p className="mt-4 max-w-xl leading-8 text-white/90">
              Pick what you need. For a specific home, put the address or listing link in the message. Your phone number is optional.
            </p>
            <p className="mt-6 text-sm text-white/85">
              Would you rather talk? Call{' '}
              <a href="tel:+15617837733" className="font-semibold text-white underline underline-offset-4">(561) 783-7733</a>. DO Homes Group, Premier Brokers International.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 text-slate-900 shadow-card sm:p-8">
            <ClubInquiry
              community={name}
              defaultType="private-showing"
              types={inquiryTypes}
              labels={{ 'private-showing': 'Request a showing' }}
            />
          </div>
        </div>
      </section>

      <section className={section} aria-labelledby="authors-heading">
        <div className={wrap}>
          <p className={eyebrow}>Who is behind this guide</p>
          <h2 id="authors-heading" className={h2}>Local guidance from DO Homes Group</h2>
          <div className="mt-5"><ReviewedBy community={name} reviewed={guide.reviewedLabel} compareLink={Boolean(guide.club)} clubNote={!district} /></div>
        </div>
      </section>

      <section id="sources" className={`scroll-mt-24 border-t border-slate-200 ${section}`} aria-labelledby="sources-heading">
        <div className={wrap}>
          <h2 id="sources-heading" className="font-serif text-2xl font-semibold text-slate-900">Sources and references</h2>
          <details className="group mt-4">
            <summary className={summaryCls}>Public records and community sources</summary>
            <ul className="mt-5 space-y-2.5 text-sm leading-6">
              {guide.sources.map((s) => (
                <li key={s.url}>
                  {isNoLinkUrl(s.url)
                    ? <span className="text-slate-700">{s.label}</span>
                    : <ExtLink href={s.url} {...ext} className={`font-medium ${textLink}`}>{s.label}</ExtLink>}
                </li>
              ))}
            </ul>
          </details>
          {district && (
            <p className="mt-4 text-sm">
              <Link href="/historic-research-methodology" className={textLink}>How we research these guides: boundaries, parcel counts, flood and noise mapping, listings →</Link>
            </p>
          )}
          <p className="mt-8 text-xs leading-6 text-slate-500">{guide.disclaimer}</p>
        </div>
      </section>
    </div>
  )
}

/** "View All Listings", or, where the full search opens more than the community, what it does open. */
function viewAllLabel(scope: AbacoaScope): string {
  return scope.fullSearchCovers ? `Search ${scope.fullSearchCovers} together →` : 'View All Listings →'
}

/** The land section's full-search link names what it opens: land, not "all listings". */
function landViewAllLabel(land: NonNullable<LocalGuide['land']>): string {
  return land.scope.fullSearchCovers ? viewAllLabel(land.scope) : `See all ${land.noun} for sale →`
}

/**
 * Active vacant land (guide.land): after the first content section, never ahead of
 * the active homes, always ahead of Recently Sold. Empty, AbacoaListings shows the
 * listing-alert request.
 */
function LandSection({ guide, land }: { guide: LocalGuide; land: NonNullable<LocalGuide['land']> }) {
  const fullSearch = scopeFullSearchUrl(land.scope)
  return (
    <section id="land" className={`scroll-mt-24 ${section}`} aria-labelledby="land-heading">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className={eyebrow}>Live MLS feed · Active</p>
            <h2 id="land-heading" className={h2}>{guide.name} Land and Homesites for Sale</h2>
          </div>
          <ExtLink href={fullSearch} {...ext} data-track="view-all-land" className={`text-sm ${textLink}`}>{landViewAllLabel(land)}</ExtLink>
        </div>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">{land.intro}</p>
        <div className="mt-6">
          <AbacoaListings slug={land.scope.slug} scope={land.scope} areaNote={guide.listings.areaNote} noun={land.noun}>
            {!land.scope.paged && <div className="YLOPO_resultsWidget overflow-hidden rounded-2xl" data-search={JSON.stringify(scopeSearch(land.scope))} />}
          </AbacoaListings>
        </div>
      </div>
    </section>
  )
}

/** Quick facts and the in-page links. */
function Overview({ guide, jump, jumpId }: { guide: LocalGuide; jump: [string, string][]; jumpId: string }) {
  return (
    <>
      <dl className="mt-8 grid gap-4 border-t border-slate-200 pt-6 sm:grid-cols-2 lg:grid-cols-4">
        {guide.quickFacts.map((f) => (
          <div key={f.label}>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-600">{f.label}</dt>
            <dd className="mt-1 text-sm leading-6 text-slate-800">{f.value}</dd>
          </div>
        ))}
      </dl>
      <nav id={jumpId} aria-label="On this page" className="mt-6 border-t border-slate-200 pt-5">
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-700">
          {jump.map(([href, label]) => (
            <li key={href}><a href={href} className="underline-offset-4 hover:text-slate-900 hover:underline">{label}</a></li>
          ))}
        </ul>
      </nav>
    </>
  )
}

// Below the page on purpose: scripts/listing-placement.test.mjs counts <section tags in source order.
function Section({ s, guide, shaded }: { s: GuideSection; guide: LocalGuide; shaded: boolean }) {
  const hid = `${s.id}-heading`
  const links = (s.links ?? []).filter((l) => !isNoLinkUrl(l.href))
  return (
    <section id={s.id} className={`scroll-mt-24 ${shaded ? 'bg-slate-50' : ''} ${section}`} aria-labelledby={hid}>
      <div className={wrap}>
        <p className={eyebrow}>{s.eyebrow}</p>
        <h2 id={hid} className={h2}>{s.title}</h2>
        {s.paragraphs?.map((p) => <p key={p} className={lead}>{p}</p>)}
        {s.map && guide.map && <div className="mt-8"><LocalGuideMap data={guide.map} /></div>}
        {s.table && (
          <div className="mt-8">
            <ScrollTable label={s.table.label}>
              <table className="w-full min-w-[640px] divide-y divide-slate-200 text-left">
                <thead className="bg-slate-50">
                  <tr>{s.table.head.map((h) => <th key={h} scope="col" className={th}>{h}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {s.table.rows.map((r) => (
                    <tr key={r[0]}>
                      <th scope="row" className={`${td} font-semibold text-slate-900`}>{r[0]}</th>
                      {r.slice(1).map((c, i) => <td key={i} className={td}>{c}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </ScrollTable>
            {s.table.note && <p className="mt-3 max-w-3xl text-xs leading-6 text-slate-500">{s.table.note}</p>}
          </div>
        )}
        {s.points && (
          <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {s.points.map((p) => (
              <li key={p.title} className={card}>
                <h3 className="font-serif text-lg font-semibold text-slate-900">{p.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{p.text}</p>
              </li>
            ))}
          </ul>
        )}
        {s.panels && (
          <div className="mt-8 space-y-3">
            {s.panels.map((p) => (
              <details key={p.title} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
                <summary className="cursor-pointer list-none font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">{p.title}</summary>
                {p.paragraphs?.map((t) => <p key={t} className="mt-3 max-w-3xl text-sm leading-7 text-slate-700">{t}</p>)}
                {p.points && (
                  <ul className="mt-4 space-y-3">
                    {p.points.map((pt) => (
                      <li key={pt.title} className="text-sm leading-7 text-slate-700">
                        <span className="font-semibold text-slate-900">{pt.title}.</span> {pt.text}
                      </li>
                    ))}
                  </ul>
                )}
              </details>
            ))}
          </div>
        )}
        {s.photos && (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {s.photos.map((p) => <Figure key={p.src} p={p} />)}
          </div>
        )}
        {s.directory && <div className="mt-8"><GuideDirectory directory={s.directory} /></div>}
        {s.membershipCta && <div className="mt-8"><ClubMembershipCta community={guide.name} slug={guide.slug} secondary="membership-check" /></div>}
        {s.inquiry && <div className="mt-8"><InquiryLink type={s.inquiry.type} className={btnPrimary}>{s.inquiry.label}</InquiryLink></div>}
        {links.length > 0 && (
          <ul className="mt-6 flex flex-col gap-2 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <A href={l.href} className={textLink}>{l.label} →</A>
                {l.note && <span className="text-slate-600"> {l.note}</span>}
              </li>
            ))}
          </ul>
        )}
        {s.note && <p className="mt-5 max-w-3xl text-xs leading-6 text-slate-500">{s.note}</p>}
      </div>
    </section>
  )
}
