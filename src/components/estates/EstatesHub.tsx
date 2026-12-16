import Link from 'next/link'
import ReviewedBy from '@/components/clubCommunity/ReviewedBy'
import SourceRegister from '@/components/clubCommunity/SourceRegister'
import { btnGhostDark, btnOutline, btnPrimary, card, eyebrow, h2, lead, section, summaryCls, textLink, wrap } from '@/components/clubCommunity/ui'
import EstatesShortlistInquiry from '@/components/estates/EstatesShortlistInquiry'
import EstatesTable from '@/components/estates/EstatesTable'
import { HUB_PATH as CLUBS_HUB_PATH } from '@/lib/countryClubs'
import { HUB_ASK_ID, HUB_LEAD_NAME, HUB_PATH, LIFESTYLES, numberWord } from '@/lib/estates/hub'
import { comparisonPath, publishedComparisons } from '@/lib/estates/comparisons'
import { COLUMNS, hubRows, hubSourceGroups, rowsIn } from '@/lib/estates/table'
import { SITE_URL } from '@/lib/site'

// The estates & acreage hub: what each lifestyle category means, the comparison
// table with its filters and live counts, then sources and the question form.
// Every fact in the table comes from src/lib/estates/facts.ts through table.ts;
// this file adds no facts of its own.

export const HUB_TITLE = 'Palm Beach County Estates & Acreage'
/** Sources re-read (web, city and utility records). */
const REVIEWED = { text: 'December 15, 2026', iso: '2026-12-15' }
/** County parcel layer, last edited (facts.ts PARCELS). */
const RECORDS = 'December 14, 2026'

const PAGE = `${SITE_URL}${HUB_PATH}`

/** How many lifestyle categories there are, in words: the heading and the filter note count them. */
const CATEGORY_COUNT = numberWord(LIFESTYLES.length)
const KINDS = `${CATEGORY_COUNT.charAt(0).toUpperCase()}${CATEGORY_COUNT.slice(1)} kinds of estate living`

const STARTS: { want: string; text: string; slugs: string[] }[] = [
  {
    want: 'I want to keep horses',
    text: 'Look at Rustic Lakes. Its zoning permits private stables under certain conditions, and individual property rules still matter.',
    slugs: ['rustic-lakes'],
  },
  {
    want: 'I want a guard gate and about an acre',
    text: 'Compare Steeplechase and Bay Hill Estates. The big difference between them is the golf course running through Bay Hill, which is being rebuilt.',
    slugs: ['steeplechase', 'bay-hill-estates'],
  },
  {
    want: 'I want a bigger acre lot and no course',
    text: 'Horseshoe Acres has larger lots than Steeplechase next door, and older first homes. Ask how its entrances work.',
    slugs: ['horseshoe-acres'],
  },
  {
    want: 'I want less yard to look after',
    text: 'The Preserve at Bay Hill Estates has lots of about half an acre and homes close in age.',
    slugs: ['preserve-at-bay-hill-estates'],
  },
  {
    want: 'I want a club to be part of it',
    text: 'The Bear’s Club in Jupiter requires membership, so weigh the club as carefully as the house.',
    slugs: ['bears-club'],
  },
  {
    want: 'I want to build',
    text: 'Bay Hill Estates, Steeplechase and Rustic Lakes have lots without a recorded home. That does not mean a lot is for sale, so check the land listings.',
    slugs: ['bay-hill-estates', 'steeplechase', 'rustic-lakes'],
  },
]

const JUMP: [string, string][] = [
  ['#lifestyles', KINDS],
  ['#start', 'Where to start'],
  ['#compare', 'Comparison table'],
  ['#more', 'More to compare'],
  [`#${HUB_ASK_ID}`, 'Ask a question'],
  ['#sources', 'Sources'],
]

