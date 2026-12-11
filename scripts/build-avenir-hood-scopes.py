"""
Builds scripts/data/avenir-hood-scopes.json: provider-valid MLS names for each
neighborhood page, and checks them against county streets.

Run:   python scripts/build-avenir-hood-scopes.py
Needs: Python 3 and network access to portal.ylopo.com.

For each neighborhood the candidate names below are the MLS community and
subdivision spellings that returned rows on 2026-12-10 (see PURE). A name is only
kept if every row it returns sits on a county street of that neighborhood. The
script then pulls the union per neighborhood and compares it with the same
neighborhood's rows found by street in the whole-Avenir pull, and prints any row
missed or any row from another neighborhood.
"""
import json, re, sys, urllib.parse, urllib.request

SITE = 'search.doyouneedahome.com'
P = {'city': 'Palm Beach Gardens', 'state': 'FL'}
idx = json.load(open('src/lib/avenirData.generated.json'))['streetIndex']
STREETS = sorted(idx, key=len, reverse=True)
ALL = json.load(open('scripts/data/avenir-scope-locations.json'))
sub = lambda n: {'subdivision': n, **P}
com = lambda n: {'community': n, **P}

PURE = {
    'apex': [com('Apex'), com('Apex At Avenir'), sub('Apex At Avenir'), sub('Avenir Apex'), sub('Avenir Pod/Apex at Avenir')],
    'coral-isles': [sub('Coral Isles At Avenir'), sub('Coral Isles'), sub('Avenir Site Plan 1 Pod 4'), sub('Avenir - Coral Isles'), com('Avenir - Coral Isles'), com('Avenir ~ Coral Isles'), com('Coral Isles - Avenir')],
    'avondale': [sub('Avondale At Avenir'), sub('Avondale'), com('Avondale'), com('Avondale At Avenir'), com('Avenir At Avondale'), com('Avenir - Avondale'), sub('Avenir Site Plan 3 Pod 6'), sub('Avenir Site Plan 3 Pod 8')],
    'regency': [sub('Regency At Avenir'), com('Regency At Avenir'), sub('Avenir Site Plan 2 Pod'), sub('Avenir Site Plan 2 Pod 5'), sub('Avenir - Regency'), com('Avenir - Regency')],
    'esprit': [sub('Esprit At Avenir'), com('Esprit At Avenir'), sub('Avenir Pod 16')],
    'lambiance': [sub('Lambiance At Avenir'), com('Lambiance At Avenir')],
    'solana-bay': [sub('Solana Bay At Avenir'), sub('Solana Bay'), com('Solana Bay At Avenir'), com('Solana Bay'), sub('Avenir Pod 9')],
    'watermark': [com('Watermark By Toll Brs At Avenir'), com('Watermark At Avenir'), com('Watermark By Toll Br'), com('Watermark'), sub('Watermark At Avenir')],
    'windgate': [com('Windgate At Avenir'), com('Windgate'), sub('Windgate At Avenir'), sub('Windgate'), com('Avenir-Windgate')],
    'la-terre': [com('La Terre At Avenir'), com('La Terre'), sub('La Terre At Avenir'), sub('LaTerre At Avenir'), sub('Avenir - La Terre'), com('Avenir - La Terre')],
}

def listings(s):
    u = f'https://portal.ylopo.com/api/1.0/listings?partyWebsite={SITE}&s=' + urllib.parse.quote(json.dumps(s)) + '&callback=cb'
    t = urllib.request.urlopen(u, timeout=90).read().decode()
    return json.loads(t[t.index('(') + 1:t.rindex(')')])

def pull(locs, extra={}):
    rows = {}
    for p in range(1, 60):
        r = listings({'locations': locs, 'limit': 10, 'page': p, **extra})
        new = [x for x in r if x['mlsNumber'] not in rows]
        for x in r: rows[x['mlsNumber']] = x
        if not new: break
    return rows

def hood(x):
    s = re.sub(r'^\d+\s+', '', x['address']['fullStreetAddress']).upper()
    s = re.sub(r'^SAINT\b', 'ST', s).replace(' CRK ', ' CREEK ')
    for k in STREETS:
        if s.startswith(k): return idx[k]
    return None

everything = {**pull(ALL), **pull(ALL, {'soldOnly': True})}
truth = {}
for k, x in everything.items(): truth.setdefault(hood(x), set()).add(k)
# Optional: pass keys to refresh only those, keeping the other entries as they are.
ONLY = sys.argv[1:]
out, ok = (json.load(open('scripts/data/avenir-hood-scopes.json')) if ONLY else {}), True
for key, locs in PURE.items():
    if ONLY and key not in ONLY: continue
    got = {**pull(locs), **pull(locs, {'soldOnly': True})}
    foreign = {k: hood(x) for k, x in got.items() if hood(x) not in (key, None)}
    missed = truth.get(key, set()) - set(got)
    print(f'{key}: union {len(got)} rows, county-street truth {len(truth.get(key, ()))}, missed {len(missed)}, foreign {len(foreign)}')
    if missed:
        for k in missed:
            x = everything[k]; print('   missed', x['address']['fullStreetAddress'], x['addressStandard'].get('communityName'), x['listingAttribute'].get('subdivisionInfo'))
    if foreign: print('   FOREIGN', foreign); ok = False
    out[key] = {'locations': locs, 'checked': '2026-12-11', 'rows': len(got), 'missed': sorted(missed)}
json.dump(out, open('scripts/data/avenir-hood-scopes.json', 'w'), indent=1)
sys.exit(0 if ok else 1)
