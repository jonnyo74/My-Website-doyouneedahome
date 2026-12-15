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
import { getEstate, type EstateCommunity } from './facts.ts'
import { HUB_PATH } from './hub.ts'
import { estateFactSources, estateJurisdictionRow, estateQuickFacts } from './quickFacts.ts'
import { ESTATE_SCOPES, type EstateScopeSlug } from './scopes.ts'
import { lifestyleLabel } from './hub.ts'
import { SOURCES } from './sources.ts'
import { zoneStyle } from '../localGuides/zoneStyle.ts'

const PAGES: EstateScopeSlug[] = ['steeplechase', 'horseshoe-acres']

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
    for (const slug of PAGES) {
      const golf = estateQuickFacts(slug).find((r) => r.label === 'Golf')
      assert.equal(golf?.value, 'No golf course inside the community', slug)
    }
  })

  it('states the zoning as a listed use, never as a ban', () => {
    for (const slug of PAGES) {
      const horses = estateQuickFacts(slug).find((r) => r.label === 'Horses')!
      assert.match(horses.value, /not a listed use/)
      assert.doesNotMatch(horses.value, OVERREACH)
    }
    assert.match(estateQuickFacts('rustic-lakes').find((r) => r.label === 'Horses')!.value, /permitted use/)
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
    for (const slug of PAGES) {
      const text = strings(guide(slug)).join('\n')
      assert.match(text, /private stable is not a listed use in the RE/, slug)
      assert.match(text, /Sec\. 78-159/, slug)
      assert.match(text, /existing barn/i, `${slug}: existing barns are a buyer question`)
    }
  })

  it('say there is no golf course inside the community', () => {
    for (const slug of PAGES) assert.match(strings(guide(slug)).join('\n'), /There is no golf course inside the community/, slug)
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
      const line = strings(guide(slug)).find((s) => s.startsWith('On our estates and acreage hub'))
      assert.ok(line, `${slug} category line`)
      for (const l of getEstate(slug)!.lifestyles) assert.ok(line.includes(`“${lifestyleLabel(l.key)}”`), `${slug}: ${line}`)
    }
  })

  it('Steeplechase points to the private-school directory and names no school', () => {
    const g = guide('steeplechase')
    assert.ok(hrefs(g).some((h) => h.startsWith('/private-schools')))
    for (const s of strings(g)) assert.doesNotMatch(s, /\b(Academy|Elementary|Middle School|High School|Prep)\b/, s)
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
