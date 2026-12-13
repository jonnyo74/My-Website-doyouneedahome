// Run with: npm test
// Guards the eleven Avenir neighborhood pages: unique routes and metadata, registry
// agreement, scope integrity, copy rules, and only real cross-links.

import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { HOODS } from './avenirHoods/index.ts'
import { readFileSync } from 'node:fs'

// The registry imports JSON without an import attribute, so read it as text.
const reg = readFileSync(new URL('./avenirNeighborhoods.ts', import.meta.url), 'utf8')
const NEIGHBORHOODS = reg.split("\n    key: '").slice(1).map((chunk) => ({
  key: chunk.slice(0, chunk.indexOf("'")),
  page: /page: (null|'([^']+)')/.exec(chunk)?.[2] ?? null,
  plannedSlug: /plannedSlug: '([^']+)'/.exec(chunk)?.[1] ?? '',
}))

const LIVE_OTHER = ['/communities/palm-beach-gardens', '/communities/alton', '/communities/pga-national', '/communities/old-palm', '/communities/mirasol', '/communities/jupiter-country-club', '/communities/panther-national', '/blog/best-neighborhoods-in-palm-beach-gardens-florida', '/blog/cost-of-living-in-palm-beach-gardens-florida', '/blog/palm-beach-gardens-vs-nearby-cities']
const text = (h: (typeof HOODS)[number]) => JSON.stringify(h)

describe('Avenir neighborhood pages', () => {
  it('has eleven pages in the briefed order', () => {
    assert.deepEqual(HOODS.map((h) => h.key), ['apex', 'coral-isles', 'avondale', 'regency', 'esprit', 'lambiance', 'solana-bay', 'orchid-isles', 'watermark', 'windgate', 'la-terre'])
  })
  it('has unique slugs, titles and descriptions of search-friendly length', () => {
    for (const k of ['slug', 'metaTitle', 'metaDescription'] as const) assert.equal(new Set(HOODS.map((h) => h[k])).size, HOODS.length, k)
    for (const h of HOODS) {
      assert.ok(h.metaDescription.length >= 90 && h.metaDescription.length <= 175, `${h.key} description ${h.metaDescription.length}`)
      assert.ok(h.metaTitle.length <= 75, `${h.key} title ${h.metaTitle.length}`)
    }
  })
  it('matches the registry route and a real registry key', () => {
    for (const h of HOODS) {
      const r = NEIGHBORHOODS.find((n) => n.key === h.key)
      assert.ok(r, h.key)
      assert.equal(r!.page, `/communities/${h.slug}`)
      assert.equal(r!.plannedSlug, h.slug)
    }
  })
  it('uses only provider-checked scopes, and none where the MLS has no name', () => {
    for (const h of HOODS) {
      if (h.key === 'orchid-isles') assert.equal(h.listings.scope, null)
      else {
        assert.ok(h.listings.scope && h.listings.scope.locations.length > 0, h.key)
        for (const l of h.listings.scope.locations) assert.equal(l.city, 'Palm Beach Gardens')
      }
    }
  })
  it('links only to live pages and never to Artistry or Old Marsh', () => {
    const hoodRoutes = HOODS.map((h) => `/communities/${h.slug}`)
    for (const h of HOODS) {
      for (const c of h.crossLinks) assert.ok(LIVE_OTHER.includes(c.href) || hoodRoutes.includes(c.href), `${h.key} -> ${c.href}`)
      for (const s of h.similar) {
        const r = NEIGHBORHOODS.find((n) => n.key === s.key)
        assert.ok(r?.page, `${h.key} similar ${s.key} has no live page`)
      }
      assert.doesNotMatch(text(h), /artistry|old marsh/i)
    }
  })
  it('links Regency and Esprit to each other', () => {
    assert.ok(HOODS.find((h) => h.key === 'regency')!.crossLinks.some((c) => c.href === '/communities/esprit-avenir'))
    assert.ok(HOODS.find((h) => h.key === 'esprit')!.crossLinks.some((c) => c.href === '/communities/regency-avenir'))
  })
  it('keeps research-log language, guarantees and hearsay off the pages', () => {
    for (const h of HOODS) {
      assert.doesNotMatch(text(h), /our list called|guarantee|hearthstone|will appreciate|best investment/i, h.key)
    }
  })
  it('states every cost row with a period and a confidence label', () => {
    for (const h of HOODS) for (const r of h.costs.rows) {
      assert.ok(['per year', 'per month', 'one time', 'varies'].includes(r.period), `${h.key} ${r.label}`)
      assert.ok(['Verified', 'Reported', 'Open'].includes(r.confidence), `${h.key} ${r.label}`)
    }
  })
  it('flags HOA figures that are not from an association statement', () => {
    for (const h of HOODS) {
      const hoa = h.costs.rows.find((r) => r.label.startsWith('HOA'))
      assert.ok(hoa, h.key)
      assert.notEqual(hoa!.confidence, 'Verified', h.key)
    }
  })
  it('only the age-restricted neighborhoods filter the feed to 55+', () => {
    for (const h of HOODS) assert.equal(!!h.listings.seniorOnly, h.key === 'regency' || h.key === 'esprit', h.key)
  })
  it('names each neighborhood with Avenir once, never "at Avenir at Avenir"', () => {
    for (const h of HOODS) {
      assert.match(h.fullName, /\bat Avenir$/, h.key)
      assert.doesNotMatch(h.fullName, /at Avenir at Avenir/, h.key)
    }
    const landing = readFileSync(new URL('../components/AvenirHoodLanding.tsx', import.meta.url), 'utf8')
    const registry = readFileSync(new URL('./communities.ts', import.meta.url), 'utf8')
    assert.doesNotMatch(landing, /name\} at Avenir/, 'AvenirHoodLanding should use page.fullName')
    assert.doesNotMatch(registry, /name\} at Avenir/, 'communities.ts should use h.fullName')
  })
})
