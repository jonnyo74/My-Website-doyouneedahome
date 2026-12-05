"""
Builds src/lib/pgaNationalData.generated.json: the map geometry and the county
record figures behind /communities/pga-national and its neighborhood pages.

Run:   python scripts/build-pga-national-data.py
       python scripts/build-pga-national-data.py --parcels-cache p.json --pao-cache pao.json   (re-use earlier pulls)
Needs: Python 3 and shapely. Network access to gis.pbcgov.org and pbcpao.gov.
       A full run reads about 4,300 Property Appraiser pages and takes 30+ minutes.

What it does
  * Neighborhoods: every county parcel is assigned to a PGA National neighborhood
    by its recorded plat name, or by plat + street where one numbered plat holds
    more than one neighborhood (see NEIGHBORHOODS). Parcels are dissolved into
    one outline per neighborhood. Nothing is hand-drawn.
  * Figures: home counts, lot sizes, year built, living area and recorded sales
    come from the Property Appraiser (parcel layer + each parcel's detail page).
    Sales are deeds of $100,000 or more in the 24 months before the run; they
    are county records, not MLS closings, and can include non-market transfers.
  * Golf and water: parcels the county classes GOLF COURSE, and the county
    Engineering waterbody polygons, clipped to the community.
  * Roads: county Engineering centerlines. Entrances are where a community road
    centerline meets PGA Boulevard or Northlake Boulevard.

Every block in the output names its source layer.
"""
import argparse
import json
import math
import re
import statistics
import time
import urllib.parse
import urllib.request
from datetime import date, datetime, timedelta

from shapely.geometry import LineString, MultiLineString, Point, Polygon, mapping
from shapely.ops import transform, unary_union

PARCELS = 'https://gis.pbcgov.org/arcgis/rest/services/Parcels/PARCEL_INFO/MapServer/4'
CENTERLINE = 'https://gis.pbcgov.org/arcgis/rest/services/ENG/CENTERLINE/MapServer/0'
WATER = 'https://gis.pbcgov.org/arcgis/rest/services/ENG/WATER/MapServer/34'
PAO = 'https://pbcpao.gov/Property/Details?parcelId='
BBOX = '-80.195,26.800,-80.125,26.848'
ROAD_BBOX = '-80.20,26.795,-80.115,26.852'
LAT0 = 26.82
LON0 = -80.15
KX = 111320 * math.cos(math.radians(LAT0))
KY = 110574
OUT = 'src/lib/pgaNationalData.generated.json'
OUT_ADDR = 'src/lib/pgaNationalAddresses.generated.json'

RESIDENTIAL = {'SINGLE FAMILY', 'TOWNHOUSE', 'CONDOMINIUM'}

