<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Editorial standard: read before writing any public copy

`docs/editorial-standards.md` governs every word a visitor can read: community, city, comparison, lifestyle, history, club, condo, waterfront, acreage, buyer, seller, FAQ, landing and home pages, blog articles and generated content. Read it before creating or revising any of them, and run its pre-publication checklist before shipping.

The short version: write for someone considering living there, in the warm team voice of John Oliver and Christine Dekant. Keep the research but put technical detail in supporting sections. Never publish dues, fee, assessment or membership dollar amounts, placeholders, internal notes or "could not verify" wording. Never invent facts or experiences. A draft with open questions stays on its branch; the questions go in `docs/`, not on the page.

Track editorial passes in `docs/editorial-rollout.md`.

# Community pages: listings first

Every community and neighborhood page must prioritize the primary active Homes for Sale IDX widget immediately following the introductory content. Community-specific editorial sections may vary, but extensive content must not bury the primary listing widget. Recently Sold Homes widgets may appear farther down the page.

Read `docs/community-page-standard.md` before building or editing any community page, hub or neighborhood guide. Never add a section between the hero and the listings.

<!-- BEGIN:community-audit-tracker -->
# Community page tracker

`COMMUNITY-AUDIT-TRACKER.md` is the inventory of every `/communities/*` page. Any PR that adds, rebuilds or upgrades a community page updates that page's row, the summary counts and the change log in the same PR (see "Keeping this file current" in the tracker).
<!-- END:community-audit-tracker -->

# Community content standards

- Verify a community exists as a distinct residential community before building or rebuilding its page. A retired, invalid community is not rebuilt, renamed or redirected to an unrelated page.
- Photography: original photos first. Licensed, accurately labeled Unsplash is an acceptable temporary fallback. Heroes favor lifestyle images; overhead county aerials are for maps and geographic analysis.
- Listing scopes (active and sold) are specific to the community. A citywide search is never presented as community inventory.
- Historical and architectural claims need reliable sources. Historic neighborhoods get their own researched history, styles and residents; follow `docs/historic-community-development-playbook.md`.
- Dade County pine is South Florida slash pine (*Pinus elliottii* var. *densa*), never longleaf pine, and is never called termite-proof or rot-proof.
- Keep each page's individuality and preserve existing galleries, maps, videos and tools. Prefer evergreen copy.
- Factual accuracy and working lead capture come before deadlines.
