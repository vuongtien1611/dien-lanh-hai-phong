/* Đặt lịch: popup, điền sẵn, kiểm tra dữ liệu. Chỉ mô phỏng – không lưu, không gửi. */
(function () {
  "use strict";
  var D = window.DLHP, $ = D.$, $$ = D.$$;
  var seq = 0;

  function today() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function fillItems(form, service, item) {
    var sel = form.elements.namedItem("item");
    sel.innerHTML = '<option value="">Chưa rõ, cần kiểm tra</option>' + D.data.prices.filter(function (p) { return p.service === service; }).map(function (p) {
      return '<option value="' + p.id + '">' + D.esc(p.name) + "</option>";
    }).join("");
    if (item) sel.value = item;
  }

  function prefill(form, o) {
    if (o.service) { form.elements.service.value = o.service; fillItems(form, o.service, o.item); setError(form, "service", ""); }
    if (o.branch) form.elements.branch.value = o.branch;
  }

  function normalizePhone(v) { return v.replace(/[\s.\-()]/g, "").replace(/^\+?84/, "0"); }

  function rule(form, name) {
    var el = form.elements[name], v = el.type === "checkbox" ? el.checked : el.value.trim();
    switch (name) {
      case "name": return v.length < 2 ? "Vui lòng nhập họ và tên." : "";
      case "phone": return !v ? "Vui lòng nhập số điện thoại." : /^0(3|5|7|8|9)\d{8}$|^02\d{9}$/.test(normalizePhone(v)) ? "" : "Số điện thoại không đúng định dạng Việt Nam.";
      case "address": return v.length < 5 ? "Vui lòng nhập địa chỉ sửa chữa." : "";
      case "service": return v ? "" : "Vui lòng chọn dịch vụ.";
      case "note": return v.length < 5 ? "Mô tả ngắn tình trạng thiết bị (ít nhất 5 ký tự)." : "";
      case "date": return !v ? "Vui lòng chọn ngày." : v < today() ? "Ngày đặt lịch không được ở trong quá khứ." : "";
      case "time":
        if (!v) return "Vui lòng chọn giờ.";
        var now = new Date(), hm = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
        return form.elements.date.value === today() && v <= hm ? "Giờ đã chọn đã qua, vui lòng chọn giờ muộn hơn." : "";
      case "agree": return v ? "" : "Bạn cần đồng ý chính sách bảo mật.";
      default: return "";
    }
  }

  function setError(form, name, msg) {
    var el = form.elements[name];
    el.setAttribute("aria-invalid", msg ? "true" : "false");
    var box = document.getElementById(el.getAttribute("aria-describedby") || el.id + "-err");
    if (box) box.textContent = msg;
  }

  var FIELDS = ["name", "phone", "address", "service", "note", "date", "time", "agree"];

  function init(form) {
    if (form.dataset.ready) return;
    form.dataset.ready = "1";
    form.elements.date.min = today();

    form.addEventListener("change", function (e) {
      var n = e.target.name;
      if (n === "service") fillItems(form, e.target.value);
      if (FIELDS.indexOf(n) > -1) setError(form, n, rule(form, n));
    });
    form.addEventListener("input", function (e) {
      var el = e.target;
      if (el.getAttribute("aria-invalid") === "true") setError(form, el.name, rule(form, el.name));
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = $(".form-status", form), btn = $("[type=submit]", form), bad = null;
      status.className = "form-status";
      status.textContent = "";
      FIELDS.forEach(function (n) {
        var msg = rule(form, n);
        setError(form, n, msg);
        if (msg && !bad) bad = form.elements[n];
      });
      if (bad) {
        status.className = "form-status err";
        status.textContent = "Vui lòng kiểm tra lại các trường được đánh dấu.";
        bad.focus();
        return;
      }
      btn.classList.add("is-loading");
      btn.disabled = true;
      setTimeout(function () {
        btn.classList.remove("is-loading");
        btn.disabled = false;
        if (navigator.onLine === false) {
          status.className = "form-status err";
          status.textContent = "Gửi không thành công do mất kết nối. Vui lòng thử lại hoặc gọi " + D.data.config.phoneText + ".";
          return;
        }
        var name = form.elements.name.value.trim();
        form.reset();
        fillItems(form, form.elements.service.value);
        $$("[aria-invalid]", form).forEach(function (el) { el.removeAttribute("aria-invalid"); });
        status.className = "form-status ok";
        status.innerHTML = "<strong>Biểu mẫu hợp lệ, " + D.esc(name) + ".</strong><br>Đây là bản trình diễn nên yêu cầu <b>chưa được gửi</b> đến trung tâm và thông tin <b>không được lưu</b>. Để đặt lịch thật, vui lòng gọi <a href=\"tel:" + D.data.config.phone + '">' + D.data.config.phoneText + "</a>.";
        D.toast("Đã mô phỏng gửi biểu mẫu (chưa gửi đến trung tâm).");
      }, 900);
    });
  }

  D.openBooking = function (o) {
    var uid = "pop" + ++seq;
    var m = D.modal('<div class="form-card"><h2>Đặt lịch sửa chữa</h2>' + D.bookingForm(uid, {}).replace(/\{\{base\}\}/g, D.base) + "</div>", "booking-modal", "Đặt lịch sửa chữa");
    var form = $("form", m.el);
    init(form);
    prefill(form, o || {});
  };

  $$("form[data-booking]").forEach(init);

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-book]");
    if (!t) return;
    e.preventDefault();
    var o = { service: t.dataset.service, item: t.dataset.item, branch: t.dataset.branchId };
    D.openBooking(o);
    // đồng bộ luôn form đang có sẵn trên trang
    var inline = $("main form[data-booking]");
    if (inline) prefill(inline, o);
  });

  // Liên kết dạng lien-he.html?dich-vu=dieu-hoa cũng điền sẵn
  var q = new URLSearchParams(location.search), pre = $("main form[data-booking]");
  if (pre && q.get("dich-vu")) prefill(pre, { service: q.get("dich-vu") });
})();
