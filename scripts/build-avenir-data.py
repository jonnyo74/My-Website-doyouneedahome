"""
Builds src/lib/avenirData.generated.json: the county-record figures and map
geometry behind /communities/avenir.

Run:   python scripts/build-avenir-data.py
Needs: Python 3, shapely, network access to gis.pbcgov.org.

Method
  * Every county parcel whose recorded plat name contains AVENIR is pulled once.
  * A neighborhood is the set of plats the county files under it (see HOODS).
    Pod-to-name ties come from the City of Palm Beach Gardens project pages and
    are cross-checked against the street names and the neighborhood-association
    owners of each pod's common areas in the county record.
  * Lots = parcels the county classes SINGLE FAMILY, VACANT or VACANT TOWNHOUSE
    (or TOWNHOUSE). "Improved" = classed SINGLE FAMILY or TOWNHOUSE on the roll
    date: a parcel that already carries a home or one under construction at the
    January 1 assessment. It is not a count of occupied or closed homes.
  * Outlines are the neighborhood's parcels dissolved (lots, lakes, common areas).
  * Nothing is hand-drawn. Facility points are the centroids of named county
    parcels. Entrances are road centerline crossings of Northlake Boulevard.
"""
import json, math, statistics, urllib.parse, urllib.request, re
from datetime import date
from shapely.geometry import Polygon, MultiPolygon, LineString, Point, box, mapping
from shapely.ops import unary_union

GIS = 'https://gis.pbcgov.org/arcgis/rest/services'
PARCELS = f'{GIS}/Parcels/PARCEL_INFO/MapServer/4'
CENTERLINE = f'{GIS}/ENG/CENTERLINE/MapServer/0'
WATER = f'{GIS}/ENG/WATER/MapServer/34'
BBOX = (-80.285, 26.800, -80.205, 26.866)
OUT = 'src/lib/avenirData.generated.json'
LAT0 = 26.83
KX = 111320 * math.cos(math.radians(LAT0)); KY = 110574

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

env = {'geometry': ','.join(map(str, BBOX)), 'geometryType': 'esriGeometryEnvelope', 'inSR': '4326', 'spatialRel': 'esriSpatialRelIntersects'}

def poly(g):
    rings = g['rings']
    ps = [Polygon(r) for r in rings]
    ps = [p.buffer(0) for p in ps if len(r := p.exterior.coords) > 3]
    if not ps: return None
    ps.sort(key=lambda p: -p.area)
    res = ps[0]
    for p in ps[1:]:
        res = res.difference(p) if res.contains(p) else res.union(p)
    return res

# key: (name, category, status, [plat regex], pods label)
H = {
 'panther-national': ('Panther National', 'luxury', r'^PANTHER NATIONAL AT AVENIR', 'Pods 12, 13, 14'),
 'apex': ('Apex', 'luxury', r'^AVENIR POD 15$', 'Pod 15'),
 'coral-isles': ('Coral Isles', 'luxury', r'^AVENIR SITE PLAN 1 POD 4$', 'Pod 4'),
 'lambiance': ("L'Ambiance", 'traditional', r'^AVENIR POD 20$', 'Pod 20'),
 'solana-bay': ('Solana Bay', 'traditional', r'^AVENIR POD 9$', 'Pod 9'),
 'avondale': ('Avondale', 'traditional', r'^AVENIR SITE PLAN 3 POD [678]$', 'Pods 6, 7, 8'),
 'regency': ('Regency at Avenir', 'active-adult', r'^AVENIR SITE PLAN 2 POD 5$', 'Pod 5'),
 'esprit': ('Esprit', 'active-adult', r'^AVENIR POD 16( LOTS)?$', 'Pod 16'),
 'la-terre': ('La Terre', 'traditional', r'^AVENIR SITE PLAN 1 POD 2$', 'Pod 2'),
 'watermark': ('Watermark', 'traditional', r'^AVENIR SITE PLAN 1 POD 1$', 'Pod 1'),
 'windgate': ('Windgate', 'traditional', r'^AVENIR SITE PLAN 1 POD 3$', 'Pod 3'),
 'orchid-isles': ('Orchid Isles', 'luxury', r'^AVENIR POD 18$', 'Pod 18'),
 'longview': ('Longview', 'traditional', r'^AVENIR POD 10$', 'Pod 10'),
 'stone-gate': ('Stone Gate', 'traditional', r'^AVENIR POD 11$', 'Pod 11'),
 'lake-ridge': ('Lake Ridge', 'traditional', r'^AVENIR POD 21( LOTS)?$', 'Pod 21'),
 'essex': ('Essex', 'townhome', r'^AVENIR PARCEL B TOWNHOMES$', 'Parcel B'),
}
LOT = {'SINGLE FAMILY', 'VACANT', 'VACANT TOWNHOUSE', 'TOWNHOUSE'}
IMPROVED = {'SINGLE FAMILY', 'TOWNHOUSE'}

