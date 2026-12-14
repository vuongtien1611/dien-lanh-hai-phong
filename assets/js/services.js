/* Trang danh mục: tìm kiếm và lọc dịch vụ */
(function () {
  "use strict";
  var D = window.DLHP, $ = D.$, $$ = D.$$;
  var box = $("[data-service-browser]");
  if (!box) return;
  var fold = function (s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d"); };
  var groups = { "dieu-hoa": "lanh", "binh-nong-lanh": "lanh", "tu-lanh": "lanh", "may-giat": "gia-dung", "lo-vi-song": "gia-dung", "gia-dung": "gia-dung", "dien-nuoc": "dien-nuoc" };
  var search = $("[data-service-search]", box), group = "";
  var text = {};
  D.data.services.forEach(function (s) {
    text[s.key] = fold([s.name, s.summary, s.signs.join(" "), s.items.map(function (i) { return i[0]; }).join(" ")].join(" "));
  });
  function apply() {
    var q = fold(search.value.trim()), n = 0;
    $$("[data-svc]", box).forEach(function (card) {
      var k = card.dataset.svc, ok = (!group || groups[k] === group) && (!q || text[k].indexOf(q) > -1);
      card.hidden = !ok;
      if (ok) { n++; card.classList.add("in", "done"); }
    });
    $("[data-empty]", box).hidden = n > 0;
    $("[data-more]", box).hidden = !!(group || q);
  }
  search.addEventListener("input", apply);
  $$("[data-group]", box).forEach(function (b) {
    b.addEventListener("click", function () {
      group = b.dataset.group;
      $$("[data-group]", box).forEach(function (x) { x.classList.toggle("is-active", x === b); });
      apply();
    });
  });
})();
