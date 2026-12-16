import Link from 'next/link'
import ReviewedBy from '@/components/clubCommunity/ReviewedBy'
import ScrollTable from '@/components/clubCommunity/ScrollTable'
import SourceRegister from '@/components/clubCommunity/SourceRegister'
import { btnGhostDark, btnPrimary, card, eyebrow, h2, section, summaryCls, td, textLink, th, wrap } from '@/components/clubCommunity/ui'
import EstatesShortlistInquiry from '@/components/estates/EstatesShortlistInquiry'
import { comparedSlugs, comparisonPath, comparisonTable, type Comparison } from '@/lib/estates/comparisons'
import { ESTATES } from '@/lib/estates/facts'
import { HUB_ASK_ID, HUB_LEAD_NAME, HUB_PATH } from '@/lib/estates/hub'
import { SOURCES, type SourceId } from '@/lib/estates/sources'
import type { Cell } from '@/lib/estates/table'
import { SITE_URL } from '@/lib/site'

// One estates comparison page: a head-to-head or a theme. The narrative and the
// side-by-side table both come from src/lib/estates/comparisons.ts, which reads
// the fact table; the table's cells are cell() output, as on the hub. Server
// component: facts.ts never reaches the browser, only the form's name list does.

/** Sources re-read (web, city and utility records). */
const REVIEWED = { text: 'December 16, 2026', iso: '2026-12-16' }
/** County parcel layer, last edited (facts.ts PARCELS). */
const RECORDS = 'December 14, 2026'

function CellBody({ slug, name, label, cell }: { slug: string; name: string; label: string; cell: Cell }) {
  if (cell.askUs) {
    return (
      <a href={`#${HUB_ASK_ID}`} data-estate={slug} className={textLink} aria-label={`Ask us about ${name}: ${label.toLowerCase()}`}>
        Ask us
      </a>
    )
  }
  if (cell.links?.length) {
    return (
      <ul className="space-y-1">
        {cell.links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className={textLink}>{l.label}</Link>
          </li>
        ))}
      </ul>
    )
  }
  return <>{cell.text}</>
}

/** Each source once, with what it was used for: table rows and, where cited, the text. */
function sourceGroups(c: Comparison, rows: ReturnType<typeof comparisonTable>['rows']) {
  const used = new Map<SourceId, string[]>()
  const add = (id: SourceId, what: string) => {
    if (!Object.prototype.hasOwnProperty.call(SOURCES, id)) return
    const list = used.get(id) ?? []
    if (!list.includes(what)) list.push(what)
    used.set(id, list)
  }
  for (const r of rows) for (const x of r.cells) for (const id of [x.source, ...(x.also ?? [])]) if (id) add(id, r.label)
  for (const id of c.sources) add(id, 'the comparison text')
  return [{ group: c.title, items: [...used].map(([id, what]) => ({ ...SOURCES[id], used: `Used for: ${what.join(', ')}` })) }]
}

