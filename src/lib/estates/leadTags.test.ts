// Run with: node --test src/lib/estates/leadTags.test.ts
//
// The estates hub form sends community slugs and lifestyle keys; only these
// whitelisted values may become Follow Up Boss tags (Review Focus 4). Labels
// come from the data, never from the post.

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { describe, it } from 'node:test'
import { ESTATES } from './facts.ts'
import { HUB_LEAD_NAME, LIFESTYLES } from './hub.ts'
import { ESTATE_LEAD_PAGES, estateInterestAnswers, TAGGED_COMMUNITIES } from './leadTags.ts'

const tags = (pageName: string | undefined, interests: unknown) => estateInterestAnswers(pageName, interests).map((a) => a.tag)

describe('estateInterestAnswers', () => {
  it('turns ticked communities and lifestyles into the exact tags and note lines', () => {
    const got = estateInterestAnswers(HUB_LEAD_NAME, { communities: 'steeplechase,rustic-lakes', lifestyles: 'equestrian' })
    assert.deepEqual(
      got.map((a) => a.tag),
      ['Community: Steeplechase', 'Community: Rustic Lakes', 'Lifestyle: Equestrian properties'],
    )
    assert.deepEqual(
      got.map((a) => a.line),
      ['Community: Steeplechase.', 'Community: Rustic Lakes.', 'Lifestyle: Equestrian properties.'],
    )
  })

  it('tags every batch-1 flagship by its fact-table name, and every lifestyle by its fixed label', () => {
    const all = tags(HUB_LEAD_NAME, {
      communities: TAGGED_COMMUNITIES.map((c) => c.slug).join(','),
      lifestyles: LIFESTYLES.map((l) => l.key).join(','),
    })
    assert.deepEqual(all, [
      'Community: Steeplechase',
      'Community: Horseshoe Acres',
      'Community: Bay Hill Estates',
      'Community: The Preserve at Bay Hill Estates',
      'Community: Rustic Lakes',
      'Lifestyle: Rural and flexible acreage',
      'Lifestyle: Luxury gated estate communities',
      'Lifestyle: Equestrian properties',
      'Lifestyle: Large-lot golf communities',
      'Lifestyle: Established residential acreage',
      'Lifestyle: Newer homes on half-acre-plus lots',
      'Lifestyle: Vacant land and custom home opportunities',
    ])
  })

  it('whitelists the five batch-1 flagships only; club rows never become a Community tag', () => {
    assert.deepEqual(
      TAGGED_COMMUNITIES.map((c) => c.slug),
      ESTATES.filter((c) => c.kind === 'flagship' && c.batch === 1).map((c) => c.slug),
    )
    assert.equal(TAGGED_COMMUNITIES.length, 5)
    const clubs = ESTATES.filter((c) => c.kind === 'club').map((c) => c.slug)
    assert.ok(clubs.length > 0, 'the hub has at least one club row')
    assert.deepEqual(tags(HUB_LEAD_NAME, { communities: clubs.join(',') }), [])
  })

  it('keeps a static name list equal to the fact table, so the contact route never loads facts.ts (R30)', () => {
    assert.deepEqual(
      TAGGED_COMMUNITIES,
      ESTATES.filter((c) => c.kind === 'flagship' && c.batch === 1).map((c) => ({ slug: c.slug, name: c.name })),
    )
    const src = readFileSync(new URL('./leadTags.ts', import.meta.url), 'utf8')
    assert.doesNotMatch(src, /from '\.\/facts(\.ts)?'/)
    // hub.ts stays self-contained, so LIFESTYLES adds nothing heavy to the route.
    assert.doesNotMatch(readFileSync(new URL('./hub.ts', import.meta.url), 'utf8'), /^import /m)
  })

  it('the new lifestyle key becomes its fixed tag', () => {
    assert.deepEqual(tags(HUB_LEAD_NAME, { lifestyles: 'newer-large-lot' }), ['Lifestyle: Newer homes on half-acre-plus lots'])
  })

  it('ignores unknown slugs, unknown keys, HTML and prototype names (Review Focus 4)', () => {
    assert.deepEqual(tags(HUB_LEAD_NAME, { communities: 'nowhere,Steeplechase, steeplechase ', lifestyles: 'horses' }), [
      'Community: Steeplechase',
    ])
    assert.deepEqual(tags(HUB_LEAD_NAME, { communities: '<script>alert(1)</script>', lifestyles: '<b>equestrian</b>' }), [])
    assert.deepEqual(tags(HUB_LEAD_NAME, { communities: 'toString,__proto__,constructor', lifestyles: 'hasOwnProperty' }), [])
    assert.deepEqual(tags(HUB_LEAD_NAME, { communities: 'Community: Injected', lifestyles: 'Lifestyle: Injected' }), [])
  })

  it('ignores non-string and array input', () => {
    assert.deepEqual(tags(HUB_LEAD_NAME, { communities: ['steeplechase'], lifestyles: ['equestrian'] }), [])
    assert.deepEqual(tags(HUB_LEAD_NAME, { communities: 42, lifestyles: { equestrian: true } }), [])
    assert.deepEqual(tags(HUB_LEAD_NAME, ['steeplechase']), [])
    assert.deepEqual(tags(HUB_LEAD_NAME, 'steeplechase'), [])
    assert.deepEqual(tags(HUB_LEAD_NAME, null), [])
    assert.deepEqual(tags(HUB_LEAD_NAME, undefined), [])
    assert.deepEqual(tags(HUB_LEAD_NAME, { communities: 'steeplechase,'.repeat(200) }), [])
  })

  it('answers only for the hub and the batch-1 community pages', () => {
    const picks = { communities: 'steeplechase', lifestyles: 'equestrian' }
    assert.deepEqual(tags('Palm Beach County Country Clubs', picks), [])
    assert.deepEqual(tags('Somewhere Else', picks), [])
    assert.deepEqual(tags(undefined, picks), [])
    assert.deepEqual(tags('toString', picks), [])
    assert.deepEqual(tags('Rustic Lakes', picks), ['Community: Steeplechase', 'Lifestyle: Equestrian properties'])
    assert.deepEqual([...ESTATE_LEAD_PAGES].sort(), [HUB_LEAD_NAME, ...TAGGED_COMMUNITIES.map((c) => c.name)].sort())
  })

  it('collapses duplicates', () => {
    assert.deepEqual(tags(HUB_LEAD_NAME, { communities: 'steeplechase,steeplechase, steeplechase', lifestyles: 'equestrian,equestrian' }), [
      'Community: Steeplechase',
      'Lifestyle: Equestrian properties',
    ])
  })
})
