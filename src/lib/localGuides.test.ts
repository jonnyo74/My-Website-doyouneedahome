import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { classifyProbe } from './abacoaScopes.ts'
import { inRing, soldSearches } from './communitySold.ts'
import { LOCAL_GUIDES, getLocalGuide } from './localGuides/index.ts'
import { isNoLinkUrl } from './outbound.ts'
import { SHARED_SOURCES } from './localGuides/historicWpbShared.ts'
import { nearbyDistricts } from './historicWpb/nearby.ts'

const CITY: Record<string, string> = {
  prado: 'Jupiter', 'sea-oats': 'Juno Beach', 'bay-colony': 'Juno Beach', 'el-cid': 'West Palm Beach',
  'flamingo-park': 'West Palm Beach', 'grandview-heights': 'West Palm Beach', 'old-northwood': 'West Palm Beach',
  'prospect-park-southland-park': 'West Palm Beach', 'mango-promenade': 'West Palm Beach',
  lotus: 'Boca Raton', 'boca-west': 'Boca Raton', 'broken-sound': 'Boca Raton', 'royal-palm-yacht-cc': 'Boca Raton', 'woodfield-country-club': 'Boca Raton',
  'central-park-west-palm-beach': 'West Palm Beach', 'belair': 'West Palm Beach', 'sunshine-park': 'West Palm Beach',
  'northwood-hills': 'West Palm Beach', 'northboro-park': 'West Palm Beach',
  'historic-northwest': 'West Palm Beach', 'northwood-harbor': 'West Palm Beach', 'west-northwood': 'West Palm Beach', vedado: 'West Palm Beach',
  'jupiter-yacht-club': 'Jupiter', 'delaire-country-club': 'Delray Beach', 'seven-bridges': 'Delray Beach', seagate: 'Delray Beach',
  'jupiter-island': 'Jupiter Island|Hobe Sound',
  'harbour-isles': 'West Palm Beach', 'boynton-gardens': 'Boynton Beach', 'sandalwood-estates': 'Palm Beach Gardens',
  'garden-lakes': 'Palm Beach Gardens',
}
/**
 * A guide for a municipality may search its own name as a bare mailing city, and
 * only with a boundary line that hides rows outside the town (Jupiter Island).
 */
const MUNICIPALITY: Record<string, string> = { 'jupiter-island': 'Jupiter Island' }
/** Guides whose listings are matched to a City historic district boundary, not MLS names. */
const DISTRICT_GUIDES: Record<string, string> = {
  'el-cid': 'HD-13',
  'flamingo-park': 'HD-12', 'grandview-heights': 'HD-01', 'old-northwood': 'HD-07', 'prospect-park-southland-park': 'HD-11', 'mango-promenade': 'HD-14',
  'central-park-west-palm-beach': 'HD-04', 'belair': 'HD-03', 'sunshine-park': 'HD-18', 'northwood-hills': 'HD-09', 'northboro-park': 'HD-06',
  'historic-northwest': 'HD-05', 'northwood-harbor': 'HD-02', 'west-northwood': 'HD-08', vedado: 'HD-15',
}
/** Local-only districts: no National Register nomination, so they cite a state marker or a City record instead. */
const LOCAL_ONLY = new Set(['belair', 'sunshine-park', 'northwood-hills', 'northwood-harbor'])
/** West Northwood has no nomination or City history online: its page keeps to City and county records. */
const RECORDS_ONLY = new Set(['west-northwood'])
const NAME_GUIDES = LOCAL_GUIDES.filter((g) => !g.historicDistrict)

test('every guide has a route slug and a pinned mailing city', () => {
  assert.deepEqual(LOCAL_GUIDES.map((g) => g.slug).sort(), Object.keys(CITY).sort())
  for (const g of LOCAL_GUIDES) assert.equal(getLocalGuide(g.slug), g)
})

