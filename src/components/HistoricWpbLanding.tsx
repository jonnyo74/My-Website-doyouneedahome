import ExtLink from '@/components/ExtLink'
import Image from 'next/image'
import Link from 'next/link'
import DeferredContactCta from '@/components/DeferredContactCta'
import ClubInquiry from '@/components/clubCommunity/ClubInquiry'
import InquiryLink from '@/components/clubCommunity/InquiryLink'
import ScrollTable from '@/components/clubCommunity/ScrollTable'
import SchoolsEducation from '@/components/SchoolsEducation'
import { btnOutline, btnPrimary, card, eyebrow, h2, lead, section, summaryCls, td, textLink, th, wrap } from '@/components/clubCommunity/ui'
import { HistoricListings, HistoricSold } from '@/components/historicWpb/HistoricListings'
import HistoricMapLazy from '@/components/historicWpb/HistoricMapLazy'
import StyleSketch from '@/components/historicWpb/StyleSketch'
import {
  ARCHITECTS, ARTICLE_LINKS, ATTRIBUTION_LEVELS, BUYING, DATE_MODIFIED, DESIGNATION, DISTRICTS, FAQS, HOMES_OF_DISTINCTION, INSURANCE, MATERIALS, META, MIZNER, NAME, PATH,
  PEOPLE, QUICK_FACTS, RENOVATION, RESIDENTIAL, SELLER_POINTS, STYLES, THEN_AND_NOW, TIMELINE, surveyFor, type Guidance,
} from '@/lib/historicWpb/content'
import { SOURCES, type Source, type SourceKey } from '@/lib/historicWpb/sources'
import { SITE_URL } from '@/lib/site'

const PAGE = `${SITE_URL}${PATH}`
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

export const HERO = {
  panel: '/images/historic-west-palm-beach/stucco-house-panel.webp',
  wide: '/images/historic-west-palm-beach/stucco-house-wide.webp',
  og: '/images/historic-west-palm-beach/stucco-house-og.jpg',
  alt: 'White stucco 1920s-style house with a shaped parapet, green trim and palm trees',
  caption: 'Illustrative photo of a 1920s-style Florida stucco house in St. Petersburg. Not a West Palm Beach home.',
  credit: 'Photo by Zach Miller / Unsplash',
}

const JUMP: [string, string][] = [
  ['#listings', 'Homes for sale'],
  ['#map', 'District map'],
  ['#districts', 'Districts'],
  ['#compare', 'Compare'],
  ['#timeline', 'Timeline'],
  ['#architects', 'Mizner & architects'],
  ['#styles', 'Styles'],
  ['#materials', 'Materials'],
  ['#people', 'People'],
  ['#homes-of-distinction', 'Homes of distinction'],
  ['#buying', 'Buying'],
  ['#designation', 'Designation'],
  ['#insurance', 'Insurance & flood'],
  ['#renovation', 'Renovation'],
  ['#sold', 'Recently sold'],
  ['#sellers', 'Selling'],
  ['#faqs', 'FAQs'],
]

const NAMES: Record<string, string> = Object.fromEntries(DISTRICTS.map((d) => [d.id, d.name]))
const MAP_DISTRICTS = DISTRICTS.map((d) => ({ id: d.id, name: d.name, kind: d.kind, nrYear: d.nr?.year, guideHref: d.guide?.href }))
const MAP_DESCRIPTION =
  'Map of the City of West Palm Beach historic districts, colored by whether each is also on the National Register, with individually designated sites. Every district is also listed in the text below the map.'

function Cite({ keys, className = '' }: { keys: SourceKey[]; className?: string }) {
  const list = [...new Set(keys)].map((k) => SOURCES[k] as Source)
  return (
    <p className={`text-xs leading-5 text-slate-500 ${className}`}>
      Sources:{' '}
      {list.map((s, i) => (
        <span key={s.url + s.short}>
          <ExtLink href={s.url} {...ext} className="underline underline-offset-2 hover:text-slate-800">{s.short}</ExtLink>
          {i < list.length - 1 ? ', ' : ''}
        </span>
      ))}
    </p>
  )
}

