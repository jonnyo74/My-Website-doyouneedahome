# Mirasol page: source record

Route: `/communities/mirasol` (`src/components/MirasolLanding.tsx`). Rebuilt December 4, 2026.
Pattern: [country-club-page-playbook.md](country-club-page-playbook.md).

## Files

| File | Holds |
|---|---|
| `src/lib/mirasol.ts` | Copy, membership summary, FAQs, sources, open items |
| `src/lib/mirasolScope.ts` | The MLS search scope, search links, price bands |
| `src/lib/mirasolStreetWatch.ts` | Street Watch editions (hand-reviewed recorded sales) |
| `src/lib/mirasolStreets.generated.json`, `mirasolMap.generated.json` | Built by `scripts/build-mirasol-data.mjs` |
| `scripts/data/mirasol-osm.json` | OpenStreetMap snapshot (ODbL), retrieved December 4, 2026 |
| `scripts/mirasol-street-sales.mjs` | Lists recorded sales per street for the next edition |

## Map locations and route measurements

County data retrieved 2026-12-04. 1170 homes in 24 entries. Columns:
lots beside water / golf / preserve; road miles to the clubhouse reference point (Mirasol Way
beside the clubhouse parcel), the Mirasol Boulevard gate and the Mirasol Way gate; label position
(latitude, longitude).

| Village | County street names | County plats | Homes | Median lot (ac) | Water/golf/preserve | Miles | Entrance on | Position |
|---|---|---|---|---|---|---|---|---|
| Via Verde | Via Verde Way | MIRASOL PAR 2 | 34 | 0.28 | 17/12/0 | 0.4 / 0.2 / 2 | Mirasol Blvd | 26.84209, -80.15469 |
| Playa Rienta | Playa Rienta Way | MIRASOL PAR 8 | 35 | 0.36 | 19/8/0 | 0.3 / 0.9 / 2.3 | Mirasol Way | 26.85236, -80.16229 |
| Porto Vecchio | Porto Vecchio Dr, Porto Vecchio Way | MIRASOL PAR 13, MIRASOL PAR 14 | 135 | 0.2 | 50/22/21 | 0.9 / 1.1 / 1.1 | Mirasol Way | 26.84451, -80.14836 |
| Vizcaya Estates | Trieste Dr, Via Emilia, Vizcaya Estates Dr | MIRASOL PAR 18, MIRASOL PARS H & I | 54 | 0.26 | 54/0/0 | 2 / 2.2 / 0.1 | Vizcaya Dr | 26.84994, -80.13585 |
| Villa Vizcaya | Via Placita, Via Toledo, Vizcaya Dr | MIRASOL PARS H & I | 79 | 0.19 | 78/0/0 | 1.9 / 2.2 / 0 | Andalusia Dr, Mirasol Way | 26.84793, -80.13410 |
| Villa Vasari | Villa Vasari Dr | VILLA VASARI AT MIRASOL CONDOMINIUM | 32 | condo | condo | 0.3 / 0.5 / 1.9 | Mirasol Blvd | 26.84710, -80.15692 |
| Capri | Via Capri | MIRASOL PAR 1 | 18 | 0.34 | 16/0/0 | 0.3 / 0.3 / 1.9 | Mirasol Blvd | 26.84488, -80.15589 |
| Palacio | Via Palacio | MIRASOL PAR 10, MIRASOL PAR 9 | 70 | 0.4 | 30/8/10 | 0.6 / 1.2 / 2.6 | Mirasol Way | 26.85404, -80.15626 |
| Terra Linda | Terra Linda Pl | MIRASOL PAR 17 | 31 | 0.24 | 18/3/0 | 1.5 / 1.8 / 0.4 | Mirasol Way | 26.84909, -80.13824 |
| Mariposa | Via Mariposa | MIRASOL PAR 7 | 38 | 0.23 | 25/17/0 | 0.2 / 0.8 / 2.2 | Mirasol Way | 26.85010, -80.16213 |
| Talavera | Talavera Pl | MIRASOL PAR 11 | 25 | 0.3 | 15/4/0 | 0.6 / 0.8 / 1.4 | Mirasol Way | 26.84986, -80.15351 |
| Quantera | Via Quantera | MIRASOL PAR 12 | 38 | 0.33 | 18/3/19 | 0.8 / 1 / 1.2 | Mirasol Way | 26.85029, -80.14903 |
| San Remo | Remo Pl | MIRASOL PAR 25 | 56 | 0.32 | 30/1/27 | 1.3 / 1.6 / 0.6 | Mirasol Way | 26.85183, -80.14497 |
| Olivera | Olivera Way | MIRASOL PAR 6 | 41 | 0.2 | 9/21/0 | 0.1 / 0.7 / 2 | Mirasol Way | 26.84820, -80.16180 |
| Esperanza | Esperanza Way | MIRASOL PAR 3 | 68 | 0.18 | 46/25/0 | 0.4 / 0.3 / 1.9 | Mirasol Blvd | 26.84193, -80.15881 |
| Paradisio | Via Paradisio | MIRASOL PAR 4 | 46 | 0.21 | 9/27/0 | 0.3 / 0.4 / 1.9 | Mirasol Blvd | 26.84388, -80.15981 |
| (no name confirmed) | Via Florenza | MIRASOL PAR 5 | 33 | 0.23 | 12/21/0 | 0 / 0.6 / 1.9 | Mirasol Way | 26.84620, -80.16143 |
| Bianca | Bianca Dr | MIRASOL PAR 15 | 41 | 0.17 | 13/11/1 | 1 / 1.3 / 1 | Mirasol Way | 26.84535, -80.14620 |
| Riviera | Viera Dr | MIRASOL PAR 16 | 78 | 0.23 | 0/7/40 | 1.4 / 1.7 / 0.6 | Mirasol Way | 26.84680, -80.13922 |
| Andalusia | Andalusia Dr, Andalusia Way | MIRASOL PAR 20, MIRASOL PAR F | 70 | 0.14 | 69/0/0 | 1.9 / 2.2 / 0 | Vizcaya Dr, Mirasol Way | 26.85328, -80.13331 |
| Magdalena | Dalena Way | MIRASOL PAR 21 | 29 | 0.18 | 28/0/0 | 1.8 / 2 / 0.2 | Mirasol Way | 26.85319, -80.13560 |
| Siesta | Siesta Way | MIRASOL PAR 22 | 29 | 0.21 | 29/0/0 | 1.7 / 1.9 / 0.3 | Mirasol Way | 26.85328, -80.13753 |
| (no name confirmed) | Tranquilla Dr | MIRASOL PAR 23 | 40 | 0.2 | 40/0/0 | 1.6 / 1.9 / 0.4 | Mirasol Way | 26.85289, -80.13943 |
| Monte Carlo | Monte Carlo Dr | MIRASOL PAR 24 | 50 | 0.2 | 24/22/0 | 1.5 / 1.7 / 0.5 | Mirasol Way | 26.85206, -80.14108 |

