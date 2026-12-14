"""Make a compact visual inventory of the curated photo set."""

import json
from pathlib import Path
from PIL import Image, ImageDraw, ImageOps

root = Path(__file__).resolve().parents[1]
items = json.loads((root / "assets/images/photo-manifest.json").read_text(encoding="utf-8"))["photos"]
columns, cell_width, cell_height = 6, 230, 190
rows = (len(items) + columns - 1) // columns
sheet = Image.new("RGB", (columns * cell_width, rows * cell_height), "#edf4f8")
draw = ImageDraw.Draw(sheet)
for index, item in enumerate(items):
    x, y = (index % columns) * cell_width, (index // columns) * cell_height
    with Image.open(root / item["file"]) as image:
        image = ImageOps.fit(image.convert("RGB"), (220, 150), method=Image.Resampling.LANCZOS)
        sheet.paste(image, (x + 5, y + 5))
    label = Path(item["file"]).name.replace(".webp", "")
    draw.text((x + 6, y + 158), f"{index + 1:02} {label[:29]}", fill="#102b3b")
    draw.text((x + 6, y + 174), str(item["pexels_id"]), fill="#526675")
out = root / "assets/images/photo-contact-sheet.jpg"
sheet.save(out, "JPEG", quality=82)
rows = [
    "# Nguồn ảnh chụp",
    "",
    "Ảnh Pexels dùng làm ảnh minh họa theo [giấy phép Pexels](https://www.pexels.com/license/). Những người và địa điểm trong ảnh không đại diện cho Điện Lạnh Hải Phòng.",
    "",
    "| Tệp WebP | Chủ thể | Ảnh gốc |",
    "| --- | --- | --- |",
]
for item in items:
    photo_id = item["pexels_id"]
    rows.append(f"| `{item['file']}` | {item['subject']} | [Pexels #{photo_id}](https://www.pexels.com/photo/{photo_id}/) |")
(root / "assets/images/SOURCES.md").write_text("\n".join(rows) + "\n", encoding="utf-8")
print(out)
