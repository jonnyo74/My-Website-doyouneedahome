// Estates & acreage comparisons (Task 10): three head-to-heads and theme 9, under
// /palm-beach-county-estates-and-acreage/<slug>. Every comparison reads the fact
// table; the side-by-side table is cell() output; the copy keeps the house rules
// and never pastes either community page's intro.

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { describe, it } from 'node:test'
import { HUB_PATH as CLUBS_HUB_PATH } from '../countryClubs.ts'
import { getLocalGuide } from '../localGuides/index.ts'
import type { LocalGuide } from '../localGuides/types.ts'
import {
  COMPARISONS,
  moreLotsPhrase,
  yearsPhrase,
  comparedSlugs,
  comparisonParams,
  comparisonPath,
  comparisonTable,
  getComparison,
  publishedComparisons,
  type Comparison,
} from './comparisons.ts'
import { ESTATES, getEstate, renderable } from './facts.ts'
import { HUB_PATH } from './hub.ts'
import { SOURCES } from './sources.ts'
import { cell } from './table.ts'

const SLUGS = [
  'steeplechase-vs-bay-hill-estates',
  'steeplechase-vs-horseshoe-acres',
  'bay-hill-estates-vs-preserve-at-bay-hill-estates',
  'estates-without-mandatory-golf-membership',
]
const THEME = 'estates-without-mandatory-golf-membership'

const BANNED = /unconfirm|could not (verify|confirm)|we found no|zoned to|good schools|a-rated|buyers (usually|often|tend|typically)/i
/** Never say the zoning bans horses, call a community "not a PUD", or say "no membership required". */
const OVERREACH = /horses? (are|is) (banned|not allowed|prohibited|forbidden)|\bno horses\b|not a PUD|no (golf )?membership (is )?required/i
/** The course is under construction: copy never says it is open or playable. */
const PLAYABLE = /\b(now open|is open|open for play|playable|tee times?)\b/i

function strings(value: unknown, out: string[] = []): string[] {
  if (typeof value === 'string') out.push(value)
  else if (Array.isArray(value)) value.forEach((v) => strings(v, out))
  else if (value && typeof value === 'object') Object.values(value).forEach((v) => strings(v, out))
  return out
}

