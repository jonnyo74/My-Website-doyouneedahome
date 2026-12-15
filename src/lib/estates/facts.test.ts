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
import { ESTATES, getEstate, renderable, type EstateCommunity, type EstateFacts } from './facts.ts'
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
  it('fixes the hub path, lead name and the six lifestyle labels', () => {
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

  it('gated-estate requires a guard or gate fact', () => {
    for (const c of ESTATES.filter((c) => c.lifestyles.some((l) => l.key === 'gated-estate'))) {
      assert.ok(c.facts.gate && c.facts.gate.value !== 'none', c.slug)
      assert.equal(c.lifestyles.find((l) => l.key === 'gated-estate')!.because, 'gate')
    }
  })

  it('land-custom requires vacant lots or a custom-build fact', () => {
    for (const c of ESTATES.filter((c) => c.lifestyles.some((l) => l.key === 'land-custom'))) {
      const because = c.lifestyles.find((l) => l.key === 'land-custom')!.because
      if (because === 'customBuild') assert.equal(c.facts.customBuild?.value, true, c.slug)
      else {
        assert.equal(because, 'lots', c.slug)
        assert.ok((c.facts.lots?.value.vacant ?? 0) > 0, `${c.slug}: no vacant lots`)
      }
    }
  })

  it('acreage categories require lots of at least half an acre', () => {
    for (const c of ESTATES) {
      for (const l of c.lifestyles.filter((l) => l.key === 'rural-acreage' || l.key === 'established-acreage')) {
        assert.ok(c.facts.lots && c.facts.lots.value.medianAcres >= 0.5, `${c.slug}: ${l.key} on small lots`)
        if (l.key === 'established-acreage') assert.equal(l.because, 'yearBuilt', c.slug)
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
