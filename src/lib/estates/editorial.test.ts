// Estates & acreage editorial overhaul (2026-12-16): the template opt-ins, the copy
// rules and the fact-preservation check.
//
// factsPreserved compares each page with fixtures/factTokens.before.json, taken from
// the live copy (PR #304, main d5ac82f) before the accuracy pass changed any of it:
// every number and year that was on a page must still be on it, in the main text, a
// "How we know" panel or the sources.
//
// The copy rules run only for pages in EDITED. Task C of the accuracy plan
// (docs/superpowers/plans/2026-12-16-estates-accuracy.md) adds all ten page keys
// (a guide slug, 'hub', or a comparison slug) when it lands its fixes.

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { register } from 'node:module'
import { describe, it } from 'node:test'
import before from './fixtures/factTokens.before.json' with { type: 'json' }
import { getLocalGuide, LOCAL_GUIDES } from '../localGuides/index.ts'
import type { LocalGuide } from '../localGuides/types.ts'
import { valuationLabel } from '../localGuides/valuationLabel.ts'
import {
  AUTHOR_NOTE,
  BANNED_PHRASES,
  editorialViolations,
  ESTATE_GUIDE_SLUGS,
  comparisonCopy,
  factPageTexts,
  factTokens,
  HOW_WE_KNOW,
  hubCopy,
  HUB_KEY,
  leafText,
  MUNICIPAL_TERMS,
  municipalViolations,
  RESEARCH_STATUS,
  textViolations,
} from './editorialRules.ts'
import { getComparison, publishedComparisons } from './comparisons.ts'

/** Page keys whose copy has passed the accuracy pass: Task C1's three guides, Task C2's two, and Task C3's hub and four comparisons. */
export const EDITED = new Set<string>([
  'steeplechase',
  'horseshoe-acres',
  'rustic-lakes',
  'bay-hill-estates',
  'preserve-at-bay-hill-estates',
  'hub',
  'steeplechase-vs-bay-hill-estates',
  'steeplechase-vs-horseshoe-acres',
  'bay-hill-estates-vs-preserve-at-bay-hill-estates',
  'estates-without-mandatory-golf-membership',
])

const FIXTURE = before as { faqCounts: Record<string, number>; tokens: Record<string, string[]> }
const guide = (slug: string): LocalGuide => {
  const g = getLocalGuide(slug)
  assert.ok(g, `no guide ${slug}`)
  return g
}
const isGuide = (key: string): boolean => (ESTATE_GUIDE_SLUGS as readonly string[]).includes(key)

describe('valuationLabel', () => {
  it('reads "my home in ..." for a name that starts with "The"', () => {
    assert.equal(valuationLabel('The Preserve at Bay Hill Estates'), 'What is my home in The Preserve at Bay Hill Estates worth?')
  })
  it('keeps the current wording for other names', () => {
    assert.equal(valuationLabel('Steeplechase'), 'What is my Steeplechase home worth?')
    assert.equal(valuationLabel('Theodore Park'), 'What is my Theodore Park home worth?')
  })
  it('the guide template uses it at both valuation buttons', () => {
    const src = readFileSync(new URL('../../components/LocalGuideLanding.tsx', import.meta.url), 'utf8')
    assert.equal(src.match(/\{valuationLabel\(name\)\}/g)?.length, 2)
    assert.doesNotMatch(src, /What is my \{name\} home worth/)
  })
})

describe('the rule lists', () => {
  it('bans the brief’s 16 phrases, either apostrophe', () => {
    assert.equal(BANNED_PHRASES.length, 16)
    for (const t of ['Whether you’re seeking', "whether you're seeking", 'It BOASTS a pool', 'a Hidden Gem']) {
      assert.ok(BANNED_PHRASES.some((re) => re.test(t)), t)
    }
  })
  it('flags research-status wording', () => {
    for (const t of ['Unconfirmed', 'could not be verified', 'we could not verify', 'data unavailable', 'not verified', 'unable to verify']) assert.match(t, RESEARCH_STATUS)
  })
  it('flags municipal terms and leaves plain buyer text alone', () => {
    const hits = ['a PUD', 'Plat 3A', 'Plat No. 2', 'plat book 105', 'PB 105', 'Resolution 46', 'Res. No. 12', 'Ord. 12', 'Ordinance 7', 'the PCN', '52414214070010000', 'AR zoning', 'RE district', 'RL-1 lots', 'Sec. 78-159', 'Section 78-159', 'F.S.', 'F.S.A.', 'Fla. Stat.', 'OR 12345/678', 'SPLA-', 'PPUD', 'SP-1', 'Table 21']
    for (const t of hits) assert.ok(MUNICIPAL_TERMS.some((re) => re.test(t)), t)
    const misses = [
      'One-acre homesites with homes built from 1981 to 2025.',
      'Are horses allowed? Ask about the zoning and the deed restrictions.',
      // Near misses for the statute, book/page and table patterns.
      'Lots of one or 2 acres',
      'one or 1/2 acre lots',
      'the FSA loan program',
      'F. Scott Road',
      'a table of homes',
      'Table of contents',
      'table 3 shows the lots',
      // And for the section pattern.
      'a section of 78 homes',
      'Section 8 housing',
    ]
    for (const t of misses) {
      const hit = MUNICIPAL_TERMS.find((re) => re.test(t))
      assert.equal(hit, undefined, `"${t}" matched ${hit}`)
    }
  })
})