# slug: (name, category, guide page?, [(plat regex, include-streets or None, exclude-streets or None)])
# Plat names are the county's SUBDIV_NAME (cut at 40 characters). Streets are the
# county STREET_NAME. Where a numbered plat is listed with no street rule, the
# whole plat is one neighborhood.
P = 'PGA RESORT COMMUNITY '
NEIGHBORHOODS = {
    # Guide pages, first ten (December 2026)
    'preston-estates-pga-national': ('Preston Estates', 'estate', True, [(r'^' + P + r'PL OF PRESTON$', None, None), (r'PRESTON GOLFV', None, None), (r'PRESTON LAKES', None, None)]),
    'grand-cay-pga-national': ('Grand Cay', 'estate', True, [(r'^GRAND CAY$', None, None)]),
    'marlwood-estates-pga-national': ('Marlwood Estates', 'estate', True, [(r'^' + P + r'PL NO 4$', None, None), (r'^' + P + r'PL NO 5$', None, None), (r'^' + P + r'PL 6$', None, None)]),
    'the-island-pga-national': ('The Island', 'estate', True, [(r'^ISLAND$', None, None)]),
    'thurston-estates-pga-national': ('Thurston Estates', 'estate', True, [(r'^' + P + r'PL 1$', None, None)]),
    'burwick-pga-national': ('Burwick', 'estate', True, [(r'^' + P + r'PL 3$', None, None)]),
    'glengary-pga-national': ('Glengary', 'estate', True, [(r'^' + P + r'PLAT 2$', None, None)]),
    'eagleton-estates-pga-national': ('Eagleton Estates', 'golf', True, [(r'EAGLETON ESTS', None, None)]),
    'eagleton-cove-pga-national': ('Eagleton Cove', 'golf', True, [(r'^EAGLETON COVE$', None, None)]),
    'general-pointe-pga-national': ('General Pointe', 'golf', True, [(r'^GENERAL POINTE$', None, None)]),
    # The rest of the POA directory
    'augusta-pointe-pga-national': ('Augusta Pointe', 'golf', True, [(r'PL OF AUGUSTA', None, None)]),
    'diamond-head-pga-national': ('Diamond Head', 'golf', True, [(r'^DIAMOND HEAD$', None, None)]),
    'eagleton-lakes-pga-national': ('Eagleton Lakes', 'golf', True, [(r'PL OF EAGLETON$', None, None), (r'PL OF EAGLETON 2$', None, None)]),
    'the-masters-pga-national': ('The Masters', 'golf', True, [(r'^MASTERS AT EAGLETON', None, None)]),
    'pinehurst-pga-national': ('Pinehurst', 'golf', True, [(r'PL OF PINEHURST', None, None)]),
    'monterey-pointe-pga-national': ('Monterey Pointe', 'single-family', True, [(r'MONTEREY POIN', None, None)]),
    'coventry-pga-national': ('Coventry', 'single-family', True, [(r'PL OF COVENTRY', None, None)]),
    'barclay-club-pga-national': ('Barclay Club', 'single-family', True, [(r'^BARCLAY CLUB', None, None)]),
    'bristol-club-pga-national': ('Bristol Club', 'single-family', True, [(r'^BRISTOL CLUB', None, None)]),
    'canterbury-pga-national': ('Canterbury', 'single-family', True, [(r'^CANTERBURY', None, None)]),
    'ironwood-pga-national': ('Ironwood', 'single-family', True, [(r'IRONWOOD', None, None)]),
    'villa-deste-pga-national': ('Villa D’Este', 'single-family', True, [(r'^VILLA D ESTE$', None, None)]),
    'preston-courts-pga-national': ('Preston Courts', 'patio', True, [(r'PRESTON COURT', None, None)]),
    'fairway-villas-pga-national': ('Fairway Villas', 'patio', True, [(r'^FAIRWAY VILLAS$', None, None)]),
    'patio-homes-pga-national': ('Patio Homes', 'patio', True, [(r'^PGA PATIO HOMES$', None, None)]),
    'heather-run-pga-national': ('Heather Run', 'patio', True, [(r'HEATHER RUN', None, None)]),
    'club-cottages-pga-national': ('Club Cottages', 'patio', True, [(r'^PGA CLUB COTTAGES$', None, None)]),
    'villas-of-burwick-and-thurston-pga-national': ('Villas of Burwick & Thurston', 'townhome', True, [(r'^VILLAS OF (BURWICK|THURSTON)', None, None)]),
    'villas-of-glengary-pga-national': ('Villas of Glengary', 'townhome', True, [(r'^VILLAS OF GLENGARY$', None, None), (r'^TOWNHOMES OF GLEN GARY$', None, None)]),
    'townhomes-of-marlwood-pga-national': ('Townhomes of Marlwood', 'townhome', True, [(r'PL OF TOWNHOMES OF', None, None)]),
    'prestwick-chase-pga-national': ('Prestwick Chase', 'townhome', True, [(r'PRESTWICK CHA', None, None)]),
    'windermere-pga-national': ('Windermere', 'townhome', True, [(r'WINDERMERE', None, None)]),
    'glenwood-pga-national': ('Glenwood', 'townhome', True, [(r'^GLENWOOD TWNHS', None, None)]),
    'resort-villas-pga-national': ('Resort Villas', 'townhome', True, [(r'^TR M3 PL$', None, None)]),
    'golf-villas-pga-national': ('Golf Villas', 'condo', True, [(r'^GOLF VILLAS COND', None, None)]),
    'legends-pga-national': ('Legends', 'condo', True, [(r'^LEGENDS COND', None, None)]),
    'ryder-cup-villas-pga-national': ('Ryder Cup Villas', 'condo', True, [(r'^RYDER CUP VILLAS', None, None)]),
    'dunbar-woods-pga-national': ('Dunbar Woods', 'condo', True, [(r'^DUNBAR WOODS COND', None, None)]),
    'lexington-green-pga-national': ('Lexington Green', 'condo', True, [(r'^LEXINGTON GREEN COND', None, None)]),
    'meadow-brook-pga-national': ('Meadow Brook', 'condo', True, [(r'^MEADOWBROOK', None, None)]),
    'cypress-point-pga-national': ('Cypress Point', 'condo', True, [(r'^CYPRESS POINT COND', None, None)]),
    'the-lakes-pga-national': ('The Lakes', 'condo', True, [(r'^LAKES COND', None, None)]),
}