function GuidanceList({ items }: { items: Guidance[] }) {
  return (
    <ul className="mt-8 grid gap-5 md:grid-cols-2">
      {items.map((g) => (
        <li key={g.t} className={card}>
          <h3 className="font-semibold text-slate-900">{g.t}</h3>
          <p className="mt-2 text-sm leading-7 text-slate-700">{g.d}</p>
          {g.cite && <Cite keys={g.cite} className="mt-3" />}
        </li>
      ))}
    </ul>
  )
}

function SectionHead({ id, kicker, title, intro }: { id: string; kicker: string; title: string; intro?: React.ReactNode }) {
  return (
    <>
      <p className={eyebrow}>{kicker}</p>
      <h2 id={`${id}-h`} className={h2}>{title}</h2>
      {intro && <p className={lead}>{intro}</p>}
    </>
  )
}

export default function HistoricWpbLanding() {
  const ld = (o: unknown) => ({ __html: JSON.stringify(o).replace(/</g, '\\u003c') })
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      ['Home', `${SITE_URL}/`],
      ['Communities', `${SITE_URL}/communities`],
      ['West Palm Beach', `${SITE_URL}/communities/west-palm-beach`],
      [NAME, PAGE],
    ].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
  }
  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': PAGE,
    url: PAGE,
    name: META.title,
    description: META.description,
    dateModified: DATE_MODIFIED,
    primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE_URL}${HERO.og}`, caption: HERO.caption },
    about: {
      '@type': 'Place',
      name: 'Historic districts of West Palm Beach, Florida',
      containedInPlace: { '@type': 'City', name: 'West Palm Beach', url: `${SITE_URL}/communities/west-palm-beach` },
    },
    mentions: RESIDENTIAL.map((d) => ({ '@type': 'Place', name: `${d.name} Historic District, West Palm Beach` })),
    author: [
      { '@type': 'Person', name: 'John Oliver', jobTitle: 'REALTOR®', url: `${SITE_URL}/team` },
      { '@type': 'Person', name: 'Christine Dekant', jobTitle: 'REALTOR®', url: `${SITE_URL}/team` },
    ],
    publisher: { '@type': 'RealEstateAgent', name: 'DO Homes Group', url: SITE_URL },
  }
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }

  const groupedSources = Object.values(SOURCES as Record<string, Source>).reduce<Record<string, Source[]>>((acc, s) => {
    ;(acc[s.group] ??= []).push(s)
    return acc
  }, {})

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(breadcrumbSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(pageSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(faqSchema)} />

      <DeferredContactCta untilPast="hwpb-jump-links" />

      {/* 1-3. Hero, H1 and introduction, quick facts and compact navigation. */}
      <section id="hwpb-hero" className="border-b border-slate-200 bg-[#f7f3ea]">
        <div className={`${wrap} px-6 pb-10 pt-8 sm:px-8 sm:pt-12`}>
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <li><Link href="/" className="hover:text-slate-900">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/communities" className="hover:text-slate-900">Communities</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/communities/west-palm-beach" className="hover:text-slate-900">West Palm Beach</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-slate-900">{NAME}</li>
            </ol>
          </nav>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center">
            <div>
              <p className={eyebrow}>West Palm Beach, Florida · 19 City historic districts</p>
              <h1 className="mt-3 max-w-4xl font-serif text-4xl font-semibold leading-[1.08] text-slate-900 sm:text-5xl xl:text-6xl">
                Historic West Palm Beach Homes for Sale &amp; Neighborhood Guide
              </h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">
                West Palm Beach kept whole neighborhoods from the 1910s to the 1940s: Mission and Mediterranean Revival streets in El Cid and
                Flamingo Park, alley blocks in Old Northwood, bungalows in Grandview Heights, shotgun rows in the Historic Northwest. This guide shows the homes for sale
                inside the City’s historic districts, explains what designation means for an owner, and tells each neighborhood’s documented history, with sources.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <a href="#listings" className={btnPrimary}>View Homes for Sale</a>
                <InquiryLink type="neighborhood-match" className={btnOutline}>Help me choose a district</InquiryLink>
                <InquiryLink type="home-valuation" className={btnOutline}>What is my historic home worth?</InquiryLink>
              </div>
            </div>
            <figure className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
              <div className="relative aspect-[16/10] lg:aspect-[4/5]">
                <Image src={HERO.panel} alt={HERO.alt} fill priority fetchPriority="high" sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-[50%_60%]" />
              </div>
              <figcaption className="px-4 py-2 text-xs leading-5 text-slate-600">{HERO.caption} {HERO.credit}.</figcaption>
            </figure>
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {QUICK_FACTS.map((f) => (
              <div key={f.label} className="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-600">{f.label}</dt>
                <dd className="mt-1 text-xs leading-5 text-slate-800 sm:text-sm sm:leading-6">{f.value}</dd>
              </div>
            ))}
          </dl>
          <nav id="hwpb-jump-links" aria-label="On this page" className="mt-8 border-t border-slate-300/70 pt-5">
            <ul className="-mx-6 flex gap-x-5 overflow-x-auto whitespace-nowrap px-6 pb-2 text-sm text-slate-700 sm:mx-0 sm:flex-wrap sm:gap-y-2 sm:overflow-visible sm:whitespace-normal sm:px-0 sm:pb-0">
              {JUMP.map(([href, label]) => (
                <li key={href}><ExtLink href={href} className="underline-offset-4 hover:text-slate-900 hover:underline">{label}</ExtLink></li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* 4. Active listings: directly after the introduction (community page placement standard). */}
      <section id="listings" className={`scroll-mt-24 ${section}`} aria-labelledby="listings-h">
        <div className={wrap}>
          <SectionHead
            id="listings"
            kicker="Live MLS feed"
            title="Homes for sale in West Palm Beach’s historic districts"
            intro="Single-family homes listed for sale whose location falls inside a City historic district boundary. Pick a district, a price range or a feature."
          />
          <div className="mt-8">
            <HistoricListings
              names={NAMES}
              empty={
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <InquiryLink type="listing-alerts" className={btnPrimary}>Send me new historic listings</InquiryLink>
                  <InquiryLink type="private-consultation" className={btnOutline}>Talk through the districts with us</InquiryLink>
                </div>
              }
            />
          </div>
          <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-6 text-slate-700">Want to hear about the next historic listing? We will send matching homes as they come on the market.</p>
            <InquiryLink type="listing-alerts" className={btnPrimary}>Get new listing alerts</InquiryLink>
          </div>
        </div>
      </section>

      {/* 5. Interactive district map. */}
      <section id="map" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="map-h">
        <div className={wrap}>
          <SectionHead
            id="map"
            kicker="District map"
            title="Where the historic districts are"
            intro="The colored areas are the City of West Palm Beach’s own district boundaries. Tap a district for its status. National Register boundaries come from each nomination and can differ slightly from the City lines; neighborhood association areas and subdivision plats are not drawn here and often do not match the district lines."
          />
          <div className="mt-8">
            <HistoricMapLazy districts={MAP_DISTRICTS} description={MAP_DESCRIPTION} />
          </div>
          <p className="mt-5 text-sm leading-7 text-slate-600">
            To check one address, use the City’s{' '}
            <ExtLink href="https://www.wpb.org/Departments/Development-Services/Planning-Division/Historic-Preservation" {...ext} className={textLink}>historic preservation page and district map</ExtLink>{' '}
            or call its preservation staff. Boundaries read from the City GIS on December 12, 2026.
          </p>
        </div>
      </section>

      {/* 6. Neighborhood cards. */}
      <section id="districts" className={`scroll-mt-24 ${section}`} aria-labelledby="districts-h">
        <div className={wrap}>
          <SectionHead
            id="districts"
            kicker="The neighborhoods"
            title="West Palm Beach’s residential historic districts"
            intro="Fifteen of the City’s nineteen districts are residential. Each has its own plats, builders and character, and its own guide. The other four districts (Clematis Street, Northwood Road, St. Ann’s and Dreyfoos School of the Arts) are commercial or institutional, so there are no homes to list. Summaries come from National Register nominations where a district has one, and from City and county records."
          />
          <ul className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {RESIDENTIAL.map((d) => {
              const s = surveyFor(d)
              return (
                <li key={d.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-report-gold-text">{d.nr ? `National Register ${d.nr.year}` : 'City district'}</p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-slate-900">{d.name}</h3>
                  <p className="mt-1 text-sm text-slate-600">{d.where}</p>
                  <p className="mt-4 text-sm leading-7 text-slate-700">{d.story}</p>
                  <p className="mt-3 text-sm leading-7 text-slate-700">{d.character}</p>
                  {s && (
                    <p className="mt-3 text-xs leading-5 text-slate-500">
                      City survey: {s.buildings.toLocaleString('en-US')} buildings, {s.contributing.toLocaleString('en-US')} contributing.
                    </p>
                  )}
                  <Cite keys={d.cite} className="mt-2" />
                  <div className="mt-auto pt-5">
                    {d.guide ? (
                      <Link href={d.guide.href} className={textLink}>Read the {d.guide.label} →</Link>
                    ) : (
                      <p className="text-sm font-semibold text-slate-500">Full guide coming</p>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
          <p className="mt-8 max-w-3xl text-sm leading-7 text-slate-600">
            The City also lists four non-residential districts: Clematis Street and Northwood Road (commercial), and the St. Ann’s and Dreyfoos School of the Arts campuses.
            SoSo, the South End name, is not a historic district.
          </p>
        </div>
      </section>

      {/* 7. Comparison table. */}
      <section id="compare" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="compare-h">
        <div className={wrap}>
          <SectionHead
            id="compare"
            kicker="Compare"
            title="The districts side by side"
            intro="Building counts and styles come from the City’s historic structures survey; periods of significance and listing years come from the National Register nominations. No prices or rankings: those change, and the live listings above are the current picture."
          />
          <div className="mt-8">
            <ScrollTable label="Comparison of West Palm Beach residential historic districts">
              <table className="w-full min-w-[960px] divide-y divide-slate-200 text-left">
                <thead className="bg-slate-50">
                  <tr>
                    <th className={th}>District</th>
                    <th className={th}>Main building period</th>
                    <th className={th}>City survey buildings</th>
                    <th className={th}>Contributing</th>
                    <th className={th}>Styles the City records most</th>
                    <th className={th}>National Register</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {RESIDENTIAL.map((d) => {
                    const s = surveyFor(d)
                    return (
                      <tr key={d.id}>
                        <th scope="row" className={`${td} font-semibold text-slate-900`}>{d.guide ? <Link href={d.guide.href} className={textLink}>{d.name}</Link> : d.name}</th>
                        <td className={td}>{d.era ?? 'See the City survey'}</td>
                        <td className={td}>{s ? s.buildings.toLocaleString('en-US') : '—'}</td>
                        <td className={td}>{s ? `${s.contributing.toLocaleString('en-US')} (${Math.round((s.contributing / s.buildings) * 100)}%)` : '—'}</td>
                        <td className={td}>{s ? s.styles.join(', ') : '—'}</td>
                        <td className={td}>{d.nr ? `Listed ${d.nr.year}` : 'No'}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </ScrollTable>
          </div>
          <p className="mt-4 text-xs leading-6 text-slate-500">
            City survey counts include every surveyed building with its center inside the district, which can include garages and garage apartments. Read from the City’s
            Historic_Structures GIS layer on December 12, 2026. Style labels are the City’s.
          </p>
        </div>
      </section>

      {/* 8. Timeline. */}
      <section id="timeline" className={`scroll-mt-24 ${section}`} aria-labelledby="timeline-h">
        <div className={wrap}>
          <SectionHead id="timeline" kicker="Timeline" title="How historic West Palm Beach was built" intro="From homestead pineapple fields to protected districts, and what each era left in the houses you can buy today." />
          <ol className="mt-10 border-l-2 border-report-gold/60 pl-6 sm:pl-8">
            {TIMELINE.map((t) => (
              <li key={t.when} className="relative mb-10 last:mb-0">
                <span aria-hidden="true" className="absolute -left-[33px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-report-gold sm:-left-[41px]" />
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-report-gold-text">{t.when}</p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-slate-900">{t.title}</h3>
                <p className="mt-2 max-w-3xl leading-8 text-slate-700">{t.text}</p>
                {t.housing && <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600"><span className="font-semibold text-slate-800">What it left in the houses: </span>{t.housing}</p>}
                <Cite keys={t.cite} className="mt-2" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 9. Mizner and the architects. */}
      <section id="architects" className={`scroll-mt-24 bg-[#f7f3ea] ${section}`} aria-labelledby="architects-h">
        <div className={wrap}>
          <SectionHead id="architects" kicker="Mizner & the architects" title="Who designed historic West Palm Beach" />
          <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-slate-900">Addison Mizner: influence, not houses</h3>
              <p className="mt-3 leading-8 text-slate-700">{MIZNER.intro}</p>
              <ul className="mt-4 list-disc space-y-3 pl-5 leading-7 text-slate-700">
                {MIZNER.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <Cite keys={MIZNER.cite} className="mt-3" />
            </div>
            <div>
              <h3 className="font-serif text-2xl font-semibold text-slate-900">How we describe an attribution</h3>
              <ScrollTable label="Levels of architectural attribution" className="mt-4">
                <table className="w-full min-w-[520px] divide-y divide-slate-200 text-left">
                  <thead className="bg-slate-50"><tr><th className={th}>Level</th><th className={th}>What it means</th><th className={th}>Example</th></tr></thead>
                  <tbody className="divide-y divide-slate-100">
                    {ATTRIBUTION_LEVELS.map((a) => (
                      <tr key={a.level}><th scope="row" className={`${td} font-semibold text-slate-900`}>{a.level}</th><td className={td}>{a.means}</td><td className={td}>{a.example}</td></tr>
                    ))}
                  </tbody>
                </table>
              </ScrollTable>
            </div>
          </div>
          <h3 className="mt-14 font-serif text-2xl font-semibold text-slate-900">Architects with documented West Palm Beach work</h3>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">Most boom-era houses were built by contractors, often on speculation, without an architect. These are the designers a nomination or archive names for specific local buildings.</p>
          <ul className="mt-6 grid gap-5 md:grid-cols-2">
            {ARCHITECTS.map((a) => (
              <li key={a.name} className={card}>
                <h4 className="font-serif text-xl font-semibold text-slate-900">{a.name}</h4>
                <p className="text-sm text-slate-600">{a.years}</p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-slate-700">
                  {a.wpb.map((w) => <li key={w}>{w}</li>)}
                </ul>
                {a.elsewhere && <p className="mt-2 text-sm text-slate-600">{a.elsewhere}</p>}
                <Cite keys={a.cite} className="mt-3" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 10. Style guide. */}
      <section id="styles" className={`scroll-mt-24 ${section}`} aria-labelledby="styles-h">
        <div className={wrap}>
          <SectionHead
            id="styles"
            kicker="Style guide"
            title="How to recognize the house styles"
            intro="Only styles the National Register nominations document in West Palm Beach. The drawings are schematic, made for this guide; they show the shape that identifies a style, not a particular house."
          />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {STYLES.map((s) => (
              <li key={s.key} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
                <div className="rounded-xl bg-[#f7f3ea] p-3"><StyleSketch style={s.key} title={s.name} /></div>
                <h3 className="mt-4 font-serif text-xl font-semibold text-slate-900">{s.name}</h3>
                <p className="text-sm text-slate-600">{s.period}</p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-slate-600">Look for</p>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-700">{s.lookFor.map((x) => <li key={x}>{x}</li>)}</ul>
                <p className="mt-3 text-sm leading-6 text-slate-700"><span className="font-semibold text-slate-900">Where: </span>{s.where}</p>
                {s.owners && <p className="mt-2 text-sm leading-6 text-slate-700"><span className="font-semibold text-slate-900">For owners: </span>{s.owners}</p>}
                <Cite keys={s.cite} className="mt-auto pt-3" />
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-sm leading-7 text-slate-600">Tudor Revival and “Bahamian vernacular” are sometimes used in listings here, but no West Palm Beach nomination we read documents either as a district style.</p>
        </div>
      </section>

      {/* 11. Materials glossary. */}
      <section id="materials" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="materials-h">
        <div className={wrap}>
          <SectionHead id="materials" kicker="Materials" title="Historic materials and what to check" intro="No historic material is immune to water, rot or termites. Here is what each one is, and what to ask before you buy." />
          <dl className="mt-8 grid gap-5 md:grid-cols-2">
            {MATERIALS.map((m) => (
              <div key={m.name} className={card}>
                <dt className="font-serif text-xl font-semibold text-slate-900">{m.name}</dt>
                <dd className="mt-2 text-sm leading-7 text-slate-700">{m.what}</dd>
                <dd className="mt-2 text-sm leading-7 text-slate-700"><span className="font-semibold text-slate-900">Check: </span>{m.check}</dd>
                <dd><Cite keys={m.cite} className="mt-3" /></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 12. Notable residents. */}
      <section id="people" className={`scroll-mt-24 ${section}`} aria-labelledby="people-h">
        <div className={wrap}>
          <SectionHead
            id="people"
            kicker="People"
            title="Notable residents, builders, visitors and performers"
            intro="Historic figures only, each labeled by the connection a source documents: someone who lived here is a resident; someone who came to town is a visitor. We do not name current owners."
          />
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {PEOPLE.map((p) => (
              <li key={p.name} className={card}>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-report-gold-text">{p.role} · {p.district}</p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-slate-900">{p.name}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">{p.text}</p>
                <Cite keys={p.cite} className="mt-3" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 13. Historic homes of distinction. */}
      <section id="homes-of-distinction" className={`scroll-mt-24 bg-[#f7f3ea] ${section}`} aria-labelledby="homes-of-distinction-h">
        <div className={wrap}>
          <SectionHead
            id="homes-of-distinction"
            kicker="Homes of distinction"
            title="Documented historic houses"
            intro="Houses a National Register nomination describes by name. For homes that are private today we give the street, not the house number. These are listed for their history; we do not say whether any is for sale."
          />
          <ScrollTable label="Documented historic houses in West Palm Beach" className="mt-8">
            <table className="w-full min-w-[960px] divide-y divide-slate-200 text-left">
              <thead className="bg-slate-50">
                <tr><th className={th}>House</th><th className={th}>District and location</th><th className={th}>Year</th><th className={th}>Style</th><th className={th}>Designer or builder</th><th className={th}>Why it matters</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {HOMES_OF_DISTINCTION.map((h) => (
                  <tr key={h.name}>
                    <th scope="row" className={`${td} font-semibold text-slate-900`}>{h.name}</th>
                    <td className={td}>{h.district}: {h.location}</td>
                    <td className={td}>{h.year}</td>
                    <td className={td}>{h.style}</td>
                    <td className={td}>{h.designer}</td>
                    <td className={td}>{h.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
          <Cite keys={HOMES_OF_DISTINCTION.flatMap((h) => h.cite)} className="mt-3" />
        </div>
      </section>

      {/* 14. Then & Now: shown only once cleared archival and contemporary photo pairs exist. */}
      {THEN_AND_NOW.length > 0 && (
        <section id="then-and-now" className={`scroll-mt-24 ${section}`} aria-labelledby="then-and-now-h">
          <div className={wrap}>
            <SectionHead id="then-and-now" kicker="Then & now" title="The same places, then and now" />
            <ul className="mt-8 grid gap-8">
              {THEN_AND_NOW.map((p) => (
                <li key={p.title} className="grid gap-4 md:grid-cols-2">
                  {[p.then, p.now].map((img, i) => (
                    <figure key={img.src} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
                      <Image src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[4/3] w-full object-cover" />
                      <figcaption className="px-4 py-2 text-xs leading-5 text-slate-600">{i === 0 ? 'Then: ' : 'Now: '}{img.caption} {img.credit}</figcaption>
                    </figure>
                  ))}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 15. Buying considerations. */}
      <section id="buying" className={`scroll-mt-24 ${section}`} aria-labelledby="buying-h">
        <div className={wrap}>
          <SectionHead id="buying" kicker="Buying" title="What to check before you buy a historic home" />
          <GuidanceList items={BUYING} />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <InquiryLink type="private-showing" className={btnPrimary}>Request a showing</InquiryLink>
            <InquiryLink type="neighborhood-match" className={btnOutline}>Help me choose a district</InquiryLink>
          </div>
        </div>
      </section>

      {/* 16. Preservation and designation. */}
      <section id="designation" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="designation-h">
        <div className={wrap}>
          <SectionHead id="designation" kicker="Designation" title="What historic designation means for an owner" intro="The City’s rules, in plain terms. They are summarized from the City’s own pages; confirm the details for a specific house with the City before you plan work." />
          <GuidanceList items={DESIGNATION} />
        </div>
      </section>

      {/* 17. Insurance, flood and inspection. */}
      <section id="insurance" className={`scroll-mt-24 ${section}`} aria-labelledby="insurance-h">
        <div className={wrap}>
          <SectionHead id="insurance" kicker="Insurance, flood & inspection" title="Insuring and inspecting an older home" />
          <GuidanceList items={INSURANCE} />
        </div>
      </section>

      {/* 18. Renovation and permits. */}
      <section id="renovation" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="renovation-h">
        <div className={wrap}>
          <SectionHead id="renovation" kicker="Renovation & permits" title="Renovating inside a historic district" />
          <GuidanceList items={RENOVATION} />
        </div>
      </section>

      {/* 19. Lifestyle and location. */}
      <section id="location" className={`scroll-mt-24 ${section}`} aria-labelledby="location-h">
        <div className={wrap}>
          <SectionHead id="location" kicker="Location" title="Three clusters, three ways of living" />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div className={card}>
              <h3 className="font-serif text-xl font-semibold text-slate-900">North: the Northwood districts</h3>
              <p className="mt-2 text-sm leading-7 text-slate-700">Old Northwood, Northboro Park, Northwood Hills, West Northwood and Northwood Harbor sit north of downtown, next to the shops and restaurants of Northwood Village.</p>
              <Link href="/blog/northwood-village-west-palm-beach-neighborhood-guide" className={`mt-3 inline-block text-sm ${textLink}`}>Northwood Village guide →</Link>
            </div>
            <div className={card}>
              <h3 className="font-serif text-xl font-semibold text-slate-900">Near downtown: Northwest and Grandview</h3>
              <p className="mt-2 text-sm leading-7 text-slate-700">The Historic Northwest lies northwest of downtown around the restored Sunset Lounge; Grandview Heights sits just south of downtown by Howard Park and the Armory Art Center.</p>
              <Link href="/communities/west-palm-beach" className={`mt-3 inline-block text-sm ${textLink}`}>West Palm Beach guide →</Link>
            </div>
            <div className={card}>
              <h3 className="font-serif text-xl font-semibold text-slate-900">South End: El Cid to Belair</h3>
              <p className="mt-2 text-sm leading-7 text-slate-700">Flamingo Park, Mango Promenade, El Cid, Prospect Park/Southland Park, Central Park, Belair and Vedado-Hillcrest run south toward Southern Boulevard, with El Cid and Belair on the lagoon.</p>
              <Link href="/blog/best-neighborhoods-in-west-palm-beach-florida" className={`mt-3 inline-block text-sm ${textLink}`}>Compare West Palm Beach neighborhoods →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 20. Recently sold. */}
      <section id="sold" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="sold-h">
        <div className={wrap}>
          <SectionHead id="sold" kicker="Recently sold" title="Recent sales in the historic districts" intro="Closed single-family sales inside the City district boundaries, newest first." />
          <div className="mt-8"><HistoricSold names={NAMES} /></div>
          <div className="mt-6"><InquiryLink type="street-sales" className={btnOutline}>What have homes on my street sold for?</InquiryLink></div>
        </div>
      </section>

      {/* 21. Seller guidance. */}
      <section id="sellers" className={`scroll-mt-24 ${section}`} aria-labelledby="sellers-h">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]`}>
          <div>
            <SectionHead id="sellers" kicker="Selling" title="Selling a historic West Palm Beach home" />
            <ul className="mt-6 space-y-4">
              {SELLER_POINTS.map((b) => (
                <li key={b.t}><p className="font-semibold text-slate-900">{b.t}</p><p className="mt-1 text-sm leading-7 text-slate-700">{b.d}</p></li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-navy-950 p-8 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">How we price it</p>
            <h3 className="mt-2 font-serif text-3xl font-semibold leading-tight">What is your historic home worth?</h3>
            <p className="mt-4 leading-8 text-white/90">
              We price a historic house against sales in its own district and era, and present its documented history with the sources behind it.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <InquiryLink type="home-valuation" className={btnPrimary}>Request your valuation</InquiryLink>
              <Link href="/sell" className="inline-flex items-center justify-center rounded-full border border-white/50 px-7 py-3.5 text-center text-sm font-semibold text-white transition hover:border-white hover:bg-white/10">How we sell homes</Link>
            </div>
          </div>
        </div>
      </section>

      <SchoolsEducation slug="historic-west-palm-beach" parentCitySlug="west-palm-beach" />

      {/* 22. FAQs. */}
      <section id="faqs" className={`scroll-mt-24 border-t border-slate-200 bg-slate-50 ${section}`} aria-labelledby="faqs-h">
        <div className={wrap}>
          <SectionHead id="faqs" kicker="FAQs" title="Questions about historic West Palm Beach homes" />
          <div className="mt-8 space-y-3">
            {FAQS.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
                <summary className="cursor-pointer list-none font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">{f.q}</summary>
                <p className="mt-3 leading-8 text-slate-700">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 23. Related reading. */}
      <section id="reading" className={`scroll-mt-24 ${section}`} aria-labelledby="reading-h">
        <div className={wrap}>
          <SectionHead id="reading" kicker="Keep reading" title="More on West Palm Beach" />
          <ul className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {ARTICLE_LINKS.map((a) => (
              <li key={a.href} className={card}>
                <Link href={a.href} className={textLink}>{a.label}</Link>
                <p className="mt-1 text-sm leading-6 text-slate-600">{a.note}</p>
              </li>
            ))}
            <li className={card}>
              <ExtLink href="https://www.condowpb.com" {...ext} className={textLink}>Condos near the historic districts</ExtLink>
              <p className="mt-1 text-sm leading-6 text-slate-600">Prefer a condo or townhome? Our sister site CondoWPB.com covers West Palm Beach buildings one by one.</p>
            </li>
          </ul>
        </div>
      </section>

      {/* Inquiry form. */}
      <section id="club-inquiry" className={`scroll-mt-24 bg-navy-950 text-white ${section}`} aria-labelledby="inquiry-h">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]`}>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">Ask us</p>
            <h2 id="inquiry-h" className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl">Tell us what you are looking for</h2>
            <p className="mt-4 max-w-xl leading-8 text-white/90">Pick what you need. For a specific home, put the address or listing link in the message. Your phone number is optional.</p>
            <p className="mt-6 text-sm text-white/85">
              Would you rather talk? Call <a href="tel:+15617837733" className="font-semibold text-white underline underline-offset-4">(561) 783-7733</a>. DO Homes Group, Premier Brokers International.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 text-slate-900 shadow-card sm:p-8">
            <ClubInquiry
              community={NAME}
              defaultType="neighborhood-match"
              types={['neighborhood-match', 'private-showing', 'listing-alerts', 'street-sales', 'home-valuation', 'private-consultation']}
              labels={{ 'neighborhood-match': 'Help Me Choose a Historic District', 'listing-alerts': 'Send Me New Historic Listings' }}
            />
          </div>
        </div>
      </section>

      <section className={section} aria-labelledby="authors-h">
        <div className={wrap}>
          <p className={eyebrow}>Who is behind this guide</p>
          <h2 id="authors-h" className={h2}>Local guidance from DO Homes Group</h2>
          <p className="mt-5 max-w-3xl leading-8 text-slate-600">
            This guide is researched and kept by John Oliver and Christine Dekant of DO Homes Group, licensed Florida real estate agents with Premier Brokers International.
            We work as buyer’s and seller’s agents across Palm Beach County. We are not affiliated with the City of West Palm Beach or any neighborhood association, and
            nothing here speaks for them. Last reviewed December 2026.
          </p>
          <p className="mt-4 text-sm"><Link href="/team" className={textLink}>Meet the team →</Link></p>
        </div>
      </section>

      <section id="sources" className={`scroll-mt-24 border-t border-slate-200 ${section}`} aria-labelledby="sources-h">
        <div className={wrap}>
          <h2 id="sources-h" className="font-serif text-2xl font-semibold text-slate-900">Sources and references</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            Every fact on this page comes from a source below, read in December 2026. Where sources disagree we say so or leave the detail out. National Register
            nominations are free to read and describe many houses street by street.
          </p>
          <p className="mt-3 text-sm">
            <Link href="/historic-research-methodology" className={textLink}>How we research these pages: methodology and editorial standards →</Link>
          </p>
          <details className="group mt-4">
            <summary className={summaryCls}>All sources</summary>
            <div className="mt-5 grid gap-8 md:grid-cols-2">
              {Object.entries(groupedSources).map(([group, list]) => (
                <div key={group}>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-600">{group}</h3>
                  <ul className="mt-3 space-y-2 text-sm leading-6">
                    {list.map((s) => <li key={s.url + s.short}><ExtLink href={s.url} {...ext} className={`font-medium ${textLink}`}>{s.title}</ExtLink></li>)}
                  </ul>
                </div>
              ))}
            </div>
          </details>
          <p className="mt-10 text-xs leading-6 text-slate-500">
            This page is for information only and is not legal, tax, insurance or financial advice. Designation rules, boundaries, prices and availability change. Confirm
            anything that matters to your decision with the City of West Palm Beach and your own advisers before you sign. DO Homes Group at Premier Brokers International is
            committed to Equal Housing Opportunity.
          </p>
        </div>
      </section>
    </div>
  )
}
