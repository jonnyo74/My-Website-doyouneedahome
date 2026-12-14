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
| `downtown-west-palm` | Condos from $400K were hidden by the $600K widget default | $400K floor (2026-12-14) |
| `sea-oats` | Homes only under the $600K widget default | Own guide page with no price floor (`lib/localGuides/seaOats.ts`) |
| `prado` | "The Prado" returns nothing; homes are filed as "Prado" and "Pennock Preserve (Aka Prado)" in Jupiter | Own guide page (`lib/localGuides/prado.ts`) |

`harbour-islands` was renamed `harbour-isles` on 2026-12-12 and now shows listings. The other names
below are assessed in `community-identity-verification.md`. Eight unverified pages were retired the same day.

## Shows the alert request

| Page | What was found |
| --- | --- |
| `boynton-beach-gardens` | Renamed 2026-12-14: now `boynton-gardens`, a LocalGuide scoped to the Boynton Gardens plat (see docs/boynton-gardens-research.md) |

`antigua` and `trump-national-jupiter` have their own pages and already show a
verified empty state.

## Open

- The unconfirmed names above need John to say which place each page means.