# Every plat that is part of the community, for the outer outline (homes, golf, roads, common land).
COMMUNITY_PLAT = re.compile(r'PGA|P G A RESORT|BARCLAY|BRISTOL|CANTERBURY|CYPRESS POINT|DIAMOND HEAD|DUNBAR WOODS|EAGLETON|FAIRWAY VILLAS|GENERAL POINTE|GLENWOOD|GOLF VILLAS|GRAND CAY|^ISLAND$|^LAKES |LEGENDS|LEXINGTON GREEN|MEADOWBROOK|MONTEREY POINTE|PRESTON|PRESTWICK|RYDER CUP|GLEN GARY|GLENGARY|^TR M3 PL|VILLA D ESTE|VILLAS OF (BURWICK|THURSTON)|GRAEMOOR|CHAMPIONSHIP|DEVONSHIRE')
NOT_COMMUNITY = re.compile(r'COMMERCE PARK|SHOPS ON THE GREEN')

SUFFIX = {'DR': 'Drive', 'RD': 'Road', 'LN': 'Lane', 'CT': 'Court', 'CIR': 'Circle', 'PL': 'Place', 'TER': 'Terrace', 'WAY': 'Way', 'BLVD': 'Boulevard', 'TRCE': 'Trace', 'CV': 'Cove', 'AVE': 'Avenue', 'RUN': 'Run'}


ADDR_SUFFIX = {'ROAD': 'RD', 'DRIVE': 'DR', 'LANE': 'LN', 'COURT': 'CT', 'CIRCLE': 'CIR', 'PLACE': 'PL', 'TERRACE': 'TER', 'BOULEVARD': 'BLVD', 'TRACE': 'TRCE', 'COVE': 'CV', 'AVENUE': 'AVE', 'SAINT': 'ST', 'NORTH': 'N', 'SOUTH': 'S', 'EAST': 'E', 'WEST': 'W'}


def norm_addr(a):
    """Must stay in step with normalizeAddress() in src/lib/pgaNationalListings.ts."""
    a = re.sub(r'[^A-Z0-9 ]', '', (a or '').upper())
    a = re.sub(r'\s+(UNIT|APT|STE)\s*\S+$', '', a).strip()
    return ' '.join(ADDR_SUFFIX.get(t, t) for t in a.split())


def to_m(lon, lat):
    return ((lon - LON0) * KX, (lat - LAT0) * KY)


def to_ll(x, y):
    return (x / KX + LON0, y / KY + LAT0)


def get(url, params, tries=4):
    for t in range(tries):
        try:
            with urllib.request.urlopen(url + '?' + urllib.parse.urlencode(params), timeout=180) as r:
                d = json.load(r)
            if d.get('error'):
                raise RuntimeError(d['error'])
            return d
        except Exception:
            if t == tries - 1:
                raise
            time.sleep(2 * (t + 1))


