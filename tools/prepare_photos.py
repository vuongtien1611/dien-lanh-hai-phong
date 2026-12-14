"""Download the licensed Pexels photo set and make lightweight local WebP files.

Run only when refreshing the curated images: python tools/prepare_photos.py
The source list and editorial notes live in assets/images/photo-manifest.json.
"""

from concurrent.futures import ThreadPoolExecutor, as_completed
from io import BytesIO
import json
from pathlib import Path
from urllib.request import Request, urlopen

from PIL import Image, ImageOps


ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "assets/images/photo-manifest.json"


def prepare(item):
    destination = ROOT / item["file"]
    photo_id = item["pexels_id"]
    url = f"https://images.pexels.com/photos/{photo_id}/pexels-photo-{photo_id}.jpeg?auto=compress&cs=tinysrgb&w=1800"
    request = Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urlopen(request, timeout=45) as response:
        raw = response.read()
    with Image.open(BytesIO(raw)) as source:
        photo = ImageOps.exif_transpose(source).convert("RGB")
        photo.thumbnail((1800, 1800), Image.Resampling.LANCZOS)
        destination.parent.mkdir(parents=True, exist_ok=True)
        photo.save(destination, "WEBP", quality=82, method=6)
        return destination.relative_to(ROOT).as_posix(), photo.size, destination.stat().st_size


def main():
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    with ThreadPoolExecutor(max_workers=5) as pool:
        futures = [pool.submit(prepare, item) for item in manifest["photos"]]
        for future in as_completed(futures):
            path, dimensions, size = future.result()
            print(f"{path}: {dimensions[0]}x{dimensions[1]}, {size // 1024} KiB")


if __name__ == "__main__":
    main()
