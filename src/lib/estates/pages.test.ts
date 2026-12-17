// Estates & acreage batch 1: the flagship community pages (LocalGuide records).
// Each page's quick facts come from the fact table through estateQuickFacts, its
// listings from ESTATE_SCOPES, and its copy keeps to the house rules: no dollar
// figures, no hedging wording, no club or builder links, the zoning said exactly.
// Add each batch-1 flagship to PAGES as its guide lands (Tasks 5 to 7).

import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { describe, it } from 'node:test'
import { getLocalGuide, LOCAL_GUIDES } from '../localGuides/index.ts'
import type { LocalGuide } from '../localGuides/types.ts'
import { deriveLifestyles, ESTATES, getEstate, type EstateCommunity } from './facts.ts'
import { HUB_PATH } from './hub.ts'
import { DATE_IN_COPY_BEFORE, estateFactRows, estateFactSources, estateJurisdictionRow, estateQuickFacts } from './quickFacts.ts'
import { ESTATE_SCOPES, type EstateScopeSlug } from './scopes.ts'
import { lifestyleLabel } from './hub.ts'
import { SOURCES } from './sources.ts'
import { zoneStyle } from '../localGuides/zoneStyle.ts'
import { isNoLinkUrl } from '../outbound.ts'
import { COURSES, HUB_FACTS } from '../pgaNational.ts'
import { BAY_HILL_ESTATES_BOUNDARY } from './geometry/bay-hill-estates.ts'
import { PRESERVE_AT_BAY_HILL_ESTATES_BOUNDARY } from './geometry/preserve-at-bay-hill-estates.ts'
import { RUSTIC_LAKES_BOUNDARY } from './geometry/rustic-lakes.ts'

const PAGES: EstateScopeSlug[] = ['steeplechase', 'horseshoe-acres', 'bay-hill-estates', 'preserve-at-bay-hill-estates', 'rustic-lakes']
/** The two pages the City zones RE (Task 5): the stable wording and "no golf course inside" apply to them. */
const RE_PAGES: EstateScopeSlug[] = ['steeplechase', 'horseshoe-acres']

/** Batch-1 comparison routes (Task 10). Pages link only to these exact paths. */
const COMPARISONS = [
  'steeplechase-vs-bay-hill-estates',
  'steeplechase-vs-horseshoe-acres',
  'bay-hill-estates-vs-preserve-at-bay-hill-estates',
  'estates-without-mandatory-golf-membership',
].map((c) => `${HUB_PATH}/${c}`)

const BANNED = /unconfirm|could not (verify|confirm)|we found no|zoned to|good schools|a-rated/i
/** Never say the zoning bans horses, or call a community "not a PUD", or say "no membership required". */
const OVERREACH = /horses? (are|is) (banned|not allowed|prohibited|forbidden)|\bno horses\b|not a PUD|no (golf )?membership (is )?required/i

function strings(value: unknown, out: string[] = []): string[] {
  if (typeof value === 'string') out.push(value)
  else if (Array.isArray(value)) value.forEach((v) => strings(v, out))
  else if (value && typeof value === 'object') Object.values(value).forEach((v) => strings(v, out))
  return out
}

/** Every href the page renders from the guide record. */
function hrefs(g: LocalGuide): string[] {
  return [...g.related, ...g.reading, ...(g.searches ?? []), ...g.sections.flatMap((s) => s.links ?? [])].map((l) => l.href)
}

const guide = (slug: string) => {
  const g = getLocalGuide(slug)
  assert.ok(g, `${slug} is registered in LOCAL_GUIDES`)
  return g
}

describe('estateQuickFacts', () => {
  it('formats only renderable facts: an unknown source or a bad date drops the row', () => {
    const s = getEstate('steeplechase')!
    const base = estateQuickFacts(s)
    assert.ok(base.some((r) => r.label === 'Gate'))
    const unsourced: EstateCommunity = { ...s, facts: { ...s.facts, gate: { ...s.facts.gate!, source: 'no-such-source' } } }
    assert.ok(!estateQuickFacts(unsourced).some((r) => r.label === 'Gate'))
    const undated: EstateCommunity = { ...s, facts: { ...s.facts, gate: { ...s.facts.gate!, asOf: 'December 2026' } } }
    assert.ok(!estateQuickFacts(undated).some((r) => r.label === 'Gate'))
    assert.deepEqual(estateQuickFacts({ ...s, facts: {} }), [])
  })

  it('says "no golf course inside the community", never "no membership required"', () => {
    for (const slug of RE_PAGES) {
      const golf = estateQuickFacts(slug).find((r) => r.label === 'Golf')
      assert.equal(golf?.value, 'No golf course inside the community', slug)
    }
  })

  it('states the zoning in plain words, never as a ban, and carries the conditions where a stable is allowed (C3 round 1)', () => {
    for (const slug of RE_PAGES) {
      const horses = estateQuickFacts(slug).find((r) => r.label === 'Horses')!
      assert.equal(horses.value, 'A private stable is not among the uses its zoning lists')
      assert.doesNotMatch(horses.value, OVERREACH)
    }
    assert.equal(estateQuickFacts('rustic-lakes').find((r) => r.label === 'Horses')!.value, 'A private stable is allowed with conditions')
  })

  it('gives Pod 3 no platting year, which no source records', () => {
    for (const s of strings(getLocalGuide('bay-hill-estates'))) assert.doesNotMatch(s, /platted (as lots )?in 2005|were platted in 2005/i, s)
  })

  it('Bay Hill: no claim the course is a construction site today, and no septic assumed (C2 re-review A, B)', () => {
    for (const s of strings(getLocalGuide('bay-hill-estates'))) {
      assert.doesNotMatch(s, /construction site/i, s)
      assert.doesNotMatch(s, /\bseptic records\b/i, s)
    }
    assert.ok(strings(getLocalGuide('bay-hill-estates')).some((s) => /any septic or wastewater records for the house/.test(s)))
  })

  it('carries the year of an old fact in the copy (the City’s 2017 sewer slide)', () => {
    const sewer = estateQuickFacts('bay-hill-estates').find((r) => r.label === 'Sewer')!
    assert.match(sewer.value, /2017/)
  })

  it('says "about" for an inferred lot set', () => {
    for (const r of estateQuickFacts('rustic-lakes').filter((r) => r.label === 'Homes' || r.label === 'Lot sizes')) assert.match(r.value, /^About /, r.value)
    for (const r of estateQuickFacts('steeplechase').filter((r) => r.label === 'Homes')) assert.doesNotMatch(r.value, /^About /)
  })

  it('formats the City Hall drive as miles and minutes', () => {
    assert.equal(estateQuickFacts('horseshoe-acres').find((r) => r.label === 'To City Hall')?.value, 'About 3.0 miles, 7 minutes without traffic')
  })

  it('shows no gate row where no gate fact is recorded (Horseshoe Acres)', () => {
    assert.ok(!estateQuickFacts('horseshoe-acres').some((r) => r.label === 'Gate'))
  })

  it('puts the mailing city beside the municipality only where recorded', () => {
    assert.equal(estateJurisdictionRow('steeplechase').value, 'City of Palm Beach Gardens')
    assert.match(estateJurisdictionRow('bay-hill-estates').value, /^City of Palm Beach Gardens.*West Palm Beach mailing address/)
  })
})

