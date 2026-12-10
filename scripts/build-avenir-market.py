"""
Builds src/lib/avenirMarket.generated.json: Avenir-only MLS figures.

Run:   python scripts/build-avenir-market.py
Needs: Python 3 and network access to portal.ylopo.com (the IDX provider behind
       search.doyouneedahome.com). No other dependency.

What it does
  * Reads the provider locations in scripts/data/avenir-scope-locations.json
    (the same list src/lib/avenirScope.ts uses), pages through active and sold
    results, and assigns every listing to a neighborhood by STREET, using the
    county street index in src/lib/avenirData.generated.json. MLS names are not
    used for assignment: the same neighborhood is filed under many spellings.
  * Listings whose street is not in the county index are counted and reported,
    never assigned.
  * Sold = the provider's soldOnly results (IDX closings). They are not every
    closing: builder sales made outside the MLS do not appear.
  * Figures: counts, median and range of asking and sold prices, and median
    sold price per sq ft where living area is reported. A neighborhood with fewer
    than 8 closings in the window is flagged a small sample.
"""
import json, re, statistics, sys, urllib.parse, urllib.request
from datetime import date, datetime, timedelta

SITE = 'search.doyouneedahome.com'
OUT = 'src/lib/avenirMarket.generated.json'
locs = json.load(open('scripts/data/avenir-scope-locations.json'))
idx = json.load(open('src/lib/avenirData.generated.json'))['streetIndex']
NAMES = {k: v['name'] for k, v in json.load(open('src/lib/avenirData.generated.json'))['neighborhoods'].items()}
STREETS = sorted(idx, key=len, reverse=True)

def listings(search):
    u = f'https://portal.ylopo.com/api/1.0/listings?partyWebsite={SITE}&s=' + urllib.parse.quote(json.dumps(search)) + '&callback=cb'
    t = urllib.request.urlopen(u, timeout=90).read().decode()
    return json.loads(t[t.index('(') + 1:t.rindex(')')])

def pull(extra, maxp=80):
    rows = {}
    for p in range(1, maxp):
        r = listings({'locations': locs, 'limit': 10, 'page': p, **extra})
        new = [x for x in r if x['mlsNumber'] not in rows]
        for x in r: rows[x['mlsNumber']] = x
        if not new: break
    return list(rows.values())

def hood(x):
    s = re.sub(r'^\d+\s+', '', x['address']['fullStreetAddress']).upper()
    s = re.sub(r'^SAINT\b', 'ST', s).replace(' CRK ', ' CREEK ')
    for k in STREETS:
        if s.startswith(k): return idx[k]
    return None

def stats(v):
    v = sorted(v)
    return {'n': len(v), 'median': round(statistics.median(v)), 'min': round(v[0]), 'max': round(v[-1])} if v else None

def rng(v):
    v = [x for x in v if x]
    return [min(v), max(v)] if v else None

def med(v):
    v = [x for x in v if x is not None]
    return round(statistics.median(v)) if v else None

def detail(a, s):
    """Descriptive MLS fields for a neighborhood's active and closed rows.
    isNewConstruction is the MLS's own flag as entered by the listing agent; it
    is not a builder-inventory list and is never used to filter a search."""
    rows = a + s
    offices = {}
    for x in rows:
        o = x.get('listingOfficeName')
        if o: offices[o] = offices.get(o, 0) + 1
    return {
        'activeNew': sum(1 for x in a if x.get('isNewConstruction')),
        'activeResale': sum(1 for x in a if not x.get('isNewConstruction')),
        'soldNew': sum(1 for x in s if x.get('isNewConstruction')),
        'soldResale': sum(1 for x in s if not x.get('isNewConstruction')),
        'sqft': rng([x.get('livingAreaSqFt') for x in rows]),
        'beds': rng([x.get('bedrooms') for x in rows]),
        'lotSqft': rng([round(float(x['lotSizeSqft'])) for x in rows if x.get('lotSizeSqft')]),
        'floors': sorted({x['numFloors'] for x in rows if x.get('numFloors')}),
        'yearBuilt': rng([x.get('yearBuilt') for x in rows]),
        'activePpsf': med([float(x['price']) / x['livingAreaSqFt'] for x in a if x.get('livingAreaSqFt')]),
        'soldDomMedian': med([x.get('daysOnMarket') for x in s]),
        'activeDomMedian': med([x.get('daysOnMarket') for x in a]),
        'topOffices': sorted(offices.items(), key=lambda t: -t[1])[:3],
    }

today = date.today()
since = today - timedelta(days=365)
active = [x for x in pull({}) if x['listingStatus']['displayStatus'] == 'Active']
sold = [x for x in pull({'soldOnly': True}) if x.get('soldDate') and datetime.fromisoformat(x['soldDate'][:10]).date() >= since and x.get('soldPrice')]
print('active', len(active), 'sold in window', len(sold))

def block(rows, price):
    return stats([float(price(x)) for x in rows])

out = {'generated': today.isoformat(), 'window': {'from': since.isoformat(), 'to': today.isoformat()}, 'neighborhoods': {}, 'unassigned': {}}
unassigned_a = [x for x in active if not hood(x)]
unassigned_s = [x for x in sold if not hood(x)]
out['unassigned'] = {'active': len(unassigned_a), 'sold': len(unassigned_s),
                     'streets': sorted({re.sub(r'^\d+\s+', '', x['address']['fullStreetAddress']) for x in unassigned_a + unassigned_s})[:30]}
for key, name in NAMES.items():
    a = [x for x in active if hood(x) == key]
    s = [x for x in sold if hood(x) == key]
    ppsf = [float(x['soldPrice']) / x['livingAreaSqFt'] for x in s if x.get('livingAreaSqFt')]
    out['neighborhoods'][key] = {
        'name': name,
        'active': block(a, lambda x: x['price']),
        'sold': block(s, lambda x: x['soldPrice']),
        'soldPpsf': {'n': len(ppsf), 'median': round(statistics.median(ppsf))} if len(ppsf) >= 5 else None,
        'smallSample': len(s) < 8,
        'newBuildActive': sum(1 for x in a if x.get('isNewConstruction')),
        'detail': detail(a, s),
    }
allp = [float(x['soldPrice']) for x in sold if hood(x)]
alla = [float(x['price']) for x in active if hood(x)]
nopn = lambda rows: [x for x in rows if hood(x) not in (None, 'panther-national')]
out['avenir'] = {'active': stats(alla), 'sold': stats(allp),
                 'activeExPanther': stats([float(x['price']) for x in nopn(active)]), 'soldExPanther': stats([float(x['soldPrice']) for x in nopn(sold)])}
json.dump(out, open(OUT, 'w'), indent=1)
print('wrote', OUT, out['avenir'], out['unassigned'])
