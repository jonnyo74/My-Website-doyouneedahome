#!/usr/bin/env python3
"""
Alton (Palm Beach Gardens) map geometry, from Palm Beach County GIS.

Writes src/lib/altonData.generated.json. Nothing is drawn by hand:
  * plat outlines: parcels whose county SUBDIV_NAME is ALTON NEIGHBORHOOD 1-4 (Phase 2 of
    Neighborhood 4 is folded into Neighborhood 4), dissolved to one outline per plat
  * Town Center: parcels filed as ALTON TOWN CENTER (the commercial parcels on Donald Ross Road)
  * The Club at Alton: the parcel filed as ALTON CLUB (13255 Alton Road, owned by the
    Alton Recreation Association)
  * roads: county centerlines for the named Alton streets and the bounding arterials
  * water: county waterbody polygons inside the community frame
  * street index: every street with an Alton lot -> plat(s), for the MLS-vs-county check
Run: python3 scripts/build-alton-map-data.py   (needs shapely)
"""
import json, re, urllib.parse, urllib.request, collections
from datetime import date
from shapely.geometry import Polygon, LineString, mapping
from shapely.ops import unary_union

GIS = 'https://gis.pbcgov.org/arcgis/rest/services'
PARCELS = f'{GIS}/Parcels/PARCEL_INFO/MapServer/4'
CENTERLINE = f'{GIS}/ENG/CENTERLINE/MapServer/0'
WATER = f'{GIS}/ENG/WATER/MapServer/34'
BBOX = (-80.130, 26.860, -80.105, 26.890)
OUT = 'src/lib/altonData.generated.json'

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
parcels = query(PARCELS, {'where': "SUBDIV_NAME LIKE 'ALTON%' AND SUBDIV_NAME <> 'ALTON DELRAY'", 'outFields':
    'PARCEL_NUMBER,ACRES,OWNER_NAME1,SITE_ADDR_STR,STREET_NAME,STREET_SUFFIX_ABBR,SUBDIV_NAME,PROPERTY_USE', 'returnGeometry': 'true'})
print(len(parcels), 'parcels')

PLATS = {  # key: (label, regex on SUBDIV_NAME)
  'plat-1': ('Plat 1', r'^ALTON NEIGHBORHOOD 1$'),
  'plat-2': ('Plat 2', r'^ALTON NEIGHBORHOOD 2$'),
  'plat-3': ('Plat 3', r'^ALTON NEIGHBORHOOD 3$'),
  'plat-4': ('Plat 4', r'^ALTON NEIGHBORHOOD 4( PHASE 2)?$'),
}
LOT = {'SINGLE FAMILY', 'TOWNHOUSE'}
plats, street_index = {}, collections.defaultdict(set)
for key, (label, rx) in PLATS.items():
    ps = [p for p in parcels if re.search(rx, p['attributes']['SUBDIV_NAME'])]
    lots = [p for p in ps if p['attributes']['PROPERTY_USE'] in LOT]
    kinds = collections.Counter(p['attributes']['PROPERTY_USE'] for p in lots)
    streets = collections.Counter((p['attributes']['STREET_NAME'] or '').title() for p in lots if p['attributes']['STREET_NAME'])
    for s in streets: street_index[s.upper()].add(key)
    u = unary_union([poly(p['geometry']) for p in ps if p.get('geometry')]).buffer(0.00008).buffer(-0.00006).simplify(0.00002)
    c = u.representative_point()
    plats[key] = {
        'label': label, 'plats': sorted({p['attributes']['SUBDIV_NAME'] for p in ps}),
        'homeTypes': sorted(k.title() for k in kinds), 'streets': [s for s, _ in streets.most_common()],
        'outline': mapping(u), 'label_pos': [round(c.x, 6), round(c.y, 6)],
    }
    print(key, dict(kinds), list(streets))

def union(pred, minac=0):
    ps = [poly(p['geometry']) for p in parcels if pred(p['attributes']) and (p['attributes']['ACRES'] or 0) >= minac and p.get('geometry')]
    ps = [p for p in ps if p]
    return unary_union(ps) if ps else None
