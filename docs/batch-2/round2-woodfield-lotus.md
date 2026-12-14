# Round 2 fact check: Woodfield Country Club and Lotus

All access dates: 2026-12-12. No repository file was edited, no form submitted, no owner-name field requested. No fee figures.
Page files are under `C:\Users\johno\dev\b2\src\lib\localGuides\`.

URL key:
- PARCELS = https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/Parcels_and_Property_Details_WebMercator/FeatureServer/0
- PLATS = https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/Plats/FeatureServer/0
- CITY = https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/PBC_Municipal_Boundaries/FeatureServer/0

---

## A. Woodfield jurisdiction and permits. VERDICT: AUDIT CORRECT. The page is wrong (critical).

Evidence:
- All 1,638 single-family and townhome parcels in Woodfield Boca Raton, Hunt Club and Carriage Homes fall inside the City of Boca Raton polygon in CITY (centroid point-in-polygon).
- All PCNs start `06` (the City code). PARCELS `MUNICIPALITY` reads BOCA RATON on all of them; the only blanks are a few non-dwelling or incomplete rows (common area, golf, one Coventry record).
- County Property Appraiser, clubhouse parcel: Municipality "Boca Raton". https://pbcpao.gov/Property/Details?parcelId=06424704260010020
- Title company page says the same: https://bayittitle.com/communities/woodfield-country-club
- CAUTION: do not use `MUNICIPALITY` alone as a jurisdiction test. It reads BOCA RATON on most Lotus parcels too, which are unincorporated (see F). Use the Property Appraiser "Municipality" line, the PCN prefix, or the CITY polygon.

Permit authority: City of Boca Raton.
- Permit history (free online lookups: historical site through 2/13/2023, eHub for 2016 onward): https://www.myboca.us/2269/Permit-History
- Official open/expired permit and code search (City charges for it): https://www.myboca.us/1570/Building-Permit-Code-Violation-Search-In . That page says to check the annexation date, because it decides whether the City or the county handles the search. I did not find Woodfield's annexation date, so older permits could sit with the county.
- Address-specific jurisdiction check: https://pbcpao.gov/ (search the address, read "Municipality").

Changes:

1. `woodfield.ts:1-2`, comment. Current: `// Woodfield Country Club ("Woodfield Boca Raton"), unincorporated Palm Beach` / `// County.`
   Proposed: `// Woodfield Country Club ("Woodfield Boca Raton"), inside the City of Boca Raton.`

2. `woodfield.ts:220`. Current: "Confirm permits for additions, kitchens, pools and enclosures with Palm Beach County."
   Proposed: "Woodfield is inside the City of Boca Raton. Check permits for additions, kitchens, pools and enclosures with the City’s building department, and ask whether older work was permitted before annexation."
   Add to that section's `links`: `{ label: 'City of Boca Raton permit history', href: 'https://www.myboca.us/2269/Permit-History' }`. Check that `outbound.ts` allows the domain.

3. `woodfield.ts:270`. Current: q "Is Woodfield in the City of Boca Raton?" a "No. It has a Boca Raton mailing address in unincorporated Palm Beach County."
   Proposed a: "Yes. The county property appraiser lists Woodfield parcels in the City of Boca Raton. Confirm any specific address on the appraiser’s property search."

4. `woodfield.ts:235`. Current: "Broken Sound, inside city limits, offers more home types..." This implies Woodfield is outside the city.
   Proposed: "Broken Sound offers more home types and a non-golf category that meets its requirement."

5. Also add the permit-history URL to `sources` (`woodfield.ts:272-280`).

`countryClubs.ts` and the Woodfield entry in `communities.ts` make no jurisdiction claim.

## B. Membership terminology. VERDICT: AUDIT CORRECT on substance; page is incomplete.

https://woodfield.org/membership says:
- Categories are "Full Equity" and "Standard Equity". Standard has complete tennis and social privileges with a limited number of golf uses in the year.
- "Full Equity (golf) membership is currently sold out."
- Buyers can bypass the golf waitlist and immediately obtain golf membership by buying a home whose seller has "Transferability". Membership Office 561-989-7272.
- Invitation is extended only to property owners in the Woodfield communities. Membership is mandatory at Woodfield Boca Raton. A one-year "Trial membership" is available to Hunt Club and Carriage Homes owners.
- The page does NOT use the phrase "qualifying buyers". Since membership is by invitation, keep "invitation" language and do not promise that any buyer gets the golf place.

Changes:

