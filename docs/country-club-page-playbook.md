# Country club community pages: playbook

> **Copy follows [editorial-standards.md](editorial-standards.md).** Where this document and that one differ on voice or wording, that one wins.

> **Listings come first.** Directly under the hero, before any editorial: see [community-page-standard.md](community-page-standard.md).

Admirals Cove (`/communities/admirals-cove`, rebuilt 2026-11-24) is the template for
every club community on the site. This file says how it is put together, how to
build the next one, and how to keep them current.

## The fee policy (applies to every club page)

1. **No dollar figure for initiation, dues, capital contributions, minimums or
   association fees in page copy.** Explain the structure; send the reader to the
   fee-request form. `src/lib/admiralsCove.test.ts` fails the build if a `$` figure
   appears in the copy.
2. If a figure is ever published, it comes from a record in `src/lib/clubFees.ts`
   with a community, category, amounts, effective and expiry dates, source,
   verification date and status. `publishableFees()` returns a record only when it
   is `verified` and today falls inside its dates, so an expired or unverified
   schedule drops off the page without anyone editing it.
3. Never promise membership or availability. Never say every home carries the same
   obligation. The club decides; the buyer gets it in writing.
4. Current fee sheets are gathered when a buyer asks. Keep them out of the repo's
   published copy.

## How the page is built

| Layer | File | Changes when |
|---|---|---|
| Facts, copy, sources | `src/lib/admiralsCove.ts` | A source changes |
| County counts, flood summary | `src/lib/admiralsCoveData.generated.json` | The build script is re-run |
| Static map | `public/images/admirals-cove/admirals-cove-map.svg` | The build script is re-run |
| Build script | `scripts/build-admirals-cove-data.mjs` | Never, unless the county changes a layer |
| Listing scopes and search links | `src/lib/admiralsCoveScope.ts` | The MLS files homes under a new name |
| Page | `src/components/AdmiralsCoveLanding.tsx` | Layout changes |
| Reusable blocks | `src/components/clubCommunity/*` | Shared by every club page |
| Fee registry | `src/lib/clubFees.ts` | A verified schedule is added |
| Inquiry types (CRM labels) | `src/lib/clubInquiry.ts` | A new kind of request is added |

Reusable blocks in `src/components/clubCommunity/`:

- `ClubQuickFacts` — sourced quick-facts table.
- `ClubMembershipCta` — the membership fee block and its two CTAs. Takes
  `community` and `slug`. Shows registry figures only if `publishableFees()`
  returns any.
- `ClubInquiry` + `InquiryLink` — one form per page. Any `InquiryLink` scrolls to it
  with the topic preselected. Works without script (it is an in-page link).
- `SourceRegister` — sources, last-reviewed dates and "what we could not verify".
- `ReviewedBy` — the agent block, read from `src/lib/agents.ts`.
- `ui.ts` — shared class strings.

The listings block reuses `AbacoaListings` (loading / results / verified-empty /
feed-unavailable states) through a three-line wrapper, as the Colony page does.

## Lead capture

Every CTA posts through the existing `ContactForm` → `/api/contact-requests` →
Follow Up Boss path. Nothing new talks to the CRM. The form sends an
`inquiryType` **key**; the server maps it to labels from `clubInquiry.ts`, so
free text from a browser never becomes a tag.

A membership request from Admirals Cove arrives in Follow Up Boss with:

- Tags: `Website Inquiry`, `Community Inquiry`, `Membership Fee Request`,
  `Admirals Cove — Membership Information`, plus the phone-consent tag.
- Note: inquiry type, the community page, the message, the page URL, UTM
  parameters, referrer and the consent record.

`Membership Fee Request` is the same on every club page, so one automation can
key on it. The community-named tag is for filtering.

**Testing without creating a production lead:** run `next dev` with no
`FUB_API_KEY`. The route logs the lead and returns `{ ok: true }` without calling
Follow Up Boss. Do not test against production with a real address; if a
production test is ever needed, John should send it and delete the contact after.

## Building the next club page

1. Copy `scripts/build-admirals-cove-data.mjs`. Change the plat filter, the map
   window and the landmark tests. Run it and look at the map.
2. Copy `src/lib/admiralsCoveScope.ts`. Get every location from the Ylopo
   autocomplete, page the listings API, sweep the ZIP for strays, and test each
   filter before linking it. Unreliable filters become "ask us" cards, not links.
3. Copy `src/lib/admiralsCove.ts`. Replace every fact with one read from the
   club, the association or a public record on a stated date. Conflicts are shown
   as conflicts. Unverifiable items go in `NOT_VERIFIED`.
4. Copy `AdmiralsCoveLanding.tsx`, drop the sections that do not apply (no marina,
   no boating section) and keep the order.
5. Add the slug to the dedicated-template branches in
   `src/app/communities/[slug]/page.tsx` and set `metaTitle`, `metaDescription`
   and `dateModified` on the community entry.
6. Copy the test file. Keep the "no dollar figures in copy" test.
7. Render `<SchoolsEducation>` once, before the FAQs, and add the landing to `BESPOKE` in
   `scripts/schools-section.test.mjs`. No school names, ratings or assignments anywhere
   else on the page; see `docs/schools-education.md`.