describe('factTokens', () => {
  it('takes integers of 10 or more, decimals and years, without thousands separators', () => {
    assert.deepEqual(factTokens('1,673 lots in 2005, about 1.07 acres, Pod 3, 0.50 to 0.59, 2005'), ['0.50', '0.59', '1.07', '1673', '2005'])
  })
  it('keeps numbers that follow a comma with no space, and long parcel numbers whole', () => {
    assert.deepEqual(factTokens('[2005,2009] 52414214070010000'), ['2005', '2009', '52414214070010000'])
  })
  it('reads data through leafText, so a JSON number list does not merge into one "thousands" number', () => {
    assert.deepEqual(factTokens(JSON.stringify([159, 100])), ['159100'], 'the trap leafText avoids')
    assert.deepEqual(factTokens(leafText({ a: [159, 100], b: 'about 3,600 square feet' })), ['100', '159', '3600'])
  })
})

// The hero facts and the author line go onto each guide when Task C of the accuracy
// plan lands its fixes (its slug joins EDITED); until then the check is skipped for
// that guide. factsBelowListings is already set on all five.
const PAGE_OPT_INS = (slug: string) => (EDITED.has(slug) ? {} : { skip: 'heroFacts and authorNote are set on the guide in Task C' })

describe('estate guides: template opt-ins', () => {
  for (const slug of ESTATE_GUIDE_SLUGS) {
    it(`${slug}: 2 to 4 hero facts, each value 40 characters or fewer`, PAGE_OPT_INS(slug), () => {
      const facts = guide(slug).heroFacts
      assert.ok(facts, `${slug} has no heroFacts`)
      assert.ok(facts.length >= 2 && facts.length <= 4, `${slug} has ${facts.length} hero facts`)
      for (const f of facts) {
        assert.ok(f.label.trim() && f.value.trim(), `${slug}: empty hero fact`)
        assert.ok(f.value.length <= 40, `${slug}: hero fact "${f.value}" is ${f.value.length} characters`)
      }
    })
    it(`${slug}: quick facts follow the listings`, () => {
      assert.equal(guide(slug).factsBelowListings, true)
    })
    it(`${slug}: carries the author line`, PAGE_OPT_INS(slug), () => {
      assert.equal(guide(slug).authorNote, AUTHOR_NOTE)
    })
  }
  it('the author line is exactly John’s wording', () => {
    assert.equal(AUTHOR_NOTE, 'John Oliver has lived in Palm Beach County since 2007 and Palm Beach Gardens since 2009.')
  })
})

describe('factsPreserved: every number and year from the live pages is still there', () => {
  const now = factPageTexts()
  it('the fixture covers the five guides, the hub and the four comparisons', () => {
    assert.deepEqual(Object.keys(FIXTURE.tokens).sort(), Object.keys(now).sort())
    assert.equal(Object.keys(now).length, 10)
  })
  for (const [key, tokens] of Object.entries(FIXTURE.tokens)) {
    it(key, () => {
      assert.ok(now[key] !== undefined, `page ${key} no longer renders`)
      const have = new Set(factTokens(now[key]))
      const missing = tokens.filter((t) => !have.has(t))
      assert.deepEqual(missing, [], `${key} lost ${missing.length} fact token(s): ${missing.join(', ')}`)
    })
  }
})

