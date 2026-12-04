// Run with: npm test   (node's built-in runner; no extra dependencies)

import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  attributionNoteLines,
  attributionTags,
  classifyTouch,
  fubAttributionFields,
  sanitizeAttribution,
} from './attribution.ts'

describe('classifyTouch', () => {
  const cases: Array<[string, Record<string, string>, string]> = [
    ['google organic', { referrer: 'https://www.google.com/' }, 'Organic Search'],
    ['bing organic', { referrer: 'https://www.bing.com/search?q=x' }, 'Organic Search'],
    ['duckduckgo', { referrer: 'https://duckduckgo.com/' }, 'Organic Search'],
    ['google ads click id', { referrer: 'https://www.google.com/', gclid: 'abc' }, 'Paid Search'],
    ['cpc medium', { utmSource: 'google', utmMedium: 'cpc' }, 'Paid Search'],
    ['paid facebook', { utmSource: 'facebook', utmMedium: 'paid' }, 'Paid Social'],
    ['organic facebook referrer', { referrer: 'https://m.facebook.com/' }, 'Organic Social'],
    ['fbclid only', { fbclid: 'x' }, 'Organic Social'],
    ['instagram utm', { utmSource: 'instagram', utmMedium: 'social' }, 'Organic Social'],
    ['email', { utmSource: 'fub', utmMedium: 'email' }, 'Email'],
    ['postcard qr', { utmSource: 'postcard', utmMedium: 'qr' }, 'QR / Print'],
    ['chatgpt', { referrer: 'https://chatgpt.com/' }, 'AI Assistant'],
    ['chatgpt utm', { utmSource: 'chatgpt.com', referrer: 'https://chatgpt.com/' }, 'AI Assistant'],
    ['gemini is not search', { referrer: 'https://gemini.google.com/' }, 'AI Assistant'],
    ['perplexity', { referrer: 'https://www.perplexity.ai/' }, 'AI Assistant'],
    ['ylopo search site', { referrer: 'https://search.doyouneedahome.com/search' }, 'IDX Search Site'],
    ['own site', { referrer: 'https://www.doyouneedahome.com/blog' }, 'Direct'],
    ['referral', { referrer: 'https://www.palmbeachpost.com/story' }, 'Referral'],
    ['unknown campaign', { utmCampaign: 'spring-open-house' }, 'Other Campaign'],
    ['direct', {}, 'Direct'],
    ['garbage referrer', { referrer: 'not a url' }, 'Direct'],
  ]
  for (const [name, touch, want] of cases) {
    it(name, () => assert.equal(classifyTouch(touch), want))
  }
})

describe('sanitizeAttribution', () => {
  it('drops non-objects and missing touches', () => {
    assert.equal(sanitizeAttribution(undefined), undefined)
    assert.equal(sanitizeAttribution('x'), undefined)
    assert.equal(sanitizeAttribution({ last: { referrer: 'x' } }), undefined)
  })
  it('keeps known string fields only, trimmed and length-capped', () => {
    const a = sanitizeAttribution({
      first: { referrer: ' https://google.com/ ', evil: 'x', utmSource: 'a'.repeat(500), at: 'not a date' },
    })!
    assert.equal(a.first.referrer, 'https://google.com/')
    assert.equal(a.first.utmSource!.length, 100)
    assert.equal((a.first as Record<string, unknown>).evil, undefined)
    assert.equal(a.first.at, undefined)
    // last falls back to first
    assert.deepEqual(a.last, a.first)
  })
  it('strips newlines so a value cannot forge extra note lines', () => {
    const a = sanitizeAttribution({ first: { landingPage: '/x\nChannel: Fake' } })!
    assert.equal(a.first.landingPage, '/x Channel: Fake')
  })
})

describe('attributionTags', () => {
  it('tags first-touch channel, community and intent', () => {
    const a = sanitizeAttribution({
      first: { referrer: 'https://www.google.com/' },
      last: { utmSource: 'facebook', utmMedium: 'paid' },
    })
    assert.deepEqual(attributionTags(a, { community: 'Abacoa', intent: 'Seller' }), [
      'Channel: Organic Search',
      'Community: Abacoa',
      'Intent: Seller',
    ])
  })
  it('adds nothing without attribution or options', () => {
    assert.deepEqual(attributionTags(undefined), [])
  })
})

describe('notes and FUB fields', () => {
  const a = sanitizeAttribution({
    first: { at: '2026-11-01T12:00:00Z', landingPage: '/communities/abacoa', referrer: 'https://www.google.com/' },
    last: { at: '2026-11-20T12:00:00Z', landingPage: '/sell?utm_source=fub', utmSource: 'fub', utmMedium: 'email', utmCampaign: 'nov' },
  })
  it('describes both touches when they differ', () => {
    const lines = attributionNoteLines(a)
    assert.equal(lines.length, 2)
    assert.match(lines[0], /^First visit: Organic Search, on 2026-11-01, landed on \/communities\/abacoa/)
    assert.match(lines[1], /^Latest visit: Email, .*campaign=nov/)
  })
  it('one line when first and latest are the same visit', () => {
    const same = sanitizeAttribution({ first: { at: '2026-11-01T12:00:00Z', landingPage: '/' } })
    assert.equal(attributionNoteLines(same).length, 1)
  })
  it('builds pageUrl, pageReferrer and campaign from the touch with UTMs', () => {
    assert.deepEqual(fubAttributionFields(a, 'https://www.doyouneedahome.com/sell'), {
      pageUrl: 'https://www.doyouneedahome.com/sell',
      pageReferrer: 'https://www.google.com/',
      campaign: { source: 'fub', medium: 'email', campaign: 'nov' },
    })
  })
  it('ignores a non-http pageUrl', () => {
    assert.deepEqual(fubAttributionFields(undefined, 'javascript:alert(1)'), {})
  })
})
