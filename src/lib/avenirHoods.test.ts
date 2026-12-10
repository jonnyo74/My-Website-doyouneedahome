// Run with: npm test
//
// Guards the eight Avenir neighborhood pages (Phase 2): the registry links, route
// and metadata wiring, copy rules from the brief, listing scopes and their
// membership checks, and the Orchid Isles builder rule. No network.

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { describe, it } from 'node:test'
import { classifyProbe, inScope, type ProviderListing } from './abacoaScopes.ts'
import { HOODS } from './avenirHoods.ts'
import { HOOD_SCOPES, NO_FEED_KEYS } from './avenirHoodScopes.ts'

const read = (p: string) => readFileSync(new URL(p, import.meta.url), 'utf8')
const registry = read('./avenirNeighborhoods.ts')
const communities = read('./communities.ts')
const hoodsSrc = read('./avenirHoods.ts')
const landing = read('../components/AvenirNeighborhoodLanding.tsx')
const hub = read('../components/AvenirLanding.tsx')
const hubCopy = read('./avenir.ts')
const routePage = read('../app/communities/[slug]/page.tsx')
const verified: { community?: string; subdivision?: string }[] = JSON.parse(read('../../scripts/data/avenir-scope-locations.json'))

const KEYS = ['apex', 'coral-isles', 'avondale', 'regency', 'esprit', 'lambiance', 'solana-bay', 'orchid-isles']
const block = (key: string) => {
  const at = registry.indexOf(`key: '${key}'`)
  return registry.slice(at, registry.indexOf('phase:', at) + 14)
}

describe('the eight pages exist and are wired', () => {
  it('has one content record per neighborhood, in the brief’s priority order', () => {
    assert.deepEqual(HOODS.map((h) => h.key), ['apex', 'coral-isles', 'avondale', 'regency', 'esprit', 'lambiance', 'solana-bay', 'orchid-isles'])
  })
  for (const h of HOODS) {
    it(`${h.key}: registry, communities.ts and the route agree`, () => {
      assert.match(block(h.key), new RegExp(`page: '/communities/${h.slug}', plannedSlug: '${h.slug}', phase: null`))
      assert.match(communities, new RegExp(`slug: '${h.slug}',\\n\\s+name: '[^']+',\\n\\s+type: 'Neighborhood'`))
      assert.ok(communities.includes(`metaTitle: '${h.metaTitle}'`), 'metaTitle matches')
      assert.ok(communities.includes(`'${h.metaDescription}'`), 'metaDescription matches')
    })
    it(`${h.key}: title and description fit search snippets`, () => {
      assert.ok(h.metaTitle.length <= 70, `${h.metaTitle.length}`)
      assert.ok(h.metaDescription.length >= 120 && h.metaDescription.length <= 160, `${h.metaDescription.length}`)
    })
    it(`${h.key}: has FAQs, a sales-neutral seller note and similar neighborhoods that exist`, () => {
      assert.ok(h.faqs.length >= 4)
      assert.ok(h.similar.length >= 3 && h.similar.length <= 5)
      for (const s of h.similar) {
        assert.ok(KEYS.includes(s.key) || s.key === 'panther-national', s.key)
        assert.notEqual(s.key, h.key)
        // Panther National has a page today; the others are the pages above.
        assert.match(block(s.key), /page: '\/communities\/[a-z-]+'/, `${s.key} must have a live page`)
      }
    })
  }
  it('routes every neighborhood slug through the Avenir template and metadata branch', () => {
    assert.match(routePage, /AVENIR_HOODS\[slug\]\) return <AvenirNeighborhoodLanding slug=\{slug\} \/>/)
    assert.match(routePage, /slug === AVENIR_SLUG \|\| AVENIR_HOODS\[slug\]/)
  })
  it('the hub links its neighborhoods only through the registry', () => {
    assert.match(hub, /n\.key === 'panther-national'/)
    assert.doesNotMatch(hub, /NEIGHBORHOODS\.find\(\(n\) => n\.page\)/)
  })
})

