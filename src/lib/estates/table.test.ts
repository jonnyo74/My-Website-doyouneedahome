// The estates hub's comparison table (Task 8): filters, cells and listing counts.
// The table reads only the fact table (facts.ts) through renderable(), so a fact
// with no source shows "Ask us" and never a blank, "unknown" or "unconfirmed".

import assert from 'node:assert/strict'
import { register } from 'node:module'
import { describe, it } from 'node:test'
import fixture from '../../../scripts/fixtures/estates-ylopo-2026-12-15.json' with { type: 'json' }
import { CARD_LIMIT, MAX_SCOPE_PAGES, readScopePages, type PagedOutcome, type ProviderListing } from '../abacoaScopes.ts'
import { countText } from './counts.ts'
import { ESTATES, getEstate, type EstateCommunity } from './facts.ts'
import { ESTABLISHED_MAX_FIRST_BUILT, GATED_ESTATE_MIN_MEDIAN_ACRES, LAND_CUSTOM_MIN_VACANT, LARGE_LOT_MIN_MEDIAN_ACRES, NEWER_MIN_FIRST_BUILT } from './facts.ts'
import { LIFESTYLES, numberWord, type Lifestyle } from './hub.ts'
import { createReadQueue } from './readQueue.ts'
import { sortRows, type SortKey } from './sort.ts'
import { CACHE_MS } from '../pagedScopeRead.ts'
import { readFileSync } from 'node:fs'
import { ESTATE_SCOPES } from './scopes.ts'
import { SOURCES } from './sources.ts'
import {
  COLUMNS,
  NO_MATCH,
  TOGGLES,
  availableToggles,
  cell,
  countListings,
  filterKeys,
  filterRows,
  hubRows,
  type ColumnKey,
  type FilterKeys,
  type Filters,
} from './table.ts'

const est = (slug: string): EstateCommunity => {
  const c = getEstate(slug)
  assert.ok(c, slug)
  return c
}
const slugs = (rows: { slug: string }[]) => rows.map((r) => r.slug).sort()
const none: Filters = { lifestyles: [] }
const BANNED = /unknown|unconfirm|could not (verify|confirm)|we found no|n\/a|not available/i
const FACT_COLUMNS: ColumnKey[] = ['gate', 'association', 'golf', 'equestrian', 'customBuild', 'lots', 'water', 'amenities']

describe('estates hub table: rows', () => {
  it('has the five flagships and the large-lot club rows (The Bear’s Club, not Old Palm)', () => {
    assert.deepEqual(slugs(ESTATES), [
      'bay-hill-estates',
      'bears-club',
      'horseshoe-acres',
      'preserve-at-bay-hill-estates',
      'rustic-lakes',
      'steeplechase',
    ])
    assert.deepEqual(slugs(hubRows()), slugs(ESTATES))
  })

  it('hub rows are plain data the client table can receive (JSON round trip)', () => {
    const rows = hubRows()
    assert.deepEqual(JSON.parse(JSON.stringify(rows)), rows)
  })

  it('has the ten columns in the brief, in order', () => {
    assert.deepEqual(
      COLUMNS.map((c) => c.key),
      ['gate', 'association', 'golf', 'equestrian', 'customBuild', 'lots', 'water', 'amenities', 'listings', 'sold'],
    )
  })
})

