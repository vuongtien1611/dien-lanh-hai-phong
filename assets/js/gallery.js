/* Thư viện ảnh: lọc theo danh mục, lightbox trước/sau, phím mũi tên, Escape */
(function () {
  "use strict";
  var D = window.DLHP, $ = D.$, $$ = D.$$;
  $$("[data-gallery]").forEach(function (root) {
    var grid = $(".gallery-grid", root);
    $$("[data-filter]", root).forEach(function (chip) {
      chip.addEventListener("click", function () {
        var cat = chip.dataset.filter;
        $$("[data-filter]", root).forEach(function (c) { c.classList.toggle("is-active", c === chip); });
        grid.classList.toggle("is-filtered", !!cat);
        $$(".g-item", root).forEach(function (i) { i.classList.toggle("is-hidden", !!cat && i.dataset.cat !== cat); });
      });
    });

    root.addEventListener("click", function (e) {
      var item = e.target.closest(".g-item");
      if (!item) return;
      var items = $$(".g-item:not(.is-hidden)", root), i = items.indexOf(item);
      var m = D.modal('<figure><img alt=""><figcaption aria-live="polite"></figcaption></figure><div class="lb-nav"><button type="button" class="round-btn" data-step="-1" aria-label="Ảnh trước">' + D.icon("left") + '</button><button type="button" class="round-btn" data-step="1" aria-label="Ảnh sau">' + D.icon("right") + "</button></div>", "lightbox", "Xem ảnh");
      var img = $("img", m.el), cap = $("figcaption", m.el);
      function show(step) {
        i = (i + step + items.length) % items.length;
        img.src = items[i].dataset.full;
        img.alt = items[i].dataset.title;
        cap.textContent = items[i].dataset.title + " · " + (i + 1) + "/" + items.length;
        // nạp sẵn ảnh kế bên để chuyển không bị trễ
        [1, -1].forEach(function (d) { new Image().src = items[(i + d + items.length) % items.length].dataset.full; });
      }
      show(0);
      m.el.addEventListener("click", function (ev) { var b = ev.target.closest("[data-step]"); if (b) show(+b.dataset.step); });
      function key(ev) {
        if (!m.el.classList.contains("is-open")) return document.removeEventListener("keydown", key);
        if (ev.key === "ArrowLeft") show(-1);
        if (ev.key === "ArrowRight") show(1);
      }
      document.addEventListener("keydown", key);
      var x = null;
      img.addEventListener("pointerdown", function (ev) { x = ev.clientX; ev.preventDefault(); });
      img.addEventListener("pointerup", function (ev) { if (x !== null && Math.abs(ev.clientX - x) > 40) show(ev.clientX < x ? 1 : -1); x = null; });
    });
  });
})();
