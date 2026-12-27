# Bộ ảnh giao diện

44 ảnh WebP đã được tải về và tối ưu tại chỗ. Tệp [photo-manifest.json](photo-manifest.json) liệt kê **từng ảnh**, chủ thể và mã ảnh Pexels. [SOURCES.md](SOURCES.md) có liên kết nguồn cho từng tệp. Xem nhanh toàn bộ bộ ảnh ở [photo-contact-sheet.jpg](photo-contact-sheet.jpg).

## Vị trí sử dụng

| Thư mục | Nội dung | Vị trí đang dùng |
| --- | --- | --- |
| `ai/` | 6 ảnh tạo bằng AI (xem [AI-IMAGES.md](AI-IMAGES.md)) | Hero trang chủ, giới thiệu, đặt lịch, CTA cuối trang, hero trang con, 4 nhóm dịch vụ |
| `services/` | Ảnh theo nhóm dịch vụ | Rò rỉ âm (`ro-ri-am.webp`, cắt từ `banner/sieu-am.jpg`); các ảnh khác không còn dùng |
| `gallery/` | Ảnh thao tác và thiết bị | Thư viện ảnh, trang chi tiết dịch vụ, bài viết |
| `branches/` | 3 ảnh công việc trung tính | Trang chi tiết cơ sở |
| `blog/` | 6 ảnh đúng chủ đề | Thẻ tin tức và trang bài viết |
| `logo/` | Logo và biểu tượng | Header, footer, favicon, Open Graph |

Thư mục `hero/`, `about/`, `cta/` và một số ảnh trong `gallery/`, `services/` hiện **không còn được trang nào dùng**; được giữ lại để tham khảo (script `verify_images.py` vẫn kiểm tra chúng).

Ảnh ngoài thư mục `ai/` lấy từ Pexels theo [giấy phép Pexels](https://www.pexels.com/license/). Đây là **ảnh minh họa**, không phải ảnh nhân sự, xe, cơ sở hoặc công trình của Điện Lạnh Hải Phòng. Không gắn tên người trong ảnh với đánh giá khách hàng.

## Ảnh doanh nghiệp cần bổ sung khi có

1. Ảnh kỹ thuật viên và đội ngũ thực tế, có sự đồng ý của người trong ảnh. Thay các ảnh trong `ai/`.
2. Ảnh thao tác thực tế cho từng nhóm thiết bị. Thay ảnh ở `services/` và `gallery/` theo đúng loại máy và chú thích.
3. Ảnh mặt tiền và khu tiếp nhận của từng cơ sở, kèm địa chỉ xác thực. Thay toàn bộ ảnh `branches/`. Hiện tại các ảnh ở đó chỉ là ảnh công việc, không giả làm mặt tiền.
4. Ảnh khách hàng hoặc ảnh đính kèm đánh giá chỉ dùng khi khách hàng đồng ý. Các đánh giá hiện là nội dung mẫu và dùng chữ cái đại diện, không dùng ảnh chân dung người lạ để minh chứng cho phản hồi giả.

Khi có ảnh chính thức, cập nhật đường dẫn trong `tools/build.mjs` hoặc `assets/js/data.js`, rồi chạy `node tools/build.mjs`. Chạy `python tools/verify_images.py` để kiểm tra các đường dẫn và kích thước tệp.
