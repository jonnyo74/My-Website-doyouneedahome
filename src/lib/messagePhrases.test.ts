// Run with: npm test
import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { hasPhrase, togglePhrase } from './messagePhrases.ts'
import { GALLERIES, VIEW_CTA } from './mirasol.ts'

describe('message phrases', () => {
  it('adds and removes a phrase without touching typed text', () => {
    const typed = 'Budget around two million'
    const added = togglePhrase(typed, 'Lake view')
    assert.ok(hasPhrase(added, 'Lake view') && added.startsWith(typed))
    assert.equal(togglePhrase(added, 'Lake view'), typed)
  })
  it('starts an empty box with the phrase alone', () => {
    assert.equal(togglePhrase('', 'Screened pool'), 'Screened pool')
  })
})

describe('Mirasol galleries', () => {
  it('keeps four galleries and 22 photos, led on golf by the spa and fairway', () => {
    assert.equal(GALLERIES.length, 4)
    assert.equal(GALLERIES.flatMap((g) => g.photos).length, 22)
    assert.match(GALLERIES.find((g) => g.id === 'golf')!.photos[0].src, /screened-spa-fairway/)
    assert.equal(VIEW_CTA.button, 'Find a Mirasol home with this kind of view')
  })
})
