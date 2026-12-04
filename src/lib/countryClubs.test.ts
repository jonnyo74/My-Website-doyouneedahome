// Run with: npm test

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { describe, it } from 'node:test'
import * as hub from './countryClubs.ts'

const read = (path: string) => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8')
const communities = read('src/lib/communities.ts')

const copy = JSON.stringify([
  hub.CLUBS.map((c) => ({ ...c, sources: undefined })),
  hub.MEMBERSHIP_GROUPS, hub.CHOOSING, hub.BEFORE_OFFER, hub.FAQS, hub.NOT_VERIFIED,
])

describe('country club comparison', () => {
  it('links only to community pages that exist, each once', () => {
    const slugs = hub.CLUBS.map((c) => c.slug)
    assert.equal(new Set(slugs).size, slugs.length)
    for (const s of slugs) assert.ok(communities.includes(`slug: '${s}'`), `no community page for ${s}`)
    for (const c of hub.CHOOSING) for (const s of c.slugs) assert.ok(slugs.includes(s), `unknown club ${s}`)
  })

  it('places every club in a known area and membership group, with a source', () => {
    const groups = hub.MEMBERSHIP_GROUPS.map((g) => g.key)
    for (const c of hub.CLUBS) {
      assert.ok(hub.AREAS.includes(c.area), c.slug)
      assert.ok(groups.includes(c.group), c.slug)
      assert.ok(c.sources.length > 0, `${c.slug} has no source`)
      for (const s of c.sources) assert.match(s.url, /^https:\/\//)
    }
  })

  it('names exactly the required clubs in the membership FAQ', () => {
    const answer = hub.FAQS[0].a.split('.')[0]
    for (const c of hub.CLUBS) {
      const first = c.name.replace(/ (Country Club|Golf & Country Club)$/, '')
      assert.equal(answer.includes(first), c.group === 'required', `${c.name} in the required list`)
    }
  })

  it('prints no dollar figure', () => {
    assert.equal(/\$\s?\d/.test(copy), false)
  })

  it('describes homes and amenities, not who should live there', () => {
    assert.equal(/famil(y|ies) (friendly|oriented)|perfect for|ideal for|retiree|empty.nest|young professional|\bsafe\b|exclusive|prestig/i.test(copy), false)
  })

  it('is in the sitemap and uses no club photograph', () => {
    assert.ok(read('src/app/sitemap.ts').includes('HUB_PATH'))
    assert.equal(/<img|<Image/.test(read('src/components/CountryClubHub.tsx')), false)
  })
})
