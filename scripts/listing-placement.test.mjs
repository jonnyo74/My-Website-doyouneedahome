// Guards docs/community-page-standard.md: the active Homes for Sale section sits
// directly under the hero on every community and neighborhood page.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')

const landings = readdirSync(new URL('../src/components/', import.meta.url)).filter((f) => f.endsWith('Landing.tsx'))

test('there are landing pages to check', () => {
  assert.ok(landings.length >= 20, `found only ${landings.length}`)
})

for (const file of landings) {
  test(`${file}: listings come directly after the hero`, () => {
    const source = read(`src/components/${file}`)
    const at = source.indexOf('id="listings"')
    assert.ok(at > 0, 'no section with id="listings"')
    // The hero's <section and the listings' own <section: nothing else may open first.
    const opened = source.slice(0, at).match(/<section\b/g)?.length ?? 0
    assert.equal(opened, 2, `${opened - 1} sections open before the listings; only the hero may`)
  })
}

test('the shared template keeps neighborhood listings above the inquiry form and the editorial', () => {
  const source = read('src/app/communities/[slug]/page.tsx')
  const listings = source.indexOf("id={isCity ? undefined : 'listings'}")
  // One {inquiry} for every page type; on cities the recent sales and seller section come first.
  const inquiry = source.indexOf('      {inquiry}\n'.replace(/\n/g, source.includes('\r\n') ? '\r\n' : '\n'))
  const editorial = source.indexOf('{/* ── Main content')
  assert.ok(listings > 0, 'listings anchor missing')
  assert.ok(listings < inquiry && inquiry < editorial, 'order must be listings, inquiry, editorial')
  // Between the hero and the listings, only city pages may render anything.
  const hero = source.indexOf('{/* ── Hero ')
  const between = source.slice(hero, listings)
  assert.ok(!between.includes('{inquiry}') && !between.includes('!isCity && inquiry'), 'inquiry form is above the listings')
  assert.equal(between.match(/<section\b/g)?.length, 3, 'only the two hero variants may sit above the listings section')
})