/** Lower-case words; a decimal point stays inside a number ("1.07"), a full stop does not. */
const words = (s: string) =>
  s.toLowerCase().replace(/[’']/g, '').split(/[^a-z0-9.]+/).map((w) => w.replace(/^\.+|\.+$/g, '')).filter(Boolean)
const paras = (s: Comparison['sections'][number]) => [...s.paragraphs, ...(s.records ?? [])]
const wordCount = (c: Comparison) => c.sections.flatMap(paras).reduce((n, p) => n + p.split(/\s+/).filter(Boolean).length, 0)

/** Every run of `n` consecutive words in `a`, joined. */
function runs(text: string, n: number): Set<string> {
  const w = words(text)
  const out = new Set<string>()
  for (let i = 0; i + n <= w.length; i++) out.add(w.slice(i, i + n).join(' '))
  return out
}

/** The comparison's own prose: intro, takeaways, the "suits you" cards and sections. */
const prose = (c: Comparison) =>
  [c.intro, ...c.takeaways.flatMap((t) => [t.title, t.text]), ...(c.suits ?? []).map((x) => x.text), ...c.sections.flatMap((s) => [s.heading, ...paras(s)])].join(' ')
/** The main copy only: prose without the "records behind this" panels. */
const mainProse = (c: Comparison) =>
  [c.intro, ...c.takeaways.flatMap((t) => [t.title, t.text]), ...(c.suits ?? []).map((x) => x.text), ...c.sections.flatMap((s) => [s.heading, ...s.paragraphs])].join(' ')
const sentencesOf = (text: string) => text.split(/(?<=[.;?])\s+/)

const guide = (slug: string): LocalGuide => {
  const g = getLocalGuide(slug)
  assert.ok(g, `${slug} has a guide`)
  return g
}

const headToHeads = () => publishedComparisons().filter((c) => c.b)
const theme = () => getComparison(THEME)!

describe('the comparison list', () => {
  it('batch 1 publishes exactly the four planned slugs', () => {
    assert.deepEqual(publishedComparisons().map((c) => c.slug), SLUGS)
    for (const c of publishedComparisons()) assert.equal(c.batch, 1)
  })

  it('slugs are unique', () => {
    assert.equal(new Set(COMPARISONS.map((c) => c.slug)).size, COMPARISONS.length)
  })

  it('every a, b and member resolves to a row of the fact table', () => {
    for (const c of COMPARISONS) {
      for (const s of [c.a, ...(c.b ? [c.b] : []), ...(c.members ?? [])]) assert.ok(getEstate(s), `${c.slug}: ${s}`)
    }
  })

  it('a head-to-head names a and b and no theme; theme 9 names its members', () => {
    for (const c of headToHeads()) {
      assert.ok(c.b && c.b !== c.a, c.slug)
      assert.equal(c.theme, undefined, c.slug)
      assert.equal(c.slug, `${c.a}-vs-${c.b}`)
      assert.deepEqual(comparedSlugs(c), [c.a, c.b])
    }
    const t = theme()
    assert.equal(t.theme, 'no-mandatory-golf')
    assert.equal(t.b, undefined)
    assert.ok(t.members && t.members.length >= 2)
    assert.equal(t.a, t.members[0])
    assert.deepEqual(comparedSlugs(t), t.members)
  })

  it('every source id it cites is in the register', () => {
    for (const c of COMPARISONS) for (const id of c.sources) assert.ok(Object.prototype.hasOwnProperty.call(SOURCES, id), `${c.slug}: ${id}`)
  })

  it('titles, h1s and meta stay within search lengths', () => {
    for (const c of publishedComparisons()) {
      assert.ok(c.meta.title.length <= 65, `${c.slug} title ${c.meta.title.length}`)
      assert.ok(c.meta.description.length >= 110 && c.meta.description.length <= 165, `${c.slug} description ${c.meta.description.length}`)
      assert.ok(c.h1.length > 10)
    }
  })
})

describe('head-to-heads', () => {
  it('carry at least three takeaways and 600 words of sections', () => {
    assert.equal(headToHeads().length, 3)
    for (const c of headToHeads()) {
      assert.ok(c.takeaways.length >= 3, `${c.slug}: ${c.takeaways.length} takeaways`)
      assert.ok(wordCount(c) >= 600, `${c.slug}: ${wordCount(c)} words`)
    }
  })

  it('never repeat either community page’s intro (no 12-word run in common)', () => {
    for (const c of headToHeads()) {
      const mine = runs(prose(c), 12)
      for (const s of comparedSlugs(c)) {
        for (const r of runs(guide(s).intro, 12)) assert.ok(!mine.has(r), `${c.slug} repeats ${s}: "${r}"`)
      }
    }
  })

  it('link both community pages and the hub', () => {
    for (const c of publishedComparisons()) {
      const links = c.sections.flatMap((s) => s.links ?? []).map((l) => l.href)
      for (const s of comparedSlugs(c)) assert.ok(links.includes(getEstate(s)!.href), `${c.slug} links ${s}`)
      assert.ok(links.includes(HUB_PATH), `${c.slug} links the hub`)
    }
  })
})

describe('theme 9: estates without an on-site golf course', () => {
  it('every member has a sourced golf requirement of none (no course inside its outline)', () => {
    for (const s of theme().members!) {
      const golf = renderable(getEstate(s)!, 'golf')
      assert.ok(golf, `${s} has a renderable golf fact`)
      assert.equal(golf.value.requirement, 'none', s)
    }
  })

  it('members are exactly the flagship rows whose golf requirement is none, in hub order', () => {
    const qualifying = ESTATES.filter((c) => c.kind === 'flagship' && renderable(c, 'golf')?.value.requirement === 'none').map((c) => c.slug)
    assert.deepEqual(theme().members, qualifying)
    assert.deepEqual(theme().members, ['steeplechase', 'horseshoe-acres', 'rustic-lakes'])
  })

  it('no member has a course: an optional-membership course does not qualify', () => {
    for (const s of theme().members!) {
      const g = renderable(getEstate(s)!, 'golf')!.value
      assert.equal(g.course, undefined, s)
      assert.notEqual(g.requirement, 'optional', s)
    }
  })

  it('title, h1 and meta say "Without an On-Site Golf Course"; the slug is unchanged', () => {
    const t = theme()
    assert.equal(t.slug, 'estates-without-mandatory-golf-membership')
    assert.equal(t.title, 'Estates Without an On-Site Golf Course')
    assert.equal(t.h1, 'Palm Beach County Estates Without an On-Site Golf Course')
    assert.equal(t.meta.title, 'Palm Beach County Estates Without an On-Site Golf Course')
    assert.match(t.meta.description, /no golf course inside|on-site golf course/i)
  })

  it('no "mandatory golf" wording in the theme, in any link label to it, or in the guide links', () => {
    for (const x of strings(theme())) assert.doesNotMatch(x, /mandatory golf/i, x)
    const toTheme = (links: { label: string; href: string }[]) => links.filter((l) => l.href === comparisonPath(THEME))
    for (const c of COMPARISONS) {
      for (const l of toTheme(c.sections.flatMap((s) => s.links ?? []))) assert.equal(l.label, 'Estates without an on-site golf course', c.slug)
    }
    for (const slug of ['steeplechase', 'rustic-lakes', 'bay-hill-estates']) {
      const g = guide(slug)
      const links = toTheme(g.sections.flatMap((s) => s.links ?? []))
      assert.ok(links.length > 0, `${slug} links the golf theme`)
      for (const l of links) assert.equal(l.label, 'Estates without an on-site golf course', slug)
      for (const x of strings(g)) assert.doesNotMatch(x, /mandatory golf/i, `${slug}: ${x}`)
    }
  })

  it('Bay Hill Estates, The Preserve and required-membership clubs are not members', () => {
    const members = theme().members!
    for (const s of ['bay-hill-estates', 'preserve-at-bay-hill-estates', 'bears-club']) assert.ok(!members.includes(s), s)
    for (const c of ESTATES) {
      const r = renderable(c, 'golf')?.value.requirement
      if (r === 'required') assert.ok(!members.includes(c.slug), c.slug)
    }
  })

  it('mentions Bay Hill only as a course being rebuilt, with the join question asked', () => {
    const text = theme().sections.flatMap((s) => s.paragraphs).filter((p) => /Bay Hill Estates/.test(p)).join(' ')
    assert.match(text, /being rebuilt/)
    assert.match(text, /must, may or may not join/)
  })

  it('links to the country club hub', () => {
    assert.ok(theme().sections.flatMap((s) => s.links ?? []).some((l) => l.href === CLUBS_HUB_PATH))
  })

  it('says "no golf course inside the community" for each member, never that no membership is required', () => {
    const text = prose(theme())
    assert.match(text, /no golf course inside/i)
    assert.doesNotMatch(text, OVERREACH)
  })
})

describe('copy rules (house rules and flagship wording)', () => {
  it('no dollar sign, banned phrase or overreach in any string', () => {
    for (const s of strings(COMPARISONS)) {
      assert.doesNotMatch(s, /\$/, s)
      assert.doesNotMatch(s, BANNED, s)
      assert.doesNotMatch(s, OVERREACH, s)
    }
  })

  it('never implies the Bay Hill course is open, and dates the operator’s opening', () => {
    for (const c of COMPARISONS) {
      for (const s of strings(c)) assert.doesNotMatch(s, PLAYABLE, `${c.slug}: ${s}`)
      const golf = prose(c).split(/(?<=\.)\s+/).filter((x) => /Triple Stick|late fall 2026/.test(x))
      for (const x of golf.filter((x) => /late fall 2026/.test(x))) assert.match(x, /December 15, 2026|December 2026|operator/, x)
    }
  })

  it('keeps the City’s "Bay Hill Estates PUD" label out, and never calls The Preserve, Horseshoe Acres or Rustic Lakes gated', () => {
    for (const c of COMPARISONS) {
      for (const s of strings(c)) {
        assert.doesNotMatch(s, /Bay Hill Estates PUD/, s)
        for (const sentence of s.split(/(?<=[.;:])\s+/)) {
          if (!/\bgated\b/i.test(sentence)) continue
          assert.doesNotMatch(sentence, /\b(The Preserve|Horseshoe Acres|Rustic Lakes) (is|are) (guard-)?gated/i, sentence)
        }
      }
    }
  })

  it('carries the Task 6c corrections: no single owner, no 10.42-acre outlier, the Sunbiz names, the operator', () => {
    for (const c of COMPARISONS) {
      for (const s of strings(c)) {
        assert.doesNotMatch(s, /single owner|one outlier|10\.42|\b298\b|Preserve at Bay Hill Estates HOA|same number as Steeplechase/i, `${c.slug}: ${s}`)
        assert.doesNotMatch(s, /PGA National Resort is rebuilding/i, `${c.slug}: ${s}`)
      }
    }
    const text = strings(getComparison('bay-hill-estates-vs-preserve-at-bay-hill-estates')!).join('\n')
    assert.match(text, /The Preserve at Bay Hill Estates Homeowners Association, Inc\./)
    assert.match(text, /held by one developer and its principals since 2023/)
    assert.match(strings(getComparison('steeplechase-vs-bay-hill-estates')!).join('\n'), /held by one developer and its principals since 2023/)
  })

  it('fix round 1 (R27): membership qualified as the articles word it; the gate tract under a former name', () => {
    const all = COMPARISONS.flatMap((c) => strings(c)).join('\n')
    assert.doesNotMatch(all, /every lot owner a member|went by before 2002/)
    assert.match(strings(getComparison('bay-hill-estates-vs-preserve-at-bay-hill-estates')!).join('\n'), /every record owner of a lot subject to the declaration/)
    assert.match(strings(getComparison('steeplechase-vs-bay-hill-estates')!).join('\n'), /a former name, The Estates Property Owners Association/)
  })

  it('sewer statements from the 2017 slide carry their year', () => {
    for (const c of COMPARISONS) {
      for (const sentence of prose(c).split(/(?<=\.)\s+/)) {
        if (/(water and fire flow only|wells with septic|on septic as of|labelled .* septic)/i.test(sentence)) assert.match(sentence, /2017/, sentence)
      }
    }
  })

  it('names no school and links nowhere outside the site', () => {
    for (const c of COMPARISONS) {
      for (const s of strings(c)) assert.doesNotMatch(s, /\b(elementary|middle school|high school|academy)\b/i, s)
      for (const l of c.sections.flatMap((x) => x.links ?? [])) assert.match(l.href, /^\//, `${c.slug}: ${l.href}`)
    }
  })

  it('states a community’s numbers as the fact table does', () => {
    // A sample of figures each head-to-head prints, checked against facts.ts.
    const lots = (s: string) => renderable(getEstate(s)!, 'lots')!.value
    for (const c of headToHeads()) {
      const text = prose(c)
      for (const s of comparedSlugs(c)) {
        assert.ok(text.includes(lots(s).medianAcres.toFixed(2)), `${c.slug}: median for ${s}`)
      }
    }
  })
})

describe('side-by-side table', () => {
  it('is cell() output for every compared community, in order', () => {
    for (const c of publishedComparisons()) {
      const t = comparisonTable(c)
      assert.deepEqual(t.communities.map((x) => x.slug), comparedSlugs(c))
      const fromCell = t.rows.filter((r) => r.column)
      assert.ok(fromCell.length >= 6, `${c.slug}: ${fromCell.length} cell rows`)
      for (const r of fromCell) {
        r.cells.forEach((got, i) => assert.deepEqual(got, cell(getEstate(comparedSlugs(c)[i])!, r.column!), `${c.slug} ${r.label}`))
      }
      for (const r of t.rows) assert.equal(r.cells.length, comparedSlugs(c).length)
    }
  })

  it('a missing fact shows "Ask us", never a blank', () => {
    const t = comparisonTable(getComparison('bay-hill-estates-vs-preserve-at-bay-hill-estates')!)
    const gate = t.rows.find((r) => r.column === 'gate')!
    assert.equal(gate.cells[1].text, 'Ask us')
    assert.equal(gate.cells[1].askUs, true)
    for (const r of t.rows) for (const x of r.cells) assert.ok(x.text.trim().length > 0, r.label)
  })
})

describe('the route', () => {
  it('generateStaticParams is exactly the published slugs', () => {
    assert.deepEqual(comparisonParams(), publishedComparisons().map((c) => ({ comparison: c.slug })))
    const src = readFileSync('src/app/palm-beach-county-estates-and-acreage/[comparison]/page.tsx', 'utf8')
    assert.match(src, /export function generateStaticParams\(\)\s*\{\s*return comparisonParams\(\)/)
    assert.match(src, /export const dynamicParams = false/)
    assert.match(src, /params: Promise<\{ comparison: string \}>/)
    assert.match(src, /if \(!c\) notFound\(\)/)
  })

  it('an unknown or unpublished slug resolves to nothing (the page calls notFound)', () => {
    assert.equal(getComparison('steeplechase-vs-rustic-lakes'), undefined)
    assert.equal(getComparison(''), undefined)
    assert.equal(getComparison('../estates'), undefined)
    for (const c of COMPARISONS.filter((x) => x.batch !== 1)) assert.equal(getComparison(c.slug), undefined, c.slug)
  })

  it('every comparison link on the five guides and the hub resolves to a published slug', () => {
    const published = new Set(publishedComparisons().map((c) => comparisonPath(c.slug)))
    const prefix = `${HUB_PATH}/`
    for (const s of ['steeplechase', 'horseshoe-acres', 'bay-hill-estates', 'preserve-at-bay-hill-estates', 'rustic-lakes']) {
      const g = guide(s)
      const hrefs = [...g.related, ...g.reading, ...g.sections.flatMap((x) => x.links ?? [])].map((l) => l.href)
      for (const h of hrefs.filter((h) => h.startsWith(prefix))) assert.ok(published.has(h), `${s}: ${h}`)
    }
    const hub = readFileSync('src/components/estates/EstatesHub.tsx', 'utf8')
    for (const m of hub.matchAll(/palm-beach-county-estates-and-acreage\/([a-z0-9-]+)|\$\{HUB_PATH\}\/([a-z0-9-]+)/g)) {
      assert.ok(published.has(`${prefix}${m[1] ?? m[2]}`), `hub: ${m[0]}`)
    }
    assert.match(hub, /publishedComparisons\(\)/, 'the hub lists the published comparisons')
  })

  it('the sitemap lists every published comparison', () => {
    const src = readFileSync('src/app/sitemap.ts', 'utf8')
    assert.match(src, /publishedComparisons\(\)/)
    assert.match(src, /comparisonPath\(/)
  })

  it('the page offers the hub form with the compared communities ticked, under the hub lead name', () => {
    const src = readFileSync('src/components/estates/ComparisonPage.tsx', 'utf8')
    assert.match(src, /<EstatesShortlistInquiry[\s\S]*community=\{HUB_LEAD_NAME\}/)
    assert.match(src, /preselected=\{comparedSlugs\(c\)\}/)
    assert.match(src, /source=\{/)
    assert.doesNotMatch(src, /^'use client'/m)
  })
})

describe('fix round 1 (review of c2f9604, ruling R23)', () => {
  /**
   * Wording the addendum or the review mandates, which may match a guide word for word.
   * A 12-word run is allowed only when it lies wholly inside one of these phrases.
   */
  const ALLOWED = [
    'In the City Code’s use table (Sec. 78-159, Table 21), a private stable is not a listed use in the RE district',
    'ask for the septic permit and service history, and have the system inspected',
    'whether owning a home brings any right, priority or obligation to join',
    // Sec. 78-159(d), in the guides' own words (final fix wave, R30).
    'and a use that is neither listed for a district nor recognized as a similar use may not be established there (Sec. 78-159(d))',
  ].map((p) => words(p).join(' '))
  const allowed = (run: string) => ALLOWED.some((p) => p.includes(run))

  /** Every string a guide renders as copy: intro, sections (paragraphs, points, panels), FAQs, sell, listing notes. */
  const guideRuns = (slug: string) => {
    const g = guide(slug)
    const out = new Set<string>()
    for (const s of strings([g.intro, g.sections, g.faqs, g.sell, g.listings, g.land, g.soldNote])) for (const r of runs(s, 12)) out.add(r)
    return out
  }

  it('no comparison repeats a 12-word run from either guide’s copy, mandated wording aside', () => {
    for (const c of publishedComparisons()) {
      const theirs = comparedSlugs(c).map((s) => [s, guideRuns(s)] as const)
      for (const text of [c.intro, ...c.takeaways.map((t) => t.text), ...(c.suits ?? []).map((x) => x.text), ...c.sections.flatMap(paras)]) {
        for (const r of runs(text, 12)) {
          if (allowed(r)) continue
          for (const [s, set] of theirs) assert.ok(!set.has(r), `${c.slug} repeats ${s}: "${r}"`)
        }
      }
    }
  })

  it('never says the Bay Hill course comes with the purchase, or that homeowner membership terms exist', () => {
    for (const c of COMPARISONS) for (const s of strings(c)) assert.doesNotMatch(s, /comes? with the purchase|part of what you buy|membership terms/i, `${c.slug}: ${s}`)
  })

  it('theme 9: The Bear’s Club has its own clause (Jupiter, membership required), never the next-door question', () => {
    const t = theme()
    const bear = /Bear’s Club/
    for (const s of [t.intro, ...t.takeaways.flatMap((x) => [x.title, x.text])]) {
      if (/next door|beside|question/i.test(s)) assert.doesNotMatch(s, bear, s)
    }
    for (const s of t.sections) {
      if (/next door|beside|question/i.test(s.heading)) for (const p of paras(s)) assert.doesNotMatch(p, bear, `${s.heading}: ${p}`)
    }
    const sentences = prose(t).split(/(?<=[.;])\s+/).filter((x) => bear.test(x))
    assert.ok(sentences.length > 0, 'Bear’s Club is named')
    for (const x of sentences) {
      assert.match(x, /Jupiter/, x)
      assert.match(x, /requires membership/, x)
      assert.doesNotMatch(x, /next door|beside|a question/i, x)
    }
  })

  it('the record answers whether there is a course, not "the golf question"', () => {
    for (const s of strings(theme())) assert.doesNotMatch(s, /(settles|answers) the (whole )?golf question/i, s)
  })

  it('drops the unsourced building and resale claims', () => {
    for (const c of COMPARISONS) for (const s of strings(c)) assert.doesNotMatch(s, /most building starts|turn on condition/i, `${c.slug}: ${s}`)
  })

  it('ComparisonPage uses the hub’s ask id and keys paragraphs by index', () => {
    const src = readFileSync('src/components/estates/ComparisonPage.tsx', 'utf8')
    assert.match(src, /import \{[^}]*\bHUB_ASK_ID\b[^}]*\} from '@\/lib\/estates\/hub'/)
    assert.doesNotMatch(src, /const ASK_ID\s*=/)
    assert.doesNotMatch(src, /p\.slice\(0, 40\)/)
  })
})

describe('final fix wave (ruling R30)', () => {
  const lots = (s: string) => renderable(getEstate(s)!, 'lots')!.value
  const built = (s: string) => renderable(getEstate(s)!, 'yearBuilt')!.value
  const all = () => COMPARISONS.flatMap((c) => strings(c))

  it('never calls the build’s count "vacant on the county roll"', () => {
    for (const s of all()) {
      for (const x of s.split(/(?<=[.;:])\s+/)) assert.ok(!(/\bvacant\b/i.test(x) && /county roll/i.test(x)), x)
      assert.doesNotMatch(s, /county roll shows/i, s)
    }
    const sb = prose(getComparison('steeplechase-vs-bay-hill-estates')!)
    assert.match(sb, new RegExp(`Steeplechase has ${lots('steeplechase').vacant} lots with no recorded home`))
    assert.match(prose(getComparison('steeplechase-vs-horseshoe-acres')!), /with no recorded home/)
  })

  it('states Sec. 78-159(d) in full wherever it cites the use table', () => {
    for (const c of COMPARISONS) {
      for (const p of c.sections.flatMap(paras)) {
        assert.doesNotMatch(p, /a use not listed for a district may not/, p)
        if (/Sec\. 78-159, Table 21/.test(p)) {
          assert.match(p, /a use that is neither listed for a district nor recognized as a similar use may not be established there \(Sec\. 78-159\(d\)\)/, p)
        }
      }
    }
  })

  it('dates The Preserve’s water statement to the Health Department’s inventory and Bay Hill’s to 2014 and 2017', () => {
    const text = prose(getComparison('bay-hill-estates-vs-preserve-at-bay-hill-estates')!)
    const water = text.split(/(?<=\.)\s+/).filter((x) => /county water|public water/i.test(x))
    assert.ok(water.length > 0)
    for (const x of water) assert.match(x, /Health Department’s inventory lists/, x)
    assert.match(water.join(' '), /2014 and 2017/)
    assert.doesNotMatch(text, /every home in each is on county water/)
  })

  it('derives its comparatives from the fact table', () => {
    assert.equal(yearsPhrase(10), 'a decade')
    assert.equal(yearsPhrase(1), 'a year')
    assert.equal(yearsPhrase(9), '9 years')
    assert.equal(moreLotsPhrase(324, 152), 'more than twice as many lots')
    assert.equal(moreLotsPhrase(304, 152), 'twice as many lots')
    assert.equal(moreLotsPhrase(300, 152), 'more lots')
    const sh = getComparison('steeplechase-vs-horseshoe-acres')!
    const S = lots('steeplechase'), H = lots('horseshoe-acres')
    const sLots = S.homes + (S.vacant ?? 0), hLots = H.homes + (H.vacant ?? 0)
    assert.match(sh.intro, new RegExp(moreLotsPhrase(sLots, hLots)))
    const gap = built('steeplechase').min - built('horseshoe-acres').min
    assert.match(prose(sh), new RegExp(`${yearsPhrase(gap)} before Steeplechase’s first in ${built('steeplechase').min}`))
  })

  it('the direction of every hand-worded comparison holds for the current figures', () => {
    const S = lots('steeplechase'), H = lots('horseshoe-acres'), B = lots('bay-hill-estates'), P = lots('preserve-at-bay-hill-estates')
    // "Horseshoe Acres has the bigger lots" and "the older first homes" / "the older of the two".
    assert.ok(H.medianAcres > S.medianAcres)
    assert.ok(built('horseshoe-acres').min < built('steeplechase').min)
    // "Steeplechase has the guard gate and … lots" (only printed when Steeplechase has more).
    assert.ok(S.homes + (S.vacant ?? 0) > H.homes + (H.vacant ?? 0))
    // "About twice the lot in Bay Hill".
    const ratio = B.medianAcres / P.medianAcres
    assert.ok(ratio >= 1.75 && ratio <= 2.25, String(ratio))
  })
})

/**
 * A stable sentence is exempt from the conditions rule only when the negation governs
 * the verb: at most two words between "not" (or "neither") and allow/permit, an
 * explicit "neither … nor …" before the verb, or "ruled out" (final wave I-2).
 */
const NEGATED_STABLE =
  /\b(?:does not|doesn't|doesn’t|never|not|neither)\s+(?:[\w’'-]+\s+){0,2}(?:allow|permit)|\bneither\b[^.]*\bnor\s+(?:[\w’'-]+\s+){0,3}(?:allow|permit)|\bruled out\b/i

describe('accuracy pass, Task C3 (findings-hub-comparisons.md)', () => {
  it('exempts only stable sentences whose negation governs the verb', () => {
    assert.ok(NEGATED_STABLE.test('Neither community’s zoning allows a private stable.'))
    assert.ok(NEGATED_STABLE.test('Steeplechase’s zoning does not allow a private stable.'))
    assert.ok(NEGATED_STABLE.test('so a private stable is ruled out here too'))
    assert.ok(!NEGATED_STABLE.test('Rustic Lakes allows a private stable, which is not a commercial barn'))
    assert.ok(!NEGATED_STABLE.test('The zoning permits a private stable, though not every lot has room'))
  })

  it('a negation far from the verb does not exempt a stable sentence (final wave I-2)', () => {
    // Must fail: the "not" governs "far", not "allows".
    assert.ok(!NEGATED_STABLE.test('X is not far from Y, and its zoning allows a private stable'))
    assert.ok(!NEGATED_STABLE.test('Neither gate is staffed, and the zoning allows a private stable'))
    // Must pass: the negation governs the verb.
    assert.ok(NEGATED_STABLE.test('The zoning does not allow a private stable.'))
    assert.ok(NEGATED_STABLE.test('Its zoning does not by itself permit a private stable.'))
    assert.ok(NEGATED_STABLE.test('Neither Steeplechase nor Horseshoe Acres allows a private stable.'))
  })

  it('round 1: Pod 3 has no platting year, and the reviewer’s wording lands', () => {
    for (const c of publishedComparisons()) for (const s of strings(c)) assert.doesNotMatch(s, /platted (as lots )?in 2005/i, `${c.slug}: ${s}`)
    const t = publishedComparisons().find((c) => c.theme === 'no-mandatory-golf')!
    const all = mainProse(t)
    assert.match(t.takeaways[0].text, /A community is listed only when no golf course lies inside it, even one with optional membership\./)
    assert.match(all, /If you are considering one of those, find out the club’s terms for joining before you make an offer\./)
    assert.match(all, /the most land of the three, with a median lot of about five acres/)
    assert.doesNotMatch(all, /real acreage/i)
    for (const c of publishedComparisons()) {
      assert.doesNotMatch(mainProse(c), /gives no right to use the golf/, c.slug)
      assert.doesNotMatch(mainProse(c), /before you count on it\./, c.slug)
    }
    const bp = mainProse(getComparison('bay-hill-estates-vs-preserve-at-bay-hill-estates')!)
    assert.match(bp, /each with its own plats, association and recorded declaration/)
    assert.match(bp, /does not by itself give any right to use the golf and sports properties it names/)
    assert.match(mainProse(getComparison('steeplechase-vs-bay-hill-estates')!), /approved a new layout for that section: 34 homesites, each at least an acre/)
  })

  it('each comparison says which community might suit whom, one card per compared community, in order', () => {
    for (const c of publishedComparisons()) {
      assert.deepEqual(c.suits?.map((x) => x.slug), comparedSlugs(c), c.slug)
      for (const x of c.suits!) assert.ok(x.text.split(/\s+/).length >= 12, `${c.slug} ${x.slug}: ${x.text}`)
    }
    const src = readFileSync('src/components/estates/ComparisonPage.tsx', 'utf8')
    assert.match(src, /Which community might suit you better\?/)
    assert.match(src, /c\.suits/)
    assert.doesNotMatch(src, /Which one fits you\?/)
  })

  it('explains "Ask us" as a question worth asking, never as something that depends on the home (A12, B8, C13, D25)', () => {
    const src = readFileSync('src/components/estates/ComparisonPage.tsx', 'utf8')
    assert.doesNotMatch(src, /depends on the\s+home/)
    assert.match(src, /a question worth asking about the community or the home you like/)
  })

  it('dates the operator’s course and clubhouse wording to the December 16, 2026 check, and never calls it open', () => {
    for (const c of publishedComparisons()) {
      for (const x of sentencesOf(mainProse(c)).filter((s) => /late fall 2026|2028/.test(s))) {
        assert.match(x, /December 16, 2026/, `${c.slug}: ${x}`)
        assert.doesNotMatch(x, /December 15/, `${c.slug}: ${x}`)
      }
    }
    const src = readFileSync('src/components/estates/ComparisonPage.tsx', 'utf8')
    assert.match(src, /text: 'December 16, 2026', iso: '2026-12-16'/)
  })

  it('never calls lots with no recorded home land to build on, and states the new-plat condition with the 34 Pod 3 lots', () => {
    for (const c of publishedComparisons()) {
      const text = mainProse(c)
      assert.doesNotMatch(text, /land (left )?to build on|little left|You can renovate, buy something newer or build\./i, c.slug)
      if (/34 of (those|them|the 43)/.test(text)) assert.match(text, /new plat/, c.slug)
    }
    for (const slug of ['steeplechase-vs-bay-hill-estates', 'bay-hill-estates-vs-preserve-at-bay-hill-estates']) {
      const text = mainProse(getComparison(slug)!)
      assert.match(text, /at least an acre/, slug)
      assert.match(text, /not .*for sale or ready to build on|for sale or ready to build on/, slug)
    }
  })

  it('qualifies every private stable it says is allowed, and keeps "listed use" and zoning names in the records panels', () => {
    for (const c of publishedComparisons()) {
      const main = mainProse(c)
      assert.doesNotMatch(main, /listed use|Residential Estate|room for a stable/i, c.slug)
      for (const x of sentencesOf(main)) {
        if (/private stable/i.test(x) && /\b(permits?|permitted|allows?|allowed)\b/i.test(x) && !NEGATED_STABLE.test(x)) {
          assert.match(x, /condition/i, `${c.slug}: ${x}`)
        }
      }
    }
  })

  it('states tennis courts only as seen in the county aerial (C9)', () => {
    for (const c of publishedComparisons()) {
      for (const x of sentencesOf(mainProse(c)).filter((s) => /tennis courts/i.test(s))) assert.match(x, /aerial/i, `${c.slug}: ${x}`)
    }
  })

  it('Rustic Lakes water is read from Health Department records, never as a plain mix (D19, D22)', () => {
    const text = mainProse(theme())
    assert.doesNotMatch(text, /mixes wells and county water|Some homes are on private wells and some on county water/)
    for (const x of sentencesOf(text).filter((s) => /private wells/i.test(s))) assert.match(x, /Health Department/, x)
  })

  it('the golf theme rests on the on-site course rule, with plain wording (D4–D13, D21, carried voice fixes)', () => {
    const t = theme()
    const text = mainProse(t)
    assert.doesNotMatch(text, /golf club attached|keeps a community off|optional membership still keeps|no rebuild to wait on|Settle that question|this first group/i)
    // Round 1 (reviewer minor 11) replaces the carried takeaway wording.
    assert.match(t.takeaways[0].text, /A community is listed only when no golf course lies inside it, even one with optional membership\./)
    assert.ok(!t.sections.some((s) => /where membership is required/i.test(s.heading)))
  })

  it('The Preserve’s ties to the Bay Hill association are stated as the 2008 declaration records them (C5, C6, C16)', () => {
    const text = mainProse(getComparison('bay-hill-estates-vs-preserve-at-bay-hill-estates')!)
    assert.doesNotMatch(text, /separate places with separate rules/)
    assert.match(text, /share of the Bay Hill association’s costs/)
    assert.doesNotMatch(text, /which gate, association/)
  })
})
