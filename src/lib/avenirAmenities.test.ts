// Run with: npm test
// Guards the one-place rule for Avenir amenities and the evergreen wording for facilities that are open.

import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { readFileSync, readdirSync } from 'node:fs'
import { BLUE_HERON, GREAT_EGRET, GREAT_EGRET_ACCESS, TOWN_CENTER_LISTED, TOWN_CENTER_OPEN, TOWN_CENTER_TENANTS, blueHeronItem, greatEgretItem, paysBlueHeron, sharedAmenityItems } from './avenirAmenities.ts'
import { HOODS } from './avenirHoods/index.ts'
import { BUILDER_FACTS } from './avenirBuilders.ts'

const read = (rel: string) => readFileSync(new URL(rel, import.meta.url), 'utf8')
const hoodFiles = readdirSync(new URL('./avenirHoods/', import.meta.url)).filter((f) => f.endsWith('.ts') && !['scopes.ts', 'types.ts', 'index.ts'].includes(f))
const SOURCES: [string, string][] = [
  ...hoodFiles.map((f) => [`avenirHoods/${f}`, read(`./avenirHoods/${f}`)] as [string, string]),
  ['avenir.ts', read('./avenir.ts')],
  ['avenirNeighborhoods.ts', read('./avenirNeighborhoods.ts')],
  ['avenirAmenities.ts', read('./avenirAmenities.ts')],
  ['avenirMap.ts', read('./avenirMap.ts')],
  ['AvenirLanding.tsx', read('../components/AvenirLanding.tsx')],
  ['AvenirHoodLanding.tsx', read('../components/AvenirHoodLanding.tsx')],
]

