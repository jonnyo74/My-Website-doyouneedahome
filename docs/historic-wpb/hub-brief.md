# Historic West Palm Beach hub: master brief

John's brief, 2026-12-12, condensed. It works together with
`docs/historic-community-development-playbook.md` (the historical research expansion).
Neither replaces the other.

## Hub

- URL `/communities/historic-west-palm-beach`.
  H1 "Historic West Palm Beach Homes for Sale & Neighborhood Guide".
- Benchmarks: the Abacoa, PGA National and Avenir hubs. Use a distinct editorial
  look that suits historic architecture, inside DYNAH branding.
- It's a lead-generation hub, not a history article.
- Section order:
  1. Hero
  2. H1 and intro
  3. Compact neighborhood navigation
  4. **Active listings**
  5. Historic district map
  6. Neighborhood cards
  7. Comparison table
  8. Timeline
  9. Mizner and the architects
  10. Style guide
  11. Materials
  12. Notable residents
  13. Homes and landmarks of distinction
  14. Then & Now (when cleared images exist)
  15. Buying considerations
  16. Designation guidance
  17. Insurance, flood and inspection
  18. Renovation and permits
  19. Lifestyle and location
  20. Recently Sold
  21. Seller guidance
  22. FAQs
  23. Links
- Anchor navigation throughout.

## Neighborhood ecosystem (phase 2)

- Priority 1: El Cid, Flamingo Park, Grandview Heights, Old Northwood, Prospect Park / Southland Park.
- Priority 2: Mango Promenade, Sunshine Park, Belair, Northwood Hills, Central Park.
- Priority 3: Northboro Park, Northwood Harbor, West Northwood, Vedado-Hillcrest, Historic Northwest.

Rules for the ecosystem:

- Reconcile this list against the City's full official district inventory, and
  settle official names and whether combined names should split.
- Treat SoSo as a broader South End guide, not a district.
- No thin or placeholder pages. Link only to finished pages. Future guides show as
  cards without links.
- Build pages in batches of five, not all at once.
- El Cid is being rebuilt in the community refurbishment project. Don't touch it.
  Reuse its new layout for the historic framework once it is committed. Don't
  build a competing layout.

## Map

- Source: City Historic District feature service
  `https://wpbgisportal.wpb.org/server/rest/services/Planning/HistoricDistrict/FeatureServer/0`.
- Use the existing repository map components.
- Visitors can pick a district, open a finished guide or search, and see
  downtown and the Intracoastal.
- Keep these apart: local districts, National Register districts, individual
  designations, association boundaries, recorded subdivisions, and land outside
  any district.
- Link a designation lookup for buyers.
- Document sources, accuracy limits and how to update the map.

## Listings

Scopes:

- Verify MLS names, alternate names, plats and geographic options for every
  neighborhood.
- The hub aggregates only verified neighborhood inventory, never citywide listings.
- Each neighborhood page gets its own verified active and sold scopes.

Search options and limits:

- Search options where the data supports them: cottages and bungalows,
  single-family, waterfront, pool, guest cottage, price ranges, inside district
  boundaries.
- Don't add style or year filters unless the MLS data reliably supports them.
- Property age is not designation.
- Zero listings is a valid result. Offer saved search and alerts where supported.

Integrations and testing:

- Preserve Ylopo, registration, saved search, lead capture, attribution, Follow Up
  Boss, and listing detail pages.
- Test every widget against known properties.
- View All and price searches keep the filter.

## Research, education, images

- Follow the playbook in full for:
  - timeline
  - architects and Mizner Industries
  - styles
  - notable residents and Sunset Lounge visitors (resident vs visitor vs performer)
  - archival sourcing
- Buyer education covers:
  - materials
  - electrical, plumbing and cast-iron drains
  - foundations, termites, moisture and roofs
  - hurricane protection
  - homeowners and flood insurance
  - guest cottages and ADUs
  - permits, additions and Certificates of Appropriateness
  - contributing vs noncontributing
  - local vs national designation
  - officially supported incentives
- Make no blanket claims and treat no ownership preference as superior.
- Photography:
  - John's own photos first, then labeled Unsplash.
  - No county aerial heroes and no AI images.
  - Archival images only with cleared rights.
  - Record photographer, source, date and licence for every image.
- Comparison table: verified data only. No static prices, rankings, demographic
  steering or desirability claims.
- Homes of distinction never imply a property is for sale unless IDX shows it.
- Then & Now can launch later. It doesn't hold up the hub.

## Links and SEO

Links:

- Link to:
  - the WPB city page
  - El Cid
  - WPB blogs
  - flood and insurance resources
  - Sun & Shade
  - valuation
  - waterfront resources
  - directories
  - future neighborhood pages
- Add one CondoWPB cross-link and don't edit CondoWPB.
- No links to pages that don't exist yet.

SEO:

- Unique title and description, H1/H2 order, canonical, Open Graph, structured
  data, breadcrumbs, sitemap, alt text, FAQs, citations, reviewed date.
- Keyword targets are proposals. Check Search Console before relying on them.

## Supporting content

The blog topics in the brief are a roadmap, not launch requirements. Prioritize
by buyer utility, existing gaps and verified demand, and avoid cannibalization.

## QA

- Use the 100-point rubric. Target 95.
- Material inaccuracies, unsupported attributions, misleading boundaries or wrong
  IDX filters block completion.
- Report only tests that actually ran.

## Tracking and branches

- Track this as a separate expansion in `COMMUNITY-AUDIT-TRACKER.md`, outside the
  27-page backlog.
- Commit documentation separately from the hub build.
- Split the work: docs and research, hub, geographic data, IDX, El Cid
  integration, framework, then neighborhood batches.