describe('copy rules from the brief', () => {
  const body = [hoodsSrc, landing].join('\n').split('\n').filter((l) => !/^\s*(\/\/|\{\/\*)/.test(l)).join('\n')
  it('has no internal research language anywhere a visitor can read it', () => {
    for (const bad of [/our list called/i, /particular care/i, /per the brief/i, /phase [2-5]/i, /todo|tbd|lorem/i]) {
      const code = (x: string) => x.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '')
      assert.doesNotMatch(code(body) + code(registry) + code(hubCopy), bad, String(bad))
    }
  })
  it('promises no incentive, savings, price or timing', () => {
    for (const bad of [/guarantee[ds]? (a )?(lower|price|discount|incentive)/i, /save \$|savings of/i, /commission/i, /minutes? (from|to|away)/i, /pre-?buildout/i, /get in early/i, /we will (match|beat)/i]) {
      assert.doesNotMatch(body, bad, String(bad))
    }
  })
  it('never implies Panther National membership comes with owning in Avenir', () => {
    assert.doesNotMatch(body, /includes? (a )?panther national (club )?membership/i)
    const withClause = HOODS.filter((h) => /panther national/i.test(JSON.stringify(h.faqs)))
    for (const h of withClause) assert.match(JSON.stringify(h.faqs), /No\. Panther National is a separate/)
  })
  it('uses no photograph: the photo slot is empty and nothing points at another community’s images', () => {
    for (const h of HOODS) assert.deepEqual(h.photos, [], h.key)
    assert.doesNotMatch(body, /\/images\/(panther-national|pga-national|abacoa)/)
    assert.doesNotMatch(landing, /PANTHER_PHOTOS|getPhoto/)
    // The one shared photo is the Avenir entrance, captioned as such, and is not location-tagged.
    assert.match(landing, /avenir-entrance\.jpg/)
    assert.match(landing, /not a photo of \{n\.name\}/)
    const jpg = readFileSync(new URL('../../public/images/avenir/avenir-entrance.jpg', import.meta.url))
    assert.ok(!jpg.includes(Buffer.from('Exif')), 'EXIF (GPS) must be stripped')
  })
  it('dates every fee line it shows', () => {
    assert.match(landing, /\{CDD_FY\}/)
    assert.match(landing, /n\.hoa\.as/)
    assert.match(landing, /n\.price\.as/)
  })
  it('does not give a builder-paid CDD payoff as fact', () => {
    const av = HOODS.find((h) => h.key === 'avondale')!
    assert.match(JSON.stringify(av.faqs), /builder’s statement/)
    assert.match(av.newConstruction.join(' '), /Ask DiVosta in writing/)
  })
  it('the hub states the unnamed CDD parcels once, with the evidence', () => {
    assert.match(hubCopy, /CDD_UNNAMED_NOTE/)
    assert.match(hub, /\{CDD_UNNAMED_NOTE\}/)
    assert.doesNotMatch(hub, /probably Lumiere/)
  })
})

describe('Orchid Isles builder rule', () => {
  const orchid = block('orchid-isles')
  it('never names a single definitive builder', () => {
    const b = /builder: '([^']+)'/.exec(orchid)![1]
    assert.match(b, /More than one builder/)
    const h = HOODS.find((x) => x.key === 'orchid-isles')!
    assert.doesNotMatch(h.lede, /built by|builder is (DiVosta|GL)/i)
    assert.match(h.unverified.join(' '), /which builder holds which/i)
    assert.match(JSON.stringify(h.faqs), /cannot say which lots belong to which builder/)
  })
  it('has no feed, and says why', () => {
    assert.ok(!('orchid-isles' in HOOD_SCOPES))
    assert.deepEqual([...NO_FEED_KEYS], ['orchid-isles'])
    assert.match(landing, /a missing name must not read as/)
  })
})

