"""Write display-sized copies of the home page images to public/images/small/.

The originals stay in public/images/ for the blog and for re-cropping. Each
home page component loads the copy through src/small.js. Run this after adding
or replacing an image listed below:  python3 scripts/make-small-images.py
"""
from pathlib import Path
from PIL import Image

PUBLIC = Path(__file__).resolve().parent.parent / 'public'
# (glob under public/images, max width, max height) in pixels, sized for a 2x screen.
RULES = [
    ('featured/*.webp', 720, 720),
    ('art/spread-*.webp', 400, 400),
    ('art/hero-attractor.webp', 1400, 1400),
    ('about/un.webp', 320, 400),
    ('about/davos-crop.webp', 320, 400),
    ('about/portrait-research.webp', 240, 300),
    ('about/iclr-presentation.webp', 720, 720),
    ('marks/github.webp', 128, 128),
    ('marks/linkedin.webp', 128, 128),
    ('marks/googlescholar.webp', 128, 128),
    ('marks/stanford.webp', 400, 128),
    ('marks/microsoft.webp', 400, 128),
    ('marks/un.webp', 400, 128),
]

for pattern, w, h in RULES:
    for src in sorted((PUBLIC / 'images').glob(pattern)):
        out = PUBLIC / 'images' / 'small' / src.relative_to(PUBLIC / 'images')
        out.parent.mkdir(parents=True, exist_ok=True)
        im = Image.open(src)
        im.thumbnail((w, h), Image.LANCZOS)
        im.save(out, 'WEBP', quality=82, method=6)
        print(f'{src.stat().st_size // 1024:5}k -> {out.stat().st_size // 1024:4}k  {im.size[0]}x{im.size[1]}  {out.relative_to(PUBLIC)}')
