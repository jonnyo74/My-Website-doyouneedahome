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

## TODO list (every visible `[TODO` marker in the page copy)

1. **Year built** (living section). Verify on the Palm Beach County Property Appraiser.
2. **Municipality** (living section). Confirm on the PAO record (code 52 is the City of Palm Beach Gardens).
3. **2026-27 budget adopted?** and which fee year is current (HOA fee section, first FAQ). Fee year labels
   are 2025-26 ($654.45/quarter) and 2026-27 budget ($664.45/quarter).
4. **Approval timeline** in business days (buying section, FAQ).
5. **Application fee and documents** the purchase application asks for (buying section).
6. **Welcome meeting timing** relative to closing (buying section).
7. **Sales summary** for the sold widget note: count, price range, median days on market, from the MLS.
8. **Drive times**: The Gardens Mall, I-95, PGA Boulevard, the beaches (location section). Measure or pull;
   none were filled in.
9. **Management company** name, phone and hours, if wanted (last FAQ).
10. **Photos**: hero plus three gallery slots (lakes and footbridge; courtyard or balcony; courts or playground).
11. **School assignments**: not on the page. The standard links-only schools block renders; by site rule no
    school names or assignments are added.

## Claims to double-check as a resident

- "There is no community pool" is stated as fact (FAQ and the living section). It rests on the 2025
  reserve study component list, which has no pool.
- "Affordable" is in the intro because the brief asked for it. There is no price comparison on the page.
- The HOA management office address (11511 Garden Lakes Circle) is published.

## Layout note

The brief listed Listings as section 8. The site's permanent rule (`docs/community-page-standard.md`,
2026-12-12) puts the active listings directly under the hero on every community page, guarded by
`scripts/listing-placement.test.mjs`, so the template keeps them there.
