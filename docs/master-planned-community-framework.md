# Master-planned community framework

> **Copy follows [editorial-standards.md](editorial-standards.md).** Where this document and that one differ on voice or wording, that one wins.

> **Listings come first.** Directly under the hero, before any editorial: see [community-page-standard.md](community-page-standard.md).

How the PGA National hub and its 42 neighborhood pages are built, written so the
next hub (Avenir, then Tradition) can reuse it without changing the architecture.

## Order of work

1. **Roster.** List every neighborhood from the master association, then tie each to
   recorded plats in the county parcel layer. Settle aliases before writing anything.
   Anything that cannot be tied to residential parcels is not a neighborhood page.
2. **Data.** Run the build script once for the whole roster. All counts, sizes,
   years, lot sizes, golf and water adjacency, roofs, bedrooms, sales and map shapes
   come from it.
3. **Research.** For each neighborhood: master association list, City association
   list, management list, recorded documents, the association's own site. Record
   what each source is and its date.
4. **MLS names.** Match live listings to parcel addresses and read the subdivision
   and community names agents actually type.
5. **Copy.** One `GuideCopy` entry and one `communities.ts` entry per neighborhood.
6. **Links.** Comparable neighborhoods, hub groups, blog links.
7. **QA.** Tests, lint, type check, build, then the browser pass.

## Hub template

`components/PgaNationalLanding.tsx`, in order: hero, jump links, all listings,
overview with sourced facts, map, directory by home type, filterable comparison,
golf, membership and cost layers, amenities, history, nearby communities, FAQs,
one inquiry form, authorship and source register.

## Neighborhood template

`components/PgaNeighborhoodLanding.tsx` renders any `GuideCopy`. Nothing about a
neighborhood is written in the component. A page supplies: heading, tagline, meta
title (70 characters or fewer) and description (120 to 160), association and
manager, hero key and crop, gate (long and short), two story paragraphs, golf note,
location bullets, ownership items (six or more), checklist, sources, four or five
hand-written FAQs, four to six related neighborhoods, price cut points, MLS names.

`form` (single-family, townhome, villa, cottage, condo) changes the nouns, the size
basis and whether lots and golf frontage are mentioned at all.

## Structured data

Neighborhood: `BreadcrumbList`, `FAQPage`, `Place` with `containedInPlace` set to the
hub. Hub: `BreadcrumbList`, `FAQPage`, `ItemList` of guides, `Place`. No ratings,
offers or reviews, because none are verified.

## County research method

`scripts/build-pga-national-data.py`:

- Parcels from county GIS, assigned to a neighborhood by recorded plat, split by
  street where one plat holds two neighborhoods.
- Property Appraiser parcel pages for year built, area under air (total area for
  condominiums), bedrooms, roof cover and sales.
- "Touches golf or water" means the lot shares a boundary with a golf-course parcel
  or a county waterbody. Not a view claim. Not measured for condominiums.
- Sales are warranty deeds in a fixed 24-month window. They are not MLS closings.
  Fewer than eight sales is labelled a small sample.

Cache the parcel and appraiser pulls to files and pass them back with
`--parcels-cache` and `--pao-cache`.

## Mapping method

Plat parcels dissolved into one outline each; golf, water and road centerlines from
county GIS; OpenStreetMap tiles with attribution. Labels are links and are
de-cluttered at run time. Every outline also opens a popup with its link, because a
phone cannot fit forty labels. The same links are plain HTML under the map.

## Transaction analysis

Median, range and price per square foot only from the window; nothing averaged
across home types; no renovated-versus-original split without a record that
supports it. Price filter cut points are set per neighborhood from its own sales.

## Listing integration

`/api/pga-listings` harvests the MLS feed and keeps listings whose street address is
a parcel in the neighborhood. The MLS names are used only for the "open in the full
search" link. The feed throttles: after about 15 harvests it refuses requests for
roughly ten minutes, so never reload in a loop while testing.

Limitation: an address typed differently from the county record can be missed, and
the full search link depends on agents' spelling.

## Comparable logic

Pick by home type first, then price bracket, then ownership form, size, lot, golf or
water, maintenance and gate. Tests enforce four to six links per page, at least two
inbound links for every page, and no condominium paired with an estate neighborhood.

## Ownership components

An ownership table per page: associations, maintenance, roof, insurance, pool,
parking, pets, rentals, approval, assessments. Condominiums carry the
three-habitable-story inspection and reserve study wording. No dues, fee or
assessment figures; a "Request Current Ownership Costs" action instead. Where a
document does not settle a point, the line says what to ask for.

## Lead capture

One inquiry form per page; every button scrolls to it and sets the request type.
The community or neighborhood name travels with the lead. Test locally with the CRM
key removed from the environment.

## SEO rules

One H1, unique title and description, self-canonical, Open Graph, visible
breadcrumbs matching the schema, `communities.ts` entry (which drives routing and
the sitemap), research date and sources on the page, established URLs never changed.

## QA checklist

- `npm test` (the PGA suite is the model: roster, metas, FAQs, related links, copy
  rules, address matching, comparison sorting)
- `npx tsc --noEmit`, ESLint on changed files, `npm run build`
- Browser sweep of every page for status, H1, title, canonical, schema, images and
  internal links
- Phone width: no sideways scroll, map readable, comparison usable
- Listings: spot-check addresses against the neighborhood, filters, empty state
- Schools: `npm run audit:schools -- <base-url>` reports one section per page
- Form: one local submission with a test identity
- After merge: sitemap, live spot check. Indexing is checked in Search Console, not
  assumed.

## Schools

Every hub and neighborhood page renders `<SchoolsEducation>` once, before the FAQs: two
links (GreatSchools, the district locator) and a disclaimer, with no school names,
ratings or assignments. See `docs/schools-education.md`. Add the new slug to
`src/lib/schools.ts` if it has no parent city and no `-pga-national` / `-avenir` suffix.

## Starting the next hub

The data script, address matcher, map and comparison component are written against
one dataset file. For a second hub, copy the dataset, address index and copy module
under the new community's name and pass them to the same templates. Generalise the
shared code when the second hub is built, not before.