Candidates, in rough order of fit: Jonathan's Landing (golf + marina), Frenchman's
Creek (built 2026-12-04: lib/frenchmansCreek, `node scripts/build-frenchmans-creek-data.mjs`), Mirasol (already a guide; move its fee table into
`clubFees.ts`), The Bear's Club, The Loxahatchee Club, Trump National Jupiter,
BallenIsles, Ibis, Old Palm (no page yet). Eastpointe (built 2026-12-04: lib/eastpointe, `node scripts/build-eastpointe-data.mjs`; its scope asks for every plat in two feed cities, see the header of lib/eastpointeScope.ts).

## Maintenance

| What | How often | How |
|---|---|---|
| Parcel counts, map | Annually | `node scripts/build-admirals-cove-data.mjs`, then `npm test` |
| Recently sold | Never: a live MLS widget (`soldOnly: true`, newest first) | Nothing to do |
| Listing scopes | With each data refresh, or if the widget looks thin | Re-run the autocomplete and ZIP sweep in the scope file's header; update the fixture |
| Membership categories, amenities, dock rules | When the club or association announces a change; otherwise each November, when the club year turns | Re-read the linked pages; update `admiralsCove.ts`; change `REVIEWED.facts` |
| Membership fee schedule | When a buyer asks | Get the current sheet from the club. Do not edit the page |
| Town projects | When one is approved, built or withdrawn | Town of Jupiter "Current Major Projects" |
| Bridge data | Annually | NOAA Coast Pilot 4, chapter 12 |
| Community facts (history, counts) | Annually | Re-read the club and association pages |
| Broken links | With the site's routine link audit | `npm run audit:links` covers internal links; external sources are listed in `SOURCES` |
| Technical SEO | During scheduled site audits | Title, description, canonical, JSON-LD, sitemap |

Rules:

- `REVIEWED.facts` changes only when the sources were actually re-read.
  `REVIEWED.records` is the date the build script last ran; it cannot be typed.
- Do not update a fact without a source. Do not resolve a conflict between two
  official sources by choosing one; show both.

## Sales: a live widget, not a table

Recorded-sales tables were dropped on 2026-11-27 (John: the page was too much, and
a table goes stale). Club pages show a live MLS widget of recent closed sales
instead: the Ylopo results widget with `soldOnly: true` in its `data-search`,
and a link to the search site with `s[soldOnly]=true&s[orderBy]=soldDate,desc`.
Both were tested against the live feed; see `soldSearch()` in
`src/lib/admiralsCoveScope.ts`. Do not add sale counts or medians to page copy.

## The comparison page

`/palm-beach-county-country-clubs` compares the club communities that have a page.
Facts, sources and the membership grouping are in `src/lib/countryClubs.ts`; the
page is `components/CountryClubHub.tsx`.

- When a club page is re-reviewed, update that club's record here too, and move
  `REVIEWED` only when sources were actually re-read.
- A club goes in `required` or `optional` only when a source says so. Otherwise it
  stays in `ask`.
- Adding a club: give it a community page first, then add one record.
- Leads arrive tagged `Community: Palm Beach County Country Clubs` and
  `Club Comparison Request` (or the topic chosen). The ticked clubs are the first
  line of the message.

## Multi-village pages: Jonathan's Landing

`/communities/jonathans-landing` (rebuilt 2026-12-04) covers 27 villages on one
page; there are no village URLs.

| Layer | File |
|---|---|
| Villages (type, setting, docks, pool, checks) | `src/lib/jonathansLandingVillages.ts` |
| Copy, sources, open questions (`NOT_VERIFIED`) | `src/lib/jonathansLanding.ts` |
| County counts, sales, map and campus sketch | `scripts/build-jonathans-landing-data.mjs` |
| MLS subdivision aliases and search links | `src/lib/jonathansLandingScope.ts` |
| Village, home type, golf and boating form answers | `src/lib/clubInterests.ts` |
| Page and its client pieces | `src/components/JonathansLandingLanding.tsx`, `src/components/jonathansLanding/` |

- The fee policy above applies. `jonathansLanding.test.ts` fails on any `$` in copy.
- A dock is "described" only where the association says so; a mapped salt-water
  lot never means a dock or ocean access.
- The market table and village sales ranges are dated and come from the build
  script (a range needs 5 or more sales). Re-run it to refresh them.
- Bay Head and Jonathan's Island have no village search until the feed shows a
  name for them.
- Interest answers are sent as keys; the server turns known keys into CRM tags.

## Checks for source-backed guide pages (from the Boca sweep, 2026-12-12)

- **Jurisdiction:** do not rely on the parcel layer's `MUNICIPALITY` field alone; it
  reads "Boca Raton" for unincorporated Lotus. Use the Property Appraiser's
  "Municipality" line, the parcel-number prefix or the city boundary.
- **Listings:** check the returned homes, not the search address. Query each MLS
  alias alone and match every home to a parcel or the community outline. MLS
  community labels and coordinates are sometimes wrong.
- **Vacant lots:** the feed leaves land out unless `propertyTypes: ['land']` is
  asked for. A page that mentions homesites needs that search.
- **Village counts:** a club's "village" figure may count associations. Name what
  each number counts.
- **Bridges:** use NOAA Coast Pilot or chart clearances, state the datum, and list
  every bridge between the dock and the ocean, inlet bridges included.
- **Layout:** set `factsBelowListings` so quick facts and jump links follow the listings.
