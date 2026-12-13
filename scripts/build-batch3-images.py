"""Web copies of John Oliver's own photos for the batch 3 community guides.

Originals are never modified: each source is read, rotated by its EXIF
orientation, resized to at most 2048 px on the long edge, and saved as a new
WebP with no metadata (no GPS, no camera data). The manifest below is the
record of where every published file came from; public/images/<folder>/SOURCES.md
repeats it with the identification notes.

    python scripts/build-batch3-images.py
"""

from __future__ import annotations

import os
import sys
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DYN = r"C:\Users\johno\OneDrive - DO Homes Group\DO Homes Group Master\Website Folders\Doyouneedphotos"

# (source file, output path under public/images, max long edge)
MANIFEST: list[tuple[str, str, int]] = []


def add(src: str, out: str, edge: int = 2048) -> None:
    MANIFEST.append((src, out, edge))


# Jupiter Yacht Club, John Oliver, 25 June 2018, iPhone. Each frame's camera
# position and compass heading (read from its own EXIF before it is stripped
# here) were compared with the county building footprints to name the building
# in view; see public/images/jupiter-yacht-club/SOURCES.md. Folders are per
# building so a future building guide can take its own photos.
J = os.path.join(DYN, "Jupiter")
for folder, n, name in [
    ("pointe", "205", "SOCIAL_196_p76_jupiter-205_225b.jpg"),
    ("pointe", "210", "SOCIAL_p62_jupiter-210_4549.jpg"),
    ("pointe", "211", "SOCIAL_p60_jupiter-211_c9c3.jpg"),
    ("pointe", "223", "SOCIAL_p70_jupiter-223_21a6.jpg"),
    ("mariner", "204", "SOCIAL_352_p72_jupiter-204_f833.jpg"),
    ("marina", "213", "SOCIAL_p66_jupiter-213_252d.jpg"),
    ("marina", "216", "SOCIAL_p72_jupiter-216_7f54.jpg"),
    ("marina", "218", "SOCIAL_p66_jupiter-218_6249.jpg"),
    ("marina", "219", "SOCIAL_p72_jupiter-219_c185.jpg"),
    ("marina", "220", "SOCIAL_173_p80_jupiter-220_6e06.jpg"),
    ("marina", "222", "SOCIAL_178_p80_jupiter-222_6fba.jpg"),
    ("marina", "224", "SOCIAL_p66_jupiter-224_82d2.jpg"),
]:
    add(os.path.join(J, name), f"jupiter-yacht-club/{folder}/jyc-{folder}-2018-{n}.webp")

# Jupiter Island, from the Intracoastal, John Oliver, 25 June 2018.
for n, name in [
    ("180", "WEB_s74_jupiter-180_4c0b.jpg"),
    ("181", "WEB_s76_jupiter-181_796f.jpg"),
    ("182", "WEB_s71_jupiter-182_e84b.jpg"),
]:
    add(os.path.join(J, name), f"jupiter-island/jupiter-island-2018-{n}.webp")


def main() -> int:
    for src, out, edge in MANIFEST:
        dest = os.path.join(ROOT, "public", "images", *out.split("/"))
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        with Image.open(src) as im:
            im = ImageOps.exif_transpose(im).convert("RGB")
            im.thumbnail((edge, edge), Image.LANCZOS)
            im.save(dest, "WEBP", quality=80, method=6)
        with Image.open(dest) as check:
            assert not check.getexif(), f"{out} kept metadata"
            print(f"{out}  {check.size[0]}x{check.size[1]}  {os.path.getsize(dest) // 1024} KB")
    return 0


if __name__ == "__main__":
    sys.exit(main())