describe('flagship pages', () => {
  it('are registered once each', () => {
    for (const slug of PAGES) assert.equal(LOCAL_GUIDES.filter((g) => g.slug === slug).length, 1, slug)
  })

  it('quick facts come from the fact table', () => {
    for (const slug of PAGES) {
      const facts = estateQuickFacts(slug)
      const q = guide(slug).quickFacts
      assert.ok(q.length === facts.length || q.length === facts.length + 1, `${slug}: at most one extra row`)
      assert.deepEqual(q.slice(0, facts.length), facts, slug)
      if (q.length > facts.length) assert.deepEqual(q.at(-1), estateJurisdictionRow(slug), `${slug}: the extra row is the jurisdiction`)
    }
  })

  it('cite the source of every quick fact', () => {
    for (const slug of PAGES) {
      const urls = new Set(guide(slug).sources.map((s) => s.url))
      for (const s of estateFactSources(slug)) assert.ok(urls.has(s.url), `${slug} cites ${s.label}`)
    }
  })

  it('every page links to the hub and to at least one comparison', () => {
    for (const slug of PAGES) {
      const h = hrefs(guide(slug))
      assert.ok(h.includes(HUB_PATH), `${slug} links to the hub`)
      assert.ok(h.some((x) => COMPARISONS.includes(x)), `${slug} links to a comparison`)
      // Comparison links use the exact batch-1 paths.
      for (const x of h.filter((x) => x.startsWith(`${HUB_PATH}/`))) assert.ok(COMPARISONS.includes(x), `${slug}: ${x}`)
    }
  })

  it('listings use the estate scopes', () => {
    for (const slug of PAGES) {
      const g = guide(slug)
      assert.equal(g.listings.scope, ESTATE_SCOPES[slug].homes, slug)
      assert.equal(g.land?.scope, ESTATE_SCOPES[slug].land, slug)
      assert.equal(g.sold, ESTATE_SCOPES[slug].sold, slug)
      assert.equal(g.land?.noun, 'lots')
    }
  })

  it('no dollar sign or banned phrase in any guide string', () => {
    for (const slug of PAGES) {
      for (const s of strings(guide(slug))) {
        assert.doesNotMatch(s, /\$/, `${slug}: ${s}`)
        assert.doesNotMatch(s, BANNED, `${slug}: ${s}`)
        assert.doesNotMatch(s, OVERREACH, `${slug}: ${s}`)
      }
    }
  })

  it('Steeplechase and Horseshoe Acres link to each other and to BallenIsles only through its page here', () => {
    const steeple = hrefs(guide('steeplechase'))
    const horseshoe = hrefs(guide('horseshoe-acres'))
    assert.ok(steeple.includes('/communities/horseshoe-acres'))
    assert.ok(horseshoe.includes('/communities/steeplechase'))
    for (const [slug, h] of [['steeplechase', steeple], ['horseshoe-acres', horseshoe]] as const) {
      assert.ok(h.includes('/communities/ballen-isles'), `${slug} links to BallenIsles`)
      for (const s of strings(guide(slug))) assert.doesNotMatch(s, /ballenisles\.(org|com)/i, `${slug}: no club site`)
    }
  })

  it('say exactly what the zoning says about stables', () => {
    for (const slug of RE_PAGES) {
      const text = strings(guide(slug)).join('\n')
      assert.match(text, /private stable is not a listed use in the RE/, slug)
      assert.match(text, /Sec\. 78-159/, slug)
      assert.match(text, /existing barn/i, `${slug}: existing barns are a buyer question`)
    }
  })

  it('say there is no golf course inside the community', () => {
    for (const slug of RE_PAGES) assert.match(strings(guide(slug)).join('\n'), /There is no golf course inside the community/, slug)
  })

  it('never describe Horseshoe Acres as gated', () => {
    // Sentence by sentence: only a sentence whose subject is Steeplechase may name a gate.
    for (const s of strings(guide('horseshoe-acres'))) {
      for (const sentence of s.split(/(?<=[.!?])\s+/)) {
        if (/^Steeplechase\b/.test(sentence)) continue
        assert.doesNotMatch(sentence, /\bgated\b|guard[- ]?gate|gatehouse/i, sentence)
      }
    }
  })

  it('shade the neighbouring community in the neutral context tone, not the airport-noise style', () => {
    for (const slug of PAGES) {
      const zones = guide(slug).map?.zones ?? []
      assert.ok(zones.length > 0, `${slug} map shades its neighbour`)
      for (const z of zones) assert.equal(z.tone, 'context', `${slug}: ${z.label}`)
    }
  })

  it('date the zoning map by the PDF’s recorded creation, not an “edition”', () => {
    for (const slug of PAGES) {
      const zoning = guide(slug).sources.find((s) => s.url.includes('Color_Blind_Zoning'))
      assert.ok(zoning, `${slug} cites the zoning map`)
      assert.doesNotMatch(zoning.label, /edition|2025/i, zoning.label)
      assert.match(zoning.label, /June 2026/, zoning.label)
    }
  })

  it('make no unsourced claim about what buyers usually do', () => {
    for (const slug of PAGES) {
      for (const s of strings(guide(slug))) assert.doesNotMatch(s, /often weighed|many buyers|most buyers|buyers (usually|often|tend)/i, s)
    }
  })

  it('quote the hub category names mid-sentence', () => {
    for (const slug of PAGES) {
      // Every flagship has a category (The Preserve's is "Newer homes on half-acre-plus lots").
      assert.ok(getEstate(slug)!.lifestyles.length > 0, `${slug} has a hub category`)
      const line = strings(guide(slug)).find((s) => s.startsWith('On our estates and acreage hub'))
      assert.ok(line, `${slug} category line`)
      for (const l of getEstate(slug)!.lifestyles) assert.ok(line.includes(`“${lifestyleLabel(l.key)}”`), `${slug}: ${line}`)
    }
  })

  it('Steeplechase points to the private-school directory, and no flagship names a school', () => {
    assert.ok(hrefs(guide('steeplechase')).some((h) => h.startsWith('/private-schools')))
    for (const slug of PAGES) {
      for (const s of strings(guide(slug))) assert.doesNotMatch(s, /\b(Academy|Elementary|Middle School|High School|Prep)\b/, `${slug}: ${s}`)
    }
  })

  it('use the county aerial, credited, and never a place it is not', () => {
    for (const slug of PAGES) {
      const { hero } = guide(slug)
      assert.equal(hero.src, `/images/${slug}/${slug}-aerial.jpg`)
      assert.ok(existsSync(`public${hero.src}`))
      assert.equal(hero.credit, 'Aerial: Palm Beach County, 2026')
      assert.match(`${hero.alt} ${hero.caption ?? ''}`, new RegExp(guide(slug).name))
    }
  })

  it('are in the directory under Palm Beach Gardens', () => {
    const src = readFileSync('src/lib/communities.ts', 'utf8')
    const pbg = src.slice(src.indexOf("slug: 'palm-beach-gardens'"))
    const linked = pbg.slice(pbg.indexOf('linkedNeighborhoods:'), pbg.indexOf(']', pbg.indexOf('linkedNeighborhoods:')))
    for (const slug of PAGES) {
      assert.ok(src.includes(`slug: '${slug}'`), `${slug} entry`)
      assert.ok(linked.includes(`'${slug}'`), `${slug} linked from Palm Beach Gardens`)
      assert.equal(guide(slug).citySlug, 'palm-beach-gardens')
    }
  })
})

