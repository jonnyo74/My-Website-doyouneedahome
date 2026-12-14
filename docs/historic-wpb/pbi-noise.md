# PBI aircraft noise and the historic districts

Checked 2026-12-12. Pages changed: Prospect Park / Southland Park, Vedado-Hillcrest, Central Park.

## Source

Palm Beach County Department of Airports, "PBI 2024 DNL Noise Contours", slide 12 of the noise presentation to the Citizens Committee on Airport Noise, April 23, 2026 (HMMH and Kaplan Kirsch):
https://assets.simpleviewinc.com/simpleview/image/upload/v1/clients/pbi/PBI_CCAN_Noise_04232026_a23ce143-315c-4c73-9746-db29ded2bb2b.pdf

The same deck (slide 13) states the FAA rule the pages quote: all land use is compatible below DNL 65 dB. No GIS version of the contours was found, so the map was traced.

## Method

1. Rendered slide 12 at 400 dpi.
2. Georeferenced it with an affine fit on six runway ends from the FAA's Runways open-data layer (services6.arcgis.com/ssFJjBXIUyZDrSYZ, Runways/FeatureServer/0). Residuals were 2 to 13 px (under about 40 m), and the fitted scale (308 px/km) matched the map's scale bar (310 px/km).
3. Checked the fit against road junctions from OpenStreetMap. Southern Boulevard at Flagler Drive, and Belvedere Road at Australian Avenue, both land on the roads as the map draws them.
4. Drew the City district polygons over the map and traced the DNL 60 and 65 lines east of I-95.
5. Counted single-family parcels (county DOR use code 001) by centroid inside each line.

## Result

| District | Single-family parcels | Inside DNL 60 | Inside DNL 65 |
|---|---|---|---|
| Prospect Park / Southland Park | 324 | 197 (southern blocks) | 0 |
| Vedado-Hillcrest | 137 | 102 | 0 |
| Central Park | 91 | 1 (northern edge) | 0 |
| El Cid, Flamingo Park, Sunshine Park, Grandview Heights, Mango Promenade, Belair | all | 0 | 0 |

The northern districts lie far outside both lines. The 65 dB line ends just east of Parker Avenue, in the block of sound-insulated homes north of Southern Boulevard; none of that block is in a historic district. The traced lines carry about ±40 m of error, which is why the pages say "about 200" and "about 100".

## Limits

- DNL is a yearly average. People outside the 60 line still hear aircraft, and the FAA changed PBI departure procedures in January 2026.
- The pages link to the airport's noise office for flight tracks; they do not describe flight paths in more detail.
- The traced lines are drawn on the three district maps (src/lib/historicWpb/pbiNoise.ts), captioned as approximate. Regenerate that file if the contours are redone.
- Redo this check when the airport publishes new contours.

## Recount and geometry record (2026-12-12, quality pass)

Stored geometry: `src/lib/historicWpb/pbiNoise.ts` (WGS 84 longitude/latitude). Model: the
county's 2024 DNL contours as published April 23, 2026; the deck does not state the model
version. Airport name: President Donald J. Trump International Airport (DJT) since
July 9, 2026; source titles keep "PBI".

Recount against the stored lines:

| District | SF parcels | Centre inside DNL 60 | Any vertex inside | Centre within 40 m of the line | Inside DNL 65 |
|---|---|---|---|---|---|
| Prospect / Southland Park | 324 | 197 | 206 | 47 | 0 |
| Vedado-Hillcrest | 137 | 102 | 115 | 33 | 0 |
| Central Park | 91 | 1 | 6 | 7 | 0 |

323 and 324 are both correct: 324 single-family parcels, one with no year built.

## For a future PBI Aircraft Noise Analyzer (not built)

Keep contours as data (year, level, source, publication date, method, accuracy), separate
from page copy. An analyzer would geocode an address, test it against each contour, report
the distance to the nearest line, refuse to answer "inside or outside" within the tracing
error, and never present the result as a measurement. Ask the county for the model's GIS
files before building it.
