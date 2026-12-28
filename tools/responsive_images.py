"""Tạo ảnh cỡ nhỏ hơn cho srcset, để trình duyệt chỉ tải cỡ vừa với khung hiển thị. Chạy lại khi thay ảnh gốc.

- banner/<tên>-md.webp : rộng 1280px (màn hình máy tính thường, điện thoại nét cao)
- ai/<tên>-w960.webp    : rộng 960px (ảnh minh họa trong thẻ dịch vụ, khối giới thiệu)
- logo/logo-320.webp    : logo ở đầu và chân trang
"""

from pathlib import Path

from PIL import Image

IMAGES = Path(__file__).resolve().parents[1] / "assets/images"
BANNERS = ["sua-may-giat", "sua-dieu-hoa-16x9", "sua-tu-lanh", "sua-binh-nong-lanh", "sua-ong-nuoc", "sieu-am"]
PHOTOS = ["washer", "hero-aircon", "fridge", "water-heater", "plumbing"]


def resize(source, target, width, **options):
    image = Image.open(source)
    image = image.convert("RGBA" if "A" in image.getbands() else "RGB")
    out = image.resize((width, round(image.height * width / image.width)), Image.LANCZOS)
    out.save(target, "WEBP", method=6, **options)
    print(f"{target.relative_to(IMAGES).as_posix():40} {out.width}x{out.height} {target.stat().st_size // 1024} KB (gốc {source.stat().st_size // 1024} KB)")


for name in BANNERS:
    resize(IMAGES / f"banner/{name}.webp", IMAGES / f"banner/{name}-md.webp", 1280, quality=86)
for name in PHOTOS:
    resize(IMAGES / f"ai/{name}.webp", IMAGES / f"ai/{name}-w960.webp", 960, quality=82)
resize(IMAGES / "logo/logo.webp", IMAGES / "logo/logo-320.webp", 320, quality=90)
