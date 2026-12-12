# Neighborhood listing feeds

Audit of the shared neighborhood template (`/communities/[slug]`), 2026-12-12,
against the Ylopo autocomplete and listings endpoints.

`NeighborhoodListings` asks Ylopo the widget's own search. When the answer is
zero rows it shows a listing-alert request (CRM inquiry type `listing-alerts`)
instead of an empty box. If the request fails, the widget is left as it is.

## Fixed: now shows listings

| Page | Cause | Fix |
| --- | --- | --- |
| `jupiter-island` | Searched in Jupiter; filed under Hobe Sound and Jupiter Island | `YLOPO_NEIGHBORHOOD_SEARCHES` in `lib/ylopoAliases.ts` |
| `downtown-west-palm` | Ylopo calls it "Downtown" | `ylopoLocation` |
| `palm-beach-lakes` | Homes only under the $600K widget default | $400K floor (John, 2026-12-12) |
| `sea-oats` | Homes only under the $600K widget default | Own guide page with no price floor (`lib/localGuides/seaOats.ts`) |
| `prado` | "The Prado" returns nothing; homes are filed as "Prado" and "Pennock Preserve (Aka Prado)" in Jupiter | Own guide page (`lib/localGuides/prado.ts`) |

## Shows the alert request

| Page | What was found |
| --- | --- |
| `boynton-beach-gardens` | No such name. Ylopo has "Boynton Gardens" (no actives); not confirmed to be the same place |
| `harbour-islands` | No such name. Ylopo has "Harbour Isles", whose homes are in North Palm Beach; not confirmed to be the same place |
| `delray-beach-harbor` | No such name. "Delray Harbor Club" is a condo complex, not confirmed related |
| `river-road` | No single place by this name; page is a noindexed address-inquiry notice, not a feed |
| `east-palm-bay`, `wellington-estates`, `lake-club`, `ocean-side`, `shelborne`, `hammock-park`, `water-crest` | Ylopo autocomplete has no matching place in Palm Beach County under the names tried |

`antigua` and `trump-national-jupiter` have their own pages and already show a
verified empty state.

## Open

- The unconfirmed names above need John to say which place each page means.
