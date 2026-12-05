# PGA National imagery — provenance

## Safe to use — currently wired

| File | Depicts | Why it's clean |
|---|---|---|
| `pga-national-001.jpg` | The Bear Trap bronze bear and its marker stone, water and fairway behind | No people. The only signage is PGA National's own Bear Trap plaque |
| `pga-national-006.jpg` | Two-storey condo building, tile roof, screened balconies, palms | No people, no branding |
| `pga-national-sign-wide.jpg` | Stone "PGA NATIONAL" sign wall with crossed-club medallions, palms behind, road in front | No people. The only branding is the community's own sign |
| `pga-national-sign-closeup.jpg` | The same style of sign wall, tighter framing | Same |

The `photos` array for `pga-national` in `src/lib/communities.ts` is, in order: Bear Trap
(hero), sign wide, condo building, sign close-up. The hero is the gallery's first image
and is not repeated, so three gallery images still render as the short row, not the
bento grid.

### The two sign photos (added 2026-09-26)

John dropped these into `public/public/PGA National/` as `PGA_National_Wide.jpg` and
`PGA_National_Closeup.jpg` and cleared them for the PGA National and Palm Beach Gardens
pages. They are committed byte-for-byte, with no re-encode.

**These are John's own photos, retouched.** Street lights and power poles in front of the
sign made a clean shot impossible, so he generated these versions from his photo with the
clutter removed. That explains the smooth, processed look and the missing camera
metadata. If they ever get questioned, this is the answer: the source photo is his.

Retouching is fine for a community sign. Do **not** take it as a precedent for listing
photos. Removing permanent features such as poles, lines or neighboring structures from a
photo of a property for sale misrepresents the property.

- **Too small for the hero.** They are **768×576** with no camera metadata. That's fine
  for a gallery tile or an in-article image. Stretched across the 72vh full-width hero,
  they would look soft. The Bear Trap stays the hero, and a full-resolution re-export
  could replace it later.
- **Placed in articles:** `pga-national-sign-wide.jpg` in *Best Neighborhoods in Palm Beach
  Gardens* (the PGA National section) and `pga-national-sign-closeup.jpg` in *Best Things
  to Do in Palm Beach Gardens* (the PGA National golf paragraph).

### Authorship (added 2026-10-03)

John confirmed on 2026-10-03 that `pga-national-001.jpg` (the Bear Trap bear) and
`pga-national-006.jpg` (the condo building) are his own photos. No capture date is
recorded, so they are credited "Photo by John Oliver" without a year. Both are
reused, re-cropped, in `../palm-beach-gardens/` for the living-in article.

## Saved for PGA National, not yet on a page (2026-12-04)

| File | Depicts | Notes |
|---|---|---|
| `pga-national-resort-pool.jpg` | The resort pool deck at PGA National from a balcony: palms, cabanas, umbrellas, lawn games, the lake behind | Identified by John 2026-12-04. Byte-for-byte copy of `../palm-beach-gardens/pbg-001.jpg` (2048x1536, EXIF 2022-06-02, iPhone 12 Pro, no GPS). A few small figures are on the deck; check them before using it large. |

## Removed 2026-08-16 — Honda Classic spectator photos

Eleven files were deleted from the repo on John's instruction. Six lived here as
`pga-national-002` · `003` · `004` · `005` · `007` · `008`; five more were near-duplicates
of the same frames sitting in `public/public/Palm Beach Gardens/PGA National/` as
`IMG_1775` · `1777` · `1778` · `1780` · `1783`.

None were ever committed, so they are not recoverable from git history — the originals live
in John's own archive.

They are recorded here so nobody re-imports them from that archive later. Every one carried
both problems at once:

**Identifiable professional athletes.** Tiger Woods (`002`, `003`, `008`), Rory McIlroy
(`005`, `007`), Rickie Fowler (`004` — his caddie's bib reads FOWLER). These are not
incidental figures in a crowd; they are the subject of the frame and instantly
recognisable.

**Heavy third-party branding.** The Honda Classic, HondaJet, PGA Tour, TaylorMade, Cobra,
Titleist and Tire Kingdom marks appear across the set on tee signage, caddie bibs, staff
credentials and bags.

The concern is not that the photos were taken — John was a paying spectator and taking
them was fine. It is the **use**: a community gallery on a site that sells real estate is
commercial use, and the hero doubles as the page's OG image. Florida has a statutory right
of publicity covering unauthorised commercial use of a person's likeness. Putting Tiger
Woods on a "homes for sale at PGA National" page is squarely the kind of use that statute
contemplates, and it is not something to decide from a photo folder.

**This is a flag, not a legal opinion.** If these images are ever wanted, the question
belongs with the brokerage's counsel first — not with whoever is wiring up a gallery.

## Still sitting in the other folder

`public/public/Palm Beach Gardens/PGA National/IMG_1908.JPG` is a **SunFest 2018
promotional poster** — third-party copyrighted marketing artwork with a full artist
lineup, not a photograph, and nothing to do with PGA National. Left in place because it
was outside what was asked for, but it has no use on the site and should probably go.

This also matches the screening rules the rest of the site already follows — see
`../palm-city/SOURCES.md` and `../stuart/SOURCES.md`, both of which require images be free
of identifiable people and third-party branding.

## ⚠️ Do not borrow the PGA photos from `../port-st-lucie/`

John shot PGA Golf Club and PGA Village on 2026-08-19 and those ten frames live in
`../port-st-lucie/` as `local-pga-*`. They are **Port St. Lucie**, 50 miles north, and have
nothing to do with PGA National in Palm Beach Gardens. Given that this folder is short of
photography and those files are clean and available, this is the mistake waiting to happen.
The tells: the monument sign reads `1916 PERFECT DRIVE`, the clock tower reads `PGA VILLAGE`.

## Still needed

Two clean photos is thin for a community this significant. Everything that would fill it
out has to be shot:

- The Bear Trap holes (15–17) without tournament infrastructure in frame
- The resort and clubhouse exterior
- Streetscapes in the residential villages — Eagleton, Cypress Island, Preston Courts
- The Champion course from a public vantage on a non-tournament day

A non-tournament visit solves this entirely: the same subjects, no athletes, no sponsor
signage, no question to ask anyone.

## Second ten neighborhood pages (added 2026-12-05)

Golf Villas, Glenwood, Barclay Club, Club Cottages, Lexington Green, Eagleton Lakes,
Villa D'Este, Bristol Club, Prestwick Chase and Windermere reuse the same three stock
golf photos plus John's Bear Trap photo (Eagleton Lakes and Windermere, captioned as
the Champion course marker, not as either neighborhood). No new photography. To replace
a hero, add it to `HEROES` in `src/lib/pgaNational.ts` and point the page's `hero` at it.

## Hub and neighborhood pages (added 2026-12-05)

The PGA National hub (`/communities/pga-national`) and the ten neighborhood pages
(`/communities/*-pga-national`) take their heroes from the `HEROES` registry in
`src/lib/pgaNational.ts`. To change a hero, change the entry there or the `hero` key on
the neighborhood in `GUIDE_COPY`; nothing else needs touching.

| Where | File | What it is |
|---|---|---|
| Hub hero | `pga-national-001.jpg` | John's Bear Trap photo. Authentic PGA National |
| Hub link preview | `pga-national-bear-trap-og.jpg` | 1200x630 crop of `pga-national-001.jpg`, made 2026-12-05 |
| Hub photo row | `pga-national-sign-wide.jpg`, `pga-national-006.jpg`, `pga-national-sign-closeup.jpg` | John's photos, as above |
| Neighborhood heroes | `../ballen-isles/golf-fairway-sunset-stock.jpg`, `../frenchmans-creek/golf-flag-pond-stock.jpg`, `../loxahatchee-club/golf-course-oaks-stock.jpg` | Unsplash stock already licensed and recorded in those folders' SOURCES files. **None shows PGA National**, and each hero prints "Illustrative stock photo … Not PGA National" with the photographer |

**Only three stock golf photos are shared across the ten neighborhood pages**, cropped
differently on each (`heroPosition`). No new stock was downloaded on 2026-12-05. Ten
different heroes need either seven more licensed generic golf photos or, better, John's
own photo of each neighborhood entrance. A test in `src/lib/pgaNational.test.ts` fails
if a stock hero's caption stops saying it is illustrative and not PGA National.

No neighborhood page uses a photo presented as that neighborhood. The
`pga-national-resort-pool.jpg` frame is still unused.