describe('estates hub table: filterRows', () => {
  it('no filter: every row, The Preserve included', () => {
    assert.deepEqual(slugs(filterRows(ESTATES, none)), slugs(ESTATES))
  })

  it('lifestyles are ANDed: a row must carry every ticked category', () => {
    assert.deepEqual(slugs(filterRows(ESTATES, { lifestyles: ['established-acreage'] })), [
      'bay-hill-estates',
      'horseshoe-acres',
      'rustic-lakes',
      'steeplechase',
    ])
    assert.deepEqual(slugs(filterRows(ESTATES, { lifestyles: ['established-acreage', 'gated-estate'] })), ['bay-hill-estates', 'steeplechase'])
    assert.deepEqual(slugs(filterRows(ESTATES, { lifestyles: ['rural-acreage', 'equestrian', 'land-custom'] })), ['rustic-lakes'])
  })

  it('toggles are ANDed with the lifestyles and with each other', () => {
    assert.deepEqual(slugs(filterRows(ESTATES, { lifestyles: ['established-acreage'], gated: true })), ['bay-hill-estates', 'steeplechase'])
    assert.deepEqual(slugs(filterRows(ESTATES, { lifestyles: [], gated: true, publicWater: true })), ['bay-hill-estates', 'steeplechase'])
    assert.deepEqual(slugs(filterRows(ESTATES, { lifestyles: ['land-custom'], onSiteCourse: false })), ['rustic-lakes', 'steeplechase'])
  })

  it('The Preserve is in newer-large-lot only: it drops out as soon as any other lifestyle is ticked', () => {
    assert.deepEqual(slugs(filterRows(ESTATES, { lifestyles: ['newer-large-lot'] })), ['preserve-at-bay-hill-estates'])
    for (const l of LIFESTYLES.filter((l) => l.key !== 'newer-large-lot')) {
      assert.ok(!filterRows(ESTATES, { lifestyles: [l.key] }).some((r) => r.slug === 'preserve-at-bay-hill-estates'), l.key)
    }
  })

  it('a row missing the fact matches neither side of a filter on it', () => {
    // Horseshoe Acres has no gate fact; Bay Hill Estates has a course with no published requirement;
    // The Preserve has no golf fact, so it is neither "on-site course" nor "no on-site course".
    assert.ok(!filterRows(ESTATES, { lifestyles: [], gated: true }).some((r) => r.slug === 'horseshoe-acres'))
    assert.ok(!filterRows(ESTATES, { lifestyles: [], gated: false }).some((r) => r.slug === 'horseshoe-acres'))
    assert.ok(!filterRows(ESTATES, { lifestyles: [], golfRequired: true }).some((r) => r.slug === 'bay-hill-estates'))
    assert.ok(!filterRows(ESTATES, { lifestyles: [], golfRequired: false }).some((r) => r.slug === 'bay-hill-estates'))
    assert.ok(!filterRows(ESTATES, { lifestyles: [], onSiteCourse: true }).some((r) => r.slug === 'preserve-at-bay-hill-estates'))
    assert.ok(!filterRows(ESTATES, { lifestyles: [], onSiteCourse: false }).some((r) => r.slug === 'preserve-at-bay-hill-estates'))
    assert.equal(filterKeys(est('preserve-at-bay-hill-estates')).onSiteCourse, undefined)
    // Rustic Lakes is wells and public water: neither "public water" nor "wells".
    assert.ok(!filterRows(ESTATES, { lifestyles: [], publicWater: true }).some((r) => r.slug === 'rustic-lakes'))
    assert.ok(!filterRows(ESTATES, { lifestyles: [], publicWater: false }).some((r) => r.slug === 'rustic-lakes'))
  })

  it('golf: membership required is The Bear’s Club; no on-site course is the communities with no course inside', () => {
    assert.deepEqual(slugs(filterRows(ESTATES, { lifestyles: [], golfRequired: true })), ['bears-club'])
    assert.deepEqual(slugs(filterRows(ESTATES, { lifestyles: [], onSiteCourse: false })), ['horseshoe-acres', 'rustic-lakes', 'steeplechase'])
    assert.deepEqual(slugs(filterRows(ESTATES, { lifestyles: [], onSiteCourse: true })), ['bay-hill-estates', 'bears-club'])
  })

  it('the no-onsite-course toggle excludes every row with a course, whatever its membership terms', () => {
    const t = TOGGLES.find((t) => t.id === 'no-onsite-course')!
    assert.deepEqual(t, { id: 'no-onsite-course', label: 'No on-site golf course', key: 'onSiteCourse', set: { onSiteCourse: false } })
    const kept = filterRows(ESTATES, { lifestyles: [], ...t.set })
    for (const c of ESTATES) {
      const g = c.facts.golf?.value
      if (g && g.requirement !== 'none') assert.ok(!kept.includes(c), `${c.slug} has a course`)
    }
    for (const c of kept) assert.equal(c.facts.golf?.value.requirement, 'none', c.slug)
    // A synthetic optional-membership course is a course: excluded.
    const c = est('horseshoe-acres')
    const optional: EstateCommunity = { ...c, facts: { ...c.facts, golf: { value: { requirement: 'optional' }, source: 'pao-parcels', asOf: '2026-12-14' } } }
    assert.equal(filterKeys(optional).onSiteCourse, true)
    assert.deepEqual(filterRows([optional], { lifestyles: [], ...t.set }), [])
  })

  it('golf toggles: "Golf membership required" unchanged; no "mandatory golf" label anywhere', () => {
    assert.deepEqual(TOGGLES.find((t) => t.id === 'golf-required'), { id: 'golf-required', label: 'Golf membership required', key: 'golfRequired', set: { golfRequired: true } })
    assert.ok(!TOGGLES.some((t) => t.id === 'golf-not-required'))
    for (const t of TOGGLES) assert.doesNotMatch(t.label, /mandatory golf/i, t.id)
  })

  it('equestrian + large-lot golf matches nothing on batch-1 data (Review Focus 5)', () => {
    assert.deepEqual(filterRows(ESTATES, { lifestyles: ['equestrian', 'large-lot-golf'] }), [])
    assert.equal(NO_MATCH, 'No community matches all of these.')
  })

  it('a fact with an unknown source does not match a filter on it', () => {
    const c = est('steeplechase')
    const bad: EstateCommunity = { ...c, facts: { ...c.facts, gate: { value: 'guard', source: 'no-such-source', asOf: '2026-12-15' } } }
    assert.equal(filterKeys(bad).gated, undefined)
    assert.deepEqual(filterRows([bad], { lifestyles: [], gated: true }), [])
  })
})