1. `woodfield.ts:122`. Current: "The club has run a waiting list for full golf. Ask where it stands for the date you plan to close."
   Proposed: title "Full golf is sold out"; text "In December 2026 the club’s membership page said Full Equity (golf) membership was sold out. Ask where the golf waitlist stands for the date you plan to close."

2. `woodfield.ts:152`. Current: "Some sellers hold a transferable golf membership that can let a buyer skip the golf waiting list. Ask whether this home has it."
   Proposed: "The club says a buyer can bypass the golf waitlist by purchasing a home whose seller has Transferability. Ask whether this seller has it, and confirm the terms with the Membership Office."

3. `woodfield.ts:267`. Current: "No. Standard Equity covers tennis, social and limited golf. Full Equity adds full golf, subject to availability."
   Proposed: "No. Standard Equity covers tennis, social and a limited number of golf uses. Full Equity adds full golf, and the club listed it as sold out in December 2026."

4. `woodfield.ts:155` "waiting list position" is fine. `:150` "The number is capped" is supported by the club's FY24-25 FAQ (broker-hosted).

## C. Equity refund statements. VERDICT: direction supported, wording unclear; no current official source.

Only refund statement on the page is `woodfield.ts:154`: "Only part of the equity contribution comes back, and a golf member can wait to resign. Read the current terms."
- The club's current membership page says nothing about refunds.
- Basis is the club's FY24-25 member FAQ, hosted by a broker: https://www.echofineproperties.com/wp-content/uploads/2017/06/Woodfield-Boca-Raton-FAQ-FY24-25.pdf . As recorded in `docs/batch-2/woodfield-research.md` section 5: partial return based on the Standard equity price at time of sale; a Full member's golf portion returns only with transferability and a buyer who takes golf, otherwise a reissue list while dues continue. The host refused my direct fetch (403), so I relied on that earlier record and a search summary, and did not retry.
- One broker blog says equity is refundable without that limit (conflict noted in the research doc).
- "can wait to resign" reads as if waiting were optional.

Proposed: "The club’s 2024-25 member FAQ described only a partial return of equity on a sale, and a Full member whose buyer does not take golf could wait on a list while dues continued. Ask the club for the current terms in writing."

`woodfield.ts:153` (contribution, initiation and prorated dues at closing) matches the same FAQ. No other refund claim found in `woodfield.ts` or `woodfieldVillages.ts`.

## D. 20-neighborhood directory. VERDICT: reconciles. One year range to update.

- HOA list, https://www.woodfieldhoa.com/map : the same 20 names as `woodfieldVillages.ts`, each with a management company. The HOA home page publishes no governing documents.
- County lot counts (PARCELS): single-family/townhome plus vacant lots total 1,290, matching every `homes` value in the file (built homes 1,285; one vacant lot each in Coventry, Hamptons, Landings, Princeton, Windsor Bay).

| Page name | County plat name | Book/page (PLATS) |
|---|---|---|
| The Hamptons | Woodfield Country Club (title co. calls it Phase 2) | 54/79 |
| Cambridge Park | Cambridge Park | 58/22 |
| Hamilton Place | Hamilton Place | 58/56 |
| Princeton Estates | Princeton Estates | 56/45 |
| Devon Place | Devon Place | 57/22 |
| Regents Square | Regents Square of Woodfield CC | 59/5 |
| Stratford Green | Stratford Green | 60/155 |
| Victoria Isles | Victoria Isles Repl | 65/40 |
| Windsor Bay | St James Park | 66/69 |
| Carlton Place | Carlton Ests at Woodfield Country Club | 72/34 |
| Clubside | Clubside at WCC | 72/36 |
| Avalon Pointe | Avalon Pointe at WCC | 72/140 |
| Bay Creek | Bay Creek at WCC | 72/193 |
| Mayfair | Mayfair at WCC | 73/149 |
| Somerset | Somerset at WCC | 73/152 |
| Kensington | Kensington at WCC, and Pl 2 | 73/154, 77/114 |
| Coventry | Coventry at WCC, and Pl 2 | 74/24, 77/62 |
| Briarcliff | first plat spelled "Briarcliff at Woddfield" in the layer, and Pl 2 | 75/80, 79/59 |
| Enclave | Enclave at WCC | 76/63 |
| The Landings | Landings at WCC | 77/64 |

(Hamilton Place book 100 page 169 is a different plat in another township; ignore it.)

Change: `woodfieldVillages.ts:72`, Devon Place. Current: `built: '1988 to 2018'`. PARCELS shows a 2026 year built (PCN 06424704020000050). Proposed: `'1988 to 2026'`, after a glance at that record.

