import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The market-report PDFs live in private/reports/ (outside public/) so raw
  // URLs can't bypass the lead form — make sure they're traced into the
  // serverless bundle for the download route.
  outputFileTracingIncludes: {
    '/api/reports/[reportType]': ['./private/reports/**/*'],
    '/r/[slug]': ['./private/reports/**/*'],
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  async redirects() {
    return [

      // ── YLOPO TOOLS PAGE ──────────────────────────────────────────────
      // Ylopo hosts the branded-site tools page on its own subdomain
      // (tools.doyouneedahome.com, DNS set up via Ylopo case #00446128),
      // not this Next.js app — forward /tools there instead of 404ing.
      { source: '/tools', destination: 'https://tools.doyouneedahome.com', permanent: false },

      // ── RETIRED LEAD MAGNETS ──────────────────────────────────────────
      // The July-data market reports were replaced in September 2026 by the
      // August county reports built in scripts/pbc-county-report/. The combined
      // Treasure Coast report goes to Martin County, where most of its towns are.
      { source: '/palm-beach-county-single-family-home-market-report', destination: '/palm-beach-county-market-report', permanent: true },
      { source: '/palm-beach-county-condo-townhome-market-report', destination: '/palm-beach-county-market-report', permanent: true },
      { source: '/treasure-coast-real-estate-market-report', destination: '/martin-county-market-report', permanent: true },

      // ── UNVERIFIED ROYAL PALM BEACH COMMUNITY PAGES ───────────────────
      // These four never matched a recorded Royal Palm Beach subdivision and were
      // removed in October 2026. Old links go to the real hub.
      { source: '/communities/pomelo-park', destination: '/communities/royal-palm-beach', permanent: true },
      { source: '/communities/seneca-lakes', destination: '/communities/royal-palm-beach', permanent: true },
      { source: '/communities/oakbrook', destination: '/communities/royal-palm-beach', permanent: true },
      { source: '/communities/lake-clarence', destination: '/communities/royal-palm-beach', permanent: true },

      // ── BLOG CONSOLIDATION ────────────────────────────────────────────
      // Port Salerno carries 10 articles. The hidden-gems article was rewritten
      // into the history cornerstone at a new slug; this preserves that URL.
      { source: '/blog/hidden-gems-in-port-salerno-florida', destination: '/blog/history-of-port-salerno-florida', permanent: true },
      { source: '/blog/port-salerno-vs-nearby-cities', destination: '/blog/port-salerno-vs-stuart', permanent: true },
      { source: '/blog/who-should-move-to-port-salerno-florida', destination: '/blog/rocky-point-stuart-florida', permanent: true },
      { source: '/blog/best-places-to-eat-drink-hang-out-in-port-salerno-florida', destination: '/blog/manatee-pocket-guide', permanent: true },
      { source: '/blog/cost-of-living-in-port-salerno-florida', destination: '/blog/waterfront-homes-port-salerno-buyers-guide', permanent: true },
      { source: '/blog/what-its-really-like-living-in-port-salerno-florida', destination: '/blog/port-salerno-vs-stuart', permanent: true },
      { source: '/blog/local-guide-to-port-salerno-florida', destination: '/blog/manatee-pocket-guide', permanent: true },
      { source: '/blog/best-neighborhoods-in-port-salerno-florida', destination: '/blog/rocky-point-stuart-florida', permanent: true },
      { source: '/blog/best-things-to-do-in-port-salerno-florida', destination: '/blog/manatee-pocket-guide', permanent: true },
      { source: '/blog/pros-and-cons-of-living-in-port-salerno-florida', destination: '/blog/port-salerno-vs-stuart', permanent: true },

      // ── RETIRED COMMUNITY ─────────────────────────────────────────────
      // Wellington Country Club is not a real club. Its page claimed "eight golf
      // courses" and contradicted the Wellington golf section, which names the
      // clubs that do exist. Record removed; the URL was live and indexed.
      { source: '/communities/wellington-country-club', destination: '/communities/wellington', permanent: true },
      // Powder Pointe (Tequesta) could not be found as a real place and John
      // doesn't know of one. Its page was a one-line stub. Removed 2026-09-21.
      { source: '/communities/powder-pointe', destination: '/communities/tequesta', permanent: true },
      // Lake Worth Estates, Poinciana Park and Lake Worth Gardens (Lake Worth Beach) could not be found
      // as real places: neither is on the City's neighborhood map and John doesn't
      // know of any of them. Their pages were generic stubs. Removed 2026-09-23.
      { source: '/communities/lake-worth-estates', destination: '/communities/lake-worth-beach', permanent: true },
      { source: '/communities/poinciana-park', destination: '/communities/lake-worth-beach', permanent: true },
      { source: '/communities/lake-worth-gardens', destination: '/communities/lake-worth-beach', permanent: true },

      // ── TEAM ──────────────────────────────────────────────────────────
      // /team is canonical; /team-page is the old Squarespace duplicate
      { source: '/team-page', destination: '/team', permanent: true },
      // Old Squarespace agent sub-pages — no /team/[slug] route in new build
      { source: '/team/john-oliver', destination: '/team', permanent: true },
      { source: '/team/christine-dekant', destination: '/team', permanent: true },

      // ── CONTACT ───────────────────────────────────────────────────────
      { source: '/contact-us', destination: '/contact', permanent: true },

      // ── SELL ──────────────────────────────────────────────────────────
      { source: '/why-list-with-us', destination: '/sell', permanent: true },

      // ── /communities/[city]-real-estate → /communities/[slug] ─────────
      { source: '/communities/north-palm-beach-real-estate', destination: '/communities/north-palm-beach', permanent: true },
      { source: '/communities/jupiter-real-estate', destination: '/communities/jupiter', permanent: true },
      { source: '/communities/lake-worth-real-estate', destination: '/communities/lake-worth-beach', permanent: true },
      { source: '/communities/palm-beach-gardens-real-estate', destination: '/communities/palm-beach-gardens', permanent: true },
      { source: '/communities/port-saint-lucie-real-estate', destination: '/communities/port-st-lucie', permanent: true },
      { source: '/communities/west-palm-beach-real-estate', destination: '/communities/west-palm-beach', permanent: true },
      { source: '/communities/boca-raton-real-estate', destination: '/communities/boca-raton', permanent: true },
      { source: '/communities/delray-beach-real-estate', destination: '/communities/delray-beach', permanent: true },
      { source: '/communities/wellington-real-estate', destination: '/communities/wellington', permanent: true },
      { source: '/communities/singer-island-real-estate', destination: '/communities/singer-island', permanent: true },
      { source: '/communities/tequesta-real-estate', destination: '/communities/tequesta', permanent: true },
      { source: '/communities/juno-beach-real-estate', destination: '/communities/juno-beach', permanent: true },

      // ── /new-communities listing ───────────────────────────────────────
      { source: '/new-communities', destination: '/communities', permanent: true },

      // ── /new-communities/[slug]-real-estate → /communities/[slug] ─────
      { source: '/new-communities/avenir-real-estate', destination: '/communities/avenir', permanent: true },
      { source: '/new-communities/avenier-real-estate', destination: '/communities/avenir', permanent: true }, // typo Google indexed
      { source: '/new-communities/pga-national-real-estate', destination: '/communities/pga-national', permanent: true },
      { source: '/new-communities/canterbury-place-real-estate', destination: '/communities/canterbury-place', permanent: true },
      { source: '/new-communities/abacoa-real-estate', destination: '/communities/abacoa', permanent: true },
      { source: '/new-communities/ballenisles-real-estate', destination: '/communities/ballen-isles', permanent: true },
      { source: '/new-communities/ibis-golf-and-country-club-real-estate', destination: '/communities/ibis', permanent: true },
      { source: '/new-communities/trump-national-golf-club-real-estate', destination: '/communities/trump-national-jupiter', permanent: true },
      { source: '/new-communities/jonathans-landing-real-estate', destination: '/communities/jonathans-landing', permanent: true },
      { source: '/new-communities/jupiter-country-club-real-estate', destination: '/communities/jupiter-country-club', permanent: true },
      { source: '/new-communities/the-loxahatchee-club-real-estate', destination: '/communities/loxahatchee-club', permanent: true },
      { source: '/new-communities/sonoma-isles-real-estate', destination: '/communities/sonoma-isles', permanent: true },
      // "Sonoma Bay" was a duplicate of Sonoma Isles under the wrong name — the real
      // Sonoma Bay is a townhome community in Riviera Beach, not Jupiter.
      { source: '/communities/sonoma-bay', destination: '/communities/sonoma-isles', permanent: true },
      { source: '/new-communities/alton-real-estate', destination: '/communities/alton', permanent: true },
      // No-match communities (Mirabella, Jupiter Farms, Old Port Cove,
      // Jupiter Yacht Club) will be built as neighborhood sections inside city pages.
      { source: '/new-communities/mirabella-real-estate', destination: '/communities/palm-beach-gardens', permanent: true },
      { source: '/new-communities/jupiter-farms-real-estate', destination: '/communities/jupiter', permanent: true },
      { source: '/new-communities/old-port-cove-real-estate', destination: '/communities/north-palm-beach', permanent: true },
      { source: '/new-communities/artistry-real-estate', destination: '/communities/artistry', permanent: true },
      { source: '/new-communities/jupiter-yacht-club-real-estate', destination: '/communities/jupiter', permanent: true },
      // Solana Bay and Seaglass pages are being built — index until they ship
      { source: '/new-communities/solana-bay-real-estate', destination: '/communities', permanent: true },
      { source: '/new-communities/seaglass-real-estate', destination: '/communities', permanent: true },
      // The rest of the old Ylopo community URLs (Valencia, Martinique, Evergrene, ...)
      // are handled by src/app/new-communities/[slug]/page.tsx, which redirects to the
      // community page when one exists and to /communities when it doesn't. A blind
      // pattern redirect here sent unbuilt slugs to /communities/<slug> and a 404.
      // Old city URLs with "-fl" in them, e.g. /communities/jupiter-fl-real-estate
      { source: '/communities/:slug-fl-real-estate', destination: '/communities/:slug', permanent: true },

      // ── Old-site URLs still 404ing in Search Console (Nov 2026) ───────
      // Abacoa lived under /communities/ on the old site as well as /new-communities/
      { source: '/communities/abacoa-real-estate', destination: '/communities/abacoa', permanent: true },
      // Old slug had a leading "the-", so the /new-communities/[slug] fallback missed it
      { source: '/new-communities/the-bears-club-real-estate', destination: '/communities/bears-club', permanent: true },
      // Old Ylopo condo search pages (only bare /condos was covered, further down).
      // ":path+" not ":path*" so bare /condos still reaches its /buy rule.
      { source: '/condos/:path+', destination: '/communities/west-palm-beach', permanent: true },

      // ── Squarespace leftovers ──────────────────────────────────────────
      { source: '/home', destination: '/', permanent: true },
      { source: '/seller', destination: '/sell', permanent: true },
      { source: '/presentations', destination: '/', permanent: true },
      { source: '/formats', destination: '/', permanent: true },
      { source: '/implementation', destination: '/', permanent: true },
      { source: '/form/info', destination: '/contact', permanent: true },
      // Old Ylopo search pages — /buy is the search entry point now
      { source: '/search/:path*', destination: '/buy', permanent: true },
      { source: '/heatmap', destination: '/buy', permanent: true },
      { source: '/condos', destination: '/buy', permanent: true },
      // Former agent profile pages
      { source: '/team/:agent', destination: '/team', permanent: true },
      { source: '/blog/find-your-dream-home-in-palm-beach-county-why-you-should-choose-doyouneedahome-com', destination: '/', permanent: true },
      { source: '/blog/category/:category*', destination: '/blog', permanent: true },
      // 2023 monthly market recaps were not carried over — the county report replaces them
      { source: '/blog/a-closer-look-at-palm-beach-countys-:rest(.*)', destination: '/palm-beach-county-market-report', permanent: true },
      { source: '/blog/exploring-the-dynamic-palm-beach-county-real-estate-market-:rest(.*)', destination: '/palm-beach-county-market-report', permanent: true },
      { source: '/blog/palm-beach-county-condo-townhome-market-:rest(.*)', destination: '/palm-beach-county-market-report', permanent: true },
      // Truncated slugs Google picked up from broken links
      { source: '/blog/a-', destination: '/blog', permanent: true },
      { source: '/blog/exploring-', destination: '/blog', permanent: true },

      // ── BLOG — old Squarespace date-based paths ────────────────────────
      // Two posts with matching relocation content in the new build:
      { source: '/blog/2024/11/5/why-juno-beach-florida-might-be-your-new-home', destination: '/blog/who-should-move-to-juno-beach-florida', permanent: true },
      { source: '/blog/2025/2/28/living-in-the-village-of-north-palm-beach-florida', destination: '/blog/what-its-really-like-living-in-north-palm-beach-florida', permanent: true },
      // Remaining old posts (tips/events/PR) — no equivalent content; send to /blog
      { source: '/blog/2025/2/28/exciting-march-events-in-northern-palm-beach-county', destination: '/blog', permanent: true },
      { source: '/blog/2026/4/15/understanding-cash-to-close-in-real-estate', destination: '/blog', permanent: true },
      { source: '/blog/2026/1/20/simple-but-effective-habits-for-a-cleaner-and-tidier-home-all-year', destination: '/blog', permanent: true },
      { source: '/blog/2026/2/23/5-ways-your-neighbors-can-affect-your-homes-value', destination: '/blog', permanent: true },
      { source: '/blog/2026/2/10/from-date-nights-to-mortgage-payments-tips-for-couples-buying-their-first-home-together', destination: '/blog', permanent: true },
      { source: '/blog/2024/2/16/score-clients-with-these-top-rated-realtor-review-websites', destination: '/blog', permanent: true },
      { source: '/blog/2026/1/7/why-you-should-list-your-home-at-the-beginning-of-the-year', destination: '/blog', permanent: true },
      { source: '/blog/2025/2/23/celebrating-johns-achievement-elevating-real-estate-excellence', destination: '/blog', permanent: true },
      { source: '/blog/2024/11/5/meet-the-do-homes-group', destination: '/team', permanent: true },
      // Every other dated Squarespace post (/blog/2024/5/24/...) — none have a rewrite here
      { source: '/blog/:year(\\d+)/:month(\\d+)/:day(\\d+)/:slug', destination: '/blog', permanent: true },

      // ── /communities/[city]-real-estate — remaining cities ────────────
      // Same old-Squarespace pattern as the block above, for the cities that
      // hadn't been covered yet. Exact slug-to-slug; each goes to its own city
      // page, never to a hub. (port-st-lucie and lake-worth-beach are already
      // handled above under their old slugs: port-saint-lucie, lake-worth.)
      { source: '/communities/boynton-beach-real-estate', destination: '/communities/boynton-beach', permanent: true },
      { source: '/communities/royal-palm-beach-real-estate', destination: '/communities/royal-palm-beach', permanent: true },
      { source: '/communities/palm-beach-real-estate', destination: '/communities/palm-beach', permanent: true },
      { source: '/communities/loxahatchee-real-estate', destination: '/communities/loxahatchee', permanent: true },
      { source: '/communities/stuart-real-estate', destination: '/communities/stuart', permanent: true },
      { source: '/communities/westlake-real-estate', destination: '/communities/westlake', permanent: true },
      { source: '/communities/hobe-sound-real-estate', destination: '/communities/hobe-sound', permanent: true },
      { source: '/communities/palm-city-real-estate', destination: '/communities/palm-city', permanent: true },
      { source: '/communities/port-salerno-real-estate', destination: '/communities/port-salerno', permanent: true },

      // Renamed 2026-12-12: the recorded subdivision is Harbour Isles.
      { source: '/communities/harbour-islands', destination: '/communities/harbour-isles', permanent: true },
      // Renamed 2026-12-14 (John): the recorded community is Boynton Gardens.
      { source: '/communities/boynton-beach-gardens', destination: '/communities/boynton-gardens', permanent: true },

      // Retired 2026-12-12: no such community could be verified
      // (docs/community-identity-verification.md). Only the two with a relevant
      // city page redirect; the other six return 404.
      { source: '/communities/wellington-estates', destination: '/communities/wellington', permanent: true },
      { source: '/communities/delray-beach-harbor', destination: '/communities/delray-beach', permanent: true },

      // Retired 2026-12-14 (John): Palm Beach Lakes was a generic placeholder
      // page, not a verified community. Its old address goes to the city page.
      { source: '/communities/palm-beach-lakes', destination: '/communities/west-palm-beach', permanent: true },

    ]
  },
};

export default nextConfig;
