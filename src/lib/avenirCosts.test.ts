// Run with: npm test
// Guards the one-place rule for ownership costs and the no-stored-market-data rule for Avenir pages.

import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { readFileSync, readdirSync } from 'node:fs'
import { CDD, CDD_YEAR, HOA, costToken, resolveCostString, resolveCostTokens, usd2 } from './avenirCosts.ts'
import { HOODS } from './avenirHoods/index.ts'

const read = (rel: string) => readFileSync(new URL(rel, import.meta.url), 'utf8')
const hoodFiles = readdirSync(new URL('./avenirHoods/', import.meta.url)).filter((f) => f.endsWith('.ts') && !['scopes.ts', 'types.ts', 'index.ts'].includes(f))
const SOURCES: [string, string][] = [
  ...hoodFiles.map((f) => [`avenirHoods/${f}`, read(`./avenirHoods/${f}`)] as [string, string]),
  ['avenir.ts', read('./avenir.ts')],
  ['avenirNeighborhoods.ts', read('./avenirNeighborhoods.ts')],
  ['pantherNational.ts', read('./pantherNational.ts')],
  ['AvenirLanding.tsx', read('../components/AvenirLanding.tsx')],
  ['AvenirHoodLanding.tsx', read('../components/AvenirHoodLanding.tsx')],
  ['PantherNationalLanding.tsx', read('../components/PantherNationalLanding.tsx')],
]

describe('Avenir ownership costs live in one file', () => {
  it('names the fiscal year consistently with its official source', () => {
    assert.match(CDD_YEAR.fy, /^FY 20\d\d\/20\d\d$/)
    const [a, b] = CDD_YEAR.fy.replace('FY ', '').split('/')
    assert.ok(CDD_YEAR.sourceUrl.includes(`${a}-${b}`), 'source URL carries the same fiscal year')
    assert.ok(CDD_YEAR.sourceUrl.startsWith('https://avenircdd.org/'))
    assert.match(CDD_YEAR.checked, /^[A-Z][a-z]+ \d{1,2}, 20\d\d$/)
  })
  it('keeps no CDD total, and no HOA figure, anywhere else', () => {
    const totals = Object.values(CDD).flat().map((l) => usd2(l.total))
    for (const [file, src] of SOURCES) {
      for (const t of new Set(totals)) assert.ok(!src.includes(t), `${file} repeats ${t}`)
      for (const [key, h] of Object.entries(HOA)) {
        for (const n of [...h.seen, h.headline ?? 0].filter(Boolean)) {
          assert.ok(!new RegExp(`\\$${n}(?![\\d,])(?! (million|M))`).test(src.replace(/\{\{[^}]*\}\}/g, '')), `${file} repeats ${key} HOA $${n}`)
        }
      }
    }
  })
  it('keeps the district’s per-unit figures out of other files', () => {
    for (const [file, src] of SOURCES) assert.ok(!/1,?422\.69|1,?431\.20/.test(src), `${file} repeats a district line`)
  })
  it('every token resolves, and a typo throws instead of printing', () => {
    for (const h of HOODS) assert.doesNotMatch(JSON.stringify(h), /\{\{|\}\}/, h.key)
    assert.throws(() => resolveCostString('{{nonsense:apex}}'))
    assert.throws(() => resolveCostString('{{cdd:nowhere:0}}'))
    assert.throws(() => resolveCostString('{{cdd:apex:9}}'))
  })
  it('resolves the figures it is asked for', () => {
    assert.equal(costToken('cdd', ['apex', '0']), '$3,311.69')
    assert.equal(costToken('cddr', ['apex']), '$3,311.69 to $3,405.69')
    assert.equal(costToken('cdddiff', ['apex', '0', '1']), '$94')
    assert.equal(costToken('hoar', ['apex']), '$284 to $487')
    assert.equal(costToken('hoayr', ['apex']), '$3,408')
    assert.equal(resolveCostTokens({ a: ['{{om}}'], scope: { name: '{{om}}' } }).a[0], '$1,422.69')
  })
  it('each page’s printed figures follow the central data', () => {
    const apex = HOODS.find((h) => h.key === 'apex')!
    assert.equal(apex.costs.hoaMonthly, HOA.apex.headline)
    assert.equal(apex.costs.hoaAsOf, HOA.apex.asOf)
    assert.match(JSON.stringify(apex), new RegExp(usd2(CDD.apex[0].total).replace('$', '\\$')))
    const coral = HOODS.find((h) => h.key === 'coral-isles')!
    assert.equal(coral.costs.hoaMonthly, undefined, 'conflicting sources: no headline')
    assert.equal(coral.costs.clubhouseCharged, true)
    assert.equal(apex.costs.clubhouseCharged, false)
  })
  it('labels every HOA entry as estimated until an association statement replaces it', () => {
    for (const [k, h] of Object.entries(HOA)) {
      assert.equal(h.basis, 'estimated', k)
      assert.ok(h.asOf.length > 0, k)
    }
  })
})

describe('Avenir pages store no market data', () => {
  const FORBIDDEN: [RegExp, string][] = [
    [/avenirMarket|MARKET_WINDOW|\bMARKET\b/, 'the removed market snapshot'],
    [/median (ask|asking|sale|sold|price)/i, 'a median price'],
    [/days on market|\bDOM\b/, 'days on market'],
    [/\b\d+ active (MLS )?listing/i, 'an active-listing count'],
    [/price per sq(uare)? f/i, 'price per square foot'],
  ]
  for (const [file, src] of SOURCES) {
    it(`${file} has no hardcoded market statistics`, () => {
      for (const [re, what] of FORBIDDEN) assert.ok(!re.test(src), `${file} contains ${what}`)
    })
  }
  it('neighborhood copy states no inventory counts or listing-derived prices', () => {
    for (const h of HOODS) {
      const t = JSON.stringify(h)
      assert.doesNotMatch(t, /early move-in homes\./i, h.key)
      assert.doesNotMatch(t, /(Toll|Kenco|Kolter|Akel|DiVosta|GL Homes) (listed|showed) (five|six|four|three|\d+)/i, h.key)
      assert.doesNotMatch(t, /market panel|MLS snapshot/i, h.key)
    }
  })
})
