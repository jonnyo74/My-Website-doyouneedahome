# Alton: original photography slots

**Status (2026-12-11): eight furnished model-home photographs are live in the `model` gallery. No community-scale photographs (streetscape, Club, Town Center, aerial) exist yet, so the hero stays photo-free.** Earlier searches of the repo, history and the Palm Beach Gardens library found no Alton imagery.

## How to add photos

1. Save optimized copies (JPEG or WebP, long edge 2000 px or less, EXIF stripped) in `public/images/alton/`.
2. Add an entry to `PHOTOS` in `src/lib/alton.ts` with `src`, descriptive `alt`, accurate `caption`, true `width` and `height`, and a `slot`.
3. Record each file in `public/images/alton/SOURCES.md` the way `public/images/palm-beach-gardens/SOURCES.md` does: original filename, EXIF date and GPS, what the frame shows, and that John Oliver took it.

The page picks them up by slot. Nothing else needs editing.

| Slot | Where it appears | Wanted |
|---|---|---|
| `model` | "Inside an Alton home" gallery, homes section | Furnished model-home photos (live) |
| `hero` | Full-width hero, loaded with priority | Brightest wide shot: entrance monument, Alton Road streetscape or aerial. Daylight, blue sky, no dark overlay |
| `overview` | Overview, beside "What sets Alton apart" | Streetscape |
| `streets` | Overview, second row | Residential street, landscaping, architectural detail |
| `aerial` | Overview, second row | Aerial, if available |
| `homes` | Single-family column | Single-family home exterior |
| `townhomes` | Townhome column | Townhome row |
| `club` | The Club at Alton | Clubhouse |
| `pool` | The Club at Alton | Resort-style pool |
| `town-center` | Alton Town Center | Shops and restaurants, ideally showing the link to the homes |
| `parks` | Alton Town Center | Park, path or bike lane on Alton Road |

Hero and other photographs use `next/image` (lazy below the fold, `priority` for the hero), render the credit "Photo: John Oliver" and keep the layout stable through explicit dimensions.
Add `/images/alton/<hero>.jpg` to `generateMetadata` in `src/app/communities/[slug]/page.tsx` as the Open Graph image once a hero exists (it currently uses the site default).
