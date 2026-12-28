/* Header, menu, modal, toast, liên hệ nhanh, accordion, carousel */
(function () {
  "use strict";
  var D = window.DLHP, $ = function (s, c) { return (c || document).querySelector(s); }, $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  D.$ = $; D.$$ = $$;
  D.base = document.body.dataset.base || "";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Toast */
  D.toast = function (msg, type) {
    var box = $(".toasts") || document.body.appendChild(Object.assign(document.createElement("div"), { className: "toasts" }));
    box.setAttribute("role", "status");
    var t = document.createElement("div");
    t.className = "toast " + (type || "");
    t.textContent = msg;
    box.appendChild(t);
    setTimeout(function () { t.remove(); }, 4500);
  };

  /* Modal dùng chung: khoá focus, đóng bằng Escape */
  D.modal = function (html, cls, label) {
    var last = document.activeElement;
    var m = document.createElement("div");
    m.className = "modal " + (cls || "");
    m.innerHTML = '<div class="modal-backdrop" data-close></div><div class="modal-box" role="dialog" aria-modal="true" aria-label="' + D.esc(label) + '"><button type="button" class="modal-close" data-close aria-label="Đóng">' + D.icon("close") + "</button>" + html + "</div>";
    document.body.appendChild(m);
    document.body.style.overflow = "hidden";
    m.offsetWidth; // buộc trình duyệt ghi nhận trạng thái đầu để có hiệu ứng
    m.classList.add("is-open");
    function close() {
      document.removeEventListener("keydown", key);
      m.classList.remove("is-open");
      document.body.style.overflow = "";
      setTimeout(function () { m.remove(); }, 280);
      if (last && last.focus) last.focus();
    }
    function key(e) {
      if (e.key === "Escape") close();
      if (e.key !== "Tab") return;
      var f = $$("a[href], button:not([disabled]), input, select, textarea", m).filter(function (el) { return el.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], end = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); end.focus(); }
      else if (!e.shiftKey && document.activeElement === end) { e.preventDefault(); first.focus(); }
    }
    document.addEventListener("keydown", key);
    m.addEventListener("click", function (e) { if (e.target.closest("[data-close]")) close(); });
    setTimeout(function () { var f = $("input, .modal-close", $(".form-card", m) || m); if (f) f.focus(); }, 60);
    return { el: m, close: close };
  };

  /* Header + menu di động */
  var header = $(".site-header"), nav = $(".main-nav"), toggle = $(".nav-toggle"), top = $("[data-top]");
  function onScroll() {
    var y = window.scrollY;
    // ngưỡng trễ để header không giật qua lại khi đổi chiều cao
    if (y > 90) header.classList.add("is-stuck"); else if (y < 20) header.classList.remove("is-stuck");
    if (top) top.classList.toggle("is-visible", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  function setNav(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
    toggle.innerHTML = D.icon(open ? "close" : "menu");
    document.body.style.overflow = open ? "hidden" : "";
  }
  toggle.addEventListener("click", function () { setNav(!nav.classList.contains("is-open")); });
  window.matchMedia("(min-width: 1121px)").addEventListener("change", function (e) { if (e.matches) setNav(false); });
  var mega = $(".has-mega"), sub = $(".sub-toggle");
  sub.addEventListener("click", function () { sub.setAttribute("aria-expanded", mega.classList.toggle("is-open")); });
  mega.addEventListener("mouseleave", function () { mega.classList.remove("is-dismissed"); });
  mega.addEventListener("focusout", function (e) { if (!mega.contains(e.relatedTarget)) mega.classList.remove("is-dismissed"); });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (nav.classList.contains("is-open")) { setNav(false); toggle.focus(); }
    if (mega.contains(document.activeElement) || mega.matches(":hover")) mega.classList.add("is-dismissed");
  });

  /* Zalo: chỉ mở liên kết chính thức */
  function zalo() {
    var c = D.data.config;
    if (c.zaloUrl) { window.open(c.zaloUrl, "_blank", "noopener"); return; }
    var m = D.modal('<div class="form-card"><h2>Zalo đang được xác nhận</h2><p>Liên kết Zalo chính thức chưa được cập nhật. Bạn có thể gọi hoặc sao chép số hotline để liên hệ.</p><p class="hero-actions" style="margin-top:20px"><a class="btn btn-primary" href="tel:' + c.phone + '">' + D.icon("phone") + "Gọi " + c.phoneText + '</a><button type="button" class="btn btn-outline" data-copy>' + D.icon("copy") + "Sao chép số</button></p></div>", "", "Liên hệ Zalo");
    $("[data-copy]", m.el).addEventListener("click", function () { D.copy(c.phone, "Đã sao chép số " + c.phoneText); });
  }
  D.copy = function (text, ok) {
    var fail = function () { D.toast("Không sao chép được. Vui lòng sao chép thủ công: " + text, "err"); };
    if (!navigator.clipboard) return fail();
    navigator.clipboard.writeText(text).then(function () { D.toast(ok); }, fail);
  };

  document.addEventListener("click", function (e) {
    var t = e.target;
    if (t.closest("[data-zalo]")) return zalo();
    if (t.closest("[data-top]")) return window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    var acc = t.closest(".acc-btn");
    if (acc) {
      var item = acc.closest(".acc-item"), open = !item.classList.contains("is-open");
      $$(".acc-item", item.parentNode).forEach(function (i) { i.classList.remove("is-open"); $(".acc-btn", i).setAttribute("aria-expanded", "false"); });
      item.classList.toggle("is-open", open);
      acc.setAttribute("aria-expanded", open);
      return;
    }
    if (nav.classList.contains("is-open") && t.closest(".main-nav a, .main-nav [data-book]")) setNav(false);
    /* Chuyển trang nhẹ cho liên kết nội bộ */
    var a = t.closest("a[href]");
    if (!a || reduce || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target || a.hasAttribute("download")) return;
    var href = a.getAttribute("href");
    if (/^(#|tel:|mailto:|https?:)/.test(href)) return;
    e.preventDefault();
    document.body.classList.add("is-leaving");
    setTimeout(function () { window.location.href = a.href; }, 170);
  });
  window.addEventListener("pageshow", function () { document.body.classList.remove("is-leaving"); });

  /* Carousel đánh giá (Swiper) */
  if (window.Swiper && $(".reviews-swiper")) {
    new window.Swiper(".reviews-swiper", {
      slidesPerView: 1, spaceBetween: 16, speed: reduce ? 0 : 550, a11y: { enabled: true },
      breakpoints: { 641: { slidesPerView: 2, spaceBetween: 20 }, 1025: { slidesPerView: 3, spaceBetween: 24 } },
      navigation: { prevEl: ".rv-prev", nextEl: ".rv-next" },
      pagination: { el: ".rv-dots", clickable: true, bulletElement: "button" }
    });
  }

  /* Banner trang chủ: tự chuyển mỗi 3 giây, có nút tạm dừng */
  if (window.Swiper && $(".banner-swiper")) {
    var banner = new window.Swiper(".banner-swiper", {
      loop: true, speed: reduce ? 0 : 700, a11y: { enabled: true, prevSlideMessage: "Banner trước", nextSlideMessage: "Banner tiếp theo" },
      autoplay: reduce ? false : { delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true },
      keyboard: { enabled: true },
      navigation: { prevEl: ".bn-prev", nextEl: ".bn-next" },
      pagination: { el: ".bn-dots", clickable: true, bulletElement: "button" }
    });
    /* Nạp sẵn ảnh slide trước và slide kế tiếp: chuyển slide không trống ảnh, không tải cả sáu banner ngay lúc đầu */
    var slideCount = $$(".hero-slide").length;
    var preload = function () {
      [-1, 0, 1].forEach(function (step) {
        var k = (banner.realIndex + step + slideCount) % slideCount;
        $$('.hero-slide[data-swiper-slide-index="' + k + '"] img').forEach(function (i) { i.loading = "eager"; });
      });
    };
    var warm = function () { preload(); banner.on("slideChange", preload); };
    if (document.readyState === "complete") warm(); else window.addEventListener("load", warm);
    var pauseBtn = $("[data-pause]");
    if (pauseBtn) {
      if (reduce) { pauseBtn.hidden = true; }
      pauseBtn.addEventListener("click", function () {
        var paused = pauseBtn.classList.toggle("is-paused");
        if (paused) banner.autoplay.stop(); else banner.autoplay.start();
        pauseBtn.setAttribute("aria-label", paused ? "Tiếp tục tự chuyển banner" : "Tạm dừng tự chuyển banner");
      });
    }
  }

  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* Ảnh lỗi: thay bằng logo trên nền nhạt */
  function fallback(img) {
    if (img.dataset.fallback) return;
    img.dataset.fallback = "1";
    img.src = D.base + "assets/images/logo/logo.webp";
    img.style.objectFit = "contain";
  }
  document.addEventListener("error", function (e) { if (e.target.tagName === "IMG") fallback(e.target); }, true);
  $$("img").forEach(function (i) { if (i.complete && i.getAttribute("src") && !i.naturalWidth && i.loading !== "lazy") fallback(i); });
})();
