# Điện Lạnh Hải Phòng – Website giới thiệu dịch vụ (Frontend)

Website tĩnh HTML5, CSS3, Vanilla JavaScript. Không có backend, cơ sở dữ liệu, đăng nhập hay trang quản trị.

## Chạy dự án
Mở trực tiếp `index.html`, hoặc chạy máy chủ tĩnh (khuyến nghị) rồi vào http://localhost:8000

    python -m http.server 8000

Cần Internet để tải phông Be Vietnam Pro (Google Fonts) và bản đồ Google. Các thư viện khác nằm sẵn trong `assets/vendor/`.

## Các trang
Trang chủ, Giới thiệu, Dịch vụ (và 6 trang chi tiết trong `dich-vu/`), Bảng báo giá, Hệ thống cơ sở, Chi tiết cơ sở (`?id=1..8`), Tin tức, Chi tiết tin (`?id=<slug>`), Liên hệ – Đặt lịch, Chính sách bảo hành, Chính sách bảo mật, 404.

## Sửa nội dung
- Toàn bộ dữ liệu (hotline, Zalo, dịch vụ, bảng giá, cơ sở, bài viết, FAQ, đánh giá, thư viện ảnh) ở `assets/js/data.js`.
- Bố cục các trang ở `tools/build.mjs`. **Không sửa trực tiếp file HTML**, vì sẽ bị ghi đè.
- Sau khi sửa, chạy: `node tools/build.mjs` (cần Node.js 20 trở lên).
- Bộ ảnh chụp WebP, nguồn ảnh và danh sách các vị trí cần thay bằng ảnh doanh nghiệp ở `assets/images/README.md`. Tải lại bộ ảnh bằng `python tools/prepare_photos.py` (cần Pillow và kết nối mạng); kiểm tra đường dẫn bằng `python tools/verify_images.py`.

## Cần cập nhật trước khi đưa lên chính thức
| Hạng mục | Cách làm |
|---|---|
| Ảnh thật của doanh nghiệp (kỹ thuật viên, cơ sở, công việc) | Ảnh hiện tại (Pexels và ảnh tạo bằng AI trong `assets/images/ai/`) đều là ảnh minh họa. Xem các vị trí ưu tiên tại `assets/images/README.md`, sau đó đổi đường dẫn trong `build.mjs` hoặc `data.js` |
| Địa chỉ 8 cơ sở | Sửa `branches`: `address`, `mapQuery`, `official: true`, thêm `lat`, `lng` nếu có |
| Liên kết Zalo chính thức | `config.zaloUrl` |
| Tên miền | `config.siteUrl` (dùng cho canonical, Open Graph, sitemap; hiện là địa chỉ GitHub Pages; đổi khi có tên miền riêng) |
| Giờ làm việc, email, mạng xã hội | `config.workingHours`, `config.email`, `config.social` |
| Bảng giá | Hạng mục là dữ liệu tham khảo, giá đang là "Liên hệ báo giá". Cần doanh nghiệp duyệt; điền `price` trong phần sinh `data.prices` |
| Nội dung giới thiệu, FAQ, bài viết, 2 chính sách | Nội dung soạn mẫu, cần doanh nghiệp rà soát |
| Đánh giá khách hàng | Đang là mẫu minh họa; thay bằng phản hồi thật rồi bỏ `demo: true` |
| Biểu mẫu đặt lịch | Chỉ mô phỏng, **không lưu và không gửi**. Muốn nhận lịch thật cần nối dịch vụ nhận biểu mẫu hoặc backend |
| Google Maps nhiều marker | Cần `config.googleMapsApiKey` và tọa độ; nên giới hạn khóa theo tên miền |

Trang `404.html` giả định website đặt ở thư mục gốc của tên miền; cần cấu hình máy chủ trỏ lỗi 404 tới file này.

## Thư viện
GSAP + ScrollTrigger (parallax), Swiper (slider đánh giá), Lucide Icons (ISC). Kiểm tra điều khoản giấy phép của từng thư viện khi phát hành.