describe('estates hub table: toggles', () => {
  it('renders a toggle only when at least one row can match it (association: only when every association is typed)', () => {
    const keys = hubRows().map((r) => r.keys)
    const shown = availableToggles(keys)
    const allTyped = keys.filter((k) => k.hasAssociation).every((k) => k.association !== undefined)
    for (const t of TOGGLES) {
      const matches = filterRows(ESTATES, { lifestyles: [], ...t.set }).length
      const expected = matches > 0 && (t.key !== 'association' || allTyped)
      assert.equal(shown.some((s) => s.id === t.id), expected, `${t.id}: ${matches} rows`)
    }
  })

  it('on batch-1 data: gate, both golf sides, stable and public water render; no association toggle', () => {
    const shown = availableToggles(hubRows().map((r) => r.keys)).map((t) => t.id)
    assert.deepEqual(shown.sort(), ['gated', 'golf-required', 'no-onsite-course', 'public-water', 'stable'].sort())
    // Ruling R27: only Bay Hill Estates has a sourced type (2002 articles); a toggle would
    // imply the other associations are not mandatory.
    assert.ok(!shown.some((id) => id.startsWith('association')), 'not every association row has a sourced type')
  })

  it('one typed association among untyped association rows shows no association toggle (R27)', () => {
    const typed: FilterKeys = { lifestyles: [], hasAssociation: true, association: 'mandatory' }
    const untyped: FilterKeys = { lifestyles: [], hasAssociation: true }
    const noAssociation: FilterKeys = { lifestyles: [] }
    assert.ok(!availableToggles([typed, untyped]).some((t) => t.key === 'association'))
    // Every association row typed: the toggle offers itself; a row with no association fact does not block it.
    assert.ok(availableToggles([typed, noAssociation]).some((t) => t.id === 'association-mandatory'))
    // The hub keys carry the fact's presence: Bay Hill typed, the others untyped.
    const bay = hubRows().find((r) => r.slug === 'bay-hill-estates')!.keys
    assert.deepEqual([bay.hasAssociation, bay.association], [true, 'mandatory'])
    assert.ok(hubRows().some((r) => r.keys.hasAssociation && r.keys.association === undefined))
  })

  it('a synthetic row with an association type makes that toggle render', () => {
    const c = est('horseshoe-acres')
    const row: EstateCommunity = {
      ...c,
      facts: { ...c.facts, association: { value: { type: 'mandatory', legalName: 'Test, Inc.' }, source: 'pbg-hoa-list', asOf: '2026-12-15' } },
    }
    assert.ok(availableToggles([filterKeys(row)]).some((t) => t.id === 'association-mandatory'))
  })
})

