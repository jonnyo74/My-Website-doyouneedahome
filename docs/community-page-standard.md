# Community page standard: listings first

**Rule.** Every community and neighborhood page must prioritize the primary active
Homes for Sale IDX widget immediately following the introductory content.
Community-specific editorial sections may vary, but extensive content must not
bury the primary listing widget. Recently Sold Homes widgets may appear farther
down the page.

Set 2026-12-12. It applies to every new build, every improvement pass on an
existing page (including the remaining neighborhood upgrades) and every
master-planned hub.

## Order

1. Hero, with H1, short introduction, quick facts or buttons, and jump links.
2. **Active listings**, `<section id="listings" className="scroll-mt-24 …">`.
3. Everything else, in whatever order suits the community.

On custom landing pages nothing but the hero section may come before the
listings. Quick facts belong in the hero or after the listings. A slim in-page
nav bar (not a `<section>`) may sit between them.

The hero keeps a visible link to `#listings` ("View … Homes for Sale"), and
"Homes for sale" leads the jump links.

## What stays flexible

Photography, galleries, video, maps, floor plans, builder, golf, membership,
boating and comparison sections, secondary listing widgets (homesites,
townhomes) and their order below the listings.

## Recently sold

Secondary. Near seller content or a market section is right. Never above the
active listings.

## Checklist for a new or updated community page

- [ ] Listings section directly follows the hero, with `id="listings"`.
- [ ] Hero links to `#listings`; jump links start with it.
- [ ] At 375 px wide the listings heading is reached within about three screens.
- [ ] The feed is scoped to this community, and shows its own empty state when
      nothing is for sale. No static or invented listings.
- [ ] `npm test` passes (`scripts/listing-placement.test.mjs`).
- [ ] `npm run audit:listings -- <url>` passes against a running build.

A new landing component named `*Landing.tsx` is checked automatically.

## Documented exceptions

| Page | What differs | Why |
|---|---|---|
| City pages (`type: 'City'`) | "Ask Us" form still sits above the listings | City landing pages were outside the 2026-12-12 change; review separately |
| `dakota` | Listings section is a search link, no live widget | Dakota Drive is a street, with no MLS name to scope a feed to |
| `orchid-isles-avenir` | Listings section says none are in the MLS yet and takes an inquiry | No homes listed there yet; give it a scope in `lib/avenirScope.ts` when they appear |
| `river-road` | No listings section; noindexed notice asking for an address | Not a single identifiable neighborhood (2026-12-12); redirect awaits approval |