test('active, sold and View All searches stay inside the community, with no price floor', () => {
  for (const g of NAME_GUIDES) {
    assert.ok(g.listings.scope && g.sold, `${g.slug} needs a scope and a sold config`)
    for (const scope of [g.listings.scope, g.sold]) {
      assert.ok(scope.locations.length > 0)
      for (const l of scope.locations) {
        assert.ok(CITY[g.slug].split('|').includes(l.city), `${g.slug} city pin`)
        if (l.community || l.neighborhood || l.subdivision) continue
        assert.equal(l.city, MUNICIPALITY[g.slug], `${g.slug} must never search a bare city`)
        assert.ok(scope.within && scope.within.length > 3, `${g.slug} searches its town by name only with the town line`)
      }
    }
    assert.deepEqual(g.sold.locations, g.listings.scope.locations)
    for (const url of [g.sold.fullSearchUrl, ...(g.searches ?? []).map((s) => s.href)]) {
      assert.doesNotMatch(url, /minPrice/)
      assert.match(decodeURIComponent(url), /\[(community|neighborhood|subdivision)\]=/)
    }
  }
})

test('condo pages do not filter sold rows by sub-type', () => {
  for (const slug of ['sea-oats', 'bay-colony']) {
    for (const s of soldSearches(getLocalGuide(slug)!.sold!)) assert.equal('propertyTypes' in s, false)
  }
})

test('inRing tells inside from outside', () => {
  assert.equal(inRing([0.5, 0.5], [[0, 0], [1, 0], [1, 1], [0, 1]]), true)
  assert.equal(inRing([1.5, 0.5], [[0, 0], [1, 0], [1, 1], [0, 1]]), false)
})

test('images exist, are credited, and carry no placeholder text', () => {
  for (const g of LOCAL_GUIDES) {
    for (const p of [g.hero, ...g.sections.flatMap((s) => s.photos ?? [])]) {
      if (!p.placeholder) assert.ok(existsSync(`public${p.src}`), p.src)
      assert.ok(p.alt && p.credit)
    }
    assert.doesNotMatch(JSON.stringify(g), /"PENDING"|unconfirmed|could not verify/i)
    assert.ok(g.meta.description.length <= 170, `${g.slug} description length ${g.meta.description.length}`)
  }
})