describe('copy rules for rewritten pages (EDITED)', () => {
  const now = factPageTexts()
  it('EDITED names only known page keys', () => {
    for (const key of EDITED) assert.ok(key in now, `EDITED has unknown page key ${key}`)
  })
  /**
   * A guide gets every rule. The hub and a comparison get the banned-phrase and
   * research-status checks on everything they render, and the municipal-term check on
   * their main copy (hubCopy, comparisonCopy): records panels and sources are left out.
   */
  const violations = (key: string): string[] => {
    if (isGuide(key)) return editorialViolations(guide(key), FIXTURE.faqCounts[key] ?? 0)
    const main = key === HUB_KEY ? hubCopy() : comparisonCopy(getComparison(key)!)
    return [...textViolations(now[key] ?? ''), ...municipalViolations(main)]
  }
  for (const key of EDITED) {
    it(`${key}: passes the copy rules`, () => {
      const v = violations(key)
      assert.deepEqual(v, [], `${key}:\n${v.join('\n')}`)
    })
  }
  it('every published comparison and the hub are in EDITED', () => {
    assert.ok(EDITED.has(HUB_KEY))
    for (const c of publishedComparisons()) assert.ok(EDITED.has(c.slug), c.slug)
  })
})

describe('hub and comparison main copy (municipal terms)', () => {
  it('hubCopy holds the intro, the lifestyle blurbs and the shortcut cards', () => {
    const text = hubCopy().join('\n')
    assert.match(text, /side by side/)
    assert.match(text, /five or more lots without a recorded home/)
    assert.match(text, /Look at Rustic Lakes/)
  })
  it('comparisonCopy holds the intro, takeaways, the "suits you" cards and section paragraphs, never the records panels', () => {
    const c = getComparison('steeplechase-vs-horseshoe-acres')!
    const text = comparisonCopy(c).join('\n')
    assert.ok(text.includes(c.intro))
    for (const t of c.takeaways) assert.ok(text.includes(t.text))
    for (const x of c.suits ?? []) assert.ok(text.includes(x.text))
    for (const r of c.sections.flatMap((s) => s.records ?? [])) assert.ok(!text.includes(r), r)
    for (const n of c.sections.flatMap((s) => s.links ?? []).map((l) => l.note).filter(Boolean)) assert.ok(text.includes(n!), n)
  })
  it('municipalViolations flags a code section in main copy', () => {
    assert.match(municipalViolations(['Under Sec. 78-159 a stable is allowed.']).join('\n'), /municipal term/)
    assert.deepEqual(municipalViolations(['Ask what the zoning allows.']), [])
  })
})

describe('the copy rules catch what they should (synthetic guide)', () => {
  const faqs = (n: number) => Array.from({ length: n }, (_, i) => ({ q: `Question ${i + 1}?`, a: `A plain answer, number ${i + 1}.` }))
  /** A minimal guide that passes every rule; each test breaks one thing. */
  const make = (over: Partial<LocalGuide> = {}): LocalGuide =>
    ({
      slug: 'test-estates',
      name: 'Test Estates',
      eyebrow: 'Test',
      h1: 'Test Estates',
      intro: 'One-acre homesites with homes built from 1981 to 2025.',
      meta: { title: 'Test Estates', description: 'A test page.' },
      quickFacts: [],
      listings: { noun: 'homes', areaNote: '', intro: '' },
      soldNoun: 'homes',
      hero: { src: '/x.jpg', width: 1, height: 1, alt: 'A street', credit: 'Test' },
      sections: [
        {
          id: 'land',
          eyebrow: 'Land',
          title: 'What you can do with the land',
          paragraphs: ['Ask what the zoning and the deed restrictions allow.'],
          panels: [{ title: HOW_WE_KNOW, paragraphs: ['The City approved the plan by Resolution 46, 2025, under Sec. 78-159.'] }],
        },
      ],
      sell: { title: 'Selling', paragraphs: ['We can help.'], points: [] },
      related: [],
      reading: [],
      faqs: faqs(10),
      sources: [],
      disclaimer: '',
      ...over,
    }) as unknown as LocalGuide
  const base = make()
  const section = base.sections[0]

  it('the clean guide passes, with municipal terms kept inside "How we know"', () => {
    assert.deepEqual(editorialViolations(base, 16), [])
  })
  it('a banned phrase anywhere in allCopy', () => {
    const g = make({ disclaimer: 'Whether you’re seeking space or quiet, call us.' })
    assert.match(editorialViolations(g, 0).join('\n'), /banned phrase/)
    const inPanel = make({ sections: [{ ...section, panels: [{ title: HOW_WE_KNOW, paragraphs: ['This hidden gem was platted in 2005.'] }] }] })
    assert.match(editorialViolations(inPanel, 0).join('\n'), /banned phrase/)
  })
  it('research-status wording', () => {
    const g = make({ faqs: [...faqs(9), { q: 'Is there a gate?', a: 'The gate is unconfirmed.' }] })
    assert.match(editorialViolations(g, 0).join('\n'), /research-status/)
    assert.match(textViolations('Data unavailable for this lot.').join('\n'), /research-status/)
  })
  it('a municipal term in the main text, but not the same term in a "How we know" panel', () => {
    const g = make({ intro: 'Approved by Resolution 46 in 2025.' })
    assert.match(editorialViolations(g, 0).join('\n'), /municipal term .*Res/)
    const faq = make({ faqs: [...faqs(9), { q: 'Can I keep horses?', a: 'In AR zoning, yes, under Section 78-159.' }] })
    assert.equal(editorialViolations(faq, 0).filter((v) => v.startsWith('municipal term')).length, 2)
    const hero = make({ heroFacts: [{ label: 'Plan', value: 'PUD' }, { label: 'Lots', value: '34' }] })
    assert.match(editorialViolations(hero, 0).join('\n'), /municipal term/)
    assert.deepEqual(editorialViolations(base, 0), [], 'the panel holds Resolution 46 and Sec. 78-159 and passes')
  })
  it('an empty "How we know" panel', () => {
    const g = make({ sections: [{ ...section, panels: [{ title: HOW_WE_KNOW, paragraphs: ['  '], points: [] }] }] })
    assert.match(editorialViolations(g, 0).join('\n'), /empty "How we know" panel/)
  })
  it('more than 18 FAQs', () => {
    assert.deepEqual(editorialViolations(make({ faqs: faqs(18) }), 0), [])
    assert.match(editorialViolations(make({ faqs: faqs(19) }), 0).join('\n'), /19 FAQs, more than 18/)
  })
  it('fewer than 10 FAQs only where the page had 10 or more', () => {
    assert.match(editorialViolations(make({ faqs: faqs(9) }), 16).join('\n'), /9 FAQs; the page had 16/)
    assert.match(editorialViolations(make({ faqs: faqs(9) }), 10).join('\n'), /9 FAQs; the page had 10/)
    assert.deepEqual(editorialViolations(make({ faqs: faqs(6) }), 9), [])
    assert.deepEqual(editorialViolations(make({ faqs: faqs(10) }), 16), [])
  })
})