describe('estates hub table: cells', () => {
  it('a missing fact yields askUs: true and no "unknown" text (Review Focus 3)', () => {
    for (const [slug, col] of [
      ['horseshoe-acres', 'gate'],
      ['preserve-at-bay-hill-estates', 'gate'],
      ['rustic-lakes', 'gate'],
      ['rustic-lakes', 'association'],
      ['bay-hill-estates', 'equestrian'],
      ['preserve-at-bay-hill-estates', 'equestrian'],
      ['bears-club', 'water'],
    ] as [string, ColumnKey][]) {
      const x = cell(est(slug), col)
      assert.equal(x.askUs, true, `${slug} ${col}`)
      assert.equal(x.text, 'Ask us', `${slug} ${col}`)
      assert.ok(!BANNED.test(x.text))
    }
  })

  it('a fact with an unknown source or a bad date is "Ask us", never shown', () => {
    const c = est('steeplechase')
    const badSource: EstateCommunity = { ...c, facts: { ...c.facts, gate: { value: 'guard', source: 'no-such-source', asOf: '2026-12-15' } } }
    const badDate: EstateCommunity = { ...c, facts: { ...c.facts, gate: { value: 'guard', source: 'oppaga-snid', asOf: 'Dec 2026' } } }
    for (const row of [badSource, badDate]) {
      assert.deepEqual({ text: cell(row, 'gate').text, askUs: cell(row, 'gate').askUs }, { text: 'Ask us', askUs: true })
    }
  })

  it('no cell anywhere says unknown, unconfirmed or similar, and none is blank', () => {
    for (const c of ESTATES) {
      for (const col of COLUMNS) {
        const x = cell(c, col.key)
        assert.ok(x.text.trim().length > 0, `${c.slug} ${col.key} blank`)
        assert.ok(!BANNED.test(x.text), `${c.slug} ${col.key}: ${x.text}`)
        assert.ok(!x.text.includes('$'), `${c.slug} ${col.key}: ${x.text}`)
      }
    }
  })

  it('every fact cell that renders names a known source, and the row lists it', () => {
    for (const r of hubRows()) {
      for (const col of FACT_COLUMNS) {
        const x = r.cells[col]
        if (x.askUs) {
          assert.equal(x.source, undefined, `${r.slug} ${col}`)
          continue
        }
        assert.ok(x.source && Object.prototype.hasOwnProperty.call(SOURCES, x.source), `${r.slug} ${col} source ${x.source}`)
        assert.ok(r.sources.includes(x.source!), `${r.slug} lists ${x.source}`)
      }
    }
  })

  it('gate: only sourced gates; the guard-gated two say so, Bay Hill with its one recorded gate (C3: H19, A13, C11)', () => {
    assert.equal(cell(est('steeplechase'), 'gate').text, 'Guard-gated entrances')
    assert.equal(cell(est('bay-hill-estates'), 'gate').text, 'Guard-gated entrance (9100 Bay Hill Drive)')
  })

  it('golf: no course inside says so (never "no membership required"); Bay Hill is under construction, dated, never open', () => {
    for (const s of ['steeplechase', 'horseshoe-acres', 'rustic-lakes']) {
      assert.equal(cell(est(s), 'golf').text, 'No golf course inside the community')
    }
    const bh = cell(est('bay-hill-estates'), 'golf').text
    assert.match(bh, /Triple Stick Golf Club/)
    assert.match(bh, /under construction as of December 2026/)
    assert.doesNotMatch(bh, /\bopen/i)
    assert.match(cell(est('bears-club'), 'golf').text, /membership required/)
    for (const c of ESTATES) assert.doesNotMatch(cell(c, 'golf').text, /no (golf )?membership (is )?required/i)
  })

  it('equestrian: the guides’ own Horses wording, with its conditions, never "no horses" (C3: H14, H23; final wave M-5)', () => {
    assert.equal(cell(est('rustic-lakes'), 'equestrian').text, 'A private stable is allowed with conditions')
    assert.equal(cell(est('steeplechase'), 'equestrian').text, 'A private stable is not among the uses its zoning lists')
    assert.equal(cell(est('horseshoe-acres'), 'equestrian').text, 'A private stable is not among the uses its zoning lists')
    for (const c of ESTATES) assert.doesNotMatch(cell(c, 'equestrian').text, /no horses|horses? (are|is) (banned|not allowed|prohibited)/i)
  })

  it('lots: county figures, "About" for the inferred Rustic Lakes set', () => {
    assert.equal(cell(est('steeplechase'), 'lots').text, '314 homes; median lot 1.07 acres; half of all lots 1.03 to 1.17 acres')
    // A median of exactly 1.00 is one acre (R30).
    assert.match(cell(est('bay-hill-estates'), 'lots').text, /; median lot 1\.00 acre; /)
    assert.match(cell(est('rustic-lakes'), 'lots').text, /^About 59 homes; median lot 4\.99 acres/)
    // A partial count reads as partial (C3: H16).
    assert.match(cell(est('bears-club'), 'lots').text, /^63 single-family homes \(condominium villas not counted\); median lot 1\.16 acres/)
  })

  it('custom building: lots with no recorded home, in the build’s own terms (R30); hidden tract counts are "Ask us"', () => {
    assert.equal(cell(est('steeplechase'), 'customBuild').text, '10 lots with no recorded home')
    assert.equal(cell(est('preserve-at-bay-hill-estates'), 'customBuild').text, 'Every lot has a recorded home')
    assert.equal(cell(est('rustic-lakes'), 'customBuild').text, 'About 9 lots with no recorded home')
    // The 34 developer-held Pod 3 lots are flagged with the new-plat condition (C3: H15, A14, C12).
    assert.equal(
      cell(est('bay-hill-estates'), 'customBuild').text,
      '43 lots with no recorded home; 34 of them in a developer-held section approved in 2025 for 34 homesites, where a new plat is needed before any building permit',
    )
    const c = est('steeplechase')
    const one: EstateCommunity = { ...c, facts: { ...c.facts, lots: { ...c.facts.lots!, value: { ...c.facts.lots!.value, vacant: 1 } } } }
    assert.equal(cell(one, 'customBuild').text, '1 lot with no recorded home')
    for (const x of ESTATES) assert.doesNotMatch(cell(x, 'customBuild').text, /county roll|vacant/i, x.slug)
    assert.equal(cell(est('bears-club'), 'customBuild').askUs, true)
  })

  it('the Vacant lots column is always the county count: a custom-build fact never replaces it', () => {
    const c = est('steeplechase')
    const custom: EstateCommunity = { ...c, facts: { ...c.facts, customBuild: { value: true, source: 'pao-parcels', asOf: '2026-12-14' } } }
    assert.equal(cell(custom, 'customBuild').text, '10 lots with no recorded home')
    assert.equal(cell(custom, 'customBuild').source, 'pao-parcels')
    assert.equal(COLUMNS.find((col) => col.key === 'customBuild')?.label, 'Vacant lots')
  })

  it('water: the same wording as the pages', () => {
    assert.equal(cell(est('steeplechase'), 'water').text, 'Public water from Seacoast Utility Authority')
    // Health Department records, not service-area availability, show the wells and the public water (C3: H18, D23).
    assert.equal(
      cell(est('rustic-lakes'), 'water').text,
      'Private wells at some homes and public water at others, by Health Department records; in the Palm Beach County Water Utilities service area',
    )
  })

  it('a fact older than 2020 carries its year (the pages’ dated() rule)', () => {
    const c = est('steeplechase')
    const old: EstateCommunity = {
      ...c,
      facts: {
        ...c.facts,
        gate: { value: 'guard', source: 'pbg-annex-2017', asOf: '2017-10-25' },
        equestrian: { value: 'not-allowed', source: 'pbg-annex-2017', asOf: '2017-10-25' },
        water: { value: 'public', source: 'pbg-annex-2017', asOf: '2017-10-25' },
        association: { value: { legalName: 'Steeplechase Property Owners Association, Inc.' }, source: 'pbg-annex-2017', asOf: '2017-10-25' },
        amenities: { value: ['Tennis courts'], source: 'pbg-annex-2017', asOf: '2017-10-25' },
      },
    }
    assert.equal(cell(old, 'gate').text, 'Guard-gated entrances (as of 2017)')
    assert.equal(cell(old, 'association').text, 'Steeplechase Property Owners Association, Inc. (as of 2017)')
    assert.equal(cell(old, 'amenities').text, 'Tennis courts (as of 2017)')
    assert.match(cell(old, 'equestrian').text, /\(as of 2017\)$/)
    assert.match(cell(old, 'water').text, /\(as of 2017\)$/)
  })

  it('listings link to the page’s homes and land sections; club rows to their homes section only', () => {
    const s = cell(est('steeplechase'), 'listings')
    assert.deepEqual(
      s.links?.map((l) => l.href),
      ['/communities/steeplechase#listings', '/communities/steeplechase#land'],
    )
    const b = cell(est('bears-club'), 'listings')
    assert.deepEqual(b.links?.map((l) => l.href), ['/communities/bears-club#listings'])
    // Every Preserve lot has a home: no land link suggests land the records do not show (C3: H20).
    const p = cell(est('preserve-at-bay-hill-estates'), 'listings')
    assert.equal(p.text, 'Homes for sale')
    assert.deepEqual(p.links?.map((l) => l.href), ['/communities/preserve-at-bay-hill-estates#listings'])
  })

  it('sold links to the page’s sold section and never contains a digit (no sale counts)', () => {
    for (const c of ESTATES) {
      const x = cell(c, 'sold')
      assert.doesNotMatch(x.text, /\d/, c.slug)
      for (const l of x.links ?? []) assert.doesNotMatch(l.label, /\d/, c.slug)
      assert.equal(x.askUs, false)
    }
    assert.deepEqual(cell(est('rustic-lakes'), 'sold').links?.map((l) => l.href), ['/communities/rustic-lakes#sold'])
  })

  it('flagship rows carry their homes scope, and their land scope where a lot has no recorded home; club rows none', () => {
    for (const r of hubRows()) {
      if (r.kind === 'flagship') {
        const s = ESTATE_SCOPES[r.slug as keyof typeof ESTATE_SCOPES]
        assert.equal(r.scopes?.homes.slug, s.homes.slug)
        if (r.slug === 'preserve-at-bay-hill-estates') assert.equal(r.scopes?.land, undefined, r.slug)
        else assert.equal(r.scopes?.land?.slug, s.land.slug)
      } else assert.equal(r.scopes, undefined, r.slug)
    }
  })

  it('lifestyle keys on the hub rows are the fact table’s', () => {
    for (const r of hubRows()) {
      assert.deepEqual(r.keys.lifestyles, est(r.slug).lifestyles.map((l) => l.key) as Lifestyle[])
    }
  })
})

