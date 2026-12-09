"""Generate responsive WebP variants + a manifest from assets/images/*.jpg|png.

Usage: python3 scripts/images.py
Drop real photography into assets/images with the same file name to replace a render.
"""
import json, pathlib
from PIL import Image

root = pathlib.Path(__file__).resolve().parent.parent
src, out = root / "assets/images", root / "public/images"
out.mkdir(parents=True, exist_ok=True)
manifest = {}
for f in sorted(list(src.glob("*.jpg")) + list(src.glob("*.png"))):
    im = Image.open(f).convert("RGB")
    w, h = im.size
    widths = [x for x in (640, 1024, 1600, 2400) if x <= w] or [w]
    for x in widths:
        v = im.resize((x, round(h * x / w)), Image.LANCZOS) if x != w else im
        v.save(out / f"{f.stem}-{x}.webp", "WEBP", quality=80, method=6)
    manifest[f.stem] = {"w": w, "h": h, "widths": widths}
(root / "src/content/images.json").write_text(json.dumps(manifest, indent=1))
print(len(manifest), "images")