// ── "What to check" heading (ruling R11) ─────────────────────────────────────
// GuidePoints is .tsx: the test hooks resolve `@/` and transpile TSX
// (scripts/test-alias-hooks.mjs), as in table.test.ts.
register('../../../scripts/test-alias-hooks.mjs', import.meta.url)

describe('pointsHeading: a small heading above a section’s points', async () => {
  const React = await import('react')
  const { renderToStaticMarkup } = await import('react-dom/server')
  const { default: GuidePoints } = await import('../../components/localGuide/GuidePoints.tsx')
  const points = [{ title: 'Septic', text: 'Permit and service history.' }]
  const render = (heading?: string) => renderToStaticMarkup(React.createElement(GuidePoints, { points, heading }))

  it('without a heading, renders exactly the markup every guide had before', () => {
    assert.equal(
      render(),
      '<ul class="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3"><li class="rounded-2xl border border-slate-200 bg-white p-6 shadow-card"><h3 class="font-serif text-lg font-semibold text-slate-900">Septic</h3><p class="mt-2 text-sm leading-7 text-slate-600">Permit and service history.</p></li></ul>',
    )
  })
  it('with a heading, puts it directly above the cards and steps the card titles down a level', () => {
    const html = render('What to check')
    assert.match(html, /^<h3 class="[^"]*">What to check<\/h3><ul class="mt-4 grid/)
    assert.match(html, /<h4 class="font-serif text-lg font-semibold text-slate-900">Septic<\/h4>/)
    assert.doesNotMatch(html.slice(html.indexOf('<ul')), /<h3/)
  })
  it('the guide template renders section points through GuidePoints with the section’s heading', () => {
    const src = readFileSync(new URL('../../components/LocalGuideLanding.tsx', import.meta.url), 'utf8')
    assert.match(src, /<GuidePoints points=\{s\.points\} heading=\{s\.pointsHeading\} \/>/)
  })
  it('no guide outside EDITED sets a heading yet', () => {
    const others = LOCAL_GUIDES.filter((g) => !EDITED.has(g.slug)).flatMap((g) => g.sections.filter((s) => s.pointsHeading).map((s) => `${g.slug}#${s.id}`))
    assert.deepEqual(others, [])
  })
  // Task C of the accuracy plan sets "What to check" on each estate guide as it joins
  // EDITED; the guides not yet in EDITED are checked by the test above (no heading).
  it('the estate guides in EDITED head every section’s points "What to check"', () => {
    const edited = ESTATE_GUIDE_SLUGS.filter((slug) => EDITED.has(slug))
    assert.ok(edited.length > 0, 'no estate guide is in EDITED')
    for (const slug of edited) {
      for (const s of guide(slug).sections.filter((x) => x.points?.length)) assert.equal(s.pointsHeading, 'What to check', `${slug}: ${s.id}`)
    }
  })
})