describe('estates hub table: countListings', () => {
  type Row = ProviderListing & { mode: string; mlsNumber: string }
  const inside = fixture.inside as unknown as Record<string, Row[]>
  const bayHillHome = inside['bay-hill-estates'].find((r) => r.mode === 'active')!
  const preserveHome = inside['preserve-at-bay-hill-estates'].find((r) => r.mode === 'active')!
  const scope = ESTATE_SCOPES['bay-hill-estates'].homes

  it('counts a row inside the ring and not one outside it (same names)', () => {
    assert.ok(bayHillHome && preserveHome)
    assert.equal(countListings([bayHillHome, preserveHome], scope), 1)
  })

  it('applies the pages’ eligibility: no position, not Active, land in a homes scope, a repeat MLS number', () => {
    const noPos: Row = {
      ...bayHillHome,
      mlsNumber: 'X1',
      address: { ...bayHillHome.address, mlsLatitude: null, mlsLongitude: null },
      addressStandard: { ...bayHillHome.addressStandard, latitude: null, longitude: null },
    }
    const pending: Row = { ...bayHillHome, mlsNumber: 'X2', listingStatus: { displayStatus: 'Pending' } }
    const land: Row = { ...bayHillHome, mlsNumber: 'X3', listingPropertyType: { displayPropertyType: 'Land' } }
    assert.equal(countListings([bayHillHome, bayHillHome, noPos, pending, land], scope), 1)
  })

  it('equals the paged read’s count on the same rows (one short page)', async () => {
    const active = (s: string) => inside[s].filter((r) => r.mode === 'active')
    // Three Bay Hill homes among four Preserve homes: the shared names, one short page.
    const rows = [...active('preserve-at-bay-hill-estates'), ...active('bay-hill-estates').slice(0, 3)]
    assert.ok(rows.length < 10)
    const outcome = await readScopePages(scope, async (page) => ({ raw: page === 1 ? rows : [] }))
    const paged = outcome.state === 'results' ? outcome.count : 0
    assert.equal(Math.min(countListings(rows, scope), CARD_LIMIT), paged)
  })
})

