# Historic neighborhood playbook

> **Copy follows [editorial-standards.md](editorial-standards.md).** Where this document and that one differ on voice or wording, that one wins.

Mandatory for every DYNAH historic neighborhood page and hub. West Palm Beach is
the first ecosystem. The same rules apply to Lake Worth Beach, Delray Beach, Boca
Raton and any later city.

## Page order (district guide)

1. Compact hero: photo, H1, one introductory line, "View Homes for Sale" and a listing-alert link.
2. Active Homes for Sale. Nothing in between.
3. Rest of the introduction, showing and valuation links, quick facts, in-page links.
4. History, architecture, map and due diligence.
5. Recently sold, selling, related reading, schools links, FAQs, inquiry form, reviewers, sources.

`LocalGuideLanding` does this for any guide with `historicDistrict` set. Existing lead
capture, IDX, tracking and Follow Up Boss integrations are preserved. City pages and the
hub follow `docs/community-page-standard.md`.

## Required history, per neighborhood

Researched for that neighborhood, never a reused Flagler or Mizner biography:

- Original land ownership and earlier land use
- Recorded subdivision plats and development dates
- Original developers, and where the name came from
- Original architects and builders, and original residents
- Businesses, parks, landmarks and significant events
- Original housing types and architectural development
- Local designation date and National Register listing date
- Preservation efforts and later change

A topic with no reliable source is left out of the page. Public copy never says
"unconfirmed" or "could not verify". Say what a buyer should ask, or say nothing.

## Attribution

Keep these five apart, in copy and in data:

| Term | Needs |
| --- | --- |
| Designed by a named architect | A document naming that architect for that address |
| Built by an associated builder | A document naming the builder |
| Uses Mizner Industries material | A document or a marked piece |
| Influenced by a movement | Visible features, described as influence |
| Modern house in a historic style | Year built |

A house is never called Mizner-designed because it looks Mediterranean Revival.
A style is listed for a neighborhood only when a source documents it there.

## People

For each person record who they were, why they mattered, the documented connection,
the period, their contribution and the source. State the connection exactly:
permanent resident, seasonal resident, property owner, visitor or performer.
No celebrity rumors. Nothing about anyone's current private residence.

## Materials

Dade County pine is South Florida slash pine (*Pinus elliottii* var. *densa*),
never longleaf pine. "Heart pine" is a timber term for heartwood, not a species,
and neither name is a synonym for the other or for Southern yellow pine generally
(source: https://research.fs.usda.gov/feis/species-reviews/pinell).

No historic material is described as immune to termites, moisture or decay. Say
whether a feature is original, reclaimed or a reproduction, and only when known.

## Historic properties

Feature public landmarks and well documented buildings first. A featured property
is never presented as for sale unless the IDX feed shows it active.

## Photographs

- Archival images: public domain, openly licensed or expressly authorized only.
  Being publicly viewable is not permission. Keep date, caption, photographer and
  source with the file.
- Contemporary images: John's own photographs first, then accurately labeled
  Unsplash. An illustrative image says it is not the neighborhood.
- No AI-generated image is ever presented as historical photography.
- Then & Now pairs are published only when both images are cleared and show the
  same place.

## Sources

Read the National Register nomination first: it usually carries the architectural
inventory, development narrative, early residents, architects and builders. Then
City historic preservation records, county property records and recorded plats,
the Historical Society of Palm Beach County, Florida Memory, neighborhood
associations, newspapers and city directories.

Each claim in the research file records source title, URL, document page and
access date. Significant claims get a second source. Conflicts are written down.
Research lives in `docs/<city>/`, with a "Not verified - do not publish" section.

## Supporting articles

Check search intent and the existing blog before adding a page. No thin pages and
no second page for a question an existing page already answers.

## District boundary and listings

- Use the City's own district layer, not plats or MLS names. Refresh with
  `scripts/build-historic-wpb-districts.mjs`.
- Set `historicDistrict`; never give a district page an MLS name scope or a name-based
  "View All" link. `/api/historic-wpb-listings` matches by map position.
- Validate: compare the page's cards and sales with the district line, check the empty and
  failed states, and check for overlap between districts.
- Zero inventory names the district, offers alerts, links that district's sales when the
  feed has any, and offers the nearest other guides. It never substitutes inventory.
- GA4 events: `historic_listings_view`, `historic_empty_inventory_view`,
  `historic_feed_error_view`, `historic_listing_click`, `historic_view_all_click`,
  `historic_sold_view` (params `district`, counts, and `listing_id` on a click). Form leads are `generate_lead` with `page_name` and
  `inquiry_type`. No personal data in any event.

## Parcel, flood and noise figures

- Statewide cadastral layer, parcel center inside the line, use code 001. FEMA NFHL at the
  same points. Date every reading and describe the method on
  `/historic-research-methodology`; change that page when the method changes.
- Airport noise: `docs/historic-wpb/pbi-noise.md`. Say "modeled", "DNL contour" and
  "our tracing, approximate". Never a measurement at a house.
- Flood: Zone X is not "no risk". State the lender requirement as federally backed or
  regulated loans in A or V zones, and say lenders may require it elsewhere.

## Advertising and Fair Housing

- No "before Zillow" or "before the portals" promises.
- Premier Brokers International appears next to phone and email contact points.
- No school names, ratings or assignments; no competitor links; no claims about safety,
  quiet or who a neighborhood suits. Historical accounts of segregation and displacement
  stay, sourced and in the past tense.
- Houses in A or V zones, insurance and investment value: facts and questions, no promises.

## Photography

John's own district photos first. Public streets and public landmarks only; no house
numbers in captions. See `docs/historic-wpb/photo-list.md`.

## SEO and testing before a PR

Unique title and description, one H1, canonical, sitemap entry, breadcrumb and page
JSON-LD, share image, working internal and source links. Then `npm test`, type check,
lint, `npm run build`, `npm run audit:listings`, and a browser check at 360, 390, 768 and
1440 px. Report anything not run as not tested. Deployment is verified on the live pages.

## Lead events: what is sent and how to check it

Forms already send `contact_form_start`, `contact_form_submit`, `contact_form_success`,
`contact_form_error` and, only after the server accepts the lead, `generate_lead`
(`page_name` is the district, plus `cta_location`, `inquiry_type`). To verify: GA4 Admin,
DebugView, open a district page with `?_dbg=1` or the Tag Assistant, scroll the listings
and click a card. To report by district, register `district` and `page_name` as custom
dimensions in GA4. A form button click is not counted as a lead.

Lead routing into Follow Up Boss is tested only with a designated test contact and John's
go-ahead.
