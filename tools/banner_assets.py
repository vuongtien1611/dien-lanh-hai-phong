"""Tạo ảnh phụ cho banner trang chủ. Chạy lại khi thay file .jpg trong assets/images/banner/.

- <tên>-edge.webp : màu mép trái/phải của banner, dùng làm nền hai bên trên màn hình rộng
- sua-dieu-hoa-16x9(.webp, -sm.webp) : banner điều hòa gốc tỉ lệ 2:1, nối thêm nền ở đáy cho đủ 16:9
"""

from pathlib import Path

from PIL import Image, ImageFilter

DIR = Path(__file__).resolve().parents[1] / "assets/images/banner"


def to_16x9(image):
    w, h = image.size
    extra = round(w * 9 / 16) - h
    if extra <= 2:
        return image
    out = Image.new("RGB", (w, h + extra))
    # Kéo hàng pixel cuối xuống theo hướng chéo sang trái để dải lượn chạy tiếp tự nhiên
    slope = 3
    row = Image.new("RGB", (w + slope * extra, 1), image.getpixel((w - 1, h - 1)))
    row.paste(image.crop((0, h - 1, w, h)), (0, 0))
    strip = row.resize((row.width, extra)).transform((w, extra), Image.AFFINE, (1, slope, 0, 0, 1, 0), Image.BILINEAR)
    out.paste(strip.filter(ImageFilter.GaussianBlur(1)), (0, h))
    out.paste(image, (0, 0))
    return out


def edge(image):
    w, h = image.size
    left = image.crop((0, 0, 10, h)).resize((1, 90), Image.BOX)
    right = image.crop((w - 10, 0, w, h)).resize((1, 90), Image.BOX)
    out = Image.new("RGB", (160, 90))
    for x in range(160):
        t = min(1, max(0, (x - 56) / 48))
        out.paste(Image.blend(left, right, t), (x, 0))
    return out


for source in sorted(DIR.glob("*.jpg")):
    original = Image.open(source).convert("RGB")
    banner = to_16x9(original)
    name = source.stem
    if banner is not original:
        name += "-16x9"
        banner.save(DIR / f"{name}.webp", quality=84, method=6)
        banner.resize((900, 506), Image.LANCZOS).save(DIR / f"{name}-sm.webp", quality=80, method=6)
    edge(banner).save(DIR / f"{name}-edge.webp", quality=90, method=6)
    print(name, banner.size)