describe('estates hub: listing count text', () => {
  const results = (count: number, extra: Partial<{ partial: boolean; pagesRead: number }> = {}): PagedOutcome =>
    ({ state: 'results', cards: [], count, comingSoon: 0, pagesRead: 1, partial: false, ...extra })

  it('loading or a failed read: no count at all (the cell shows only its links), never "0"', () => {
    assert.equal(countText(null, 'homes'), null)
    assert.equal(countText({ state: 'unavailable', reason: 'error', pagesRead: 0 }, 'homes'), null)
    assert.equal(countText({ state: 'unavailable', reason: 'timeout', pagesRead: 1 }, 'land'), null)
  })

  it('a clean read with nothing listed says so in words', () => {
    assert.equal(countText({ state: 'empty', comingSoon: 0, pagesRead: 1 }, 'homes'), 'No homes listed')
    assert.equal(countText({ state: 'empty', comingSoon: 0, pagesRead: 1 }, 'land'), 'No land listed')
  })

  it('"N homes" and "M land"; one home is singular', () => {
    assert.equal(countText(results(2), 'homes'), '2 homes')
    assert.equal(countText(results(1), 'homes'), '1 home')
    assert.equal(countText(results(2), 'land'), '2 land')
  })

  it('N+ when the read stopped at the card limit or the page cap, or a later page failed', () => {
    assert.equal(countText(results(CARD_LIMIT), 'homes'), `${CARD_LIMIT}+ homes`)
    assert.equal(countText(results(3, { pagesRead: MAX_SCOPE_PAGES }), 'homes'), '3+ homes')
    assert.equal(countText(results(1, { partial: true }), 'homes'), '1+ homes')
  })
})

describe('estates hub: sorting', () => {
  const r = (name: string, medianAcres?: number, vacant?: number) => ({ name, sort: { ...(medianAcres !== undefined && { medianAcres }), ...(vacant !== undefined && { vacant }) } })
  const names = (rows: { name: string }[]) => rows.map((x) => x.name)
  const rows = [r('Delta', 1.2, 4), r('alpha', undefined, 0), r('Charlie', 0.5), r('Bravo', 4.99, 9), r('Echo', 1.2, 4)]

  it('community name, A to Z and Z to A, ignoring case', () => {
    assert.deepEqual(names(sortRows(rows, 'name', 'asc')), ['alpha', 'Bravo', 'Charlie', 'Delta', 'Echo'])
    assert.deepEqual(names(sortRows(rows, 'name', 'desc')), ['Echo', 'Delta', 'Charlie', 'Bravo', 'alpha'])
  })

  it('median lot: a row with no value sorts last in both directions', () => {
    assert.deepEqual(names(sortRows(rows, 'medianAcres', 'asc')), ['Charlie', 'Delta', 'Echo', 'Bravo', 'alpha'])
    assert.deepEqual(names(sortRows(rows, 'medianAcres', 'desc')), ['Bravo', 'Delta', 'Echo', 'Charlie', 'alpha'])
  })

  it('vacant lots: missing last both ways; zero is a value, not missing', () => {
    assert.deepEqual(names(sortRows(rows, 'vacant', 'asc')), ['alpha', 'Delta', 'Echo', 'Bravo', 'Charlie'])
    assert.deepEqual(names(sortRows(rows, 'vacant', 'desc')), ['Bravo', 'Delta', 'Echo', 'alpha', 'Charlie'])
  })

  it('stable: equal values keep their input order in both directions', () => {
    const reversed = [...rows].reverse()
    assert.deepEqual(names(sortRows(reversed, 'medianAcres', 'asc')).slice(1, 3), ['Echo', 'Delta'])
    assert.deepEqual(names(sortRows(reversed, 'medianAcres', 'desc')).slice(1, 3), ['Echo', 'Delta'])
  })

  it('does not change its input', () => {
    const before = names(rows)
    sortRows(rows, 'name', 'desc')
    assert.deepEqual(names(rows), before)
  })

  it('hub rows carry the sort values from renderable facts (Bear’s Club vacant hidden, so last)', () => {
    const hub = hubRows()
    const bh = hub.find((x) => x.slug === 'bay-hill-estates')!
    assert.deepEqual(bh.sort, { medianAcres: 1, vacant: 43 })
    assert.equal(hub.find((x) => x.slug === 'bears-club')!.sort.vacant, undefined)
    const keys: SortKey[] = ['name', 'medianAcres', 'vacant']
    for (const k of keys) for (const d of ['asc', 'desc'] as const) assert.equal(sortRows(hub, k, d).length, hub.length)
    assert.equal(sortRows(hub, 'vacant', 'desc').at(-1)!.slug, 'bears-club')
    assert.equal(sortRows(hub, 'vacant', 'asc').at(-1)!.slug, 'bears-club')
  })
})

describe('estates hub: listing read queue', () => {
  it('reads one scope at a time, in order', async () => {
    const log: string[] = []
    const q = createReadQueue(async (s: string) => {
      log.push(`start ${s}`)
      await new Promise((res) => setTimeout(res, 5))
      log.push(`end ${s}`)
      return s.toUpperCase()
    })
    const out = await Promise.all([q('a', () => true), q('b', () => true)])
    assert.deepEqual(out, ['A', 'B'])
    assert.deepEqual(log, ['start a', 'end a', 'start b', 'end b'])
  })

  it('skips a queued read whose subscriber is gone (the hub unmounted), and never reads it', async () => {
    const reads: string[] = []
    const q = createReadQueue(async (s: string) => {
      reads.push(s)
      return s
    })
    let live = true
    const first = q('a', () => true)
    const second = q('b', () => live)
    live = false
    assert.equal(await first, 'a')
    assert.equal(await second, undefined)
    assert.deepEqual(reads, ['a'])
  })

  it('a failed read does not stop the queue', async () => {
    const q = createReadQueue(async (s: string) => {
      if (s === 'bad') throw new Error('feed')
      return s
    })
    await assert.rejects(q('bad', () => true))
    assert.equal(await q('good', () => true), 'good')
  })
})