parcels = query(PARCELS, {'where': "SUBDIV_NAME LIKE '%AVENIR%'", 'outFields':
    'PARCEL_NUMBER,ACRES,OWNER_NAME1,SITE_ADDR_STR,STREET_NAME,STREET_SUFFIX_ABBR,SUBDIV_NAME,PROPERTY_USE', 'returnGeometry': 'true'})
print(len(parcels), 'parcels')

def pct(v, p):
    v = sorted(v); return v[min(len(v) - 1, int(p * len(v)))]

hoods = {}
street_index = {}  # every street with a lot -> neighborhood key, for matching MLS addresses
for key, (name, cat, rx, pods) in H.items():
    ps = [p for p in parcels if re.search(rx, p['attributes']['SUBDIV_NAME'])]
    lots = [p for p in ps if p['attributes']['PROPERTY_USE'] in LOT]
    # lot-size statistics exclude the golf tract and other large parcels
    ac = [p['attributes']['ACRES'] for p in lots if p['attributes']['ACRES'] and p['attributes']['ACRES'] < 3]
    streets = {}
    for p in lots:
        s = (p['attributes']['STREET_NAME'] or '').title()
        if s: streets[s] = streets.get(s, 0) + 1
    for p in lots:
        sn = (p['attributes']['STREET_NAME'] or '').upper().strip()
        if sn: street_index[sn] = key
    shapes = [poly(p['geometry']) for p in ps if p.get('geometry')]
    u = unary_union([s for s in shapes if s]).buffer(0.00008).buffer(-0.00006).simplify(0.00002)
    c = u.representative_point()
    hoods[key] = {
        'name': name, 'category': cat, 'pods': pods,
        'plats': sorted({p['attributes']['SUBDIV_NAME'] for p in ps}),
        'lots': len(lots), 'improved': sum(1 for p in lots if p['attributes']['PROPERTY_USE'] in IMPROVED),
        'lotAcres': {'p10': round(pct(ac, .1), 3), 'median': round(statistics.median(ac), 3), 'p90': round(pct(ac, .9), 3)} if ac else None,
        'streets': [s for s, _ in sorted(streets.items(), key=lambda x: -x[1])][:8],
        'associations': sorted({p['attributes']['OWNER_NAME1'] for p in ps if p['attributes']['OWNER_NAME1'] and 'ASSN' in p['attributes']['OWNER_NAME1'].upper() or p['attributes']['OWNER_NAME1'] and 'NEIGHBORHOOD' in p['attributes']['OWNER_NAME1'].upper()}),
        'outline': mapping(u), 'label': [round(c.x, 6), round(c.y, 6)],
    }
    print(key, hoods[key]['lots'], hoods[key]['improved'])

# Land-use layers and facilities, from named county parcels.
def centroid(p): return poly(p['geometry']).representative_point()
def pick(pred): return [p for p in parcels if pred(p['attributes'])]
fac = []
def add(id_, label, kind, ps):
    if not ps: print('MISSING facility', id_); return
    c = centroid(max(ps, key=lambda p: p['attributes']['ACRES']))
    fac.append({'id': id_, 'label': label, 'kind': kind, 'position': [round(c.x, 6), round(c.y, 6)]})
add('clubhouse', 'Avenir Clubhouse (12255 Avenir Dr)', 'clubhouse', pick(lambda a: a['SUBDIV_NAME'] == 'AVENIR CLUBHOUSE'))
add('west-clubhouse', 'Avenir West Clubhouse (13475 Avenir Dr)', 'clubhouse', pick(lambda a: a['SUBDIV_NAME'] == 'AVENIR WEST CLUBHOUSE'))
add('school', 'Avenir Charter School (12950 Avenir Dr)', 'school', pick(lambda a: a['SUBDIV_NAME'] == 'AVENIR CHARTER SCHOOL'))
add('town-center', 'Avenir Town Center parcels', 'commercial', pick(lambda a: a['SUBDIV_NAME'] == 'AVENIR TOWN CENTER' and a['PROPERTY_USE'] == 'VACANT COMMERCIAL LAND'))
add('health-park', 'Health Park at Avenir parcels', 'commercial', pick(lambda a: a['SUBDIV_NAME'] == 'HEALTH PARK AT AVENIR' and a['PROPERTY_USE'] == 'VACANT COMMERCIAL LAND'))
add('city-golf', 'City-owned golf course parcel (9900 Sandhill Crane Dr)', 'golf', pick(lambda a: a['PROPERTY_USE'] == 'GOLF COURSE' and a['SUBDIV_NAME'] == 'AVENIR'))

