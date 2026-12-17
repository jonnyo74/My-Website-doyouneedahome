// Run with: node --test src/lib/estates/facts.test.ts
//
// The estates fact table is the only place later tasks (pages, hub table,
// comparisons) read community facts from, so these checks guard what may enter
// it: every fact sourced and dated, every lifestyle backed by a present fact,
// lot counts equal to the county build, club membership read from countryClubs.

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { describe, it } from 'node:test'
import { CLUBS } from '../countryClubs.ts'
import { COUNTY_STATS } from './countyStats.ts'
import {
  ESTABLISHED_MAX_FIRST_BUILT,
  ESTATES,
  GATED_ESTATE_MIN_MEDIAN_ACRES,
  LAND_CUSTOM_MIN_VACANT,
  LARGE_LOT_MIN_MEDIAN_ACRES,
  NEWER_MIN_FIRST_BUILT,
  RURAL_MIN_MEDIAN_ACRES,
  deriveLifestyles,
  getEstate,
  renderable,
  type EstateCommunity,
  type EstateFacts,
} from './facts.ts'
import { HUB_LEAD_NAME, HUB_PATH, LIFESTYLES } from './hub.ts'
import { SOURCES } from './sources.ts'

type Stats = {
  homes: number
  vacant: number
  acres: { min: number; p25: number; median: number; p75: number; max: number }
  yearBuilt: { min: number; max: number }
  jurisdiction: string
}

const county = JSON.parse(readFileSync(new URL('./estatesData.generated.json', import.meta.url), 'utf8')) as Record<string, Stats>

const DATE = /^\d{4}-\d{2}-\d{2}$/

// Synthetic facts for the rule tests: only what a rule reads is set.
const T = { source: 'pao-parcels' as const, asOf: '2026-12-15' }
const lotsOf = (medianAcres: number, vacant = 0): NonNullable<EstateFacts['lots']> => ({
  ...T,
  value: { typicalAcres: [medianAcres, medianAcres], medianAcres, maxAcres: medianAcres, homes: 10, vacant },
})
const derived = (f: EstateFacts) => deriveLifestyles(f).map((l) => l.key)
const BANNED = /unconfirm|could not (verify|confirm)|we found no|zoned to|good schools|a-rated/i
const FLAGSHIPS = ['steeplechase', 'horseshoe-acres', 'bay-hill-estates', 'preserve-at-bay-hill-estates', 'rustic-lakes']

const presentFacts = (c: EstateCommunity) =>
  (Object.entries(c.facts) as [keyof EstateFacts, NonNullable<EstateFacts[keyof EstateFacts]>][]).filter(([, f]) => f !== undefined)

function strings(value: unknown, out: string[] = []): string[] {
  if (typeof value === 'string') out.push(value)
  else if (Array.isArray(value)) value.forEach((v) => strings(v, out))
  else if (value && typeof value === 'object') Object.values(value).forEach((v) => strings(v, out))
  return out
}

describe('estates hub constants', () => {
  it('fixes the hub path, lead name and the seven lifestyle labels (existing labels unchanged; they are CRM tags)', () => {
    assert.equal(HUB_PATH, '/palm-beach-county-estates-and-acreage')
    assert.equal(HUB_LEAD_NAME, 'Palm Beach County Estates & Acreage')
    assert.deepEqual(
      LIFESTYLES.map((l) => [l.key, l.label]),
      [
        ['rural-acreage', 'Rural and flexible acreage'],
        ['gated-estate', 'Luxury gated estate communities'],
        ['equestrian', 'Equestrian properties'],
        ['large-lot-golf', 'Large-lot golf communities'],
        ['established-acreage', 'Established residential acreage'],
        ['newer-large-lot', 'Newer homes on half-acre-plus lots'],
        ['land-custom', 'Vacant land and custom home opportunities'],
      ],
    )
  })
})