/** Sentences of a string, split on sentence ends. */
const sentences = (s: string) => s.split(/(?<=[.!?])\s+/)
/** Body copy: section paragraphs, panels and FAQ answers (not the buyer-question points). */
function prose(g: LocalGuide): string[] {
  return [
    g.intro,
    ...g.sections.flatMap((s) => [...(s.paragraphs ?? []), ...(s.panels ?? []).flatMap((p) => p.paragraphs ?? [])]),
    ...g.faqs.map((f) => f.a),
  ]
}

describe('Bay Hill Estates and The Preserve (Task 6)', () => {
  const bay = () => guide('bay-hill-estates')
  const pre = () => guide('preserve-at-bay-hill-estates')

  it('Bay Hill and The Preserve have different maps, scopes and association facts', () => {
    // Maps: each draws only its own outline; the other appears only as neutral context.
    assert.equal(bay().map?.boundary, BAY_HILL_ESTATES_BOUNDARY)
    assert.equal(pre().map?.boundary, PRESERVE_AT_BAY_HILL_ESTATES_BOUNDARY)
    assert.notDeepEqual(bay().map?.boundary, pre().map?.boundary)
    for (const [g, other] of [[bay(), PRESERVE_AT_BAY_HILL_ESTATES_BOUNDARY], [pre(), BAY_HILL_ESTATES_BOUNDARY]] as const) {
      const zone = g.map?.zones?.find((z) => z.rings === other)
      assert.ok(zone, `${g.slug} shades its neighbour`)
      assert.equal(zone.tone, 'context')
    }
    // Scopes: never the same object, ring or sold config.
    assert.notEqual(bay().listings.scope, pre().listings.scope)
    assert.notEqual(bay().land?.scope, pre().land?.scope)
    assert.notEqual(bay().sold, pre().sold)
    assert.notDeepEqual(bay().listings.scope?.within, pre().listings.scope?.within)
    // Associations: different records, and neither page names the other's association.
    const bayAssoc = getEstate('bay-hill-estates')!.facts.association!.value.legalName!
    const preAssoc = getEstate('preserve-at-bay-hill-estates')!.facts.association!.value.legalName!
    assert.notEqual(bayAssoc, preAssoc)
    // Bay Hill's row adds the membership type its 2002 articles state (Task 6c).
    assert.equal(bay().quickFacts.find((r) => r.label === 'Association')?.value, `${bayAssoc} (mandatory membership)`)
    assert.equal(pre().quickFacts.find((r) => r.label === 'Association')?.value, preAssoc)
    for (const s of strings(bay())) assert.ok(!s.includes(preAssoc.replace(/, Inc\.$/, '')), `Bay Hill names the Preserve association: ${s}`)
    for (const s of strings(pre())) assert.ok(!/Bay Hill Estates Property (Owners|Associates)/.test(s), `The Preserve names the Bay Hill association: ${s}`)
  })

  it('never present the City’s PUD label as something the two share', () => {
    // Task 6c: the City and County treat The Preserve as Phase II of the same PUD. A page
    // may say so only in a sentence that also gives The Preserve its own plat and its own
    // association; the City's joint "Bay Hill Estates PUD" label never appears.
    for (const g of [bay(), pre()]) {
      for (const s of strings(g)) {
        assert.doesNotMatch(s, /Bay Hill Estates PUD/i, `${g.slug}: ${s}`)
        for (const sentence of sentences(s)) {
          if (!/\bPhase (I|II|1|2)\b|same planned unit development/i.test(sentence)) continue
          assert.match(sentence, /own (recorded )?plat/i, `${g.slug}: ${sentence}`)
          assert.match(sentence, /own (homeowners |property owners )?association/i, `${g.slug}: ${sentence}`)
        }
      }
    }
    for (const g of [bay(), pre()]) assert.ok(strings(g).some((s) => /Phase II of the same planned unit development/.test(s)), `${g.slug} states the Phase II relationship`)
  })

  it('name the Bayhill Estates PUD plat only in the pinned sentences that make it The Preserve’s alone', () => {
    // The county plat name belongs to The Preserve. It appears only where the page says so.
    const allowed = [
      'The Preserve is one recorded plat, Bayhill Estates PUD, at Plat Book 110, Page 16.',
      'The outline is the recorded Bayhill Estates PUD plat, which is The Preserve.',
      'Palm Beach County recorded plats: Bayhill Estates PUD, Plat Book 110, Page 16',
    ]
    for (const s of strings(bay())) assert.doesNotMatch(s, /Bayhill Estates PUD/i, s)
    // The page's own copy; the scope objects carry internal evidence notes that never render.
    const g = pre()
    const copy = { ...g, listings: { ...g.listings, scope: undefined }, land: { ...g.land!, scope: undefined }, sold: undefined }
    const found = strings(copy).flatMap(sentences).filter((x) => /Bayhill Estates PUD/i.test(x))
    assert.deepEqual([...new Set(found)].sort(), [...allowed].sort())
    // Records detail sits in the homes section's tap-to-open panel (editorial standard, level 3).
    const homes = pre().sections.find((x) => x.id === 'homes')!.panels![0].paragraphs![0]
    assert.match(homes, /Bayhill Estates PUD, at Plat Book 110, Page 16\. Despite its name, that plat holds only The Preserve/)
  })

  it('Bay Hill water copy keeps to its sources (ruling R16)', () => {
    const text = strings(bay())
    assert.ok(text.some((s) => /248 of the 254 homes/.test(s)), 'keeps the service-line proximity count')
    for (const s of text) assert.doesNotMatch(s, /all 254[^.]*county water|utility’s own service records/i, s)
    const fdoh = text.find((s) => /all 254/.test(s))
    if (fdoh) assert.match(fdoh, /(Health Department|Department of Health)’s inventory[^.]*all 254[^.]*public water/, fdoh)
  })

  it('Bay Hill’s PUD recital names Bay Hill Estates, not the whole annexed area', () => {
    const text = strings(bay())
    for (const s of text) assert.doesNotMatch(s, /annexed area/i, s)
    assert.ok(text.some((s) => /placed Bay Hill Estates under a planned unit development \(PUD\) overlay/.test(s)))
  })

  it('cite Resolution 46, 2025 at its own document in the City’s records', () => {
    const res = SOURCES['pbg-res-46-2025']
    assert.ok(res, 'in the source register')
    assert.match(res.url, /^https:\/\/lf\.pbgfl\.com\/WebLink\/DocView\.aspx\?id=5829516&dbid=4&repo=CityofPalmBeachGardens$/)
    assert.ok(bay().sources.includes(res))
  })

  // Shared City sources (ruling R16), across every flagship.
  it('every flagship cites the zoning map from the register, and no guide file carries its own copy', () => {
    const map = SOURCES['pbg-zoning-map']
    assert.deepEqual(map, { label: 'City of Palm Beach Gardens: zoning map (PDF created June 2026)', url: 'https://pbgfl.gov/DocumentCenter/View/21754/Color_Blind_Zoning_06032025v2' })
    for (const slug of PAGES) assert.ok(guide(slug).sources.includes(map), `${slug} cites SOURCES['pbg-zoning-map']`)
    for (const f of ['steeplechase', 'horseshoeAcres', 'bayHillEstates', 'preserveAtBayHillEstates', 'rusticLakes']) {
      const src = readFileSync(`src/lib/localGuides/${f}.ts`, 'utf8')
      assert.doesNotMatch(src, /Color_Blind_Zoning|lf\.pbgfl\.com/, `${f}.ts`)
    }
  })

  it('a page that says what the stable rules are somewhere cites the City Code', () => {
    for (const slug of PAGES) {
      if (!strings(guide(slug)).some((s) => /private stable is (not )?a listed use/i.test(s))) continue
      assert.ok(guide(slug).sources.includes(SOURCES['pbg-code-78-159']), `${slug} cites Sec. 78-159`)
    }
  })

  it('each links to the other and to the Bay Hill vs Preserve comparison', () => {
    const comparison = `${HUB_PATH}/bay-hill-estates-vs-preserve-at-bay-hill-estates`
    assert.ok(hrefs(bay()).includes('/communities/preserve-at-bay-hill-estates'))
    assert.ok(hrefs(pre()).includes('/communities/bay-hill-estates'))
    for (const g of [bay(), pre()]) assert.ok(hrefs(g).includes(comparison), `${g.slug} links to the comparison`)
  })

  it('Bay Hill links to /communities/pga-national for the course relationship and does not restate PGA National’s own facts', () => {
    const src = readFileSync('src/lib/communities.ts', 'utf8')
    assert.ok(src.includes("slug: 'pga-national'"), 'the PGA National hub exists')
    const golf = bay().sections.find((s) => (s.links ?? []).some((l) => l.href === '/communities/pga-national'))
    assert.ok(golf, 'a section links to the PGA National hub')
    assert.match(`${golf.title} ${(golf.paragraphs ?? []).join(' ')}`, /course|golf/i, 'from the golf section')
    // Distinctive facts from the PGA National hub file: the old course's opening, its
    // designer, the resort's acreage and hole count. None belongs on this page.
    const tripleStick = COURSES.find((c) => c.name.startsWith('Triple Stick'))!
    const pgaOwn = [
      tripleStick.opened,
      tripleStick.designer.split(' originally')[0],
      tripleStick.note.match(/Part of PGA National since \d{4}/)![0],
      HUB_FACTS.find((f) => f.label === 'Size')!.value.match(/[\d,]+ acres/)![0],
      HUB_FACTS.find((f) => f.label === 'Golf')!.value.match(/\d+ holes/)![0],
    ]
    assert.deepEqual(pgaOwn, ['1984, as Stonewall', 'Karl Litten', 'Part of PGA National since 1988', '2,340 acres', '79 holes'])
    for (const s of strings(bay())) for (const p of pgaOwn) assert.ok(!s.includes(p), `restates "${p}": ${s}`)
  })

  it('Bay Hill never implies the course is playable today, and dates its opening', () => {
    const text = strings(bay())
    for (const s of text) assert.doesNotMatch(s, /course is (now )?open|now open|open for play|playable|tee times?|play the course today/i, s)
    const opening = text.filter((s) => /late fall 2026/i.test(s))
    assert.ok(opening.length > 0, 'states the operator’s opening date')
    for (const s of opening) assert.match(s, /December 16, 2026/, `dated: ${s}`)
  })

  it('Bay Hill renders the county lot record as it is, names no owner of the vacant block, and leaves Vintage Oaks out', () => {
    // The course land's owner of record may be named (Task 6c ledger); the Pod 3 developer and its principals never are.
    for (const s of strings(bay())) assert.doesNotMatch(s, /over an acre|more than an acre|\bLLC\b|Vintage Oaks|Kovvan|Kovach|Vanzutphen/i, s)
    for (const s of strings(bay()).filter((x) => /HP Palm Beach/.test(x))) assert.match(s, /HP Palm Beach Investment LP/, s)
    assert.match(bay().quickFacts.find((r) => r.label === 'Lot sizes')!.value, /^1\.00 acre at the median/)
  })

  it('Bay Hill dates its septic statement to the City’s 2017 review or asks', () => {
    // A year or a question; "records" or "permit" alone is not enough (ruling R16).
    for (const p of prose(bay())) {
      for (const sentence of sentences(p)) {
        if (/\bseptic\b/i.test(sentence)) assert.match(sentence, /\b(19|20)\d{2}\b|\bask\b|\?|\bwhether\b/i, sentence)
      }
    }
  })

  it('both make horse-keeping a question for the City under the PUD, never allowed or not allowed', () => {
    for (const g of [bay(), pre()]) {
      const text = strings(g).join('\n')
      assert.match(text, /planned unit development/i, g.slug)
      assert.match(text, /ask the City/i, g.slug)
      assert.ok(!g.quickFacts.some((r) => r.label === 'Horses'), `${g.slug}: no horse row`)
      for (const s of strings(g)) assert.doesNotMatch(s, /(horses|stables?) (are|is) (not )?(allowed|permitted|prohibited)/i, `${g.slug}: ${s}`)
    }
    // R11 wording on Bay Hill (Task 6c): "not a listed use" only for RL-3, and only beside the City question.
    for (const s of strings(pre())) assert.doesNotMatch(s, /not a listed use/i, s)
    for (const s of strings(bay())) for (const sentence of sentences(s)) if (/not a listed use/i.test(sentence)) assert.match(sentence, /RL-3/, sentence)
    assert.ok(strings(bay()).some((s) => /a private stable is a listed use only in the AR and AE districts; it is not a listed use in RL-3/.test(s)))
  })

  it('never call The Preserve gated, and never state its sewer', () => {
    for (const s of strings(pre())) {
      assert.doesNotMatch(s, /\bgated\b|guard[- ]?gate|gatehouse|guard booth|staffed/i, s)
    }
    for (const p of prose(pre())) {
      for (const sentence of sentences(p)) {
        if (/\b(sewer|septic)\b/i.test(sentence)) assert.match(sentence, /\bask\b|whether/i, sentence)
      }
    }
    assert.ok(!pre().quickFacts.some((r) => r.label === 'Gate' || r.label === 'Sewer'))
  })

  it('The Preserve states its golf clause no stronger than §11.1 (no vested right, not "no right"; final wave I-1)', () => {
    for (const s of strings(pre())) assert.doesNotMatch(s, /gives (you )?no right/i, s)
    const text = strings(pre()).join('\n')
    assert.match(text, /does not by itself give you a vested right or easement to use the golf and sports properties it names/)
    const faq = pre().faqs.find((f) => /golf course/i.test(f.q))!
    assert.match(faq.a, /does not by itself give you a vested right or easement to use the golf and sports properties it names/)
  })

  it('mention Avenir only as a nearby development, through its page here', () => {
    assert.ok(readFileSync('src/lib/communities.ts', 'utf8').includes("slug: 'avenir'"))
    assert.ok(hrefs(bay()).includes('/communities/avenir'))
    for (const h of [...hrefs(bay()), ...hrefs(pre())]) assert.doesNotMatch(h, /^https?:/, `internal links only: ${h}`)
  })

  it('cite the course operator only as a source the page shows without a link', () => {
    const op = bay().sources.find((s) => s.url === SOURCES['triple-stick'].url)
    assert.ok(op, 'Bay Hill cites the operator for the course facts')
    assert.ok(isNoLinkUrl(op.url), 'the operator domain is on the no-link list')
  })
})

