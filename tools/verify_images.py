"""Check that every published photo reference resolves to a local image file."""

from html.parser import HTMLParser
import json
from pathlib import Path
import re
from urllib.parse import unquote, urlsplit

from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
MANIFEST = json.loads((ROOT / "assets/images/photo-manifest.json").read_text(encoding="utf-8"))


class ImageReferences(HTMLParser):
    def __init__(self):
        super().__init__()
        self.sources = []

    def handle_starttag(self, tag, attrs):
        if tag in {"img", "source"}:
            for key, value in attrs:
                if key == "src" and value:
                    self.sources.append(value)


errors = []
published = 0
for page in ROOT.rglob("*.html"):
    if "assets" in page.parts:
        continue
    parser = ImageReferences()
    parser.feed(page.read_text(encoding="utf-8"))
    for source in parser.sources:
        if source.startswith(("data:", "http:", "https:")):
            continue
        published += 1
        path = (page.parent / unquote(urlsplit(source).path)).resolve()
        if not path.is_relative_to(ROOT) or not path.is_file():
            errors.append(f"{page.relative_to(ROOT)}: missing {source}")
        if source.endswith(".svg"):
            errors.append(f"{page.relative_to(ROOT)}: old illustration {source}")

for photo in MANIFEST["photos"]:
    path = ROOT / photo["file"]
    if not path.is_file():
        errors.append(f"manifest: missing {photo['file']}")
        continue
    with Image.open(path) as image:
        if image.format != "WEBP" or min(image.size) < 800:
            errors.append(f"manifest: invalid image {photo['file']} ({image.format}, {image.size})")
    if path.stat().st_size > 700_000:
        errors.append(f"manifest: large image {photo['file']}")

data = (ROOT / "assets/js/data.js").read_text(encoding="utf-8")
for name in re.findall(r'\["([a-z][a-z0-9-]+)", \d, "', data):
    if not (ROOT / "assets/images/gallery" / f"{name}.webp").is_file():
        errors.append(f"gallery data: missing {name}.webp")
for name in re.findall(r'image: "([a-z0-9-]+)"', data):
    if not (ROOT / "assets/images/blog" / f"{name}.webp").is_file():
        errors.append(f"post data: missing {name}.webp")
for key in re.findall(r'key: "([a-z0-9-]+)"', data):
    if not (ROOT / "assets/images/services" / f"{key}.webp").is_file():
        errors.append(f"service data: missing {key}.webp")

if errors:
    print("\n".join(errors))
    raise SystemExit(1)
print(f"Verified {len(MANIFEST['photos'])} WebP photos, {published} published image references, gallery, post and service entries.")