tc = union(lambda a: a['SUBDIV_NAME'] == 'ALTON TOWN CENTER').buffer(0.00005).simplify(0.00002)
club_ps = [p for p in parcels if p['attributes']['SUBDIV_NAME'] == 'ALTON CLUB' and p['attributes']['SITE_ADDR_STR']]
club = poly(club_ps[0]['geometry'])
allp = unary_union([poly(p['geometry']) for p in parcels if p.get('geometry') and p['attributes']['PROPERTY_USE'] not in ('COLLEGE', 'UTILITY') and (p['attributes']['ACRES'] or 0) < 30])
boundary = allp.buffer(0.0003).buffer(-0.0003).simplify(0.00008)
frame = boundary.buffer(0.004)

water = query(WATER, {**env, 'where': '1=1', 'outFields': 'OBJECTID', 'returnGeometry': 'true'})
wu = unary_union([poly(w['geometry']) for w in water if w.get('geometry')]).intersection(frame).simplify(0.00003)

NAMED = {s for s in street_index} | {'DONALD ROSS RD', 'DONALD ROSS ROAD'}
cl = query(CENTERLINE, {**env, 'where': '1=1', 'outFields': 'STREET,NAME,TYPE', 'returnGeometry': 'true'})
roads = {}
for f in cl:
    st = (f['attributes']['STREET'] or '').upper().strip()
    st = re.sub(r'^(E|W|N|S)\s+', '', st)
    base = re.sub(r'\s+(WAY|TER|TERR|TERRACE|PL|PLACE|RD|ROAD|LN|LANE|DR|DRIVE|BLVD)$', '', st)
    key = None
    if base in street_index: key = base
    elif base == 'DONALD ROSS': key = 'DONALD ROSS'
    elif base == 'CENTRAL' or st.startswith('CENTRAL BLVD'): key = 'CENTRAL'
    elif base == 'HOOD' : key = 'HOOD'
    if not key: continue
    pretty = {'DONALD ROSS': 'Donald Ross Road', 'CENTRAL': 'Central Boulevard', 'HOOD': 'Hood Road'}.get(key)
    lines = [[[round(x, 5), round(y, 5)] for x, y in path] for path in f['geometry']['paths']]
    r = roads.setdefault(key, {'name': pretty or None, 'internal': pretty is None, 'lines': []})
    r['lines'] += lines
for k, r in roads.items():
    if not r['name']: r['name'] = k.title() + ' ' + {'ALTON': 'Road', 'FAULKNER': 'Terrace', 'BECKMAN': 'Terrace', 'WATTS': 'Terrace', 'DICKENS': 'Terrace', 'GROSS POINTE': 'Drive'}.get(k, 'Way')
print({k: len(v['lines']) for k, v in roads.items()})

# Where Alton Road meets the two roads that bound the community. Road-centerline crossings, not gates.
def crossing(a, b, label):
    for la in roads[a]['lines']:
        for lb in roads[b]['lines']:
            i = LineString(la).intersection(LineString(lb).buffer(0.00004))
            if not i.is_empty:
                pt = i.representative_point()
                return {'id': f'{a}-{b}'.lower().replace(' ', '-'), 'label': label, 'position': [round(pt.x, 6), round(pt.y, 6)]}
    raise SystemExit(f'no crossing {a} / {b}')
entrances = [crossing('ALTON', 'DONALD ROSS', 'Alton Road at Donald Ross Road'), crossing('ALTON', 'HOOD', 'Alton Road at Hood Road')]

json.dump({
  'generated': date.today().isoformat(), 'parcelCount': len(parcels),
  'plats': plats, 'streetIndex': {k: sorted(v) for k, v in street_index.items()},
  'townCenter': mapping(tc), 'townCenterLabel': [round(tc.representative_point().x, 6), round(tc.representative_point().y, 6)],
  'club': mapping(club), 'clubPosition': [round(club.representative_point().x, 6), round(club.representative_point().y, 6)],
  'entrances': entrances, 'boundary': mapping(boundary), 'water': mapping(wu), 'roads': roads,
  'sources': {'parcels': PARCELS, 'centerline': CENTERLINE, 'water': WATER, 'propertyAppraiser': 'https://pbcpao.gov/'},
}, open(OUT, 'w'), separators=(',', ':'))
print('wrote', OUT)