def layer(pred, minac):
    ps = [poly(p['geometry']) for p in parcels if pred(p['attributes']) and p['attributes']['ACRES'] >= minac and p.get('geometry')]
    return mapping(unary_union(ps).simplify(0.00004)) if ps else None
land = {
  'cityOwned': layer(lambda a: a['PROPERTY_USE'] == 'MUNICIPAL' and a['SUBDIV_NAME'] == 'AVENIR', 10),
  'parkForest': layer(lambda a: a['PROPERTY_USE'] == 'FOREST/PK/REC', 10),
  'golf': layer(lambda a: a['PROPERTY_USE'] == 'GOLF COURSE', 10),
  'commercial': layer(lambda a: a['PROPERTY_USE'] == 'VACANT COMMERCIAL LAND', 2),
}
allp = unary_union([poly(p['geometry']) for p in parcels if p.get('geometry') and p['attributes']['SUBDIV_NAME'] != 'AVENIR' or (p.get('geometry') and p['attributes']['PROPERTY_USE'] in ('MUNICIPAL', 'FOREST/PK/REC', 'GOLF COURSE'))])
boundary = allp.buffer(0.0002).buffer(-0.0002).simplify(0.0001)
acres = round(sum(p['attributes']['ACRES'] or 0 for p in parcels), 1)

water = query(WATER, {**env, 'where': '1=1', 'outFields': 'OBJECTID', 'returnGeometry': 'true'})
wu = unary_union([poly(w['geometry']) for w in water if w.get('geometry')]).intersection(boundary.buffer(0.0005)).simplify(0.00003)

cl = query(CENTERLINE, {**env, 'where': '1=1', 'outFields': 'STREET,NAME,TYPE', 'returnGeometry': 'true'})
MAJOR = {'NORTHLAKE BLVD': 'Northlake Boulevard', 'COCONUT BLVD': 'Coconut Boulevard', 'BEELINE HWY': 'Beeline Highway', 'AVENIR DR': 'Avenir Drive',
         'PANTHER NATIONAL BLVD': 'Panther National Boulevard', 'SANDHILL CRANE DR': 'Sandhill Crane Drive', 'LANDSTAR DR': 'Landstar Drive'}
roads = {}
for f in cl:
    s = (f['attributes']['STREET'] or '').upper().strip()
    s = re.sub(r'^(E|W|N|S)\s+', '', s)
    for k, nice in MAJOR.items():
        if s.endswith(k) or s == k:
            roads.setdefault(k, {'name': nice, 'internal': k not in ('NORTHLAKE BLVD', 'BEELINE HWY'), 'lines': []})['lines'] += [
                [[round(x, 5), round(y, 5)] for x, y in path] for path in f['geometry']['paths']]
print({k: len(v['lines']) for k, v in roads.items()})
ent = []
nl = [LineString(l) for l in roads.get('NORTHLAKE BLVD', {}).get('lines', []) if len(l) > 1]
for k in ('AVENIR DR', 'COCONUT BLVD', 'LANDSTAR DR'):
    for l in roads.get(k, {}).get('lines', []):
        ls = LineString(l)
        for n in nl:
            if ls.buffer(0.00003).intersects(n):
                x = ls.intersection(n.buffer(0.00005)).representative_point()
                ent.append({'id': f'{k}-nl', 'label': f"{roads[k]['name']} at Northlake Boulevard", 'position': [round(x.x, 6), round(x.y, 6)]})
                break
        else: continue
        break

json.dump({
  'generated': date.today().isoformat(), 'parcelCount': len(parcels), 'platAcres': acres,
  'neighborhoods': hoods, 'streetIndex': street_index, 'facilities': fac, 'land': land, 'boundary': mapping(boundary), 'water': mapping(wu),
  'roads': roads, 'entrances': ent,
  'sources': {'parcels': PARCELS, 'centerline': CENTERLINE, 'water': WATER, 'propertyAppraiser': 'https://pbcpao.gov/'},
}, open(OUT, 'w'), separators=(',', ':'))
print('wrote', OUT)