describe('open Avenir amenities are described as open', () => {
  it('has no planned or under-construction wording about the two clubhouses or Publix', () => {
    const bad = /(great egret|blue heron|publix|town center)[^.\n]{0,160}(coming soon|opening soon|opens? this|will open|planned for a future|future phase|later phase|under way|reported open|not open yet)|(coming soon|brand new|recently opened|newly opened|just opened)[^.\n]{0,100}(great egret|blue heron|publix)/i
    for (const [f, src] of SOURCES) assert.doesNotMatch(src.split('\n').filter((l) => !/^\s*(\/\/|\*|\/\*)/.test(l)).join('\n'), bad, f)
  })
  it('keeps the evergreen phrases out of every Avenir page', () => {
    for (const h of HOODS) {
      const t = JSON.stringify([h.amenities, h.faqs.filter((f) => /clubhouse|town center|publix/i.test(f.q))])
      assert.doesNotMatch(t, /recently opened|brand new|coming soon|opening this summer/i, h.key)
    }
    assert.doesNotMatch(read('./avenir.ts'), /recently opened|brand new|coming soon|opening this summer/i)
  })
  it('never marks either clubhouse as anything but open', () => {
    for (const h of HOODS) {
      for (const a of h.amenities.items.filter((i) => /Blue Heron|Great Egret/.test(i.name))) assert.equal(a.status, 'Open', `${h.key}: ${a.name}`)
    }
    const hub = read('./avenir.ts')
    const block = hub.slice(hub.indexOf('export const AMENITY_GROUPS'), hub.indexOf('// ── Town center'))
    for (const m of block.matchAll(/name: `?[^\n]*?(Blue Heron|Great Egret)[^\n]*status: '([^']+)'/g)) assert.equal(m[2], 'Open')
  })
  it('keeps the Esprit clubhouse honest: it is not open', () => {
    assert.match(read('./avenir.ts'), /name: 'Esprit at Avenir clubhouse'[^\n]*status: 'Under construction'/)
  })
})

describe('access is never assumed', () => {
  it('every neighborhood page carries both clubhouses and the Town Center from the central module', () => {
    for (const h of HOODS) {
      const names = h.amenities.items.map((i) => i.name)
      assert.ok(names.some((n) => n.includes(BLUE_HERON.name)), `${h.key} lacks Blue Heron`)
      assert.ok(names.includes(GREAT_EGRET.name), `${h.key} lacks Great Egret`)
      assert.ok(names.includes('Avenir Town Center'), `${h.key} lacks Town Center`)
    }
  })
  it('only says a parcel includes Blue Heron where it pays the clubhouse assessment', () => {
    for (const h of HOODS) {
      const i = blueHeronItem(h.key)
      if (paysBlueHeron(h.key)) assert.match(i.text, /pays the Avenir Clubhouse assessment/)
      else assert.match(i.text, /does not pay the Avenir Clubhouse assessment/)
      assert.notEqual(i.scope === 'Avenir community-wide', !paysBlueHeron(h.key))
    }
  })
  it('only says Great Egret access is builder-stated where a source is recorded', () => {
    for (const h of HOODS) {
      const a = GREAT_EGRET_ACCESS[h.key]
      assert.ok(a, `${h.key} needs an access entry`)
      const t = greatEgretItem(h.key).text
      if (a.access === 'builder-states-access') { assert.ok(a.source.length > 0); assert.match(t, /builder says residents here have access/) }
      else assert.match(t, /not seen the builder or developer promise access/)
    }
  })
  it('never claims every resident has both clubhouses', () => {
    const all = JSON.stringify([HOODS, sharedAmenityItems('apex')]) + read('./avenir.ts')
    assert.doesNotMatch(all, /all (avenir )?residents (have|can use) (access to )?both|every resident (has|can use)/i)
  })
})

describe('Town Center', () => {
  it('lists Publix and Publix Liquors as confirmed open, others as reported or listed', () => {
    assert.deepEqual(TOWN_CENTER_TENANTS.filter((t) => t.confirmed).map((t) => t.name), ['Publix', 'Publix Liquors'])
    assert.ok(TOWN_CENTER_OPEN.length >= 2 && TOWN_CENTER_LISTED.length >= 1)
    for (const t of TOWN_CENTER_LISTED) assert.match(t.note, /not confirmed|not certain/)
  })
  it('timeline marks Publix open and carries the opening as a calendar date', () => {
    assert.match(read('./avenir.ts'), /item: 'Publix, 12535 Northlake Blvd', status: 'Open', date: 'Opened May 21, 2026'/)
  })
  it('leaves construction timelines only on genuinely unfinished work', () => {
    const rows = [...read('./avenir.ts').matchAll(/\{ item: '([^']+)', status: 'Under construction'/g)].map((m) => m[1])
    assert.deepEqual(rows.length, 1); assert.match(rows[0], /Health Park/)
  })
})

describe('builder facts are typed once', () => {
  it('every satellite prints the central gated, age and price statements', () => {
    for (const h of HOODS) {
      const f = BUILDER_FACTS[h.key]
      assert.ok(f, `${h.key} needs builder facts`)
      const val = (re: RegExp) => h.quickFacts.find((q) => re.test(q.label))?.value ?? ''
      assert.equal(val(/^Gated/), f.gated, `${h.key} gated`)
      if (val(/^Age/)) assert.equal(val(/^Age/), f.age, `${h.key} age`)
      if (!['orchid-isles', 'watermark', 'windgate', 'la-terre'].includes(h.key)) assert.ok(h.quickFacts.some((q) => /price|Collections|Series/i.test(q.label) && q.value.includes(f.price.text)), `${h.key} price`)
    }
  })
  it('the hub registry reads the same facts', () => {
    const reg = read('./avenirNeighborhoods.ts')
    for (const k of Object.keys(BUILDER_FACTS)) {
      for (const f of ['gated', 'age', 'price']) assert.ok(reg.includes(`${f}: BUILDER_FACTS['${k}']${f === 'price' ? '' : '.' + f}`), `${k} ${f}`)
    }
  })
})

describe('search snippets', () => {
  it('the hub description served by the page matches the one in avenir.ts and fits a snippet', () => {
    const meta = /description:\s*'([^']+)'/.exec(read('./avenir.ts'))![1]
    const served = /metaTitle: 'Avenir Homes for Sale[^']*',\s*metaDescription:\s*'([^']+)'/.exec(read('./communities.ts'))![1]
    assert.equal(served, meta)
    assert.ok(served.length >= 120 && served.length <= 160, String(served.length))
  })
  it('neighborhood descriptions fit a snippet', () => {
    for (const h of HOODS) assert.ok(h.metaDescription.length <= 160, `${h.key} description ${h.metaDescription.length}`)
  })
  it('neighborhood titles stay under 60 characters', () => {
    for (const h of HOODS) assert.ok(h.metaTitle.length <= 60, `${h.key} title ${h.metaTitle.length}`)
  })
  it('no relative-time phrases in neighborhood copy', () => {
    for (const h of HOODS) assert.ok(!/\b(this year|next year|last year|right now)\b/i.test(JSON.stringify(h.about) + JSON.stringify(h.faqs ?? [])), h.key)
  })
})