export default function ComparisonPage({ c }: { c: Comparison }) {
  const table = comparisonTable(c)
  const path = comparisonPath(c.slug)
  const page = `${SITE_URL}${path}`
  const names = table.communities.map((x) => x.name)
  const ld = (o: unknown) => ({ __html: JSON.stringify(o).replace(/</g, '\\u003c') })
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      ['Home', `${SITE_URL}/`],
      ['Communities', `${SITE_URL}/communities`],
      ['Palm Beach County Estates & Acreage', `${SITE_URL}${HUB_PATH}`],
      [c.title, page],
    ].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
  }
  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': page,
    url: page,
    name: c.h1,
    description: c.meta.description,
    dateModified: REVIEWED.iso,
    about: table.communities.map((x) => ({ '@type': 'Place', name: x.name, url: `${SITE_URL}${x.href}` })),
    publisher: { '@type': 'RealEstateAgent', name: 'DO Homes Group', url: SITE_URL },
  }

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(breadcrumbSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(pageSchema)} />

      {/* Hero: type on navy, so neither community's photograph stands for both. */}
      <section className="bg-gradient-to-br from-navy-950 via-navy-950 to-navy-800">
        <div className={`${wrap} w-full px-6 pb-12 pt-12 sm:px-8 sm:pt-16`}>
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-white/85">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/communities" className="hover:text-white">Communities</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href={HUB_PATH} className="hover:text-white">Estates &amp; Acreage</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">{c.title}</li>
            </ol>
          </nav>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-report-gold-light">
            {c.theme ? 'Estates & acreage, by theme' : 'Estates & acreage, head to head'}
          </p>
          <h1 className="mt-3 max-w-4xl font-serif text-4xl font-semibold leading-[1.1] text-white sm:text-5xl">{c.h1}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/90">{c.intro}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <a href="#side-by-side" className={btnPrimary}>See the side-by-side</a>
            <a href={`#${HUB_ASK_ID}`} className={btnGhostDark}>Ask about {names.length === 2 ? 'these two' : 'these communities'}</a>
          </div>
        </div>
      </section>

      {/* Takeaways */}
      <section className={section} aria-labelledby="cmp-takeaways">
        <div className={wrap}>
          <p className={eyebrow}>The short version</p>
          <h2 id="cmp-takeaways" className={h2}>What sets them apart</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {c.takeaways.map((t) => (
              <li key={t.title} className={card}>
                <h3 className="font-serif text-xl font-semibold text-slate-900">{t.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{t.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Which community might suit you better: one card per compared community (opt-in, c.suits). */}
      {c.suits && c.suits.length > 0 && (
        <section className={section} aria-labelledby="cmp-suits">
          <div className={wrap}>
            <p className={eyebrow}>Your shortlist</p>
            <h2 id="cmp-suits" className={h2}>Which community might suit you better?</h2>
            <ul className={`mt-8 grid gap-5 ${c.suits.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
              {c.suits.map((x) => {
                const place = table.communities.find((t) => t.slug === x.slug)
                return (
                  <li key={x.slug} className={card}>
                    <h3 className="font-serif text-xl font-semibold text-slate-900">
                      {place ? <Link href={place.href} className={textLink}>{place.name}</Link> : x.slug}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{x.text}</p>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>
      )}

      {/* Side by side */}
      <section id="side-by-side" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="cmp-table">
        <div className={wrap}>
          <p className={eyebrow}>Side by side</p>
          <h2 id="cmp-table" className={h2}>{names.length === 2 ? `${names[0]} and ${names[1]}, side by side` : 'The communities, side by side'}</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            The quick facts, lined up. Scroll sideways on a phone.
            Where you see “Ask us”, that is a question worth asking about the community or the home you like; tap it
            and it takes you to the form below.
          </p>
          <ScrollTable label={`${c.title}: side-by-side records`} className="mt-6">
            <table className="w-full min-w-[36rem] border-collapse">
              <thead className="border-b border-slate-200 bg-white">
                <tr>
                  <th scope="col" className={`${th} sticky left-0 z-10 w-32 bg-white sm:w-44`}><span className="sr-only">Record</span></th>
                  {table.communities.map((x) => (
                    <th key={x.slug} scope="col" className={th}>
                      <Link href={x.href} className={`${textLink} normal-case tracking-normal`}>{x.name}</Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {table.rows.map((r) => (
                  <tr key={r.label}>
                    <th scope="row" className={`${td} sticky left-0 z-10 w-32 bg-slate-50 text-left font-semibold text-slate-900 sm:w-44`}>{r.label}</th>
                    {r.cells.map((x, i) => (
                      <td key={table.communities[i].slug} className={`${td} min-w-[10rem]`}>
                        <CellBody slug={table.communities[i].slug} name={table.communities[i].name} label={r.label} cell={x} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
          <details className="group mt-4">
            <summary className={summaryCls}>How to read this table</summary>
            <p className="mt-3 max-w-3xl text-xs leading-6 text-slate-500">
              Lot sizes, homes and vacant lots: Palm Beach County Property Appraiser parcel records ({RECORDS}). Horses:
              the City of Palm Beach Gardens use table for each zoning district, not a promise about any one lot. Drive
              times are free-flow estimates with no traffic. Each source is listed at the bottom of the page.
            </p>
          </details>
        </div>
      </section>

      {/* The narrative */}
      <div className={section}>
        <div className={`${wrap} max-w-4xl`}>
          {c.sections.map((s, i) => (
            <section key={s.heading} className={i ? 'mt-12' : ''} aria-labelledby={`cmp-s${i}`}>
              <h2 id={`cmp-s${i}`} className="font-serif text-2xl font-semibold leading-tight text-slate-900 sm:text-3xl">{s.heading}</h2>
              {s.paragraphs.map((p, j) => (
                <p key={j} className="mt-4 leading-8 text-slate-700">{p}</p>
              ))}
              {s.records && (
                <details className="group mt-5">
                  <summary className={summaryCls}>The records behind this</summary>
                  {s.records.map((p, j) => (
                    <p key={j} className="mt-3 text-sm leading-7 text-slate-600">{p}</p>
                  ))}
                </details>
              )}
              {s.links && s.links.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  {s.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className={textLink}>{l.label} →</Link>
                      {l.note && <span className="block text-xs text-slate-500">{l.note}</span>}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </div>

      {/* The hub form, with the compared communities ticked. Ticked flagships become CRM tags (lib/estates/leadTags). */}
      <section id={HUB_ASK_ID} className={`scroll-mt-24 bg-navy-950 ${section}`} aria-labelledby="cmp-ask">
        <div className={`${wrap} text-white`}>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">Ask DO Homes Group</p>
          <h2 id="cmp-ask" className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl">
            Weighing {names.length === 2 ? `${names[0]} and ${names[1]}` : 'these communities'}?
          </h2>
          <p className="mt-4 max-w-2xl leading-8 text-white/90">
            Still deciding? Ask us about the gate, the association, golf, horses, wells or septic for a home you like,
            or ask us to send new listings as they come up.
          </p>
          <div className="mt-8 max-w-3xl rounded-3xl bg-white p-6 text-slate-900 shadow-card sm:p-8">
            <EstatesShortlistInquiry
              community={HUB_LEAD_NAME}
              communities={ESTATES.map((r) => ({ slug: r.slug, name: r.name }))}
              preselected={comparedSlugs(c)}
              source={`From the comparison "${c.title}".`}
            />
          </div>
          <p className="mt-8 text-sm text-white/85">Would you rather talk?</p>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <a href="tel:+15617837733" className={btnPrimary}>Call (561) 783-7733</a>
            <Link href={HUB_PATH} className={btnGhostDark}>Compare all estate communities</Link>
          </div>
        </div>
      </section>

      {/* Who wrote it */}
      <section className={section} aria-labelledby="cmp-authors">
        <div className={wrap}>
          <p className={eyebrow}>Who is behind this comparison</p>
          <h2 id="cmp-authors" className={h2}>Researched and reviewed by DO Homes Group</h2>
          <div className="mt-5">
            <ReviewedBy community={names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`} reviewed={REVIEWED.text} compareLink={false} />
          </div>
        </div>
      </section>

      {/* Sources */}
      <section id="sources" className={`scroll-mt-24 border-t border-slate-200 ${section}`} aria-labelledby="cmp-sources">
        <div className={wrap}>
          <p className={eyebrow}>Research and sources</p>
          <h2 id="cmp-sources" className={h2}>Where these facts come from</h2>
          <details className="group mt-5">
            <summary className={summaryCls}>Sources for this comparison</summary>
            <div className="mt-6">
              <SourceRegister groups={sourceGroups(c, table.rows)} reviewed={REVIEWED.text} recordsDate={RECORDS} />
            </div>
          </details>
          <p className="mt-10 text-xs leading-6 text-slate-500">
            This page is for information only and is not legal, survey, zoning, tax or financial advice. Zoning,
            association rules, utility service and club plans change, and a use the City’s table permits can still be
            limited by deed restrictions or an association’s documents.
            {c.sources.includes('triple-stick') ? ` Course details are the operator’s, as its page read on ${REVIEWED.text}.` : ''} Verify anything that matters to your decision with the City, the association and
            your own advisers before you sign. DO Homes Group is not affiliated with any club or association named here.
          </p>
        </div>
      </section>
    </div>
  )
}