describe('estates hub: shared cache and blurbs', () => {
  it('one CACHE_MS: pagedScopeRead exports it and AbacoaListings uses it, defining none of its own', () => {
    assert.equal(CACHE_MS, 60_000)
    const src = readFileSync(new URL('../../components/AbacoaListings.tsx', import.meta.url), 'utf8')
    assert.doesNotMatch(src, /const CACHE_MS\b/)
    assert.match(src, /import \{[^}]*\bCACHE_MS\b[^}]*\} from '@\/lib\/pagedScopeRead'/)
  })

  it('the category blurbs state their rules exactly', () => {
    const blurb = (k: Lifestyle) => LIFESTYLES.find((l) => l.key === k)!.blurb
    assert.equal(LARGE_LOT_MIN_MEDIAN_ACRES, 0.5)
    assert.equal(GATED_ESTATE_MIN_MEDIAN_ACRES, 1)
    assert.match(blurb('established-acreage'), new RegExp(`\\b${ESTABLISHED_MAX_FIRST_BUILT} or earlier\\b`))
    assert.match(blurb('established-acreage'), /median lot of half an acre or more/)
    // C3 round 1: the golf blurb states the median-lot rule and that buying is not joining.
    assert.match(blurb('large-lot-golf'), /a median lot of half an acre or more/)
    assert.match(blurb('large-lot-golf'), /Buying a home there does not by itself make you a member, so ask whether joining is required, optional or not offered for the address\./)
    assert.doesNotMatch(blurb('established-acreage'), /about an acre/)
    assert.match(blurb('gated-estate'), /median lot is an acre or more/)
    assert.equal(NEWER_MIN_FIRST_BUILT, 2000)
    assert.match(blurb('newer-large-lot'), new RegExp(`\\b${NEWER_MIN_FIRST_BUILT} or later\\b`))
    assert.match(blurb('newer-large-lot'), /median lot of half an acre or more/)
  })

  it('the land-custom blurb takes its threshold from LAND_CUSTOM_MIN_VACANT and the build’s wording (R30)', () => {
    const blurb = LIFESTYLES.find((l) => l.key === 'land-custom')!.blurb
    assert.match(blurb, new RegExp(`\\b${numberWord(LAND_CUSTOM_MIN_VACANT)} or more lots without a recorded home\\b`))
    assert.doesNotMatch(blurb, /county roll|vacant lots/i)
    assert.equal(numberWord(5), 'five')
    assert.equal(numberWord(1), 'one')
    assert.equal(numberWord(10), 'ten')
    assert.equal(numberWord(12), '12')
  })
})

// ── Phone cards ─────────────────────────────────────────────────────
// The client table is .tsx: the test hooks resolve `@/` and transpile TSX
// (scripts/test-alias-hooks.mjs). Effects never run in a static render, so no
// listing read is made and nothing touches the network.
register('../../../scripts/test-alias-hooks.mjs', import.meta.url)