def fetch(layer, where, fields, bbox=BBOX, page=500):
    """All features, paged. The county layer returns short pages, so page on what comes back."""
    out, offset = [], 0
    while True:
        d = get(layer + '/query', {
            'where': where, 'outFields': fields, 'returnGeometry': 'true', 'outSR': '4326', 'f': 'json',
            'geometry': bbox, 'geometryType': 'esriGeometryEnvelope', 'inSR': '4326', 'spatialRel': 'esriSpatialRelIntersects',
            'resultOffset': str(offset), 'resultRecordCount': str(page), 'orderByFields': 'OBJECTID'})
        feats = d.get('features', [])
        out += feats
        if not feats or (not d.get('exceededTransferLimit') and len(feats) < page):
            return out
        offset += len(feats)


def poly_of(rings):
    polys = []
    for ring in rings or []:
        if len(ring) >= 4:
            p = Polygon([to_m(x, y) for x, y in ring])
            polys.append(p if p.is_valid and p.area > 0 else p.buffer(0))
    return unary_union(polys) if polys else None


def outline(geoms, close_m=16.0, simplify_m=3.0, min_area=2500):
    g = unary_union([x for x in geoms if x is not None and not x.is_empty])
    g = g.buffer(close_m).buffer(-close_m * 0.85).simplify(simplify_m)
    parts = list(g.geoms) if g.geom_type == 'MultiPolygon' else [g]
    parts = [Polygon(p.exterior) for p in parts if p.area > min_area]
    return unary_union(parts)


def to_geojson(geom, digits=5):
    ll = transform(lambda x, y, z=None: to_ll(x, y), geom)
    m = mapping(ll)

    def walk(c):
        if isinstance(c[0], (float, int)):
            return [round(c[0], digits), round(c[1], digits)]
        return [walk(x) for x in c]
    return {'type': m['type'], 'coordinates': walk(m['coordinates'])}


def pt(geom):
    c = geom.representative_point()
    lon, lat = to_ll(c.x, c.y)
    return [round(lon, 5), round(lat, 5)]


def street_title(name, suffix):
    words = ' '.join(w.capitalize() for w in (name or '').split())
    words = re.sub(r'\bSt Giles\b', 'St. Giles', words)
    return (words + ' ' + SUFFIX.get(suffix or '', (suffix or '').capitalize())).strip()


def assign(attrs):
    plat = (attrs.get('SUBDIV_NAME') or '').strip()
    street = (attrs.get('STREET_NAME') or '').upper()
    for slug, (_, _, _, rules) in NEIGHBORHOODS.items():
        for rx, inc, exc in rules:
            if not re.search(rx, plat):
                continue
            if inc and not any(s in street for s in inc):
                continue
            if exc and any(s in street for s in exc):
                continue
            return slug
    return None


def read_pao(pcn):
    req = urllib.request.Request(PAO + pcn, headers={'User-Agent': 'map-build-script/1.0'})
    with urllib.request.urlopen(req, timeout=60) as r:
        html = r.read().decode('utf-8', 'ignore')
    sales = []
    i = html.find('salesInfo":[')
    if i >= 0:
        try:
            sales = json.loads(html[i + 11: html.find(']', i) + 1])
        except Exception:
            sales = []
    text = re.sub(r'<script[\s\S]*?</script>|<style[\s\S]*?</style>', '', html)
    text = re.sub(r'\n\s*\n+', '\n', re.sub(r'<[^>]+>', '\n', text))

    def lab(label):
        m = re.search(label + r'[^\n]*\n\s*([^\n]+)', text)
        return m.group(1).strip() if m else None

    def num(v):
        try:
            return float((v or '').replace(',', ''))
        except ValueError:
            return None
    # Condominium pages carry no "Area Under Air"; they give "Total Square Feet",
    # which the Appraiser notes may indicate living area in residential property.
    return {'year': num(lab('Year Built')), 'area': num(lab('Area Under Air')), 'total': num(lab(r'Total Square Feet\*')),
            'beds': num(lab(r'No of Bedroom\(s\)') or lab('Bed Rooms')), 'roof': lab('Roof Cover'), 'wall': lab('Exterior Wall 1'),
            'sales': [{'d': s.get('SaleDate'), 'p': float(s.get('Price') or 0), 't': s.get('SaleType')} for s in sales]}