describe('estates fact table', () => {
  it('holds the five flagships, each once, and getEstate finds them', () => {
    for (const slug of FLAGSHIPS) {
      const c = getEstate(slug)
      assert.ok(c, `${slug} missing`)
      assert.equal(c.kind, 'flagship')
      assert.equal(c.batch, 1)
      assert.equal(c.href, `/communities/${slug}`)
    }
    assert.equal(new Set(ESTATES.map((c) => c.slug)).size, ESTATES.length, 'slugs are unique')
    assert.equal(getEstate('no-such-place'), undefined)
  })

  it('every rendered fact cites a known source and a date', () => {
    for (const c of ESTATES) {
      for (const f of [c.jurisdiction, ...presentFacts(c).map(([, f]) => f)]) {
        assert.ok(SOURCES[f.source], `${c.slug}: unknown source ${f.source}`)
        assert.match(f.asOf, DATE, `${c.slug}: bad asOf ${f.asOf}`)
      }
    }
  })

  it('every source has a label and an absolute url, and no brokerage or listing site', () => {
    for (const [id, s] of Object.entries(SOURCES)) {
      assert.ok(s.label.trim(), `${id} has no label`)
      assert.match(s.url, /^https?:\/\//, `${id} url`)
      assert.doesNotMatch(s.url, /redfin|zillow|realtor\.com|homes\.com|trulia|doyouneedahome|condowpb/i, `${id} is a listing site`)
    }
  })

  it('every lifestyle is backed by a present fact', () => {
    const keys = new Set(LIFESTYLES.map((l) => l.key))
    for (const c of ESTATES) {
      for (const l of c.lifestyles) {
        assert.ok(keys.has(l.key), `${c.slug}: unknown lifestyle ${l.key}`)
        assert.ok(c.facts[l.because] !== undefined, `${c.slug}: ${l.key} rests on missing ${String(l.because)}`)
        assert.ok(renderable(c, l.because), `${c.slug}: ${l.key} rests on an unrenderable ${String(l.because)}`)
      }
      assert.equal(new Set(c.lifestyles.map((l) => l.key)).size, c.lifestyles.length, `${c.slug}: duplicate lifestyle`)
    }
  })

  it('equestrian category requires equestrian allowed or restricted', () => {
    for (const c of ESTATES.filter((c) => c.lifestyles.some((l) => l.key === 'equestrian'))) {
      assert.ok(c.facts.equestrian && ['allowed', 'restricted'].includes(c.facts.equestrian.value), c.slug)
      assert.equal(c.lifestyles.find((l) => l.key === 'equestrian')!.because, 'equestrian')
    }
  })

  it('large-lot-golf requires a golf fact and typical lot ≥ 0.5 acre', () => {
    for (const c of ESTATES.filter((c) => c.lifestyles.some((l) => l.key === 'large-lot-golf'))) {
      assert.ok(c.facts.golf, `${c.slug}: no golf fact`)
      assert.notEqual(c.facts.golf.value.requirement, 'none', `${c.slug}: golf requirement none`)
      assert.ok(c.facts.golf.value.course || c.facts.golf.value.requirement, `${c.slug}: empty golf fact`)
      assert.ok(c.facts.lots && c.facts.lots.value.medianAcres >= 0.5, `${c.slug}: median lot under half an acre`)
      assert.equal(c.lifestyles.find((l) => l.key === 'large-lot-golf')!.because, 'golf')
    }
  })

  it('gated-estate requires a guard or gate fact and a median lot of GATED_ESTATE_MIN_MEDIAN_ACRES', () => {
    assert.equal(GATED_ESTATE_MIN_MEDIAN_ACRES, 1)
    for (const c of ESTATES.filter((c) => c.lifestyles.some((l) => l.key === 'gated-estate'))) {
      assert.ok(c.facts.gate && ['guard', 'gate'].includes(c.facts.gate.value), c.slug)
      assert.ok(c.facts.lots && c.facts.lots.value.medianAcres >= GATED_ESTATE_MIN_MEDIAN_ACRES, c.slug)
      assert.equal(c.lifestyles.find((l) => l.key === 'gated-estate')!.because, 'gate')
    }
  })

  it('land-custom requires at least LAND_CUSTOM_MIN_VACANT vacant lots or a custom-build fact', () => {
    assert.equal(LAND_CUSTOM_MIN_VACANT, 5)
    for (const c of ESTATES.filter((c) => c.lifestyles.some((l) => l.key === 'land-custom'))) {
      const because = c.lifestyles.find((l) => l.key === 'land-custom')!.because
      if (because === 'customBuild') assert.equal(c.facts.customBuild?.value, true, c.slug)
      else {
        assert.equal(because, 'lots', c.slug)
        assert.ok((c.facts.lots?.value.vacant ?? 0) >= LAND_CUSTOM_MIN_VACANT, `${c.slug}: fewer than ${LAND_CUSTOM_MIN_VACANT} vacant lots`)
      }
    }
  })

  it('rural-acreage requires a median lot of RURAL_MIN_MEDIAN_ACRES and no guard gate', () => {
    assert.equal(RURAL_MIN_MEDIAN_ACRES, 2)
    for (const c of ESTATES.filter((c) => c.lifestyles.some((l) => l.key === 'rural-acreage'))) {
      assert.ok(c.facts.lots && c.facts.lots.value.medianAcres >= RURAL_MIN_MEDIAN_ACRES, `${c.slug}: median under ${RURAL_MIN_MEDIAN_ACRES} acres`)
      assert.notEqual(c.facts.gate?.value, 'guard', `${c.slug}: guard-gated`)
      assert.equal(c.lifestyles.find((l) => l.key === 'rural-acreage')!.because, 'lots')
    }
  })

  it('established-acreage requires a first recorded home built by ESTABLISHED_MAX_FIRST_BUILT', () => {
    assert.equal(ESTABLISHED_MAX_FIRST_BUILT, 1990)
    for (const c of ESTATES.filter((c) => c.lifestyles.some((l) => l.key === 'established-acreage'))) {
      assert.ok(c.facts.yearBuilt && c.facts.yearBuilt.value.min <= ESTABLISHED_MAX_FIRST_BUILT, `${c.slug}: first home after ${ESTABLISHED_MAX_FIRST_BUILT}`)
    }
  })

  it('large-lot-golf requires a course in the community and a median lot of LARGE_LOT_MIN_MEDIAN_ACRES', () => {
    assert.equal(LARGE_LOT_MIN_MEDIAN_ACRES, 0.5)
    for (const c of ESTATES.filter((c) => c.lifestyles.some((l) => l.key === 'large-lot-golf'))) {
      assert.ok(c.facts.golf && c.facts.golf.value.requirement !== 'none', `${c.slug}: no course`)
      assert.ok(c.facts.lots && c.facts.lots.value.medianAcres >= LARGE_LOT_MIN_MEDIAN_ACRES, c.slug)
    }
  })

  it('large-lot-golf with a named course is allowed only with the status recorded', () => {
    for (const c of ESTATES.filter((c) => c.lifestyles.some((l) => l.key === 'large-lot-golf'))) {
      const g = c.facts.golf!.value
      if (g.course) assert.ok(g.status, `${c.slug}: large-lot-golf on a course with no status`)
      if (g.status !== undefined) assert.ok(['open', 'under-construction', 'planned'].includes(g.status), `${c.slug}: bad status ${g.status}`)
    }
  })

  describe('the rules, on synthetic facts at each threshold', () => {
    it('land-custom: 4 vacant lots do not qualify, 5 do', () => {
      assert.ok(!derived({ lots: lotsOf(0.3, 4) }).includes('land-custom'))
      assert.ok(derived({ lots: lotsOf(0.3, 5) }).includes('land-custom'))
    })
    it('rural-acreage: median 1.9 acres does not qualify, 2.0 does, and a guard gate excludes it', () => {
      assert.ok(!derived({ lots: lotsOf(1.9) }).includes('rural-acreage'))
      assert.ok(derived({ lots: lotsOf(2.0) }).includes('rural-acreage'))
      assert.ok(!derived({ lots: lotsOf(3), gate: { ...T, value: 'guard' } }).includes('rural-acreage'))
    })
    it('newer-large-lot: a first home built in 2000 qualifies, 1999 does not; median 0.49 acre does not, 0.5 does', () => {
      assert.equal(NEWER_MIN_FIRST_BUILT, 2000)
      const yb = (min: number): NonNullable<EstateFacts['yearBuilt']> => ({ ...T, value: { min, max: 2020 } })
      assert.ok(derived({ lots: lotsOf(0.5), yearBuilt: yb(2000) }).includes('newer-large-lot'))
      assert.ok(!derived({ lots: lotsOf(0.5), yearBuilt: yb(1999) }).includes('newer-large-lot'))
      assert.ok(!derived({ lots: lotsOf(0.49), yearBuilt: yb(2008) }).includes('newer-large-lot'))
      assert.ok(!derived({ yearBuilt: yb(2008) }).includes('newer-large-lot'), 'no lots fact, no category')
      const got = deriveLifestyles({ lots: lotsOf(0.5), yearBuilt: yb(2000) }).find((l) => l.key === 'newer-large-lot')
      assert.equal(got?.because, 'yearBuilt')
    })
    it('established-acreage: a first home built in 1990 qualifies, 1991 does not', () => {
      const yb = (min: number): NonNullable<EstateFacts['yearBuilt']> => ({ ...T, value: { min, max: 2020 } })
      assert.ok(derived({ lots: lotsOf(1), yearBuilt: yb(1990) }).includes('established-acreage'))
      assert.ok(!derived({ lots: lotsOf(1), yearBuilt: yb(1991) }).includes('established-acreage'))
    })
    it('large-lot-golf: requirement none does not qualify, a course fact does', () => {
      assert.ok(!derived({ lots: lotsOf(1), golf: { ...T, value: { requirement: 'none' } } }).includes('large-lot-golf'))
      assert.ok(derived({ lots: lotsOf(1), golf: { ...T, value: { requirement: 'optional' } } }).includes('large-lot-golf'))
      assert.ok(derived({ lots: lotsOf(1), golf: { ...T, value: { course: 'A Course', status: 'open' } } }).includes('large-lot-golf'))
    })
    it('large-lot-golf: a named course with no status recorded does not qualify', () => {
      assert.ok(!derived({ lots: lotsOf(1), golf: { ...T, value: { course: 'A Course' } } }).includes('large-lot-golf'))
      assert.ok(derived({ lots: lotsOf(1), golf: { ...T, value: { course: 'A Course', status: 'under-construction' } } }).includes('large-lot-golf'))
    })
    it('gated-estate: a gate with median 0.9 acre does not qualify, 1.0 does; gate none never does', () => {
      assert.ok(!derived({ lots: lotsOf(0.9), gate: { ...T, value: 'gate' } }).includes('gated-estate'))
      assert.ok(derived({ lots: lotsOf(1.0), gate: { ...T, value: 'gate' } }).includes('gated-estate'))
      assert.ok(derived({ lots: lotsOf(1.0), gate: { ...T, value: 'guard' } }).includes('gated-estate'))
      assert.ok(!derived({ lots: lotsOf(5), gate: { ...T, value: 'none' } }).includes('gated-estate'))
    })
  })

  it('every lifestyle assignment equals what the encoded rules derive from the facts', () => {
    for (const c of ESTATES) assert.deepEqual(c.lifestyles, deriveLifestyles(c.facts), c.slug)
  })

  it('lifestyle assignments after the encoded rules (ruling R8)', () => {
    const keys = (slug: string) => getEstate(slug)!.lifestyles.map((l) => l.key).sort()
    assert.deepEqual(keys('steeplechase'), ['established-acreage', 'gated-estate', 'land-custom'])
    assert.deepEqual(keys('horseshoe-acres'), ['established-acreage'])
    assert.deepEqual(keys('bay-hill-estates'), ['established-acreage', 'gated-estate', 'land-custom', 'large-lot-golf'])
    assert.deepEqual(keys('preserve-at-bay-hill-estates'), ['newer-large-lot'])
    assert.deepEqual(keys('rustic-lakes'), ['equestrian', 'established-acreage', 'land-custom', 'rural-acreage'])
    assert.deepEqual(keys('bears-club'), ['large-lot-golf'])
  })

  it('newer-large-lot: deriveLifestyles on The Preserve row includes it; no other row meets the rule', () => {
    const preserve = getEstate('preserve-at-bay-hill-estates')!
    assert.ok(deriveLifestyles(preserve.facts).some((l) => l.key === 'newer-large-lot'))
    // The actual set, from the data: only The Preserve (first home 2008, median 0.54 acre).
    // The Bear's Club's county first home is 2001, but its club row carries no yearBuilt fact.
    assert.deepEqual(
      ESTATES.filter((c) => c.lifestyles.some((l) => l.key === 'newer-large-lot')).map((c) => c.slug),
      ['preserve-at-bay-hill-estates'],
    )
    for (const c of ESTATES.filter((c) => c.lifestyles.some((l) => l.key === 'newer-large-lot'))) {
      assert.ok(c.facts.yearBuilt && c.facts.yearBuilt.value.min >= NEWER_MIN_FIRST_BUILT, c.slug)
      assert.ok(c.facts.lots && c.facts.lots.value.medianAcres >= LARGE_LOT_MIN_MEDIAN_ACRES, c.slug)
    }
  })

  it('every flagship is in at least one lifestyle category', () => {
    for (const slug of FLAGSHIPS) assert.ok(getEstate(slug)!.lifestyles.length > 0, slug)
  })

  it('the new lifestyle sits right after established-acreage, in LIFESTYLES and in each row', () => {
    const order = LIFESTYLES.map((l) => l.key)
    assert.equal(order.indexOf('newer-large-lot'), order.indexOf('established-acreage') + 1)
    for (const c of ESTATES) {
      const ks = c.lifestyles.map((l) => order.indexOf(l.key))
      assert.deepEqual(ks, [...ks].sort((a, b) => a - b), `${c.slug}: lifestyles out of hub order`)
    }
  })

  it('no lifestyle label or blurb speaks of mandatory golf', () => {
    for (const l of LIFESTYLES) assert.doesNotMatch(`${l.label} ${l.blurb}`, /mandatory golf/i, l.key)
  })

  it('acreage categories require lots of at least half an acre', () => {
    for (const c of ESTATES) {
      for (const l of c.lifestyles.filter((l) => l.key === 'rural-acreage' || l.key === 'established-acreage' || l.key === 'newer-large-lot')) {
        assert.ok(c.facts.lots && c.facts.lots.value.medianAcres >= 0.5, `${c.slug}: ${l.key} on small lots`)
        if (l.key === 'established-acreage' || l.key === 'newer-large-lot') assert.equal(l.because, 'yearBuilt', c.slug)
      }
    }
  })

  it('lot facts match the county build', () => {
    for (const c of ESTATES) {
      const d = county[c.slug]
      assert.ok(d, `${c.slug} not in estatesData.generated.json`)
      assert.equal(c.jurisdiction.value, d.jurisdiction, `${c.slug} jurisdiction`)
      const lots = c.facts.lots?.value
      assert.ok(lots, `${c.slug} has no lots fact`)
      assert.equal(lots.homes, d.homes, `${c.slug} homes`)
      if (c.slug === 'bears-club') {
        // The county parcel set includes cottage tracts, so the vacant count and the
        // smallest "lot" may be a tract, not a lot: neither is exposed.
        assert.equal(lots.vacant, undefined, 'Bear’s Club vacant count includes cottage tracts: never exposed')
        assert.equal(lots.minAcres, undefined, 'Bear’s Club minimum may be a cottage tract: never exposed')
        assert.ok(!('minAcres' in lots), 'Bear’s Club lots carries no minAcres key')
      } else {
        assert.equal(lots.vacant, d.vacant, `${c.slug} vacant`)
        assert.equal(lots.minAcres, d.acres.min, `${c.slug} min`)
      }
      assert.deepEqual(lots.typicalAcres, [d.acres.p25, d.acres.p75], `${c.slug} typical range`)
      assert.equal(lots.medianAcres, d.acres.median, `${c.slug} median`)
      assert.equal(lots.maxAcres, d.acres.max, `${c.slug} max`)
      if (c.facts.yearBuilt) assert.deepEqual(c.facts.yearBuilt.value, d.yearBuilt, `${c.slug} year built`)
    }
  })

  it('the slim county module equals the county build and carries no parcel ids', () => {
    for (const [slug, s] of Object.entries(COUNTY_STATS)) {
      const d = county[slug]
      assert.ok(d, slug)
      assert.deepEqual(s, { homes: d.homes, vacant: d.vacant, acres: d.acres, yearBuilt: d.yearBuilt, jurisdiction: d.jurisdiction }, slug)
    }
    assert.doesNotMatch(readFileSync(new URL('./countyStats.ts', import.meta.url), 'utf8'), /parcelIds|generated\.json/)
    for (const f of ['./facts.ts', './sources.ts', './hub.ts']) {
      assert.doesNotMatch(readFileSync(new URL(f, import.meta.url), 'utf8'), /estatesData\.generated/, `${f} imports the full county build`)
    }
  })

  it('club rows read membership from countryClubs', () => {
    const map = { required: 'required', optional: 'optional', invitation: undefined, ask: undefined } as const
    const clubs = ESTATES.filter((c) => c.kind === 'club')
    assert.ok(clubs.length > 0, 'expected at least one club row')
    for (const c of clubs) {
      const club = CLUBS.find((k) => k.slug === c.slug)
      assert.ok(club, `${c.slug} not in CLUBS`)
      assert.equal(c.name, club.name)
      assert.equal(c.href, `/communities/${club.slug}`)
      const want = map[club.group]
      if (want === undefined) assert.equal(c.facts.golf, undefined, `${c.slug}: ${club.group} must leave golf absent`)
      else assert.equal(c.facts.golf?.value.requirement, want, c.slug)
    }
  })

  it('club rows exist only for clubs whose median lot is at least half an acre', () => {
    for (const slug of ['old-palm', 'bears-club']) {
      const qualifies = county[slug].acres.median >= 0.5
      assert.equal(getEstate(slug)?.kind === 'club', qualifies, `${slug}: median ${county[slug].acres.median}`)
    }
  })

  it('Bay Hill and The Preserve are separate records with different lot facts', () => {
    const bay = getEstate('bay-hill-estates')!
    const pre = getEstate('preserve-at-bay-hill-estates')!
    assert.notEqual(bay, pre)
    assert.notEqual(bay.name, pre.name)
    assert.notDeepEqual(bay.facts.lots!.value, pre.facts.lots!.value)
    assert.notEqual(bay.facts.association?.value.legalName, pre.facts.association?.value.legalName)
  })

  it('renderable returns undefined for an unknown source id', () => {
    const bay = getEstate('bay-hill-estates')!
    assert.ok(renderable(bay, 'lots'))
    const tampered: EstateCommunity = { ...bay, facts: { ...bay.facts, lots: { ...bay.facts.lots!, source: 'no-such-source' } } }
    assert.equal(renderable(tampered, 'lots'), undefined)
    const undated: EstateCommunity = { ...bay, facts: { ...bay.facts, lots: { ...bay.facts.lots!, asOf: 'December 2026' } } }
    assert.equal(renderable(undated, 'lots'), undefined)
    assert.equal(renderable({ ...bay, facts: {} }, 'gate'), undefined)
  })

  it('no dollar sign or banned phrase in any string value', () => {
    for (const s of strings([ESTATES, SOURCES, LIFESTYLES, HUB_LEAD_NAME])) {
      assert.doesNotMatch(s, /\$/, s)
      assert.doesNotMatch(s, BANNED, s)
    }
  })

  it('never names an unrecorded plat with a book and page', () => {
    for (const s of strings([ESTATES, SOURCES])) assert.doesNotMatch(s, /999\s*\/\s*950|book 999/i, s)
  })
})

describe('comparison fields from primary sources (ruling R8)', () => {
  it('Bay Hill Estates records its course, operator and status from the operator', () => {
    const golf = getEstate('bay-hill-estates')!.facts.golf!
    assert.equal(golf.source, 'triple-stick')
    assert.match(golf.asOf, DATE)
    assert.equal(golf.value.course, 'Triple Stick Golf Club')
    // The club's operator (Task 6c ledger): PGA National Members Club. The course land's
    // owner of record (HP Palm Beach Investment LP) is a separate party.
    assert.equal(golf.value.operator, 'PGA National Members Club')
    assert.equal(golf.value.status, 'under-construction')
    assert.equal(golf.value.requirement, undefined, 'residents’ membership terms are not published')
  })

  it('records no golf course, from the county parcel layer, where none lies inside the outline', () => {
    for (const slug of ['steeplechase', 'horseshoe-acres', 'rustic-lakes']) {
      const golf = getEstate(slug)!.facts.golf
      assert.ok(golf, `${slug}: golf fact missing`)
      assert.deepEqual(golf.value, { requirement: 'none' }, slug)
      assert.equal(golf.source, 'pao-parcels', slug)
      assert.match(golf.asOf, DATE)
    }
    // A golf-course parcel lies inside The Preserve's plat but no primary source ties it to a named course.
    assert.equal(getEstate('preserve-at-bay-hill-estates')!.facts.golf, undefined)
  })

  it('a golf fact with requirement none names no course, operator or status', () => {
    for (const c of ESTATES) {
      const g = c.facts.golf?.value
      if (g?.requirement === 'none') assert.deepEqual(Object.keys(g), ['requirement'], c.slug)
    }
  })

  it('gate facts come from City or County records only', () => {
    const allowed = new Set(['oppaga-snid', 'pbg-snid', 'pbg-hoa-list'])
    for (const c of ESTATES) if (c.facts.gate) assert.ok(allowed.has(c.facts.gate.source), `${c.slug}: gate from ${c.facts.gate.source}`)
    // No record states a gate for these; a photo is not a record (ruling, fix round 1).
    assert.equal(getEstate('rustic-lakes')!.facts.gate, undefined)
    assert.equal(getEstate('horseshoe-acres')!.facts.gate, undefined)
    assert.equal(getEstate('preserve-at-bay-hill-estates')!.facts.gate, undefined)
  })

  it('water and sewer facts rest on connection records, never on a service area', () => {
    const connection = new Set(['sua-lcrr', 'wud-laterals', 'flwmi', 'pbg-annex-2017'])
    for (const c of ESTATES) {
      for (const k of ['water', 'sewer'] as const) {
        const f = c.facts[k]
        if (f) assert.ok(connection.has(f.source), `${c.slug}: ${k} from ${f.source}`)
      }
    }
    const pick = (slug: string, k: 'water' | 'sewer') => {
      const f = getEstate(slug)!.facts[k]
      return f && { value: f.value, source: f.source, asOf: f.asOf }
    }
    assert.deepEqual(pick('steeplechase', 'water'), { value: 'public', source: 'sua-lcrr', asOf: '2024-11-12' })
    assert.deepEqual(pick('horseshoe-acres', 'water'), { value: 'public', source: 'sua-lcrr', asOf: '2024-11-12' })
    assert.deepEqual(pick('bay-hill-estates', 'water'), { value: 'public', source: 'wud-laterals', asOf: '2026-12-15' })
    assert.deepEqual(pick('bay-hill-estates', 'sewer'), { value: 'septic', source: 'pbg-annex-2017', asOf: '2017-10-25' })
    assert.deepEqual(pick('preserve-at-bay-hill-estates', 'water'), { value: 'public', source: 'flwmi', asOf: '2026-12-15' })
    assert.deepEqual(pick('rustic-lakes', 'water'), { value: 'mixed', source: 'flwmi', asOf: '2026-12-15' })
    assert.deepEqual(pick('rustic-lakes', 'sewer'), { value: 'septic', source: 'pbg-annex-2017', asOf: '2017-10-25' })
    // Health Department septic records cover only part of each community: no community value.
    for (const slug of ['steeplechase', 'horseshoe-acres', 'preserve-at-bay-hill-estates']) assert.equal(pick(slug, 'sewer'), undefined, slug)
  })

  it('no association type without a primary source saying so', () => {
    // Bay Hill Estates: the 2002 amended and restated articles (Sunbiz N00511, Art. IV)
    // make every record owner of a lot subject to the declaration a member (Task 6c).
    const bay = getEstate('bay-hill-estates')!.facts.association!
    assert.equal(bay.value.type, 'mandatory')
    assert.equal(bay.source, 'sunbiz-bhe-poa')
    for (const slug of FLAGSHIPS.filter((s) => s !== 'bay-hill-estates')) assert.equal(getEstate(slug)!.facts.association?.value.type, undefined, slug)
  })

  it('equestrian from the City code (Sec. 78-159, Table 21) by zoning district; none inside a PUD (ruling R11)', () => {
    const pick = (slug: string) => {
      const f = getEstate(slug)!.facts.equestrian
      return f && { value: f.value, source: f.source, asOf: f.asOf }
    }
    assert.equal(SOURCES['pbg-code-78-159' as keyof typeof SOURCES]?.label, 'City of Palm Beach Gardens Code, Sec. 78-159, Table 21')
    assert.deepEqual(pick('rustic-lakes'), { value: 'allowed', source: 'pbg-code-78-159', asOf: '2026-12-15' })
    assert.deepEqual(pick('steeplechase'), { value: 'not-allowed', source: 'pbg-code-78-159', asOf: '2026-12-15' })
    assert.deepEqual(pick('horseshoe-acres'), { value: 'not-allowed', source: 'pbg-code-78-159', asOf: '2026-12-15' })
    // Both sit in the Bay Hill Estates PUD, whose approving ordinance governs uses.
    assert.equal(pick('bay-hill-estates'), undefined)
    assert.equal(pick('preserve-at-bay-hill-estates'), undefined)
  })

  it('Bay Hill Estates (Task 6c deep dive): 297 homesites, 254 homes, 43 vacant, largest 1.36 acres', () => {
    const lots = getEstate('bay-hill-estates')!.facts.lots!.value
    assert.equal(lots.homes, 254)
    assert.equal(lots.vacant, 43)
    assert.equal(lots.homes + (lots.vacant ?? 0), 297)
    assert.equal(lots.minAcres, 0.99)
    assert.equal(lots.medianAcres, 1)
    // Tract R of Plat 2 (10.42 acres) is a tract in the Pod 3 site plan, not a homesite.
    assert.equal(lots.maxAcres, 1.36)
  })

  it('The Preserve’s association carries its Sunbiz legal name', () => {
    const a = getEstate('preserve-at-bay-hill-estates')!.facts.association!
    assert.equal(a.value.legalName, 'The Preserve at Bay Hill Estates Homeowners Association, Inc.')
    assert.equal(a.source, 'sunbiz-preserve-hoa')
    for (const s of strings([ESTATES, SOURCES])) assert.doesNotMatch(s, /Preserve at Bay Hill Estates HOA, Inc|single owner/i, s)
  })

  it('Rustic Lakes lot facts are marked approximate (inferred boundary); no other community’s are', () => {
    for (const c of ESTATES) assert.equal(c.facts.lots?.value.approximate, c.slug === 'rustic-lakes' ? true : undefined, c.slug)
  })

  it('The Bear’s Club: neutral source label, no course description as a name, largest lot kept', () => {
    const label = SOURCES['club-bears-club'].label
    assert.doesNotMatch(label, /john|oliver|confirmed by/i)
    assert.equal(label, 'The Bear’s Club membership information')
    const bc = getEstate('bears-club')!
    assert.equal(bc.facts.golf?.value.course, undefined)
    // The 3.05-acre maximum is a single-family lot with a 2013 home (172 Bear’s Club Drive), not a tract.
    assert.equal(bc.facts.lots?.value.maxAcres, county['bears-club'].acres.max)
  })
})
