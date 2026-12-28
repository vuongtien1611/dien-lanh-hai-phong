/* Thành phần dùng chung: icon SVG và các khối HTML.
   Dùng cả khi sinh trang tĩnh (Node) và khi vẽ lại trên trình duyệt. */
(function (root) {
  "use strict";
  var D = root.DLHP = root.DLHP || {};

  D.icon = function (name, cls) {
    return '<svg class="ico ' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (D.icons[name] || D.icons.info) + "</svg>";
  };

  D.esc = function (v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  D.fmtDate = function (iso) {
    var p = String(iso || "").split("-");
    return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : "";
  };

  // Tiêu đề trang: kèm thương hiệu khi còn vừa 60 ký tự.
  D.pageTitle = function (name) {
    var full = name + " | Điện Lạnh Hải Phòng";
    return full.length <= 60 ? full : name;
  };

  // Trang chi tiết dùng chung một tệp HTML: đặt lại tiêu đề, mô tả và địa chỉ chính thức theo ?id=.
  D.setHead = function (title, desc, id) {
    var set = function (selector, attr, value) { var el = document.querySelector(selector); if (el && value) el.setAttribute(attr, value); };
    document.title = title;
    set('meta[property="og:title"]', "content", title);
    set('meta[name="description"]', "content", desc);
    set('meta[property="og:description"]', "content", desc);
    var canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical || !id) return;
    var url = canonical.getAttribute("href").split("?")[0] + "?id=" + encodeURIComponent(id);
    ["link[rel=\"canonical\"]", "link[hreflang=\"vi\"]", "link[hreflang=\"x-default\"]"].forEach(function (s) { set(s, "href", url); });
    set('meta[property="og:url"]', "content", url);
  };

  // Ảnh chụp đã tối ưu trong assets/images; đường dẫn đầy đủ vẫn được hỗ trợ.
  D.img = function (name, folder, base) {
    var v = String(name || "");
    if (/^(https?:|data:)/.test(v)) return v;
    if (v.indexOf("/") > -1) return base + v;
    return base + "assets/images/" + folder + "/" + (v || "booking-technician") + ".webp";
  };

  D.priceRows = function (rows) {
    var e = D.esc;
    if (!rows.length) return '<tr class="empty-row"><td colspan="6">Không tìm thấy hạng mục phù hợp. Hãy thử từ khóa khác hoặc gọi <a href="tel:' + D.data.config.phone + '">' + D.data.config.phoneText + "</a>.</td></tr>";
    return rows.map(function (r, i) {
      return '<tr style="--i:' + Math.min(i, 10) + '"><td data-label="STT" class="c-stt">' + String(i + 1).padStart(2, "0") + "</td>" +
        '<td data-label="Hạng mục" class="c-name">' + e(r.name) + "</td>" +
        '<td data-label="Đơn vị">' + e(r.unit) + "</td>" +
        '<td data-label="Giá tham khảo"><span class="price-tag' + (r.price ? " has-price" : "") + '">' + e(r.price || "Liên hệ báo giá") + "</span></td>" +
        '<td data-label="Ghi chú" class="c-note">' + e(r.note) + "</td>" +
        '<td class="c-act"><button type="button" class="btn btn-sm btn-ghost" data-book data-service="' + e(r.service) + '" data-item="' + e(r.id) + '">Đặt lịch' + D.icon("arrow") + "</button></td></tr>";
    }).join("");
  };

  D.priceTable = function (rows, caption) {
    return '<div class="price-scroll"><table class="price-table"><caption class="sr-only">' + D.esc(caption) + '</caption><thead><tr><th scope="col">STT</th><th scope="col">Hạng mục sửa chữa</th><th scope="col">Đơn vị tính</th><th scope="col">Giá tham khảo</th><th scope="col">Ghi chú</th><th scope="col"><span class="sr-only">Đặt lịch</span></th></tr></thead><tbody>' + D.priceRows(rows) + "</tbody></table></div>";
  };

  D.priceBoard = function (opts) {
    var d = D.data, active = opts.active || d.services[0].key;
    var tabs = d.services.map(function (s) {
      var on = s.key === active;
      return '<button type="button" role="tab" class="tab' + (on ? " is-active" : "") + '" aria-selected="' + on + '" data-tab="' + s.key + '">' + D.icon(s.icon) + "<span>" + D.esc(s.tab) + "</span></button>";
    }).join("");
    var rows = d.prices.filter(function (p) { return p.service === active; });
    return '<div class="price-board" data-price-board data-active="' + active + '">' +
      '<div class="price-tabs" role="tablist" aria-label="Nhóm dịch vụ">' + tabs + "</div>" +
      '<div class="price-main"><div class="price-tools"><label class="search-field">' + D.icon("search") + '<input type="search" data-price-search placeholder="Tìm hạng mục, ví dụ: nạp gas, thay tụ" aria-label="Tìm hạng mục sửa chữa"></label>' +
      '<label class="check-inline"><input type="checkbox" data-price-all> Tìm trong tất cả nhóm</label>' +
      '<select data-price-unit aria-label="Lọc theo đơn vị tính"><option value="">Mọi đơn vị tính</option></select></div>' +
      '<div role="tabpanel" data-price-panel>' + D.priceTable(rows, "Bảng giá sửa chữa") + "</div>" +
      '<p class="price-foot">' + D.icon("info") + "<span>Chưa áp dụng bảng giá niêm yết. Chi phí được báo sau khi kiểm tra thực tế và chỉ thực hiện khi bạn đồng ý.</span></p></div></div>";
  };

  D.branchItem = function (b, base) {
    var e = D.esc, c = D.data.config;
    var dir = b.official ? (b.lat ? b.lat + "," + b.lng : b.mapQuery) : "";
    return '<article class="branch-item" data-branch="' + b.id + '" tabindex="0">' +
      '<div class="branch-no">' + String(b.id).padStart(2, "0") + "</div>" +
      '<div class="branch-info"><h3>' + e(b.name) + "</h3>" +
      (b.pending ? '<span class="badge badge-wait">Chờ cập nhật</span>' : '<span class="badge">' + e(b.area) + "</span>") +
      "<p>" + D.icon("pin") + e(b.address) + "</p><p>" + D.icon("phone") + '<a href="tel:' + c.phone + '">' + c.phoneText + "</a></p>" +
      '<div class="branch-actions">' +
      (dir ? '<a class="link-arrow" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(dir) + '">Chỉ đường' + D.icon("arrow") + "</a>" : '<span class="muted-action" title="Chờ địa chỉ chính thức">Chỉ đường: chờ địa chỉ</span>') +
      '<a class="link-arrow" href="' + base + "chi-tiet-co-so.html?id=" + b.id + '">Xem chi tiết' + D.icon("arrow") + "</a>" +
      '<button type="button" class="link-arrow" data-book data-branch-id="' + b.id + '">Đặt lịch' + D.icon("calendar") + "</button></div></div></article>";
  };

  D.postCard = function (p, base, big) {
    var e = D.esc, url = base + "chi-tiet-tin-tuc.html?id=" + encodeURIComponent(p.slug);
    return '<article class="post-card' + (big ? " post-feature" : "") + '" data-reveal>' +
      '<a class="post-media media" href="' + url + '" tabindex="-1" aria-hidden="true"><img loading="lazy" src="' + e(D.img(p.image, "blog", base)) + '" alt="' + e(p.title) + '" width="800" height="600"></a>' +
      '<div class="post-body"><p class="post-meta"><span>' + e(p.category) + '</span><time datetime="' + e(p.date) + '">' + D.fmtDate(p.date) + "</time></p>" +
      '<h3><a href="' + url + '">' + e(p.title) + "</a></h3><p>" + e(p.excerpt) + "</p>" +
      '<a class="link-arrow" href="' + url + '" aria-label="Đọc bài: ' + e(p.title) + '">Đọc bài' + D.icon("arrow") + "</a></div></article>";
  };

  D.reviewCard = function (r, base) {
    var e = D.esc, stars = "";
    for (var i = 0; i < 5; i++) stars += D.icon("star", i < r.stars ? "is-on" : "");
    return '<div class="swiper-slide"><figure class="review"><div class="stars" role="img" aria-label="' + r.stars + ' trên 5 sao">' + stars + "</div><blockquote>" + e(r.text) + "</blockquote>" +
      (r.photo ? '<img class="review-photo" loading="lazy" src="' + e(D.img(r.photo, "gallery", base || "")) + '" alt="Ảnh đính kèm đánh giá">' : "") +
      '<figcaption><span class="avatar" aria-hidden="true">' + e(r.name.trim().split(" ").pop().charAt(0)) + "</span><span><strong>" + e(r.name) + "</strong><small>" + e(r.area) + " · " + e(r.service) + "</small></span></figcaption>" +
      (r.demo ? '<span class="badge badge-demo">Minh họa</span>' : "") + "</figure></div>";
  };

  D.galleryItem = function (g, i, base) {
    var src = D.esc(D.img(g.image, "gallery", base));
    return '<button type="button" class="g-item g-' + i + ' media" data-cat="' + D.esc(g.category) + '" data-full="' + src + '" data-title="' + D.esc(g.title) + '">' +
      '<img loading="lazy" src="' + src + '" alt="' + D.esc(g.title) + '" width="800" height="600"' + (g.focus ? ' style="object-position:' + g.focus + '"' : "") + ">" +
      "<span><b>" + D.esc(g.title) + "</b><small>" + D.esc(g.category) + "</small></span></button>";
  };

  D.faqList = function (items, id) {
    return '<div class="accordion">' + items.map(function (f, i) {
      var k = (id || "faq") + "-" + i;
      return '<div class="acc-item"><h3><button type="button" class="acc-btn" aria-expanded="false" aria-controls="' + k + '"><span>' + D.esc(f[0]) + "</span>" + D.icon("plus") + '</button></h3><div class="acc-panel" id="' + k + '" role="region"><div><p>' + D.esc(f[1]) + "</p></div></div></div>";
    }).join("") + "</div>";
  };

  D.bookingForm = function (uid, preset) {
    preset = preset || {};
    var d = D.data, u = uid || "bk";
    var svc = d.services.map(function (s) { return '<option value="' + s.key + '"' + (preset.service === s.key ? " selected" : "") + ">" + D.esc(s.tab) + "</option>"; }).join("");
    var br = d.branches.map(function (b) { return '<option value="' + b.id + '"' + (preset.branch == b.id ? " selected" : "") + ">" + D.esc(b.name) + "</option>"; }).join("");
    var items = preset.service ? d.prices.filter(function (p) { return p.service === preset.service; }).map(function (p) { return '<option value="' + p.id + '">' + D.esc(p.name) + "</option>"; }).join("") : "";
    var FIELD_ICONS = { name: "users", phone: "phone", address: "pin", service: "wrench", item: "receipt", branch: "route", date: "calendar", time: "clock" };
    function field(name, label, control, full, req) {
      if (FIELD_ICONS[name]) control = '<div class="control">' + D.icon(FIELD_ICONS[name]) + control + "</div>";
      return '<div class="field' + (full ? " full" : "") + '"><label for="' + u + "-" + name + '">' + label + (req ? ' <span aria-hidden="true">*</span>' : "") + "</label>" + control + '<p class="field-error" id="' + u + "-" + name + '-err" aria-live="polite"></p></div>';
    }
    function at(name, req) { return 'id="' + u + "-" + name + '" name="' + name + '" aria-describedby="' + u + "-" + name + '-err"' + (req ? " required" : ""); }
    return '<form class="booking-form" data-booking novalidate>' +
      '<div class="form-grid">' +
      field("name", "Họ và tên", "<input " + at("name", 1) + ' autocomplete="name" placeholder="Nguyễn Văn A">', 0, 1) +
      field("phone", "Số điện thoại", "<input " + at("phone", 1) + ' type="tel" inputmode="tel" autocomplete="tel" placeholder="09xx xxx xxx">', 0, 1) +
      field("address", "Địa chỉ sửa chữa", "<input " + at("address", 1) + ' autocomplete="street-address" placeholder="Số nhà, đường, phường/xã">', 1, 1) +
      field("service", "Dịch vụ", "<select " + at("service", 1) + '><option value="">Chọn dịch vụ</option>' + svc + "</select>", 0, 1) +
      field("item", "Hạng mục sửa chữa", "<select " + at("item") + '><option value="">Chưa rõ, cần kiểm tra</option>' + items + "</select>") +
      field("branch", "Cơ sở (nếu cần)", "<select " + at("branch") + '><option value="">Để trung tâm sắp xếp</option>' + br + "</select>", 1) +
      field("note", "Tình trạng thiết bị", "<textarea " + at("note", 1) + ' rows="3" placeholder="Ví dụ: điều hòa chạy nhưng không mát từ hôm qua"></textarea>', 1, 1) +
      field("date", "Ngày đặt lịch", "<input " + at("date", 1) + ' type="date">', 0, 1) +
      field("time", "Giờ đặt lịch", "<input " + at("time", 1) + ' type="time">', 0, 1) +
      '<div class="field full"><label class="check-inline"><input type="checkbox" ' + at("agree", 1) + '> <span>Tôi đồng ý với <a href="{{base}}chinh-sach-bao-mat.html">chính sách bảo mật</a></span></label><p class="field-error" id="' + u + '-agree-err" aria-live="polite"></p></div>' +
      "</div>" +
      '<button type="submit" class="btn btn-primary btn-block"><span class="btn-label">Gửi yêu cầu đặt lịch</span>' + D.icon("arrow") + '<span class="spinner" aria-hidden="true"></span></button>' +
      '<p class="form-note">Bản trình diễn: biểu mẫu chỉ mô phỏng, thông tin không được lưu hay gửi đi. Cần hỗ trợ, vui lòng gọi <a href="tel:' + d.config.phone + '">' + d.config.phoneText + "</a>.</p>" +
      '<div class="form-status" role="status" aria-live="polite"></div></form>';
  };
})(typeof window !== "undefined" ? window : globalThis);
