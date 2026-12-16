import test from 'node:test'
import assert from 'node:assert/strict'
import { blocking, chargeAmounts } from './lib/editorial-rules.mjs'
import { problemsIn } from './check-editorial.mjs'

test('the lines that leaked onto Garden Lakes are caught', () => {
  for (const leak of [
    '[TODO: confirm the 2026–27 budget was adopted at that figure, and which fee year is current.]',
    'Photo placeholder',
    'TODO: John to supply. The lakes.',
  ]) assert.ok(blocking(leak).length, leak)
  assert.equal(chargeAmounts('The fee is $654.45 per quarter for 2025–26.').length, 1)
  assert.equal(chargeAmounts('with a $100 application fee and a $250 tenant deposit.').length, 1)
  assert.equal(chargeAmounts('HOA at $284 a month is $3,408 a year.').length, 1)
})

test('ordinary buyer copy passes', () => {
  for (const ok of [
    'Garden Lakes homes are fee-simple and sold for $350,000 to $420,000.',
    'Ask the association for the current dues and what they include.',
    'Every home has a private courtyard. [1]',
  ]) {
    assert.deepEqual(blocking(ok), [], ok)
    assert.deepEqual(chargeAmounts(ok), [], ok)
  }
})

test('comments are ignored and rendered strings are not', () => {
  assert.deepEqual(problemsIn('// TODO: later\nexport const a = "fine"', 'a.ts'), [])
  assert.equal(problemsIn('export const a = "[TODO] drive time"', 'a.ts').length > 0, true)
  assert.equal(problemsIn('export default () => <p>[VERIFY] year built</p>', 'a.tsx').length > 0, true)
})