describe('Bay Hill Estates rebuild from the deep-dive ledger (Task 6c)', () => {
  const bay = () => guide('bay-hill-estates')
  const pre = () => guide('preserve-at-bay-hill-estates')
  /** Rendered copy only: the scope objects carry internal evidence notes that never render. */
  const copy = (g: LocalGuide) => strings({ ...g, listings: { ...g.listings, scope: undefined }, land: g.land && { ...g.land, scope: undefined }, sold: undefined })
  const OFFICIAL = /^https:\/\/(www\.)?(pbcpao\.gov|discover\.pbc\.gov|gis\.pbcgov\.org|services\d?\.arcgis\.com|pbgfl\.gov|lf\.pbgfl\.com|palmbeachgardensfl-energovweb\.tylerhost\.net|search\.sunbiz\.org|maps\.floridahealth\.gov|library\.municode\.com|swagit-attachments\.granicus\.com|router\.project-osrm\.org|erec\.mypalmbeachclerk\.com)\//

  it('keeps the template order: sections from the map through history, homes, golf, Pod 3, zoning and utilities to the comparisons', () => {
    assert.deepEqual(bay().sections.map((s) => s.id), ['location', 'history', 'homes', 'triple-stick', 'membership', 'preserve', 'pod-3', 'zoning', 'utilities', 'buying', 'compare'])
    assert.equal(bay().sections[0].map, true, 'the map leads the content sections')
    assert.equal(bay().factsBelowListings, true, 'quick facts follow the listings')
  })

  it('states the corrected counts: 297 homesites, 254 homes, 43 vacant, 1.36 acres at most', () => {
    const text = copy(bay()).join('\n')
    for (const x of [/297 homesites/, /254 (with a home|homes)/, /43 (vacant|with no recorded home)/, /43 with no recorded home/, /1\.36 acres/, /194 of the 297/]) assert.match(text, x)
    assert.equal(bay().quickFacts.find((r) => r.label === 'Homes')?.value, '254 homes and 43 lots with no recorded home')
    assert.match(bay().quickFacts.find((r) => r.label === 'Lot sizes')!.value, /0\.99 to 1\.36 overall/)
  })

  it('carries none of the superseded figures or wording', () => {
    for (const g of [bay(), pre()]) {
      for (const s of copy(g)) {
        assert.doesNotMatch(s, /\b298\b|\b44 vacant|44 of the|single owner|one outlier|separate community in the county/i, `${g.slug}: ${s}`)
        assert.doesNotMatch(s, /6\.76/, `${g.slug}: ${s}`)
        // 10.42 acres is Tract R, a tract, never a lot.
        for (const sentence of sentences(s)) if (/10\.42/.test(sentence)) assert.match(sentence, /Tract R/, sentence)
      }
    }
  })

  it('says the Pod 3 section is held by one developer and its principals, naming no individual', () => {
    assert.ok(copy(bay()).some((s) => /held by one developer and its principals since 2023/.test(s)))
  })

  it('never calls the course open or playable; every opening statement is the operator’s, dated', () => {
    for (const s of strings(bay())) {
      assert.doesNotMatch(s, /course (is|has) (now )?open|now open|open for play|playable|tee times?|is open\b/i, s)
      for (const sentence of sentences(s)) {
        if (!/\b(open|opens|opened|opening)\b/i.test(sentence) || !/course|Triple Stick|club/i.test(sentence)) continue
        assert.match(sentence, /December 16, 2026/, sentence)
        assert.match(sentence, /late fall 2026/i, sentence)
      }
    }
  })

  it('dates the City record on the course and keeps the clubhouse approval in review', () => {
    const text = copy(bay()).join('\n')
    for (const x of [/ADMN-26-01-0052/, /ADMN-26-04-0066/, /SPLA-26-10-0009/]) assert.match(text, x)
    // Page copy, not the source labels (the EnerGov citation lists the record numbers).
    for (const sentence of copy({ ...bay(), sources: [] }).flatMap(sentences).filter((x) => /SPLA-26-10-0009/.test(x))) assert.match(sentence, /in review/i, sentence)
  })

  it('states mandatory association membership from the 2002 articles, and puts the golf right as a question', () => {
    const text = copy(bay()).join('\n')
    assert.match(text, /February 22, 2002/)
    assert.match(text, /whether owning a home brings any right, priority or obligation to join/)
    for (const s of copy(bay())) assert.doesNotMatch(s, /homeowners? (get|receive|are entitled to)|membership (is included|comes with the home)/i, s)
  })

  it('applies Pod 3’s standards to Pod 3 only, and its sewer to Pod 3 only', () => {
    for (const sentence of copy(bay()).flatMap(sentences)) {
      if (/NFPA 13D|100 feet wide|35%|36 feet|lift station|force main/i.test(sentence)) assert.match(sentence, /Pod 3/, sentence)
    }
  })

  it('has 12 to 18 substantive FAQs, rendered as FAQPage data by the template', () => {
    const n = bay().faqs.length
    assert.ok(n >= 12 && n <= 18, `${n} FAQs`)
    for (const f of bay().faqs) assert.ok(f.a.split(/\s+/).length >= 20, `thin answer: ${f.q}`)
    assert.equal(new Set(bay().faqs.map((f) => f.q)).size, n, 'questions are unique')
    assert.match(readFileSync('src/components/LocalGuideLanding.tsx', 'utf8'), /'@type': 'FAQPage'/)
  })

  it('cites only official records by link; the operator and the resort’s release are named without a link', () => {
    for (const s of bay().sources) {
      if (isNoLinkUrl(s.url)) continue
      assert.match(s.url, OFFICIAL, `${s.label}: ${s.url}`)
    }
    for (const id of ['triple-stick', 'salamander-pga-2026-09-16']) {
      assert.ok(bay().sources.includes(SOURCES[id]), `cites ${id}`)
      assert.ok(isNoLinkUrl(SOURCES[id].url), `${id} is never linked`)
    }
    for (const id of ['sunbiz-bhe-poa', 'pbc-r-83-1040', 'pbc-r-83-1041', 'pbc-r-2004-2429', 'pbc-r-2010-0442', 'pbg-res-59-2024', 'pbg-pod3-site-plan', 'pbg-energov', 'pao-course-parcel', 'pao-details']) {
      assert.ok(bay().sources.includes(SOURCES[id]), `cites ${id}`)
    }
    assert.equal(new Set(bay().sources.map((s) => s.url)).size, bay().sources.length, 'source urls are unique (they key the list)')
    assert.match(bay().disclaimer, /^Last verified December 16, 2026\./)
  })

  it('links only to verified internal pages, and to none of the batch-2 places', () => {
    const h = hrefs(bay())
    for (const x of ['/communities/palm-beach-gardens', '/communities/steeplechase', '/communities/horseshoe-acres', '/communities/rustic-lakes', '/communities/preserve-at-bay-hill-estates', '/communities/avenir', '/communities/pga-national', HUB_PATH]) assert.ok(h.includes(x), x)
    assert.ok(h.some((x) => x.startsWith('/private-schools')), 'private school directory')
    for (const x of h) assert.doesNotMatch(x, /^https?:|jupiter-farms|palm-beach-country-estates|old-marsh/, x)
    for (const s of copy(bay())) assert.doesNotMatch(s, /Jupiter Farms|Palm Beach Country Estates|Old Marsh|shopping|restaurant|dining/i, s)
  })

  it('fix round 1 (R27): qualified membership, Pod 3 wording, dated vacant counts, no method note', () => {
    const g = bay()
    const text = copy(g).join('\n')
    assert.doesNotMatch(text, /that we reviewed|we reviewed|we read/i)
    assert.match(text, /For a lot subject to the declaration, membership (in the association )?is mandatory/)
    const faq = g.faqs.find((f) => /mandatory/i.test(f.q))!
    assert.doesNotMatch(faq.a, /^Yes\b/)
    assert.match(faq.a, /subject to the declaration/)
    assert.match(text, /mail kiosk or individual delivery/)
    for (const sentence of copy(g).flatMap(sentences)) if (/35%/.test(sentence)) assert.match(sentence, /up to 35%/, sentence)
    assert.match(text, /recorded the development as inside the county utility’s service area/)
    assert.match(g.land!.intro, /on the county roll as of December 14, 2026/)
    for (const f of g.faqs.filter((x) => /43 vacant/.test(x.a))) assert.match(f.a, /on the county roll as of December 14, 2026/, f.q)
    assert.match(g.meta.description, /297 homesites of about an acre/)
  })

  it('The Preserve page carries the Sunbiz name and the Phase II relationship', () => {
    const text = copy(pre()).join('\n')
    assert.match(text, /The Preserve at Bay Hill Estates Homeowners Association, Inc\./)
    assert.doesNotMatch(text, /Preserve at Bay Hill Estates HOA/)
  })
})

