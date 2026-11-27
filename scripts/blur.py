"""Genererer små WebP-forhåndsvisninger (blur placeholders) for Unsplash-bildene i src/lib/images.ts.
Kjør: npm run blur   (krever Python 3 + Pillow: pip install pillow)
Lokale bilder (/bilder/...) får en nøytral mørk placeholder automatisk."""
import json, re, base64, io, urllib.request, pathlib
from PIL import Image
root = pathlib.Path(__file__).resolve().parent.parent
src = (root / "src/lib/images.ts").read_text()
out = {}
for key, val in re.findall(r'^\s+(\w+):\s+"(photo-[^"]+)"', src, re.M):
    data = urllib.request.urlopen(f"https://images.unsplash.com/{val}?w=32&q=60&fm=jpg&fit=crop").read()
    im = Image.open(io.BytesIO(data)).convert("RGB")
    w, h = im.size
    im = im.resize((10, max(1, round(10 * h / w))), Image.LANCZOS)
    b = io.BytesIO(); im.save(b, "WEBP", quality=40)
    out[key] = "data:image/webp;base64," + base64.b64encode(b.getvalue()).decode()
(root / "src/lib/blur.json").write_text(json.dumps(out, separators=(",", ":")))
print(f"{len(out)} blur placeholders skrevet.")