test('no guide ships draft markers or photo placeholders', () => {
  for (const g of LOCAL_GUIDES) {
    assert.doesNotMatch(JSON.stringify(g), /\[TODO|TODO:/, `${g.slug}: draft marker on a live page`)
    for (const p of [g.hero, ...g.sections.flatMap((s) => s.photos ?? [])]) assert.ok(!p.placeholder, `${g.slug}: placeholder photo on a live page`)
  }
})

test('the El Cid hero is captioned by city, since its district is not certain', () => {
  const { caption = '', alt, credit } = getLocalGuide('el-cid')!.hero
  assert.match(caption, /West Palm Beach/)
  assert.doesNotMatch(`${caption} ${alt}`, /El Cid|Flamingo Park/)
  assert.equal(credit, 'Photo by John Oliver')
})

test('false claims are gone from the directory entries', () => {
  const src = readFileSync('src/lib/communities.ts', 'utf8')
  for (const bad of ['canal-front homes, private docks', 'canal-side neighborhood with boat access', 'Resort pool, clubhouse, fitness, walking paths']) {
    assert.equal(src.includes(bad), false, bad)
  }
})

test('historic district guides use the City boundary feed and nothing name-based', () => {
  const shapes = JSON.parse(readFileSync('src/lib/historicWpb/districtShapes.generated.json', 'utf8')) as { districts: { id: string; rings: [number, number][][] }[] }
  for (const [slug, id] of Object.entries(DISTRICT_GUIDES)) {
    const g = getLocalGuide(slug)!
    assert.equal(g.historicDistrict, id, slug)
    assert.equal(g.listings.scope, undefined, `${slug} must not fall back to an MLS name scope`)
    assert.equal(g.sold, undefined, `${slug} must not fall back to a name-based sold search`)
    assert.equal((g.searches ?? []).length, 0, `${slug} must not offer a citywide search link`)
    assert.deepEqual(g.map?.boundary, shapes.districts.find((d) => d.id === id)!.rings, `${slug} map is the City line`)
  }
})

test('historic district guides keep to the brief', () => {
  const communities = readFileSync('src/lib/communities.ts', 'utf8')
  for (const slug of Object.keys(DISTRICT_GUIDES)) {
    const g = getLocalGuide(slug)!
    const text = JSON.stringify(g)
    assert.doesNotMatch(text, /Mizner-designed|designed by (Addison )?Mizner/, `${slug}: no Mizner attribution`)
    assert.doesNotMatch(text, /(?<!No material from this era is )immune/i, `${slug}: no immunity claims`)
    // Private historic houses are named by street, never by house number.
    assert.doesNotMatch(text, /\b\d{1,4} (Claremore|Flamingo|Argyle|Vallette|Wildermere|Marlborough|Westminster|Monroe|Edgewood|New York|New Jersey|Park Place|Georgia|Florida|Walton|Conniston|Lakeland|Wenonah|Lytton|Central|Kenilworth|Washington|Olive|Plymouth|Pilgrim|Ardmore|Upland|Westwood|Sunset|Avon|Greenwood|Eastview|Westview|Spruce|Calvin|Metcalf|Flagler|Broadway|Tamarind|Rosemary|Sapodilla|Division|Douglass?|Henrietta|Kirksey|Parker|Merrill|Magnolia|Oak|Van Deventer|Paseo [A-Z][a-z]+|\d{1,2}(st|nd|rd|th)|(Second|Third|Fourth|Fifth|Sixth|Seventh|Eighth|Ninth|Tenth|Eleventh|Twelfth|Thirteenth|Fourteenth) Street)\b/, `${slug}: no private house numbers`)
    if (slug !== 'el-cid') assert.match(g.hero.caption ?? '', new RegExp(`Not an? ${g.hero.caption?.includes('Prospect') ? 'Prospect Park or Southland Park' : g.name} home`), `${slug}: illustrative hero is labeled`)
    // Local-only districts need a written history source beyond the shared GIS and parcel layers.
    if (RECORDS_ONLY.has(slug)) assert.ok(!g.sources.some((s) => /npgallery/.test(s.url)), `${slug}: claims no nomination`)
    else if (LOCAL_ONLY.has(slug)) assert.ok(g.sources.some((s) => !SHARED_SOURCES.some((x) => x.url === s.url) && !/wpbgisportal/.test(s.url)), `${slug}: cites a history source`)
    else assert.ok(g.sources.some((s) => /npgallery\.nps\.gov/.test(s.url)), `${slug}: cites its nomination`)
    for (const l of [...g.related, ...g.reading, ...g.sections.flatMap((s) => s.links ?? [])]) {
      if (l.href.startsWith('/communities/')) assert.ok(communities.includes(`slug: '${l.href.slice(13).split('#')[0]}'`), `${slug} links to ${l.href}`)
    }
    assert.ok(communities.includes(`slug: '${slug}'`), `${slug} is in the directory`)
  }
})

// The Prado has a Jupiter address but sits in Martin County. The routing module
// uses path aliases, so this reads its source instead of importing it.
test('the Prado is routed to the Martin County report', () => {
  const src = readFileSync('src/lib/leadMagnetRouting.ts', 'utf8')
  assert.match(src, /MARTIN_COUNTY_COMMUNITY_SLUGS = \['prado'\]/)
  assert.match(src, /MARTIN_COUNTY_COMMUNITY_SLUGS\.some[^\n]*\n\s*\? 'martin'/)
})

test('guide pages never link out to club, brokerage, builder or title-company sites', () => {
  for (const url of ['https://woodfield.org/Sports/Golf', 'https://www.rpycc.org/', 'https://bocawest.com/neighborhoods/', 'https://www.glhomes.com/lotus-edge/'])
    assert.ok(isNoLinkUrl(url), url)
  for (const url of ['https://www.pbcpao.gov/', 'https://www.woodfieldhoa.com/', 'https://bocawestmaster.com/governance/', '/communities/lotus'])
    assert.ok(!isNoLinkUrl(url), url)
  // Archived builder pages and club or builder press releases are named, not linked.
  for (const url of ['https://web.archive.org/web/20160523195421/http://www.glhomes.com/seven-bridges/new-homes/atlantic', 'https://www.prweb.com/releases/2014/02/prweb11549038.htm', 'https://prnewswire.com/news-releases/delaire-country-club-unveils-15-million-clubhouse-renovation-in-grand-style-302022971.html'])
    assert.ok(isNoLinkUrl(url), url)
  for (const url of ['https://web.archive.org/web/2020/https://www.pbcgov.org/', 'https://www.prweb.com/releases/2019/avenir-news.htm'])
    assert.ok(!isNoLinkUrl(url), url)
})

test('outside links go through ExtLink, so blocked sites are never clickable', () => {
  const bare = /<a(?=\s)[^>]*?href=["']https?:\/\//
  for (const file of readdirSync('src', { recursive: true, encoding: 'utf8' })) {
    if (!file.endsWith('.tsx')) continue
    const code = readFileSync(`src/${file}`, 'utf8')
    const hit = code.match(bare)?.[0]
    if (hit) assert.ok(!isNoLinkUrl(hit.slice(hit.indexOf('http'))), `${file}: ${hit}`)
  }
})

test('Jupiter Island hides mainland Hobe Sound rows and keeps island homes', () => {
  const scope = getLocalGuide('jupiter-island')!.listings.scope!
  const row = (id: number, city: string, sub: string, latitude: number, longitude: number) => ({
    id,
    listingStatus: { displayStatus: 'Active' },
    address: { city },
    addressStandard: { latitude, longitude },
    listingAttribute: { subdivisionInfo: [sub] },
  })
  // 302 S Beach Road (plat Parrish) is in the Town; a Hobe Sound row filed as
  // "Jupiter Island" at a mainland position is not.
  const outcome = classifyProbe([
    row(1, 'Jupiter Island', 'PARRISH', 27.022344, -80.097365),
    row(2, 'Hobe Sound', 'BON AIR BEACH', 27.068953, -80.11652),
    row(3, 'Hobe Sound', 'JUPITER ISLAND', 27.04498, -80.122616),
  ], scope)
  assert.deepEqual(outcome.state === 'results' && [outcome.active, outcome.hiddenIds], [2, ['3']])
  // A Beach Road condominium south of the county line is outside the Town.
  assert.equal(inRing([-80.0806, 26.9665], scope.within!), false)
})

test('Jupiter Yacht Club lists 150 homes in five buildings, every photo on disk', async () => {
  const { JYC_BUILDINGS, JYC_TOTALS } = await import('./localGuides/jupiterYachtClubBuildings.ts')
  assert.equal(JYC_TOTALS.homes, 150)
  assert.deepEqual(JYC_BUILDINGS.map((b) => b.address.split(' ')[0]), ['340', '400', '500', '600', '700'])
  const guide = getLocalGuide('jupiter-yacht-club')!
  const photos = guide.sections.flatMap((s) => [...(s.photos ?? []), ...(s.directory?.entries ?? []).flatMap((e) => (e.photo ? [e.photo] : []))])
  assert.ok(photos.length >= 6)
  for (const p of photos) {
    assert.ok(existsSync(`public${p.src}`), p.src)
    assert.ok(p.alt.length > 20 && p.credit, p.src)
  }
})

test('an empty district points to other district guides, never to itself', () => {
  for (const [slug, id] of Object.entries(DISTRICT_GUIDES)) {
    const near = nearbyDistricts(id)
    assert.equal(near.length, 3, slug)
    for (const n of near) {
      assert.notEqual(n.href, `/communities/${slug}`)
      assert.ok(getLocalGuide(n.href.replace('/communities/', '')), n.href)
    }
  }
})

test('historic pages make no before-the-portals promise and keep listings ahead of the quick facts', () => {
  const page = readFileSync('src/components/LocalGuideLanding.tsx', 'utf8')
  assert.ok(page.indexOf('id="listings"') < page.indexOf('{district && ('), 'district facts follow the listings')
  for (const f of ['src/components/HistoricWpbLanding.tsx', 'src/app/communities/[slug]/page.tsx'])
    assert.doesNotMatch(readFileSync(f, 'utf8'), /before (they|it) (hit|reach)|before the portals/i, f)
})