export default function EstatesHub() {
  const rows = hubRows()
  // Task 10: the theme gets a card (ruling R5); the head-to-heads are listed under the cards.
  const comparisons = publishedComparisons()
  const theme = comparisons.find((c) => c.theme === 'no-mandatory-golf')
  const headToHeads = comparisons.filter((c) => c.b)
  const ld = (o: unknown) => ({ __html: JSON.stringify(o).replace(/</g, '\\u003c') })
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      ['Home', `${SITE_URL}/`],
      ['Communities', `${SITE_URL}/communities`],
      [HUB_TITLE, PAGE],
    ].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
  }
  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': PAGE,
    url: PAGE,
    name: HUB_TITLE,
    dateModified: REVIEWED.iso,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: rows.map((r, i) => ({ '@type': 'ListItem', position: i + 1, name: r.name, url: `${SITE_URL}${r.href}` })),
    },
    publisher: { '@type': 'RealEstateAgent', name: 'DO Homes Group', url: SITE_URL },
  }

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(breadcrumbSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(pageSchema)} />

      {/* Hero: type on navy, so no one community's photograph stands for all of them. */}
      <section className="bg-gradient-to-br from-navy-950 via-navy-950 to-navy-800">
        <div className={`${wrap} w-full px-6 pb-12 pt-12 sm:px-8 sm:pt-16`}>
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-white/85">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/communities" className="hover:text-white">Communities</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">Estates &amp; Acreage</li>
            </ol>
          </nav>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-report-gold-light">
            Northlake Boulevard · Palm Beach Gardens · Jupiter
          </p>
          <h1 className="mt-3 max-w-4xl font-serif text-4xl font-semibold leading-[1.08] text-white sm:text-6xl">{HUB_TITLE}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/90">
            Want more room around your home? Maybe an acre behind a guard gate, land where a private stable is
            permitted, or a golf community with space between neighbors. We put {rows.length} communities side by side
            so you can see which ones fit, and what is for sale in each right now.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <a href="#compare" className={btnPrimary}>Compare the communities</a>
            <a href={`#${HUB_ASK_ID}`} className={btnGhostDark}>Ask about a community</a>
          </div>
          <nav aria-label="On this page" className="mt-10 border-t border-white/15 pt-5">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
              {JUMP.map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="underline-offset-4 hover:text-white hover:underline">{label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* The lifestyle categories */}
      <section id="lifestyles" className={`scroll-mt-24 ${section}`} aria-labelledby="ea-lifestyles">
        <div className={wrap}>
          <p className={eyebrow}>Start here</p>
          <h2 id="ea-lifestyles" className={h2}>{KINDS}</h2>
          <p className={lead}>
            Start with how you want to live. Many communities fit more than one of these, and the table below filters
            on the same {CATEGORY_COUNT}.
          </p>
          <details className="group mt-4">
            <summary className={summaryCls}>How a community gets into a category</summary>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
              A community is placed in a category only when a record supports it: a gate in a public record, the City’s
              zoning table for stables, a golf course inside the community, county lot sizes and years built.
            </p>
          </details>
          <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {LIFESTYLES.map((l) => {
              const members = rowsIn(rows, l.key)
              return (
                <li key={l.key} className={`flex flex-col ${card}`}>
                  <h3 className="font-serif text-xl font-semibold text-slate-900">{l.label}</h3>
                  <p className="mt-2 flex-1 text-sm leading-7 text-slate-600">{l.blurb}</p>
                  {members.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {members.map((m) => (
                        <li key={m.slug}>
                          <Link
                            href={m.href}
                            className="inline-block rounded-full border border-slate-300 px-3.5 py-1.5 text-sm font-semibold text-slate-900 transition hover:border-slate-900"
                          >
                            {m.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* Buyer-first shortcuts: each restates what the table and comparisons already hold. */}
      <section id="start" className={`scroll-mt-24 ${section}`} aria-labelledby="ea-start">
        <div className={wrap}>
          <p className={eyebrow}>A shortcut</p>
          <h2 id="ea-start" className={h2}>Where we would start looking</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {STARTS.map((s) => (
              <li key={s.want} className={`flex flex-col ${card}`}>
                <h3 className="font-serif text-xl font-semibold text-slate-900">{s.want}</h3>
                <p className="mt-2 flex-1 text-sm leading-7 text-slate-600">{s.text}</p>
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  {rows.filter((r) => s.slugs.includes(r.slug)).map((r) => (
                    <li key={r.slug}>
                      <Link href={r.href} className={textLink}>{r.name} →</Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-sm leading-7 text-slate-600">
            Whichever you like, ask about the address itself. Is the water from a utility or a well? Is it on septic?
            What do the association’s documents allow, and does any club membership or charge come with the home?
          </p>
        </div>
      </section>

      {/* The table */}
      <section id="compare" className={`scroll-mt-24 bg-slate-50 ${section}`} aria-labelledby="ea-compare">
        <div className={wrap}>
          <p className={eyebrow}>Side by side</p>
          <h2 id="ea-compare" className={h2}>Gates, golf, horses, lots, water and listings</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            Tick what matters to you and the table keeps only the communities that match all of it.
            Where you see “Ask us”, the answer depends on the home you are considering; tap it to send us the question.
          </p>
          <div className="mt-6">
            <EstatesTable rows={rows} columns={COLUMNS} />
          </div>
          <details className="group mt-4">
            <summary className={summaryCls}>How to read this table</summary>
            <p className="mt-3 max-w-3xl text-xs leading-6 text-slate-500">
              Lot sizes and vacant lots: Palm Beach County Property Appraiser parcel records ({RECORDS}). Horses: the
              City of Palm Beach Gardens use table for each zoning district, not a promise about any one lot. Water:
              utility service records and maps. Listing counts are read live from the MLS feed with the same rules as
              each community’s page. Each source is listed at the bottom of the page.
            </p>
          </details>
        </div>
      </section>

      {/* More to compare */}
      <section id="more" className={`scroll-mt-24 ${section}`} aria-labelledby="ea-more">
        <div className={wrap}>
          <p className={eyebrow}>More to compare</p>
          <h2 id="ea-more" className={h2}>Narrow it further</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {theme && (
              <li className={`flex flex-col ${card}`}>
                <h3 className="font-serif text-xl font-semibold text-slate-900">{theme.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-7 text-slate-600">
                  Want land without a golf course in the neighborhood? See who each of these suits, and where golf
                  membership is still a question.
                </p>
                <Link href={comparisonPath(theme.slug)} className={`mt-4 text-sm ${textLink}`}>Read the comparison →</Link>
              </li>
            )}
            <li className={`flex flex-col ${card}`}>
              <h3 className="font-serif text-xl font-semibold text-slate-900">Country club communities</h3>
              <p className="mt-2 flex-1 text-sm leading-7 text-slate-600">
                If club life is what you are after, see who has to join at each one and what to ask before an offer.
              </p>
              <Link href={CLUBS_HUB_PATH} className={`mt-4 text-sm ${textLink}`}>Compare country club communities →</Link>
            </li>
            <li className={`flex flex-col ${card}`}>
              <h3 className="font-serif text-xl font-semibold text-slate-900">Rural acreage farther west</h3>
              <p className="mt-2 flex-1 text-sm leading-7 text-slate-600">
                Looking for something more rural? Our Loxahatchee area guide covers acreage in western Palm Beach County.
              </p>
              <Link href="/communities/loxahatchee" className={`mt-4 text-sm ${textLink}`}>Loxahatchee area guide →</Link>
            </li>
          </ul>
          {headToHeads.length > 0 && (
            <div className="mt-10">
              <h3 className="font-serif text-xl font-semibold text-slate-900">Head to head</h3>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                {headToHeads.map((c) => (
                  <li key={c.slug}>
                    <Link href={comparisonPath(c.slug)} className={textLink}>{c.title} →</Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* The question form. Ticked communities and lifestyles become CRM tags (lib/estates/leadTags). */}
      <section id={HUB_ASK_ID} className={`scroll-mt-24 bg-navy-950 ${section}`} aria-labelledby="ea-ask">
        <div className={`${wrap} text-white`}>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-report-gold-light">Ask DO Homes Group</p>
          <h2 id="ea-ask" className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl">
            Tell us which communities you are weighing
          </h2>
          <p className="mt-4 max-w-2xl leading-8 text-white/90">
            Gate, association, horses, wells or septic: tell us which home or community you are curious about, and
            John and Christine will help you sort it out.
          </p>
          <div className="mt-8 max-w-3xl rounded-3xl bg-white p-6 text-slate-900 shadow-card sm:p-8">
            <EstatesShortlistInquiry community={HUB_LEAD_NAME} communities={rows.map((r) => ({ slug: r.slug, name: r.name }))} />
          </div>
          <p className="mt-8 text-sm text-white/85">Would you rather talk?</p>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <a href="tel:+15617837733" className={btnPrimary}>Call (561) 783-7733</a>
            <Link href="/contact" className={btnGhostDark}>Contact DO Homes Group</Link>
          </div>
        </div>
      </section>

      {/* Who wrote it */}
      <section className={section} aria-labelledby="ea-authors">
        <div className={wrap}>
          <p className={eyebrow}>Who is behind this comparison</p>
          <h2 id="ea-authors" className={h2}>Researched and reviewed by DO Homes Group</h2>
          <div className="mt-5">
            <ReviewedBy community="Palm Beach County estate and acreage communities" reviewed={REVIEWED.text} compareLink={false} />
          </div>
        </div>
      </section>

      {/* Sources */}
      <section id="sources" className={`scroll-mt-24 border-t border-slate-200 ${section}`} aria-labelledby="ea-sources">
        <div className={wrap}>
          <p className={eyebrow}>Research and sources</p>
          <h2 id="ea-sources" className={h2}>Where these facts come from</h2>
          <details className="group mt-5">
            <summary className={summaryCls}>Sources, community by community</summary>
            <div className="mt-6">
              <SourceRegister groups={hubSourceGroups(rows)} reviewed={REVIEWED.text} recordsDate={RECORDS} />
            </div>
          </details>
          <p className="mt-10 text-xs leading-6 text-slate-500">
            This page is for information only and is not legal, survey, zoning, tax or financial advice. Zoning,
            association rules and utility service change, and a use the City’s table permits can still be limited by
            deed restrictions or an association’s documents. Verify anything that matters to your decision with the
            City, the association and your own advisers before you sign. DO Homes Group is not affiliated with any club
            or association named here.
          </p>
          <p className="mt-6">
            <Link href="/communities" className={btnOutline}>All Communities</Link>
          </p>
        </div>
      </section>
    </div>
  )
}