def pct(vals, q):
    vals = sorted(vals)
    if not vals:
        return None
    k = (len(vals) - 1) * q
    lo, hi = math.floor(k), math.ceil(k)
    return vals[lo] + (vals[hi] - vals[lo]) * (k - lo)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--parcels-cache')
    ap.add_argument('--pao-cache')
    args = ap.parse_args()
    today = date.today()
    since = today - timedelta(days=730)

    if args.parcels_cache:
        rows = json.load(open(args.parcels_cache))
    else:
        feats = fetch(PARCELS, '1=1', 'PARCEL_NUMBER,SUBDIV_NAME,SITE_ADDR_STR,STREET_NAME,STREET_SUFFIX_ABBR,PROPERTY_USE,ACRES')
        rows = [{**f['attributes'], 'rings': (f.get('geometry') or {}).get('rings') or []} for f in feats]
    pao = json.load(open(args.pao_cache)) if args.pao_cache else {}

    for r in rows:
        r['geom'] = poly_of(r.get('rings'))
        r['plat'] = (r.get('SUBDIV_NAME') or '').strip()
        r['slug'] = assign(r)
    community = [r for r in rows if r['geom'] is not None and COMMUNITY_PLAT.search(r['plat']) and not NOT_COMMUNITY.search(r['plat'])]

    golf = unary_union([r['geom'] for r in community if r.get('PROPERTY_USE') == 'GOLF COURSE'])
    boundary = outline([r['geom'] for r in community], close_m=45.0, simplify_m=8.0, min_area=200000)
    if boundary.geom_type == 'MultiPolygon':
        boundary = max(boundary.geoms, key=lambda g: g.area)

    water_feats = fetch(WATER, '1=1', 'TYPE,FINALNAME')
    water_all = unary_union([g for g in (poly_of((f.get('geometry') or {}).get('rings')) for f in water_feats) if g is not None])
    water = water_all.intersection(boundary.buffer(5))

    data = {
        'generated': today.isoformat(),
        'salesWindow': {'from': since.isoformat(), 'to': today.isoformat()},
        'sources': {'parcels': PARCELS, 'centerline': CENTERLINE, 'water': WATER, 'propertyAppraiser': 'https://pbcpao.gov/'},
        'boundary': to_geojson(boundary),
        'boundaryAcres': round(boundary.area / 4046.86),
        'golf': to_geojson(golf.buffer(4).buffer(-4).simplify(5)),
        'water': to_geojson(unary_union([g for g in (water.geoms if hasattr(water, 'geoms') else [water]) if g.area > 1500]).simplify(4)),
        'neighborhoods': {},
        'pins': {},
        'roads': {},
        'entrances': [],
    }

    for slug, (name, category, guide, _) in NEIGHBORHOODS.items():
        mine = [r for r in rows if r['slug'] == slug and r['geom'] is not None]
        homes = [r for r in mine if r.get('PROPERTY_USE') in RESIDENTIAL]
        if not homes:
            print('NO HOMES FOR', slug)
            continue
        condo = all(r.get('PROPERTY_USE') == 'CONDOMINIUM' for r in homes)
        g = outline([r['geom'] for r in mine if r.get('PROPERTY_USE') in RESIDENTIAL or (r.get('ACRES') or 0) < 3], min_area=1500)
        streets = {}
        for r in homes:
            if r.get('STREET_NAME'):
                s = street_title(r['STREET_NAME'], r.get('STREET_SUFFIX_ABBR'))
                streets[s] = streets.get(s, 0) + 1
        use = {}
        for r in homes:
            use[r['PROPERTY_USE']] = use.get(r['PROPERTY_USE'], 0) + 1
        acres = [r['ACRES'] for r in homes if r.get('ACRES')] if not condo else []
        on_golf = sum(1 for r in homes if r['geom'].distance(golf) < 8) if not condo else None
        on_water = sum(1 for r in homes if r['geom'].distance(water_all) < 8) if not condo else None
        years, areas, sales, beds, roofs = [], [], [], [], {}
        for r in homes:
            rec = pao.get(r['PARCEL_NUMBER'])
            if rec is None and not args.pao_cache:
                try:
                    rec = read_pao(r['PARCEL_NUMBER'])
                    time.sleep(0.35)
                except Exception:
                    rec = None
            if not rec:
                continue
            if rec.get('year'):
                years.append(int(rec['year']))
            size = rec.get('area') or (rec.get('total') if r.get('PROPERTY_USE') == 'CONDOMINIUM' else None)
            if size:
                areas.append(size)
            if rec.get('beds'):
                beds.append(int(rec['beds']))
            if rec.get('roof'):
                roofs[rec['roof']] = roofs.get(rec['roof'], 0) + 1
            for s in rec.get('sales') or []:
                try:
                    d = datetime.strptime(s['d'], '%m/%d/%Y').date()
                except Exception:
                    continue
                if d >= since and (s.get('p') or 0) >= 100000 and 'WARRANTY' in (s.get('t') or '').upper():
                    sales.append({'price': s['p'], 'date': d.isoformat(), 'ppsf': (s['p'] / size) if size else None})
        # A deed far below or above the rest is usually a partial interest or
        # several units sold on one deed, not a home sale. Drop anything under
        # 40% or over 4x the neighborhood's own median.
        if sales:
            mid = statistics.median(s['price'] for s in sales)
            sales = [s for s in sales if 0.4 * mid <= s['price'] <= 4 * mid]
        prices = [s['price'] for s in sales]
        ppsf = [s['ppsf'] for s in sales if s['ppsf']]
        data['neighborhoods'][slug] = {
            'name': name, 'category': category, 'guide': guide,
            'homes': len(homes), 'use': use,
            'platNames': sorted({r['plat'] for r in mine}),
            'streets': [s for s, _ in sorted(streets.items(), key=lambda kv: -kv[1])],
            'lotAcres': None if not acres else {'median': round(statistics.median(acres), 2), 'p10': round(pct(acres, .1), 2), 'p90': round(pct(acres, .9), 2)},
            'onGolf': on_golf, 'onWater': on_water,
            'bedrooms': {str(b): beds.count(b) for b in sorted(set(beds))} or None,
            'roofCover': roofs or None,
            'yearBuilt': None if not years else {'min': min(years), 'max': max(years), 'p10': round(pct(years, .1)), 'p90': round(pct(years, .9)), 'n': len(years)},
            'livingArea': None if not areas else {'median': round(statistics.median(areas)), 'p10': round(pct(areas, .1)), 'p90': round(pct(areas, .9)), 'n': len(areas)},
            'sales': {'n': len(prices), 'median': round(statistics.median(prices)) if prices else None, 'min': round(min(prices)) if prices else None,
                      'max': round(max(prices)) if prices else None, 'medianPpsf': round(statistics.median(ppsf)) if ppsf else None,
                      'latest': max((s['date'] for s in sales), default=None)},
            'outline': to_geojson(g),
            'label': pt(g),
        }
        n = data['neighborhoods'][slug]
        print('%-34s homes %4d  golf %s water %s  yrs %s  sales %s' % (slug, len(homes), on_golf, on_water, n['yearBuilt'] and (n['yearBuilt']['p10'], n['yearBuilt']['p90']), (n['sales']['n'], n['sales']['median'], n['sales']['max'])))

    # Pins: county parcels found by land use or address.
    resort = [r for r in community if r.get('PROPERTY_USE') == 'MOTEL']
    if resort:
        data['pins']['resort'] = {'label': 'PGA National Resort and clubhouse', 'short': 'Resort & club', 'position': pt(resort[0]['geom']),
                                  'note': 'County parcel classed as hotel at ' + (resort[0].get('SITE_ADDR_STR') or 'Avenue of the Champions') + '; pin is the parcel centre, not the entrance', 'source': PARCELS}

    # Roads.
    road_where = {
        'pga-boulevard': ("UPPER(STREET) = 'PGA BLVD'", 'PGA Boulevard'),
        'northlake-boulevard': ("UPPER(STREET) = 'NORTHLAKE BLVD'", 'Northlake Boulevard'),
        'turnpike': ("UPPER(STREET) LIKE '%FLORIDAS TPKE'", 'Florida’s Turnpike'),
        'jog-road': ("UPPER(STREET) LIKE '%JOG RD'", 'Jog Road'),
        'bee-line-highway': ("UPPER(STREET) = 'BEE LINE HWY'", 'Bee Line Highway'),
        'ryder-cup-boulevard': ("UPPER(STREET) = 'RYDER CUP BLVD'", 'Ryder Cup Boulevard'),
        'avenue-of-the-champions': ("UPPER(STREET) = 'AVENUE OF THE CHAMPIONS'", 'Avenue of the Champions'),
        'avenue-of-the-masters': ("UPPER(STREET) = 'AVENUE OF THE MASTERS'", 'Avenue of the Masters'),
        'fairway-drive': ("UPPER(STREET) = 'FAIRWAY DR'", 'Fairway Drive'),
        'tournament-boulevard': ("UPPER(STREET) = 'TOURNAMENT BLVD'", 'Tournament Boulevard'),
        'general-drive': ("UPPER(STREET) = 'GENERAL DR'", 'General Drive'),
        'championship-drive': ("UPPER(STREET) = 'CHAMPIONSHIP DR'", 'Championship Drive'),
    }
    road_geom = {}
    for key, (where, name) in road_where.items():
        feats = fetch(CENTERLINE, where, 'STREET', bbox=ROAD_BBOX)
        lines = [[[round(x, 5), round(y, 5)] for x, y in path] for f in feats for path in (f.get('geometry') or {}).get('paths', [])]
        data['roads'][key] = {'name': name, 'internal': key not in ('pga-boulevard', 'northlake-boulevard', 'turnpike', 'jog-road', 'bee-line-highway'), 'lines': lines}
        road_geom[key] = MultiLineString([LineString([to_m(x, y) for x, y in ln]) for ln in lines if len(ln) > 1]) if lines else None
        print(key, len(lines), 'segments')

    # Entrances: where a community road meets one of the two boundary boulevards.
    for edge in ('pga-boulevard', 'northlake-boulevard'):
        for inner in ('avenue-of-the-champions', 'fairway-drive', 'ryder-cup-boulevard', 'avenue-of-the-masters'):
            a, b = road_geom.get(edge), road_geom.get(inner)
            if a is None or b is None or a.distance(b) > 25:
                continue
            p = b.interpolate(b.project(a.interpolate(a.project(b.centroid))))
            # nearest point on the inner road to the edge road
            best = min((Point(c) for ln in b.geoms for c in ln.coords), key=lambda q: q.distance(a))
            lon, lat = to_ll(best.x, best.y)
            data['entrances'].append({'id': inner + '-at-' + edge, 'label': data['roads'][inner]['name'] + ' at ' + data['roads'][edge]['name'],
                                      'position': [round(lon, 5), round(lat, 5)], 'source': CENTERLINE})
            print('entrance', inner, 'at', edge)

    # Address index: normalized county site address -> neighborhood slug. The
    # listings route matches MLS listings to a neighborhood by address, because
    # agents enter these neighborhoods under dozens of different MLS names.
    index = {}
    for r in rows:
        if r['slug'] and r.get('PROPERTY_USE') in RESIDENTIAL and r.get('SITE_ADDR_STR'):
            index[norm_addr(r['SITE_ADDR_STR'])] = r['slug']
    with open(OUT_ADDR, 'w', encoding='utf-8') as fh:
        json.dump(dict(sorted(index.items())), fh, separators=(',', ':'))
    print('wrote', OUT_ADDR, len(index), 'addresses')

    with open(OUT, 'w', encoding='utf-8') as fh:
        json.dump(data, fh, separators=(',', ':'), ensure_ascii=False)
    print('wrote', OUT, 'boundary acres', data['boundaryAcres'])


if __name__ == '__main__':
    main()
