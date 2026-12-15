# Garden Lakes (Palm Beach Gardens 33418), build notes and review TODOs

Built 2026-12-15 on `feat/garden-lakes`. Page: `/communities/garden-lakes`, rendered by the shared
`LocalGuideLanding` template from `lib/localGuides/gardenLakes.ts`, written in John's first-person
voice (he owns and lives in Garden Lakes). Draft for review: **do not merge until every TODO below is
resolved**, because John's standing rule is no "unconfirmed" copy on live pages.

## Source of every fact on the page

All community facts are from the Garden Lakes Homeowners Association, Inc. documents John holds
(declaration, rules, 2025 reserve study component list, 2025-26 budget, proposed 2026-27 budget).
Listings and sales come from the MLS feed.

## MLS scope (probed 2026-12-15)

Community "Garden Lakes" and subdivision "Garden Lakes", both pinned to Palm Beach Gardens:
4 active and 31 sold rows together, every one ZIP 33418 on a numbered Lane street. Both names are
kept (the subdivision name alone missed rows). No boundary line is applied.

## Left off the public page on purpose (they power the gated HOA breakdown)

Reserve funding percentage, special-assessment recommendations, reserve balances, delinquency or
collections figures, board names, conflict-of-interest forms, audit letters, anything from the owner
tracker. The page only says the fee includes "reserves" as a line item.

## Lead capture

New inquiry type `hoa-breakdown` ("Get My Plain-English HOA Breakdown") in `lib/clubInquiry.ts`.
It goes through the existing form to `/api/contact-requests` and Follow Up Boss with the tag
"HOA Breakdown Request" and the classification "Garden Lakes — HOA Breakdown". It is offered by
name only (`BY_NAME_ONLY` in `ClubInquiry.tsx`), so no other page's topic menu changes. Never tested
against live FUB; send one test submission after merge, then delete the test contact.

## Placeholders

`GuidePhoto.placeholder` (new, in `localGuides/types.ts`) renders a dashed, labeled block instead of
an image, and drops the photo from the page's structured data and social card. The hero and three
gallery slots use it. Replace each with a real photo (and remove `placeholder: true`) when supplied.

## Left off the live page until sourced (2026-12-15 clean-up)

The first merge carried visible `[TODO]` markers and photo placeholders; the clean-up removed all of
them (a guard test in `localGuides.test.ts` now fails if any guide ships one). Add these back only when
the figure or photo is in hand:

1. Year built (Property Appraiser) and municipality (PAO municipality code 52 is the City of Palm Beach Gardens).
2. Whether the 2026-27 budget ($664.45/quarter) was adopted. The page says "proposed" until then.
3. Approval timeline, application fee and documents, welcome-meeting timing.
4. A sales summary (count, range, median days on market) from the MLS.
5. A location section with measured drive times (Gardens Mall, I-95, PGA Boulevard, beaches). Removed entirely.
6. Management company name, phone and hours.
7. Gallery photos (lakes and footbridge; courtyard or balcony; courts or playground). Hero is the county 2026 aerial.
8. School assignments: never on the page by site rule; the links-only schools block renders.

## Claims to double-check as a resident

- "There is no community pool" is stated as fact (FAQ and the living section). It rests on the 2025
  reserve study component list, which has no pool.
- "Affordable" is in the intro because the brief asked for it. There is no price comparison on the page.
- The HOA management office address (11511 Garden Lakes Circle) is published.

## Layout note

The brief listed Listings as section 8. The site's permanent rule (`docs/community-page-standard.md`,
2026-12-12) puts the active listings directly under the hero on every community page, guarded by
`scripts/listing-placement.test.mjs`, so the template keeps them there.