describe('listing scopes', () => {
  const names = new Set(verified.flatMap((l) => [l.community, l.subdivision].filter(Boolean) as string[]))
  const SHARED = ['Avenir', 'Avenir Pod', 'Avenir Site Plan 1 Pod']
  it('has a scope for every neighborhood except Orchid Isles', () => {
    assert.deepEqual(Object.keys(HOOD_SCOPES).sort(), KEYS.filter((k) => k !== 'orchid-isles').sort())
  })
  for (const [key, sc] of Object.entries(HOOD_SCOPES)) {
    it(`${key}: uses only provider-verified names, never a shared one, always Palm Beach Gardens`, () => {
      assert.ok(sc.locations.length >= 2)
      for (const l of sc.locations) {
        const nm = (l.community ?? l.subdivision)!
        assert.ok(names.has(nm), `${nm} is not in the verified list`)
        assert.ok(!SHARED.includes(nm), `${nm} is shared by several neighborhoods`)
        assert.equal(l.city, 'Palm Beach Gardens')
        assert.equal(l.state, 'FL')
      }
      assert.deepEqual(sc.cities, ['PALM BEACH GARDENS'])
      assert.equal(sc.status, 'provider-evidence')
    })
  }
  it('slugs are unique and cannot collide with the hub’s cache key', () => {
    const slugs = Object.values(HOOD_SCOPES).map((s) => s.slug)
    assert.equal(new Set(slugs).size, slugs.length)
    assert.ok(!slugs.includes('avenir'))
  })
  const row = (over: Partial<ProviderListing> & { sub?: string; comm?: string }): ProviderListing => ({
    mlsNumber: 'X1',
    address: { city: 'Palm Beach Gardens', stateOrProvince: 'FL' },
    addressStandard: { communityName: over.comm ?? '' },
    listingAttribute: { subdivisionInfo: over.sub ? [over.sub] : [] },
    listingStatus: { displayStatus: 'Active' },
    listingPropertyType: { displayPropertyType: 'Single Family Residence' },
  })
  it('keeps each neighborhood’s homes out of the others’ feeds', () => {
    assert.ok(inScope(row({ sub: 'Apex At Avenir' }), HOOD_SCOPES.apex))
    assert.ok(!inScope(row({ sub: 'Apex At Avenir' }), HOOD_SCOPES.avondale))
    assert.ok(inScope(row({ sub: 'Avenir Pod 16 Lots' }), HOOD_SCOPES.esprit), 'plat prefix catches "Lots"')
    assert.ok(!inScope(row({ sub: 'Avenir Pod 160' }), HOOD_SCOPES.esprit), 'prefix is whole-word')
    assert.ok(inScope(row({ sub: 'Avenir Site Plan 2 Pod Lt 93' }), HOOD_SCOPES.regency))
    assert.ok(!inScope(row({ sub: 'Avenir Site Plan 2 Pod Lt 93' }), HOOD_SCOPES['coral-isles']))
    assert.ok(inScope(row({ sub: 'Avenir Site Plan 1 Pod 4' }), HOOD_SCOPES['coral-isles']))
    assert.ok(!inScope(row({ sub: 'Avenir Site Plan 1 Pod 2' }), HOOD_SCOPES['coral-isles']), 'La Terre is not Coral Isles')
    assert.ok(inScope(row({ comm: 'Apex' }), HOOD_SCOPES.apex), 'matches by community name too')
  })
  it('a row outside the scope makes the probe say “unavailable”, never “empty” or “results”', () => {
    const out = classifyProbe([row({ sub: 'Watermark At Avenir' })], HOOD_SCOPES.apex)
    assert.deepEqual(out, { state: 'unavailable', reason: 'out-of-scope' })
    assert.deepEqual(classifyProbe([], HOOD_SCOPES.apex), { state: 'empty' })
  })
  it('offers no new-construction or resale filter', () => {
    assert.doesNotMatch(landing + hoodsSrc, /newConstruction=|\[newConstruction\]|resaleOnly/)
  })
})