## E. Woodfield vs Hunt Club vs Carriage Homes. VERDICT: page is correct; one count is slightly stale.

- Separate plats: Woodfield Hunt Club (41/85), Hunt Club II (46/149), Carriage Homes Repl (58/173). All three inside the City.
- Membership matches the club page: required for Woodfield Boca Raton; one-year trial for the other two (`woodfield.ts:147, 175, 266, 269`). The listing-scope separation statements stand.
- `woodfield.ts:174`, current "About 320" for Hunt Club. PARCELS shows 129 + 197 = 326 single-family parcels. Proposed: "About 325". Carriage Homes 27 is correct.
- `woodfield.ts:190` leasing (6 to 12 months, once in 12, 2022 amendment OR 33401/264) and `:189` two-step approval are consistent with the title company page.

---

## F. Lotus: 804 homes. VERDICT: REPRODUCED. No change needed.

Method (PARCELS):
- `SUBDIV_NAME LIKE 'BRIDGES MIZNER PUD BRIDGES SOUTH%' AND PROPERTY_USE='SINGLE FAMILY'`.
- Result 804 rows, 804 unique PARIDs, no duplicate street address. All PCNs start `00` (unincorporated).
- Excluded: 36 common-area rows (15 of the layer's rows repeat a PARID, none among the homes).
- Years built 2018 to 2024.

| Recorded plat | Book/page | Homes |
|---|---|---|
| Bridges South Plat One | 126/46 | 184 |
| Plat Two | 126/174 | 28 |
| Plat Three | 129/35 | 116 |
| Plat Four | 129/162 | 0 (common tracts, clubhouse) |
| Plat Five | 129/90 | 119 |
| Plat Six | 129/196 | 205 |
| Plat Six Replat No. 1 | 131/154 | 5 |
| Plat Seven | 131/16 | 147 |
| Total | | 804 |

Replat handling: the 5 replat lots carry their own `SUBDIV_NAME` ("... SOUTH PL SIX") and are not also counted in Plat Six's 205. GRS also states 804: https://www.grsmgt.com/association/lotus-hoa/
Jurisdiction: unincorporated, confirmed. https://pbcpao.gov/Property/Details?parcelId=00424632080180000 says "Unincorporated"; all 804 homes are outside the CITY polygon. `lotus.ts:253` and `:284` are correct.

## G. Comparison table. VERDICT: Palm count correct; Edge clubhouse now open.

- Lotus Palm 525: reproduced. `SUBDIV_NAME LIKE 'BOCA RATON GOLF COURSE PUD%'`, single family: Plats One to Six = 89+24+84+99+62+167 = 525; built 2023 to 2025. No change.
- Lotus Edge clubhouse: open. GL Homes says the 39,000 total sq ft clubhouse is "now open" (https://www.glhomes.com/lotus-edge/); grand-opening release dated 2026-06-01 (https://www.prweb.com/releases/gl-homes-celebrates-grand-opening-of-new-39-000-square-foot-clubhouse-at-lotus-edge-in-boca-raton-302787668.html).
  `lotus.ts:115`, current: `'Its own, marketed at 39,000 sq ft'`. Proposed: `'Its own, opened 2026; 39,000 total sq ft per GL Homes'`.
- Lotus Edge "About 650 planned" (`:113`): builder page and release give no total. A GL-sponsored article reportedly says 649 (seen only in a search summary; the page returned 403): https://therealdeal.com/sponsored/lotus-edge/gl-homes-raises-the-bar-for-luxury-living-with-the-new-lotus-edge-clubhouse/ . County shows 332 homes + 19 vacant lots so far. Keep as is.
- GL Homes calls the current Edge offering a "final opportunity". `lotus.ts:116` "Check GL Homes for builder availability, or resale" remains right.

## H. Lotus association terms. VERDICT: page is accurate but too vague; lease minimum and pet rules are now sourced.

Sources:
- DECL: Declaration, recorded 2019-10-15, OR 30955/528 (156 pages, includes Rules and Regulations dated 10/14/19), served by the manager: https://www.grsmgt.com/wp-content/uploads/2022/06/9cb7c035-bc36-4e0d-8d18-655bcc14d9ab.pdf (linked from https://www.grsmgt.com/association/lotus-hoa/association-documents/ ). Scanned; I read selected pages only.
- First Amendment, 2019-12, OR 31109/576 (in the same PDF).
- 2026 Amendment, recorded 2026-04-02, OR 36420/1082, plus later board rules: https://www.grsmgt.com/wp-content/uploads/2026/10/LHA-Amended-Rules-Regs-01-17-2025.pdf
- GRS page: https://www.grsmgt.com/association/lotus-hoa/

| Item | Finding | Source |
|---|---|---|
| Capital contribution | Two quarters of the annual assessment, due when title transfers; family, trust, foreclosure and operation-of-law transfers exempt. Page is correct | 2026 Amendment (Art. VIII §10); GRS |
| Buyer and lease approval | Application and certificate of approval for each purchase and lease. Page is correct | GRS |
| Lease term | Minimum 7 months; no more than 1 lease in any 12 months; no early termination below 7 months except tenant default | Rules "Leasing of Homes" items 1-2, DECL page 146 of 156 (OR 30955/673) |
| Other lease rules | Entire home only; no subleasing; tenant names and lease to HOA within 5 days of signing and before move-in; no lease while owner is delinquent without written consent | DECL Art. X §5 |
| Pets | Common household pets; no breeding or commercial use; Pit Bull types, Rottweiler, Presa Canario and "Dangerous Dogs" barred; leash outside; Board may set a maximum number | DECL Art. X §6; Rules "Animals and Pets" (DECL page 144) |
| HOA landscaping | Mowing, landscape and tree trimming, weeding, fertilizing, exterior pest spraying, mulching. Board can change or discontinue. Replacing dead sod, trees, shrubs is the owner's cost. Storm-downed trees excluded. Fenced areas without operable gates lose service | DECL Art. IX §1.F and Art. X §17 |
| Owner maintenance | Roof, windows, driveway, fences, dead trees; home insurance | DECL Art. IX §2.C-E |

Limit: rules can be amended by the board. I found no lease or pet change in the text of the posted later rules file, but I did not search the Clerk's records for every later amendment.

Changes:

1. `lotus.ts:194`. Current: "Manned gate, common areas, clubhouse, social programming and lawn maintenance for each home. Ask what landscaping the budget covers."
   Proposed: "Manned gate, common areas, clubhouse, social programming and lawn care for each home: mowing, trimming, weeding, fertilizing, pest spraying and mulching. Replacing dead sod, trees and shrubs is the owner’s cost, as are the roof and driveway."

2. `lotus.ts:198`. Current: title "Leasing and pets", "Ask for the current minimum lease term, leases per year and pet restrictions before you plan around them."
   Proposed: "The recorded rules set a seven-month minimum lease, one lease in any 12 months, whole home only. Household pets are allowed; pit bull types, Rottweilers, Presa Canarios and dogs classed as dangerous are not. Confirm nothing has been amended."

3. `lotus.ts:195` is correct. Optional precision: "two quarters of the annual assessment".

4. `lotus.ts:282-285` FAQ: optional new entry. q "Can I rent out a Lotus home?" a "Yes, with association approval. The recorded rules require at least a seven-month lease and allow one lease in any 12 months."

5. `lotus.ts:286-291` sources: add the association documents page.

`communities.ts` (Lotus entry) says "Confirm ... leasing rules with the association", which is still valid. Its "26,000 sq ft" clubhouse figure is the open conflict already recorded in the research doc.

Update `docs/batch-2/lotus-research.md` section 4 ("Minimum term and leases per year not verified").

## I. Original GL Homes floor-plan brochures. VERDICT: none found for the collections; only Sumatra plan sheets.

Found (builder drawings, deliberately held for copyright, see `src/lib/listings.ts` around line 403):
- `C:\Users\johno\OneDrive - DO Homes Group\DO Homes Group Master\Website Folders\doyouneedahome.com\public\images\listings\8804-skyward-street\_source\HOLD-floor-plan-1-first-floor.png`
- `...\_source\HOLD-floor-plan-2-second-floor.png`
- `...\_source\HOLD-floor-plan-3-cabana-bath-option.png`

No Fiji brochure and no other Bali plan was found by file name (pdf, jpg, png, docx) across `DO Homes Group Master` (node_modules, .git, .next, .claude excluded). Files with generic names would be missed. Do not publish the HOLD files without GL Homes' written permission. `lotusModels.ts:1-5` attribution stays accurate.

---

## Files downloaded for reading (scratchpad only)
The GRS rules PDF and the Declaration PDF: `C:\Users\johno\AppData\Local\Temp\claude\s\283160533886\scratchpad\dl\rules.pdf` and `...\dl\docs.pdf`; page images in `...\scratchpad\lotusdoc\`. These are temporary and not in the repo.
