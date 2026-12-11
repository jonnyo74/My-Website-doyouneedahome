# Alton: original photography slots

**Status (2026-12-11): the hero (Club pool deck), the Club lap-pool photo and the furnished model-home galleries are live. John's folder of 84 frames was reviewed in full range; it contains no entrance, streetscape, Town Center, park or aerial shots. Those slots still need new photography.** Earlier searches of the repo, history and the Palm Beach Gardens library found no other Alton imagery.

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
The Open Graph image is `/images/alton/alton-og.jpg` (set in `generateMetadata` in `src/app/communities/[slug]/page.tsx`).