describe('estates hub: phone cards and the shared status line', async () => {
  const React = await import('react')
  const { renderToStaticMarkup } = await import('react-dom/server')
  const { default: EstatesTable } = await import('../../components/estates/EstatesTable.tsx')
  const rows = hubRows()
  const render = (initialFilters?: Filters) => renderToStaticMarkup(React.createElement(EstatesTable, { rows, columns: COLUMNS, initialFilters }))
  const decode = (h: string) => h.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  const between = (html: string, open: RegExp, close: string) => {
    const m = open.exec(html)
    assert.ok(m, `no match for ${open}`)
    const start = m.index
    return html.slice(start, html.indexOf(close, start) + close.length)
  }
  const cardsOf = (html: string) => between(html, /<ul[^>]*data-estates-cards/, '</ul>')
  const tableOf = (html: string) => between(html, /<table/, '</table>')
  const cardItems = (html: string) => [...cardsOf(html).matchAll(/<li data-card="([^"]+)"([^>]*)>/g)].map((m) => ({ slug: m[1], hidden: /\bhidden\b/.test(m[2]) }))

  it('renders a card list below sm and the table from sm up, both with every row name', () => {
    const html = render()
    const cards = cardsOf(html)
    const table = tableOf(html)
    const classes = (tag: string) => (/^<[a-z]+[^>]*\bclass="([^"]*)"/.exec(tag)?.[1] ?? '').split(/\s+/)
    assert.ok(classes(cards).includes('sm:hidden'), 'cards hide from sm up')
    assert.ok(classes(table).includes('hidden') && classes(table).includes('sm:table'), 'table hidden below sm, a table from sm up')
    for (const r of rows) {
      assert.ok(decode(cards).includes(r.name), `card: ${r.name}`)
      assert.ok(decode(table).includes(r.name), `table: ${r.name}`)
    }
    assert.deepEqual(cardItems(html).map((c) => c.slug), rows.map((r) => r.slug))
  })

  it('each card shows name, city, lifestyles, then every column as label: value from the same cell() text', () => {
    const html = decode(render())
    const cards = cardsOf(html)
    for (const r of rows) {
      const card = between(cards, new RegExp(`<li data-card="${r.slug}"`), '</li>')
      const at = (s: string) => {
        const i = card.indexOf(s)
        assert.ok(i >= 0, `${r.slug}: missing ${s}`)
        return i
      }
      let last = at(r.name)
      const step = (s: string) => {
        const i = card.indexOf(s, last)
        assert.ok(i > last, `${r.slug}: ${s} out of order`)
        last = i
      }
      step(r.place)
      for (const l of r.keys.lifestyles) step(LIFESTYLES.find((x) => x.key === l)!.label)
      for (const c of COLUMNS) {
        step(`${c.label}`)
        const cellText = r.cells[c.key]
        // Links and "Ask us" render as links; the listings cell as its two links before any count arrives.
        const shown = c.key === 'listings' && r.scopes ? 'Homes for sale' : cellText.links?.length ? cellText.links[0].label : cellText.text
        step(shown)
      }
    }
  })

  it('no filter: every card and row visible, no reset button', () => {
    const html = render()
    assert.ok(cardItems(html).every((c) => !c.hidden))
    assert.match(decode(html), new RegExp(`Showing ${rows.length} of ${rows.length} communities`))
    assert.doesNotMatch(html, /Reset filters/)
  })

  it('when filters hide rows: "Showing 3 of 6 communities" with a reset button, and cards hidden like the table rows', () => {
    assert.equal(rows.length, 6)
    const html = render({ lifestyles: [], onSiteCourse: false })
    assert.match(decode(html), /Showing 3 of 6 communities/)
    assert.match(html, /<button[^>]*>Reset filters<\/button>/)
    assert.equal((html.match(/Reset filters/g) ?? []).length, 1, 'one reset button, not two side by side')
    const expected = ['steeplechase', 'horseshoe-acres', 'rustic-lakes']
    assert.deepEqual(cardItems(html).filter((c) => !c.hidden).map((c) => c.slug), expected)
    const visibleTableRows = [...tableOf(html).matchAll(/<tr data-row="([^"]+)"([^>]*)>/g)].filter((m) => !/\bhidden\b/.test(m[2])).map((m) => m[1])
    assert.deepEqual(visibleTableRows, expected)
  })

  it('nothing matches: the no-match line and a single reset button', () => {
    const html = render({ lifestyles: ['equestrian', 'large-lot-golf'] })
    assert.match(decode(html), new RegExp(NO_MATCH))
    assert.equal((html.match(/Reset filters/g) ?? []).length, 1)
  })

  it('the phone sort control offers the same sorts as the table headers', () => {
    const html = render()
    const select = between(html, /<select/, '</select>')
    for (const v of ['name-asc', 'name-desc', 'medianAcres-asc', 'medianAcres-desc', 'vacant-asc', 'vacant-desc']) assert.match(select, new RegExp(`value="${v}"`))
  })

  it('the phone sort control points at the card list it reorders', () => {
    const html = render()
    const controls = /<select[^>]*aria-controls="([^"]+)"/.exec(html)?.[1]
    assert.ok(controls, 'the select has aria-controls')
    const cardsId = /<ul[^>]*\bid="([^"]+)"[^>]*data-estates-cards/.exec(html)?.[1]
    assert.equal(controls, cardsId)
  })
})

describe('estates hub page copy', () => {
  const hub = readFileSync(new URL('../../components/estates/EstatesHub.tsx', import.meta.url), 'utf8')
  it('counts the lifestyle categories with numberWord, not a hard-coded word', () => {
    assert.match(hub, /numberWord\(LIFESTYLES\.length\)/)
    assert.doesNotMatch(hub, /\b(six|seven|eight) kinds\b|the same (six|seven|eight)\b/i)
  })
  it('no longer tells phone visitors to scroll the table sideways (they get cards)', () => {
    assert.doesNotMatch(hub, /scroll sideways/i)
  })
  it('explains "Ask us" as a question worth asking, not as something that depends on the home (C3: H11)', () => {
    assert.doesNotMatch(hub, /depends on the home/)
    assert.match(hub, /a question worth asking about the community or the home you like/)
  })
  it('takes its intro and shortcut cards from hub.ts, where the editorial harness reads them', () => {
    assert.match(hub, /hubIntro\(rows\.length\)/)
    assert.match(hub, /HUB_STARTS\.map\(/)
  })
})

describe('estates hub: one listing read per row (cards and table share it)', () => {
  it('the reads are made once, in EstatesTable, and the count view itself reads nothing', () => {
    const counts = readFileSync(new URL('../../components/estates/ListingCounts.tsx', import.meta.url), 'utf8')
    const table = readFileSync(new URL('../../components/estates/EstatesTable.tsx', import.meta.url), 'utf8')
    assert.equal((counts.match(/\benqueue\(/g) ?? []).length, 1, 'one enqueue call site, in useListingCounts')
    assert.match(counts, /export function useListingCounts\(/)
    assert.equal((table.match(/\buseListingCounts\(/g) ?? []).length, 1, 'called once, for all rows')
    assert.doesNotMatch(table, /createReadQueue|readPaged/)
  })
})
