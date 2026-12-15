# The Preserve at Bay Hill Estates: image sources

## preserve-at-bay-hill-estates-aerial.jpg

- **What:** a crop of Palm Beach County's 2026 aerial photography of The Preserve at Bay Hill Estates itself. The window (-80.21973,26.78969,-80.21369,26.79276, WGS84) sits inside the community's plat outline (`src/lib/estates/geometry/preserve-at-bay-hill-estates.ts`) entirely, clear of its wetland tract.
- **Source:** Palm Beach County image service `https://gis.pbcgov.org/image/rest/services/Aerialphotgraphy_2026_WebMercator/ImageServer/exportImage`, exported 2026-12-15 at 2000 x 1140 px (Web Mercator).
- **Processing:** `node scripts/build-guide-aerials.mjs preserve-at-bay-hill-estates`: alpha removed, saturation x1.15, brightness x1.08, JPEG quality 74. Nothing added or removed.
- **Credit line:** Aerial: Palm Beach County, 2026
- **Owned ground photography:** none. There is no `Website Folders\Doyouneedphotos\<community>` folder for this community, and an EXIF GPS scan of the Palm Beach Gardens, Ibis Photos, West Palm, Royal Palm Beach, Loxahatchee, Panther National, Prado and city-unclear folders (1,542 files, 118 with GPS) found no frame in the Northlake Boulevard area on 2026-12-15.
