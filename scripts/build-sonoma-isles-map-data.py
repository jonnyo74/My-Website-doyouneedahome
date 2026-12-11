#!/usr/bin/env python3
"""
Sonoma Isles (Jupiter) map geometry, from Palm Beach County GIS.

Writes src/lib/sonomaIslesData.generated.json. Nothing is drawn by hand:
  * plat outlines: single-family lots of the four recorded plats (county SUBDIV_NAME
    SONOMA ISLES, PL 2, PL 3 incl. its replat, PL 4), closed over the streets
  * boundary: every parcel filed under a SONOMA ISLES subdivision name
  * clubhouse: the HOA-owned parcel at 205 Sonoma Isles Cir
  * water: county waterbody polygons inside the community frame
  * lakefront: lots whose parcel touches a county water polygon (per plat counts only)
  * roads: county centerlines for the named community streets and the surrounding arterials
Run: python3 scripts/build-sonoma-isles-map-data.py   (needs shapely)
"""
import json, re, urllib.parse, urllib.request, collections
from datetime import date
from shapely.geometry import Polygon, LineString, Point, mapping
from shapely.ops import unary_union

GIS = 'https://gis.pbcgov.org/arcgis/rest/services'
PARCELS = f'{GIS}/Parcels/PARCEL_INFO/MapServer/4'
CENTERLINE = f'{GIS}/ENG/CENTERLINE/MapServer/0'
WATER = f'{GIS}/ENG/WATER/MapServer/34'
BBOX = (-80.185, 26.925, -80.145, 26.960)
OUT = 'src/lib/sonomaIslesData.generated.json'

def query(base, params):
    out, off = [], 0
    while True:
        body = urllib.parse.urlencode({'f': 'json', 'outSR': '4326', 'geometryPrecision': '6', 'resultOffset': off,
                                       'resultRecordCount': 1000, 'orderByFields': 'OBJECTID', **params}).encode()
        d = json.load(urllib.request.urlopen(urllib.request.Request(f'{base}/query', data=body), timeout=180))
        if 'error' in d: raise SystemExit(f'{base}: {d["error"]}')
        out += d['features']
        if len(d['features']) < 1000 and not d.get('exceededTransferLimit'): break
        off += len(d['features'])
    return out

def poly(g):
    ps = [Polygon(r).buffer(0) for r in g['rings'] if len(r) > 3]
    ps = [p for p in ps if not p.is_empty]
    if not ps: return None
    ps.sort(key=lambda p: -p.area)
    res = ps[0]
    for p in ps[1:]:
        res = res.difference(p) if res.contains(p) else res.union(p)
    return res

env = {'geometry': ','.join(map(str, BBOX)), 'geometryType': 'esriGeometryEnvelope', 'inSR': '4326', 'spatialRel': 'esriSpatialRelIntersects'}
parcels = query(PARCELS, {'where': "SUBDIV_NAME LIKE 'SONOMA ISLES%'", 'outFields':
    'PARCEL_NUMBER,ACRES,OWNER_NAME1,SITE_ADDR_STR,STREET_NAME,STREET_SUFFIX_ABBR,SUBDIV_NAME,PROPERTY_USE', 'returnGeometry': 'true'})
print(len(parcels), 'parcels')

allp = unary_union([poly(p['geometry']) for p in parcels if p.get('geometry')])
frame = allp.buffer(0.004)
water = query(WATER, {**env, 'where': '1=1', 'outFields': 'OBJECTID,TYPE', 'returnGeometry': 'true'})
wu = unary_union([poly(w['geometry']) for w in water if w.get('geometry')]).buffer(0)
water_here = wu.intersection(frame)
touch = water_here.buffer(0.00004)

