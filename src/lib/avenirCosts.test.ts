// Run with: npm test
// Guards the one-place rule for ownership costs and the no-stored-market-data rule for Avenir pages.

import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { readFileSync, readdirSync } from 'node:fs'
import { CDD_YEAR, costToken, resolveCostString, resolveCostTokens } from './avenirCosts.ts'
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
  it('publishes no HOA or District dollar amount (house rule)', () => {
    for (const h of HOODS) {
      assert.doesNotMatch(JSON.stringify([h.quickFacts, h.costs, h.faqs, h.about, h.versus]), /(HOA|CDD|District|dues|assessment)[^.$"]{0,80}\$\d/i, h.key)
    }
    for (const [file, src] of SOURCES) assert.doesNotMatch(src, /\$\d[\d,.]* a (month|year) (HOA|in dues)|fee of \$\d/i, file)
  })
  it('every token resolves, and a typo throws instead of printing', () => {
    for (const h of HOODS) assert.doesNotMatch(JSON.stringify(h), /\{\{|\}\}/, h.key)
    assert.throws(() => resolveCostString('{{nonsense:apex}}'))
    assert.throws(() => resolveCostString('{{cdd:apex:0}}'), 'amount tokens no longer exist')
    assert.throws(() => resolveCostString('{{hoa:apex}}'), 'amount tokens no longer exist')
  })
  it('resolves the facts it is asked for', () => {
    assert.equal(resolveCostTokens({ a: ['{{mills}}'], scope: { name: '{{mills}}' } }).a[0], '17.8608')
    assert.equal(costToken('fy', []), 'FY 2026/27')
    assert.equal(HOODS.find((h) => h.key === 'coral-isles')!.costs.clubhouseCharged, true)
    assert.equal(HOODS.find((h) => h.key === 'apex')!.costs.clubhouseCharged, false)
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
