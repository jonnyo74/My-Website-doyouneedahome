import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import {
  COLLECTIONS, COMPARE, COUNTS, FAQS, GALLERY, IMG, MAP_SVG, MARKET, QUICK_FACTS, SOURCES,
} from './trumpNational.ts'
import { TNJ_HOME_STREETS, TNJ_SCOPE, tnjCollectionUrl, tnjSearchUrl, tnjSoldSearch, tnjSoldSearchUrl } from './trumpNationalScope.ts'
import { classifyProbe, inScope } from './abacoaScopes.ts'
import { CLUB_INQUIRY_TYPES } from './clubInquiry.ts'

const read = (p: string) => readFileSync(new URL(p, import.meta.url), 'utf8')
const fixture = JSON.parse(read('../../scripts/fixtures/trump-national-ylopo.json'))
const facts = read('./trumpNational.ts')
const landing = read('../components/TrumpNationalLanding.tsx')
const communities = read('./communities.ts')
const start = communities.indexOf("slug: 'trump-national-jupiter',")
const entry = communities.slice(start, communities.indexOf("slug: 'bears-club',", start))

test('the 82 homes add up from county records', () => {
  assert.equal(COUNTS.homes, 82)
  assert.equal(COUNTS.villas.count, 17)
  assert.equal(COUNTS.residences.count, 34)
  assert.equal(COUNTS.villas.count + COUNTS.residences.count + COUNTS.estates.count + COUNTS.separateLot.count, 82)
})

test('market figures cover home sales only and match the rows behind them', () => {
  assert.equal(MARKET.all.count, fixture.sold.length)
  assert.equal(MARKET.villas.count + MARKET.residences.count + MARKET.estates.count, MARKET.all.count)
  for (const r of fixture.sold) {
    const street = r.address.fullStreetAddress
    assert.ok(TNJ_HOME_STREETS.some((s) => street.includes(s)), street)
    assert.ok(inScope(r, TNJ_SCOPE), `${street} is outside the listing scope`)
  }
})

test('condominium sales share the club name but not a home street', () => {
  assert.ok(!TNJ_HOME_STREETS.some((s) => '202 Royal Tern Court'.includes(s)))
})

test('the scope rejects a Jupiter listing from somewhere else', () => {
  const other = { address: { city: 'Jupiter' }, addressStandard: { communityName: 'ADMIRALS COVE' } }
  assert.equal(classifyProbe([other], TNJ_SCOPE).state, 'unavailable')
  assert.equal(classifyProbe([], TNJ_SCOPE).state, 'empty')
})

test('search links carry the scope; sold links ask for sold only', () => {
  assert.ok(tnjSearchUrl().includes(encodeURIComponent('Eagle Tree At Trump National Jupiter')))
  assert.ok(tnjSoldSearchUrl().includes('s[soldOnly]=true'))
  assert.equal(tnjSoldSearch().soldOnly, true)
  assert.ok(tnjCollectionUrl('villas').includes(encodeURIComponent('Eagle Tree Villas Pud')))
})

test('no membership or association fee figures anywhere in the page copy', () => {
  // The one allowed figure is a county SALE price, printed where it differs from the MLS.
  const copy = facts.replace('County records show $3,420,000', 'County records show a figure')
  for (const [name, text] of [['facts', copy], ['page', landing], ['entry', entry]]) {
    assert.doesNotMatch(text.replace(/\$\{[^}]*\}/g, ''), /\$\s?\d/, `${name} prints a dollar figure`)
  }
})

test('removed claims stay removed', () => {
  assert.doesNotMatch(entry, /\$800K|before they hit|courtyard homes/i)
  assert.match(entry, /priceRanges: \[\]/)
  assert.doesNotMatch(landing + facts, /before (it|they) hits? Zillow/i)
})

test('the map links to sections that exist on the page', () => {
  for (const c of COLLECTIONS) {
    assert.ok(MAP_SVG.includes(`href="#${c.id}"`), c.id)
  }
  assert.ok(landing.includes('id={c.id}'))
  for (const s of ['White Pelican Way', 'Red Hawk Dr', 'Bald Eagle Dr', 'Donald Ross Road']) assert.ok(MAP_SVG.includes(s), s)
})

test('every image the page names exists', () => {
  const files = [...COLLECTIONS.flatMap((c) => c.images), ...GALLERY.flatMap((g) => g.images)].map((i) => i.file)
  for (const f of [...files, 'aerial-community']) {
    for (const name of [`${f}.webp`, `${f}-800.webp`]) assert.ok(existsSync(new URL(`../../public${IMG}/${name}`, import.meta.url)), name)
  }
  assert.ok(existsSync(new URL(`../../public${IMG}/eagle-tree-community-map.svg`, import.meta.url)))
})

test('FAQs, quick facts, sources and comparison are complete', () => {
  assert.ok(FAQS.length >= 25, String(FAQS.length))
  assert.equal(new Set(FAQS.map((f) => f.q)).size, FAQS.length)
  assert.ok(QUICK_FACTS.every((f) => f.source))
  assert.ok(SOURCES.flatMap((g) => g.items).every((s) => s.url.startsWith('https://')))
  const communitySlugs = new Set([...communities.matchAll(/slug: '([a-z0-9-]+)'/g)].map((m) => m[1]))
  for (const c of COMPARE) if (c.href) assert.ok(communitySlugs.has(c.href.split('/').pop()!), c.href)
})

test('every form topic the page offers is registered', () => {
  const list = landing.slice(landing.indexOf('const FORM_TYPES'), landing.indexOf('const ADDRESS_TYPES'))
  const keys = [...list.matchAll(/'([a-z-]+)'/g)].map((m) => m[1])
  assert.ok(keys.length >= 8)
  for (const k of keys) assert.ok(k in CLUB_INQUIRY_TYPES, k)
})