PLATS = {
  'plat-1': ('Plat 1', r'^SONOMA ISLES$'),
  'plat-2': ('Plat 2', r'^SONOMA ISLES PL 2$'),
  'plat-3': ('Plat 3', r'^SONOMA ISLES PL 3( REPL)?$'),
  'plat-4': ('Plat 4', r'^SONOMA ISLES PL 4$'),
}
plats, street_index = {}, collections.defaultdict(set)
lake_counts = {}
for key, (label, rx) in PLATS.items():
    ps = [p for p in parcels if re.search(rx, p['attributes']['SUBDIV_NAME'])]
    lots = [p for p in ps if p['attributes']['PROPERTY_USE'] == 'SINGLE FAMILY']
    streets = collections.Counter(((p['attributes']['STREET_NAME'] or '').title() + ' ' + (p['attributes']['STREET_SUFFIX_ABBR'] or '').title()).strip() for p in lots)
    for s in streets: street_index[s.upper()].add(key)
    lot_polys = [poly(p['geometry']) for p in lots if p.get('geometry')]
    wf = sum(1 for lp in lot_polys if lp.intersects(touch))
    lake_counts[key] = {'lots': len(lots), 'waterTouching': wf}
    u = unary_union(lot_polys).buffer(0.00018).buffer(-0.00014).simplify(0.00002)
    c = u.representative_point()
    plats[key] = {
        'label': label, 'plats': sorted({p['attributes']['SUBDIV_NAME'] for p in ps}),
        'lots': len(lots), 'streets': [s for s, _ in streets.most_common()],
        'outline': mapping(u), 'label_pos': [round(c.x, 6), round(c.y, 6)],
    }
    print(key, len(lots), dict(streets), lake_counts[key])

club_ps = [p for p in parcels if (p['attributes']['SITE_ADDR_STR'] or '').startswith('205 SONOMA ISLES')]
club = poly(club_ps[0]['geometry'])
boundary = allp.buffer(0.0002).buffer(-0.0002).simplify(0.00006)
wu_out = water_here.simplify(0.00003)

NAMED = {s for s in street_index} | {'SONOMA ISLES BLVD'}
cl = query(CENTERLINE, {**env, 'where': '1=1', 'outFields': 'STREET,NAME,TYPE', 'returnGeometry': 'true'})
ART = {'W INDIANTOWN': 'Indiantown Road', 'INDIANTOWN': 'Indiantown Road', 'N FLORIDAS TPKE': "Florida's Turnpike", 'S FLORIDAS TPKE': "Florida's Turnpike", 'N INTERSTATE 95': 'Interstate 95', 'S INTERSTATE 95': 'Interstate 95', 'ISLAND WAY': 'Island Way', 'JUPITER PARK': 'Jupiter Park Drive'}
roads = {}
for f in cl:
    st = (f['attributes']['STREET'] or '').upper().strip()
    key, pretty, internal = None, None, False
    if st in NAMED: key, pretty, internal = st, st.title(), True
    else:
        for a, nm in ART.items():
            if st.startswith(a):
                key, pretty = a, nm; break
    if not key: continue
    lines = [[[round(x, 5), round(y, 5)] for x, y in path] for path in f['geometry']['paths']]
    r = roads.setdefault(key, {'name': pretty, 'internal': internal, 'lines': []})
    r['lines'] += lines
print({k: len(v['lines']) for k, v in roads.items()})

# Straight-line distances (metres) from the nearest lot of the community to each arterial, for the buyer notes.
KX, KY = 99000.0, 110700.0
def dist_m(a, b):
    from shapely.affinity import scale
    return scale(a, KX, KY, origin=(0, 0)).distance(scale(b, KX, KY, origin=(0, 0)))
lotsU = unary_union([poly(p['geometry']) for p in parcels if p['attributes']['PROPERTY_USE'] == 'SINGLE FAMILY'])
distances = {}
for key, r in roads.items():
    if r['internal']: continue
    ml = unary_union([LineString(l) for l in r['lines']])
    distances[r['name']] = min(distances.get(r['name'], 1e9), round(dist_m(lotsU, ml)))
print('nearest lot to arterial (m):', distances)
json.dump({
  'generated': date.today().isoformat(), 'parcelCount': len(parcels), 'lakeCounts': lake_counts, 'distancesM': distances,
  'plats': plats, 'streetIndex': {k: sorted(v) for k, v in street_index.items()},
  'club': mapping(club), 'clubPosition': [round(club.representative_point().x, 6), round(club.representative_point().y, 6)],
  'boundary': mapping(boundary), 'water': mapping(wu_out), 'roads': roads,
  'sources': {'parcels': PARCELS, 'centerline': CENTERLINE, 'water': WATER, 'propertyAppraiser': 'https://pbcpao.gov/'},
}, open(OUT, 'w'), separators=(',', ':'))
print('wrote', OUT)
