"""Tách nền logo.jpg -> PNG/WebP trong suốt, cắt khoảng trắng. Không đổi hình dáng, màu sắc."""
from PIL import Image, ImageChops
from pathlib import Path

root = Path(__file__).resolve().parent.parent
out = root / "assets/images/logo"
src = Image.open(root / "logo.jpg").convert("RGB")
w, h = src.size
# vùng bông tuyết trắng nằm trong chữ P phải giữ nguyên độ đục
flake = (820, 553, 74)
rgba = src.convert("RGBA")
px = rgba.load()
for y in range(h):
    for x in range(w):
        r, g, b, _ = px[x, y]
        if (x - flake[0]) ** 2 + (y - flake[1]) ** 2 <= flake[2] ** 2:
            continue
        m = min(r, g, b)
        if m >= 247:
            px[x, y] = (255, 255, 255, 0)
        elif m > 205 and (max(r, g, b) - m) < 60:  # viền khử răng cưa / bóng nhạt
            a = int((247 - m) / 42 * 255)
            f = a / 255
            un = lambda c: max(0, min(255, int((c - 255 * (1 - f)) / f))) if f > 0.05 else c
            px[x, y] = (un(r), un(g), un(b), a)
bbox = rgba.getchannel("A").point(lambda a: 255 if a > 24 else 0).getbbox()
logo = rgba.crop((bbox[0] - 8, bbox[1] - 8, bbox[2] + 8, bbox[3] + 8))
print("size", logo.size)
logo.save(out / "logo.png", optimize=True)
big = logo.copy(); big.thumbnail((480, 480), Image.LANCZOS)
big.save(out / "logo.webp", quality=92, method=6)

# biểu tượng HP (phần trên) cho favicon
lw, lh = logo.size
mark = logo.crop((0, 0, lw, int(lh * 0.69)))
mark = mark.crop(mark.getbbox())
side = max(mark.size)
for size, name in ((64, "favicon.png"), (180, "apple-touch-icon.png")):
    canvas = Image.new("RGBA", (side, side), (255, 255, 255, 0 if size == 64 else 255))
    canvas.alpha_composite(mark, ((side - mark.width) // 2, (side - mark.height) // 2))
    canvas.resize((size, size), Image.LANCZOS).save(out / name)

# ảnh Open Graph 1200x630
og = Image.new("RGBA", (1200, 630), (239, 248, 255, 255))
card = logo.copy(); card.thumbnail((640, 520), Image.LANCZOS)
og.alpha_composite(card, ((1200 - card.width) // 2, (630 - card.height) // 2))
og.convert("RGB").save(out / "og-image.jpg", quality=88)
