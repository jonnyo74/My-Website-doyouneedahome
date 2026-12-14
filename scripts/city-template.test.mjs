// Run with: npm test
// Guards the city page template (Batch 6): the section order around the
// listings, and the neighborhood groups in communities.ts. communities.ts
// cannot be imported in node tests, so its source is read as text.

import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'

const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n')
const page = read('src/app/communities/[slug]/page.tsx')
const data = read('src/lib/communities.ts')

test('city pages: listings, then recent sales, then the seller path, then the form', () => {
  const at = (s) => {
    const i = page.indexOf(s)
    assert.ok(i >= 0, `missing ${s}`)
    return i
  }
  const listings = at('<YlopoResultsWidget city={community.name} />')
  const sold = at('{isCity && <CitySold ')
  const sell = at('{isCity && <CitySeller ')
  const form = at('      {inquiry}\n')
  assert.ok(listings < sold && sold < sell && sell < form)
  // The form is rendered once, and never above the listings.
  assert.equal(page.match(/\{(isCity && |!isCity && )?inquiry\}/g).length, 1)
})

test('neighborhood groups only name linked neighborhoods, each once, and cover them all', () => {
  const blocks = [...data.matchAll(/slug: '([a-z-]+)',[\s\S]*?linkedNeighborhoods: \[([^\]]*)\],\n\s*neighborhoodGroups: \[\n([\s\S]*?)\n\s*\],/g)]
  assert.ok(blocks.length >= 3, 'expected groups on West Palm Beach, Palm Beach Gardens and Jupiter')
  for (const [, , linkedSrc, groupsSrc] of blocks) {
    const linked = linkedSrc.match(/'[^']+'/g).map((s) => s.slice(1, -1))
    const groups = [...groupsSrc.matchAll(/label: '([^']+)', slugs: \[([^\]]*)\]/g)].map(([, label, s]) => ({ label, slugs: s.match(/'[^']+'/g).map((x) => x.slice(1, -1)) }))
    const all = groups.flatMap((g) => g.slugs)
    assert.equal(new Set(all).size, all.length, 'a neighborhood sits in two groups')
    for (const slug of all) assert.ok(linked.includes(slug), `${slug} is grouped but not linked`)
    for (const slug of linked) assert.ok(all.includes(slug), `${slug} is linked but in no group`)
    for (const g of groups) assert.ok(g.slugs.length > 0, `${g.label} is empty`)
  }
})

test('the seller section uses existing pages only, and makes no fee claims', () => {
  const seller = read('src/components/city/CitySeller.tsx')
  for (const href of [...seller.matchAll(/href[:=] ?['"](\/[a-z0-9-]*)['"]/g)].map((m) => m[1])) {
    assert.ok(fs.existsSync(new URL(`../src/app${href}/page.tsx`, import.meta.url)), `${href} has no page`)
  }
  const shown = seller.replace(/^\s*\/\/.*$/gm, '')
  assert.doesNotMatch(shown, /commission|fee|free|no cost|top dollar/i)
})

// ── Batch 7 ──────────────────────────────────────────────────────────────
const cityBlocks = () => {
  const start = data.indexOf('export const cities')
  const end = data.indexOf('export const neighborhoods')
  const out = []
  for (const m of data.slice(start, end).matchAll(/\n  \{\n    slug: '([a-z-]+)',[\s\S]*?\n  \},/g)) out.push({ slug: m[1], body: m[0] })
  // Tequesta and a few cities live in the neighborhoods array with type 'City'.
  for (const m of data.slice(end).matchAll(/\n  \{\n    slug: '([a-z-]+)',\n    name: '[^']+',\n    type: 'City',[\s\S]*?\n  \},/g)) out.push({ slug: m[1], body: m[0] })
  return out
}

test('every city page offers quick searches, unless it explains why the feed cannot', () => {
  const blocks = cityBlocks()
  assert.ok(blocks.length >= 20, `found ${blocks.length} city entries`)
  for (const { slug, body } of blocks) {
    if (/\n    listingsNote:/.test(body)) continue
    assert.match(body, /\n    savedSearches: \[/, `${slug} has no quick searches`)
  }
})

test('FAQ answers are plain text with no rankings, superlatives about schools, or resident labels', () => {
  for (const { slug, body } of cityBlocks()) {
    const faq = body.match(/\n    faqs: \[([\s\S]*?)\n    \],/)
    if (!faq) continue
    assert.doesNotMatch(faq[1], /\]\(|https?:\/\//, `${slug} FAQ has a link (answers render as plain text)`)
    assert.doesNotMatch(faq[1], /\b(best|top-rated|elite|exclusive|safest|superior|desirable)\b/i, `${slug} FAQ uses a ranking word`)
  }
})
