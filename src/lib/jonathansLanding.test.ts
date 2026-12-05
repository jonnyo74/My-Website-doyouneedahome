// Run with: npm test. No network.

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { describe, it } from 'node:test'
import { inScope, type ProviderListing } from './abacoaScopes.ts'
import { CLUB_INQUIRY_TYPES, isClubInquiryType } from './clubInquiry.ts'
import { CLUB_INTERESTS, interestAnswers } from './clubInterests.ts'
import * as guide from './jonathansLanding.ts'
import { JL_SCOPE, SEARCHES, VILLAGE_ALIASES, jlSearchUrl, jlSoldSearch, jlSoldSearchUrl, villageScope } from './jonathansLandingScope.ts'
import { VILLAGES } from './jonathansLandingVillages.ts'

const row = (subdivision: string, communityName = '', city = 'Jupiter'): ProviderListing => ({
  address: { city },
  addressStandard: { communityName },
  listingAttribute: { subdivisionInfo: [subdivision] },
})

describe("Jonathan's Landing villages", () => {
  it('has all 27, each once, with a county record, aliases and a map entry', () => {
    assert.equal(VILLAGES.length, 27)
    assert.equal(new Set(VILLAGES.map((v) => v.slug)).size, 27)
    assert.equal(guide.DATA.villages.length, 27)
    const svg = readFileSync(new URL('../../public/images/jonathans-landing/jonathans-landing-map.svg', import.meta.url), 'utf8')
    for (const v of VILLAGES) {
      assert.ok(guide.record(v.slug), v.slug)
      assert.ok(VILLAGE_ALIASES[v.slug], v.slug)
      assert.ok(svg.includes(`#village-${v.slug}"`), `${v.slug} missing from the map`)
    }
  })

  it('keeps association and county counts close, and says they differ', () => {
    const poa = VILLAGES.reduce((a, v) => a + v.residences, 0)
    assert.ok(Math.abs(poa - guide.COUNTS.countyHomes) <= 15, `${poa} vs ${guide.COUNTS.countyHomes}`)
    for (const v of VILLAGES) assert.ok(Math.abs(guide.record(v.slug).countyHomes - v.residences) <= 2, v.slug)
  })

  it('claims a dock only where the association does, and a village pool only for Waterbend', () => {
    assert.deepEqual(VILLAGES.filter((v) => v.villagePool).map((v) => v.slug), ['waterbend'])
    for (const slug of ['cresson-island', 'riverwind', 'port-dickinson', 'southporte', 'casseekey-island']) {
      assert.equal(VILLAGES.find((v) => v.slug === slug)!.dock, 'verify', slug)
    }
  })
})

describe("Jonathan's Landing listing scope", () => {
  it('catches village-only filings and rejects other places', () => {
    assert.ok(inScope(row('Southporte At Jonathans Landing'), JL_SCOPE))
    assert.ok(inScope(row('', 'Jonathans Landing'), JL_SCOPE))
    assert.equal(inScope(row('Ridge At The Bluffs'), JL_SCOPE), false)
    assert.equal(inScope(row('Southern Cay'), JL_SCOPE), false)
    assert.equal(inScope(row('Waterbend At Jonathans Landing', '', 'Stuart'), JL_SCOPE), false)
  })

  it('never puts one subdivision name in two villages', () => {
    const names = Object.values(VILLAGE_ALIASES).flatMap((v) => v.names)
    assert.equal(new Set(names).size, names.length)
  })

  it('offers no village search where the feed has shown no name', () => {
    assert.equal(villageScope('bay-head', 'Bay Head'), undefined)
    assert.ok(villageScope('waterbend', 'Waterbend'))
  })

  it('builds scoped search links', () => {
    for (const s of SEARCHES) assert.ok(jlSearchUrl(JL_SCOPE, s.filter).includes('Jonathans%20Landing'))
    assert.ok(jlSoldSearchUrl().includes('s[soldOnly]=true'))
    assert.equal(jlSoldSearch(6).soldOnly, true)
  })
})

describe("Jonathan's Landing copy rules", () => {
  const copy = JSON.stringify([
    guide.GLANCE, guide.HISTORY, guide.COURSES, guide.OLD_TRAIL, guide.MEMBERSHIP_ROWS, guide.MEMBERSHIP_POINTS,
    guide.MEMBERSHIP_QUESTIONS, guide.WATER_TYPES, guide.MARINA, guide.BRIDGES, guide.LIFESTYLE, guide.COSTS, guide.COST_NOTE,
    guide.MASTER_RULES, guide.CONDO_LAW, guide.CONDO_CHECKS, guide.COMPARE, guide.FAQS, guide.NOT_VERIFIED, VILLAGES,
  ])

  it('prints no dollar figure in fee, membership or village copy', () => {
    assert.equal(copy.includes('$'), false)
  })

  it('never promises ocean access or optional-turned-required membership', () => {
    assert.doesNotMatch(copy, /guaranteed|direct ocean access|no fixed bridges|island green(?!\.)/i)
    assert.doesNotMatch(copy, /membership is (required|mandatory) at Jonathan/i)
  })

  it('answers at least twenty questions, each once', () => {
    assert.ok(guide.FAQS.length >= 20)
    assert.equal(new Set(guide.FAQS.map((f) => f.q)).size, guide.FAQS.length)
  })

  it('summarizes village sales only where the sample allows', () => {
    for (const s of Object.values(guide.DATA.market.villages)) {
      if (s.count < guide.DATA.market.minSample) assert.equal(s.medianPrice, undefined)
    }
  })
})

describe("Jonathan's Landing photography", () => {
  it('says the stock photo is not the community, wherever it is used', () => {
    assert.match(guide.PHOTOS.hero.caption, /^Stock photo .*not Jonathan’s Landing.$/)
    assert.match(guide.PHOTOS.hero.alt, /^Stock photo /)
    assert.match(guide.PHOTOS.og.alt, /^Stock photo .*not Jonathan’s Landing$/)
    for (const src of [guide.PHOTOS.hero.src, guide.PHOTOS.og.url]) readFileSync(new URL(`../../public${src}`, import.meta.url))
  })
})

describe("Jonathan's Landing lead capture", () => {
  const page = "Jonathan's Landing"

  it('registers every topic the page offers', () => {
    const src = readFileSync(new URL('../components/JonathansLandingLanding.tsx', import.meta.url), 'utf8')
    const used = [...src.matchAll(/InquiryLink type="([a-z-]+)"/g)].map((m) => m[1])
    const offered = src.match(/types=\{\[([^\]]+)\]\}/)![1].match(/[a-z-]+/g)!
    for (const t of used) assert.ok(isClubInquiryType(t) && offered.includes(t), t)
    for (const t of offered) assert.ok(isClubInquiryType(t), t)
    assert.ok(CLUB_INQUIRY_TYPES['buyer-guide'].tag)
  })

  it('turns recognised interest keys into CRM tags and ignores anything else', () => {
    const got = interestAnswers(page, { village: 'waterbend', golf: 'none', boating: 'Injected Tag', extra: 'x' })
    assert.deepEqual(got.map((a) => a.tag), ['Village Interest: Waterbend', 'Golf Interest: Not joining'])
    assert.deepEqual(interestAnswers('Somewhere Else', { village: 'waterbend' }), [])
    assert.deepEqual(interestAnswers(page, { village: 'toString' }), [])
    assert.deepEqual(interestAnswers(page, null), [])
    assert.equal(Object.keys(CLUB_INTERESTS[page][0].options).length, 27)
  })
})