describe('Rustic Lakes (Task 7)', () => {
  const rl = () => guide('rustic-lakes')
  /** The page's own copy: the scope objects carry internal evidence notes that never render. */
  const copy = (g: LocalGuide) => strings({ ...g, listings: { ...g.listings, scope: undefined }, land: g.land && { ...g.land, scope: undefined }, sold: undefined })
  /** Prose plus the listing, land and sold intros and the meta description. */
  const body = (g: LocalGuide) => [...prose(g), g.listings.intro, g.land?.intro ?? '', g.soldNote ?? '', g.meta.description]

  it('Rustic Lakes is classed equestrian only if its equestrian fact is allowed or restricted', () => {
    const r = getEstate('rustic-lakes')!
    // The fact is the City's use table: AR and AE list a private stable (pbg-code-78-159).
    assert.equal(r.facts.equestrian?.value, 'allowed')
    assert.equal(r.facts.equestrian?.source, 'pbg-code-78-159')
    assert.deepEqual(r.lifestyles, deriveLifestyles(r.facts))
    assert.ok(r.lifestyles.some((l) => l.key === 'equestrian'))
    // Without a supporting fact the class goes.
    for (const value of [undefined, 'not-allowed'] as const) {
      const facts = { ...r.facts, equestrian: value ? { ...r.facts.equestrian!, value } : undefined }
      assert.ok(!deriveLifestyles(facts).some((l) => l.key === 'equestrian'), String(value))
    }
    // On every flagship, the eyebrow, h1 and meta title say "equestrian" or "horse(s)" only where the fact supports it ("Horseshoe" is a name).
    for (const slug of PAGES) {
      const g = guide(slug)
      const head = `${g.eyebrow} ${g.h1} ${g.meta.title}`
      const eq = getEstate(slug)!.facts.equestrian?.value
      if (/\bequestrian\b|\bhorses?\b/i.test(head)) assert.ok(eq === 'allowed' || eq === 'restricted', `${slug}: ${head}`)
    }
  })

  it('draws its edge from county parcel records and never cites a plat book and page', () => {
    for (const s of strings(rl())) assert.doesNotMatch(s, /Plat Book|\bPB\s?\d|135\s?\/\s?99|recorded plat outlines/i, s)
    assert.ok(
      copy(rl()).some((s) => /county parcel records/i.test(s) && /no recorded plat/i.test(s)),
      'says plainly that the edge comes from parcel records, not a recorded plat',
    )
    assert.equal(rl().map?.boundary, RUSTIC_LAKES_BOUNDARY)
    // Its own edge is credited to parcel records; the plat outlines named are the neighbours'.
    assert.match(rl().map!.attribution, /parcel records for Rustic Lakes/i)
    assert.equal(getEstate('rustic-lakes')!.facts.lots?.value.approximate, true)
  })

  it('frames every figure from the inferred lot set as approximate or as the county’s figures', () => {
    // Counts, splits and acreages that rest on the inferred parcel set (fix round 1, I2).
    const figure = /(?<![\d.])(68|59|9|329|63|52)(?![\d]|\.\d)|(?<![\d.])(4\.99|4\.21|5\.00|2\.00|11\.35|329\.4)(?![\d])/
    const framed = /\babout\b|\bby the county’s (figures|records|land-use codes)\b|\bcounted here\b/i
    for (const p of body(rl())) {
      for (const sentence of sentences(p)) {
        if (figure.test(sentence)) assert.match(sentence, framed, sentence)
      }
    }
  })

  it('treats the association’s existence and status as a buyer question (fix round 1, I1)', () => {
    // Its legal name and status are unsettled (research, "Not on the page"): no sentence
    // may present an association as existing or active, and the City list is not cited.
    // Rendered text only: ids such as the section id 'association' are not copy.
    for (const s of copy(rl()).filter((x) => /\s/.test(x))) {
      assert.doesNotMatch(s, /self-managed|professionally managed/i, s)
      for (const sentence of sentences(s)) {
        if (/\bassociations?(’s)?\b/i.test(sentence)) assert.match(sentence, /\bwhether\b|\bask\b|\?/i, sentence)
      }
    }
    assert.ok(!rl().sources.includes(SOURCES['pbg-hoa-list']), 'the City association list is not cited')
  })

  it('cites note 75(a) for the commercial-stable standards', () => {
    for (const s of copy(rl())) {
      for (const sentence of sentences(s)) {
        if (/commercial stable/i.test(sentence) && /note 75/i.test(sentence)) assert.match(sentence, /note 75\(a\)/, sentence)
      }
    }
    assert.match(readFileSync('docs/estates-acreage-research.md', 'utf8'), /\| Stable, Commercial \| P \| C\* \|/)
  })

  it('keeps the county’s count of lots without a home apart from its vacant land-use code', () => {
    // 9 lots have no recorded home; the land-use codes class 4 as vacant. Never "4 vacant lots".
    for (const s of copy(rl())) {
      for (const sentence of sentences(s)) {
        if (/\b(4|four)\b(?!\.\d)[^.]*\bvacant\b|\bvacant\b[^.]*\b(4|four)\b(?!\.\d)/i.test(sentence)) assert.match(sentence, /land[- ]use/i, sentence)
      }
    }
    assert.equal(rl().quickFacts.find((r) => r.label === 'Homes')?.value, 'About 59 homes and 9 lots with no recorded home')
  })

  it('never calls Rustic Lakes gated', () => {
    // Sentence by sentence: only a sentence whose subject is another community may name a gate.
    for (const s of copy(rl())) {
      for (const sentence of sentences(s)) {
        if (/^(Bay Hill Estates|Steeplechase)\b/.test(sentence)) continue
        assert.doesNotMatch(sentence, /\bgated\b|guard[- ]?gate|gatehouse|guard booth|staffed/i, sentence)
      }
    }
    assert.equal(getEstate('rustic-lakes')!.facts.gate, undefined)
    assert.ok(!rl().quickFacts.some((r) => r.label === 'Gate'))
  })

  it('names no association', () => {
    assert.equal(getEstate('rustic-lakes')!.facts.association, undefined)
    assert.ok(!rl().quickFacts.some((r) => r.label === 'Association'))
    for (const s of copy(rl())) assert.doesNotMatch(s, /\bInc\b|Property Owners Association|Homeowners Association|\bPOA\b|\bHOA\b/, s)
  })

  it('never describes Rustic Lakes as part of Ibis, and shades its neighbours only in the neutral tone', () => {
    for (const s of copy(rl())) assert.doesNotMatch(s, /Pineapple Park|part of Ibis|in Ibis|within Ibis|Ibis[’']s/i, s)
    const zones = rl().map?.zones ?? []
    assert.deepEqual(zones.map((z) => z.rings), [BAY_HILL_ESTATES_BOUNDARY, PRESERVE_AT_BAY_HILL_ESTATES_BOUNDARY])
    for (const z of zones) assert.equal(z.tone, 'context', z.label)
  })

  it('says plainly it is in the City of Palm Beach Gardens with a West Palm Beach mailing address', () => {
    const g = rl()
    assert.equal(g.citySlug, 'palm-beach-gardens')
    assert.equal(g.locality, 'West Palm Beach')
    assert.equal(g.postalCode, '33412')
    assert.match(g.intro, /City of Palm Beach Gardens, with a West Palm Beach mailing address/)
    assert.equal(g.quickFacts.at(-1)?.value, 'City of Palm Beach Gardens (West Palm Beach mailing address, ZIP 33412)')
  })

  it('every page whose sewer fact predates 2020 dates each septic statement or asks', () => {
    const old = PAGES.filter((slug) => {
      const f = getEstate(slug)!.facts.sewer
      return f !== undefined && f.asOf < DATE_IN_COPY_BEFORE
    })
    assert.deepEqual(old, ['bay-hill-estates', 'rustic-lakes'])
    for (const slug of old) {
      for (const p of body(guide(slug))) {
        for (const sentence of sentences(p)) {
          if (/\b(septic|wells?)\b/i.test(sentence) && /2017|City Engineer/i.test(sentence)) assert.match(sentence, /\b2017\b/, `${slug}: ${sentence}`)
          if (/\bseptic\b/i.test(sentence)) assert.match(sentence, /\b(19|20)\d{2}\b|\bask\b|\?|\bwhether\b/i, `${slug}: ${sentence}`)
        }
      }
    }
  })

  it('states the stable rules as the City Code states them, and cites it', () => {
    const text = copy(rl()).join('\n')
    assert.match(text, /private stable is a permitted use/)
    assert.match(text, /12 stalls or fewer/)
    assert.match(text, /Sec\. 78-159/)
    assert.match(text, /covenants|deed restrictions/i, 'recorded restrictions are a buyer question')
    assert.ok(rl().sources.includes(SOURCES['pbg-code-78-159']))
    for (const s of copy(rl())) {
      for (const sentence of sentences(s)) {
        if (/commercial stable/i.test(sentence)) assert.match(sentence, /five acres/, sentence)
        if (/commercial stable/i.test(sentence)) assert.match(sentence, /100 feet/, sentence)
        // The county's equestrian land-use class is a tax classification, not a permission.
        if (/classif/i.test(sentence) && /equestrian/i.test(sentence)) assert.match(sentence, /tax/i, sentence)
      }
    }
  })

  it('links to the hub, the no-mandatory-golf comparison and its neighbours, all internal', () => {
    const h = hrefs(rl())
    for (const x of [HUB_PATH, `${HUB_PATH}/estates-without-mandatory-golf-membership`, '/communities/bay-hill-estates', '/communities/preserve-at-bay-hill-estates']) {
      assert.ok(h.includes(x), x)
    }
    for (const x of h) assert.doesNotMatch(x, /^https?:/, x)
  })
})

describe('estateFactSources (Task 5b)', () => {
  const s = () => getEstate('steeplechase')!
  const defined = (list: { label: string; url: string }[]) => list.every((x) => x && typeof x.url === 'string')

  it('a utility-only water row (no water fact) cites the utility and does not throw', () => {
    const base = s()
    assert.ok(base.facts.waterUtility, 'Steeplechase has a water utility fact')
    const { water: _w, ...rest } = base.facts
    const utilityOnly: EstateCommunity = { ...base, facts: rest }
    assert.ok(estateQuickFacts(utilityOnly).some((r) => r.label === 'Water'), 'the utility still renders a Water row')
    const list = estateFactSources(utilityOnly)
    assert.ok(defined(list), 'every source resolves')
    assert.ok(list.includes(SOURCES[base.facts.waterUtility!.source]))
  })

  it('a water fact that is not renderable is not cited; the utility behind the row is', () => {
    const base = s()
    const bad: EstateCommunity = { ...base, facts: { ...base.facts, water: { ...base.facts.water!, source: 'no-such-source' as never } } }
    const list = estateFactSources(bad)
    assert.ok(defined(list), 'every source resolves')
    assert.ok(list.includes(SOURCES[base.facts.waterUtility!.source]))
    assert.ok(defined(estateFactSources({ ...base, facts: { ...base.facts, water: { ...base.facts.water!, asOf: 'someday' } } })), 'an undated water fact: every source resolves')
  })

  it('a renderable water fact cites both the water record and the utility, as before', () => {
    const base = s()
    const list = estateFactSources(base)
    assert.ok(list.includes(SOURCES[base.facts.water!.source]))
    assert.ok(list.includes(SOURCES[base.facts.waterUtility!.source]))
  })
})

describe('guide map zones', () => {
  it('keep today’s airport-noise style by default', () => {
    assert.deepEqual(zoneStyle('light'), {
      color: '#b4413a', weight: 2, opacity: 0.85, dashArray: '6 5', fillColor: '#b4413a', fillOpacity: 0.17,
      swatchBorder: '#b4413a', swatchFill: 'rgba(180,65,58,0.2)',
    })
    assert.deepEqual(zoneStyle('strong'), {
      color: '#b4413a', weight: 2, opacity: 0.85, dashArray: '6 5', fillColor: '#b4413a', fillOpacity: 0.3,
      swatchBorder: '#b4413a', swatchFill: 'rgba(180,65,58,0.36)',
    })
  })

  it('draw a context zone in a neutral slate, lighter than either noise tone', () => {
    const c = zoneStyle('context')
    assert.notEqual(c.color, '#b4413a')
    assert.notEqual(c.fillColor, '#b4413a')
    assert.doesNotMatch(c.swatchFill, /180,65,58/)
    assert.ok(c.fillOpacity < zoneStyle('light').fillOpacity)
  })

  it('both map components take their zone colours from zoneStyle', () => {
    for (const f of ['src/components/localGuide/LocalGuideMapCanvas.tsx', 'src/components/localGuide/LocalGuideMap.tsx']) {
      const src = readFileSync(f, 'utf8')
      assert.match(src, /zoneStyle\(z\.tone\)/, f)
      assert.doesNotMatch(src, /b4413a|180,\s?65,\s?58/i, f)
    }
  })

  it('every other guide still uses a noise tone (nothing else changed to context)', () => {
    for (const g of LOCAL_GUIDES) {
      if ((PAGES as string[]).includes(g.slug)) continue
      for (const z of g.map?.zones ?? []) assert.ok(z.tone === 'light' || z.tone === 'strong', `${g.slug}: ${z.label}`)
    }
  })
})

describe('the land section label', () => {
  it('reads as land on pages with a land section and leaves other guides alone', () => {
    const page = readFileSync('src/components/LocalGuideLanding.tsx', 'utf8')
    const land = page.slice(page.indexOf('function LandSection'))
    assert.match(land, /landViewAllLabel\(land\)/)
    assert.doesNotMatch(land.slice(0, land.indexOf('\n}\n')), /\{viewAllLabel\(land\.scope\)\}/)
    assert.match(page, /See all \$\{land\.noun\} for sale →/)
  })
})

describe('final fix wave (ruling R30)', () => {
  const sentences = (s: string) => s.split(/(?<=[.;:])\s+/)
  const OTHERS = PAGES.filter((p) => p !== 'bay-hill-estates')
  const vacantOf = (slug: string) => getEstate(slug)!.facts.lots!.value.vacant ?? 0

  it('the build’s count of lots without a recorded home is never called vacant on the county roll, Bay Hill aside', () => {
    for (const p of OTHERS) {
      for (const s of strings(guide(p))) {
        for (const x of sentences(s)) assert.ok(!(/\bvacant\b/i.test(x) && /county roll/i.test(x)), `${p}: ${x}`)
        const n = vacantOf(p)
        if (n > 0) assert.doesNotMatch(s, new RegExp(`\\b${n} vacant\\b`), `${p}: ${s}`)
      }
    }
    assert.match(strings(guide('steeplechase')).join(' '), /10 lots with no recorded home|10 without a recorded home/)
    assert.match(strings(guide('horseshoe-acres')).join(' '), /2 (of the 152 lots )?(lots )?(with no|without a) recorded home/)
  })

  it('Bay Hill keeps "on the county roll" only with the dated figure that equals the roll’s VACANT code (ledger Q7)', () => {
    // Ledger §6: homesite = SINGLE FAMILY or VACANT; all 448 SINGLE FAMILY parcels in the
    // three sections have a year built, so the 43 without one are exactly the VACANT code.
    assert.equal(vacantOf('bay-hill-estates'), 43)
    for (const s of strings(guide('bay-hill-estates'))) {
      for (const x of sentences(s)) {
        if (/\bvacant\b/i.test(x) && /county roll/i.test(x)) {
          assert.match(x, /\b43\b/, x)
          assert.match(x, /as of December 14, 2026/, x)
        }
      }
    }
  })

  it('quick facts state homes and lots with no recorded home, never "vacant lots"', () => {
    assert.equal(estateQuickFacts('steeplechase').find((r) => r.label === 'Homes')?.value, '314 homes and 10 lots with no recorded home')
    assert.equal(estateQuickFacts('horseshoe-acres').find((r) => r.label === 'Homes')?.value, '150 homes and 2 lots with no recorded home')
    assert.equal(estateQuickFacts('preserve-at-bay-hill-estates').find((r) => r.label === 'Homes')?.value, '194 homes')
    for (const c of ESTATES) for (const r of estateQuickFacts(c)) assert.doesNotMatch(r.value, /vacant|county roll/i, `${c.slug}: ${r.value}`)
  })

  it('a median of exactly 1.00 reads "acre"; any other value "acres"', () => {
    assert.match(estateQuickFacts('steeplechase').find((r) => r.label === 'Lot sizes')!.value, /^1\.07 acres at the median/)
    const c = getEstate('steeplechase')!
    const at = (medianAcres: number): EstateCommunity => ({ ...c, facts: { ...c.facts, lots: { ...c.facts.lots!, value: { ...c.facts.lots!.value, medianAcres } } } })
    assert.match(estateFactRows(at(1), 'lots')[1].value, /^1\.00 acre at the median/)
    assert.match(estateFactRows(at(0.999), 'lots')[1].value, /^1\.00 acre at the median/)
    assert.match(estateFactRows(at(2), 'lots')[1].value, /^2\.00 acres at the median/)
    for (const g of PAGES) for (const s of strings(guide(g))) assert.doesNotMatch(s, /\b1\.00 acres\b/, `${g}: ${s}`)
  })

  it('no page generalises about buyers; the Steeplechase buying section is plain advice', () => {
    for (const p of PAGES) for (const s of strings(guide(p))) assert.doesNotMatch(s, /\bbuyers here\b|\bbuyers (weigh|want|prefer|tend|usually|often|typically)\b/i, `${p}: ${s}`)
    const buying = guide('steeplechase').sections.find((s) => s.id === 'buying')!
    assert.match(buying.paragraphs![0], /^With homes recorded from 1981 to 2025 on lots of about an acre, compare /)
  })

  it('The Preserve’s water statement is the Health Department’s inventory, not a current-service claim', () => {
    const g = guide('preserve-at-bay-hill-estates')
    const water = strings(g).filter((s) => /\b194\b/.test(s) && /water/i.test(s))
    assert.ok(water.length > 0)
    for (const s of water) assert.match(s, /(Florida Department of Health|Health Department)’s inventory lists all 194 homes/, s)
    for (const s of strings(g)) assert.doesNotMatch(s, /supplies the water to every home/, s)
  })
})
