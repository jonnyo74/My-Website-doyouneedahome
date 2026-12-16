// Run with: node --test src/lib/contactRequestHelpers.test.ts
//
// Regression for the /api/contact-requests payload (final fix wave, ruling R30):
// the estates lead tags must not change what the country club hub or a plain
// page sends, and the estates hub must still tag its picks. Pure functions only:
// no network, no CRM. The helpers import through the `@/` alias, so the test
// loads them through scripts/test-alias-hooks.mjs.

import assert from 'node:assert/strict'
import { register } from 'node:module'
import { describe, it } from 'node:test'

register('../../scripts/test-alias-hooks.mjs', import.meta.url)

const { buildContactNote, buildContactTags } = await import('./contactRequestHelpers.ts')
const { NO_PHONE_CONSENT_TAG, PHONE_CONSENT_TAG } = await import('./consent.ts')
const { HUB_LEAD_NAME: CLUBS_HUB } = await import('./countryClubs.ts')
const { HUB_LEAD_NAME: ESTATES_HUB } = await import('./estates/hub.ts')

const URL_BASE = 'https://www.doyouneedahome.com'

describe('buildContactTags / buildContactNote', () => {
  it('country club hub: the club comparison tags, no Community or Lifestyle tag', () => {
    const sub = {
      name: 'Test Person',
      email: 'test@example.com',
      phone: '5615550100',
      message: 'Clubs being compared: Old Palm, Ibis.\nWhat are the terms?',
      ctaPlacement: 'community-inline',
      pageName: CLUBS_HUB,
      inquiryType: 'club-options',
      phoneConsent: true,
      sourcePageUrl: `${URL_BASE}/palm-beach-county-country-clubs`,
    }
    assert.deepEqual(buildContactTags(sub), [
      'Website Inquiry',
      'Community Inquiry',
      'Club Comparison Request',
      'Palm Beach County Country Clubs — Club Comparison',
      PHONE_CONSENT_TAG,
    ])
    assert.equal(
      buildContactNote(sub),
      [
        'Asked a question from the Palm Beach County Country Clubs community page on doyouneedahome.com.',
        'Inquiry type: Palm Beach County Country Clubs — Club Comparison.',
        'CTA placement: community-inline.',
        'Message: Clubs being compared: Old Palm, Ibis.\nWhat are the terms?',
        'In rotation — call this lead.',
        'Phone was provided.',
        `Converted on: ${URL_BASE}/palm-beach-county-country-clubs`,
      ].join('\n'),
    )
  })

  it('country club hub: estate-style interests are ignored there', () => {
    const tags = buildContactTags({
      pageName: CLUBS_HUB,
      ctaPlacement: 'community-inline',
      inquiryType: 'club-options',
      interests: { communities: 'steeplechase', lifestyles: 'equestrian' },
    })
    assert.ok(!tags.some((t) => /^(Community|Lifestyle):/.test(t)), tags.join(' | '))
  })

  it('estates hub: one Community and one Lifestyle tag per recognised pick, and the same lines in the note', () => {
    const sub = {
      name: 'Test Person',
      email: 'test@example.com',
      message: 'Communities being compared: Steeplechase, Rustic Lakes.',
      ctaPlacement: 'community-inline',
      pageName: ESTATES_HUB,
      inquiryType: 'listing-alerts',
      interests: { communities: 'steeplechase,rustic-lakes,bears-club,nowhere', lifestyles: 'equestrian,land-custom,horses' },
    }
    assert.deepEqual(buildContactTags(sub), [
      'Website Inquiry',
      'Community Inquiry',
      'Listing Alert Request',
      'Palm Beach County Estates & Acreage — Listing Alerts',
      'Community: Steeplechase',
      'Community: Rustic Lakes',
      'Lifestyle: Equestrian properties',
      'Lifestyle: Vacant land and custom home opportunities',
    ])
    const note = buildContactNote(sub).split('\n')
    for (const line of [
      'Community: Steeplechase.',
      'Community: Rustic Lakes.',
      'Lifestyle: Equestrian properties.',
      'Lifestyle: Vacant land and custom home opportunities.',
    ]) {
      assert.ok(note.includes(line), line)
    }
    assert.equal(note[0], 'Asked a question from the Palm Beach County Estates & Acreage community page on doyouneedahome.com.')
    assert.equal(note.at(-2), 'In rotation — reach out by email.')
  })

  it('a plain page with no interests: the base tags and note only', () => {
    const sub = { name: 'Test Person', email: 'test@example.com', message: 'Hello', phone: '5615550100', phoneConsent: false }
    assert.deepEqual(buildContactTags(sub), ['Website Inquiry', 'Contact Form', NO_PHONE_CONSENT_TAG])
    assert.equal(
      buildContactNote(sub),
      ['Sent a message through the contact form on doyouneedahome.com.', 'Message: Hello', 'In rotation — reach out by email.', 'Phone was provided.'].join('\n'),
    )
    const inline = { name: 'Test Person', email: 'test@example.com', ctaPlacement: 'community-inline', pageName: 'Steeplechase' }
    assert.deepEqual(buildContactTags(inline), ['Website Inquiry', 'Community Inquiry'])
  })
})