How the settings and distances are measured is written at the top of the build script.

- Streets and lots: PBC GIS `Parcels/PARCEL_INFO/MapServer/4`. Page on `exceededTransferLimit`; the server returns short pages.
- Water: `ENG/WATER/MapServer/34`. Roads: `ENG/CENTERLINE/MapServer/0`.
- Golf holes (all 36, with course and number), courts, pools, gates: OpenStreetMap.
- West gate about 26.84364, -80.15292 (the club publishes 11300 Mirasol Blvd). East gate about 26.85095, -80.13313: OpenStreetMap only.
- Clubhouse pin: placed on the club's parcel; approximate.
- Preserve: park and forest parcels owned by Northern Palm Beach County Improvement District, about 410 acres. The club states about 850 acres of habitat and preserve.

## Street claims

| Claim | Source |
|---|---|
| Village names | County street home counts matched against the Mirasol Realty directory (lead only) and MLS community names |
| Vizcaya Estates = Vizcaya Estates Dr, Via Emilia, Trieste (54); Villa Vizcaya = Vizcaya Dr, Via Toledo, Via Placita (79) | County counts match the directory |
| Floor plan names (Bardini on Porto Vecchio, La Flora on Via Emilia and others) | MLS listing remarks plus the directory |
| Home size, year, stories | Property Appraiser detail pages, up to 8 homes per street |
| Lot size, water, golf, preserve | County parcels and water, OpenStreetMap golf |
| Recorded sales (Street Watch) | Property Appraiser sales history, December 4, 2024 to December 4, 2026 |

## Membership claims

| Source | Date on it | Used for |
|---|---|---|
| mirasolcc.com/membership, /community, /golf, /racquet-sports, /the-grand-clubhouse, /health-wellness, /realtors | read Dec 4, 2026 | Mandatory membership, categories, facilities |
| Membership brochure (Flipsnack) | read Dec 4, 2026 | Category inclusions, seasonal Sports golf, Social limits |
| Applying for Membership at Mirasol | updated May 29, 2026 | Approval, timeline, estoppels, pets, carts |
| MCA addendum to contract for sale | November 2021 | Buying the seller's category, transfers, Social-to-Sports, price changes, 2015 assessment |
| Estoppel explanation | 2024 | Two estoppels |

The addendum and the applying document print fee amounts. Do not publish them. Fees, when verified,
go only through `src/lib/clubFees.ts`.

## Open items

- Current fee, dues and assessment amounts; initiation and equity split; resale return terms.
- Whether an upgrade waiting list or other downgrade path exists today (none in current public material).
- Sidewalk and cart routes: not verified for any street.
- Village names for Via Florenza and Tranquilla Drive.
- Builders and full model lineups.
- The golf counts are minimums: OpenStreetMap turf outlines miss some frontage (114 Via Verde is listed as golf course and measures 95 m from mapped turf).
- 111 Via Verde: recorded price $2,691,935, MLS sold price $2,820,000. Street Watch uses the recorded figure and says so.
- One sale filed as Mirasol has an undisclosed street and cannot be checked.
- No Mirasol condominium was active on the build date, so no condo shortcut is offered.
- The new golf building opening is the club's own undated announcement.
- Photos `mirasol-001` to `008` have no recorded provenance and are not used by the new page.

## Refreshing

1. `node scripts/build-mirasol-data.mjs` (add `--osm` to refresh the map snapshot).
2. `node scripts/mirasol-street-sales.mjs`, review rows, add a new entry at the top of `EDITIONS`.
3. Re-read the club documents, then move the date in `REVIEWED`.
4. `npm test`. If a new MLS spelling appears, add it to `mirasolScope.ts`.
