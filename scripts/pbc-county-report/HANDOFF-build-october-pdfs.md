# Handoff: build the three October 2026 county report PDFs

**This is a rendering job, not a writing job.** The October data, narratives, registry
copy and landing-page imports are finished and committed on `content/october-county-reports`.
Nothing in the JSON files needs editing. Build, check the previews, regenerate the covers,
commit.

## Why this is being handed off

`build.py` renders through WeasyPrint, which needs the GTK native libraries. The Windows
machine the rest of this repo is worked on does not have them. On Linux it is a pip install.

## Branch

```bash
git checkout content/october-county-reports
cd scripts/pbc-county-report
```

## Setup

```bash
pip install -r requirements.txt
apt-get install -y poppler-utils          # pdftoppm / pdffonts, for previews and the font check
```

## Build — all three, explicitly

`build.py`'s defaults point at an old month, so always pass both flags:

```bash
python3 build.py --data data/pbc-market-2026-10.json      --narrative data/narrative-2026-10.json
python3 build.py --data data/martin-market-2026-10.json   --narrative data/martin-narrative-2026-10.json
python3 build.py --data data/st-lucie-market-2026-10.json --narrative data/st-lucie-narrative-2026-10.json
```

Each run must end in **`VERIFY: PASS`**. If a data check fails, stop and report it rather
than editing the JSON. All 42 printed year-over-year percentages were re-derived from the raw
values and match the source graphics, and the kit's own `validate()` passes on all three files,
so a failure means something else is wrong.

Output lands in `private/reports/`:

- `palm-beach-county-market-report-october-2026.pdf`
- `martin-county-market-report-october-2026.pdf`
- `st-lucie-county-market-report-october-2026.pdf`

## Check the previews before publishing

Look at **every** PNG in `previews/`, all six pages per report. Worth a specific look:

1. **St. Lucie, page 2 "Months of supply" tile.** Single-family is exactly flat (5.4 vs 5.4),
   so the change prints as `→ 0.0%`. Confirm it renders cleanly.
2. **St. Lucie, page 4.** The single-family median card body is the longest card text this
   month. Check it does not crowd the card below.
3. **Martin, page 4.** The condo days-to-contract card was rewritten and is longer than
   September's. Same check.

## Covers, then commit

From the repo root:

```bash
node scripts/generate-report-covers.mjs   # already points at the October PDFs
git add private/reports/*october-2026.pdf public/images/reports/*-county-cover*.webp
git commit -m "Add the October 2026 county report PDFs and covers"
git push origin content/october-county-reports
```

**Leave the September PDFs in place.** `src/app/r/[slug]/route.ts` serves them from links
already sent in emails; deleting them would break those links.

## Until this is done, do not merge the branch

The registry already names the October PDFs. Merging before they exist would make every
county-report download fail.
