/* Bảng giá: tab, tìm kiếm (không phân biệt dấu), lọc đơn vị */
(function () {
  "use strict";
  var D = window.DLHP, $ = D.$, $$ = D.$$;
  D.fold = function (s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d"); };

  $$("[data-price-board]").forEach(function (board) {
    var active = board.dataset.active;
    var search = $("[data-price-search]", board), all = $("[data-price-all]", board), unit = $("[data-price-unit]", board), panel = $("[data-price-panel]", board), tabs = $$("[role=tab]", board);

    D.data.prices.map(function (p) { return p.unit; }).filter(function (u, i, a) { return a.indexOf(u) === i; }).sort().forEach(function (u) {
      unit.add(new Option(u, u));
    });

    function render() {
      var q = D.fold(search.value.trim());
      var rows = D.data.prices.filter(function (p) {
        return (all.checked || p.service === active) && (!unit.value || p.unit === unit.value) && (!q || D.fold(p.name + " " + p.note).indexOf(q) > -1);
      });
      $("tbody", panel).innerHTML = D.priceRows(rows);
    }
    function select(key) {
      active = key;
      all.checked = false;
      tabs.forEach(function (t) {
        var on = t.dataset.tab === key;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", on);
        t.tabIndex = on ? 0 : -1;
        if (on) t.parentNode.scrollTo({ left: t.offsetLeft - t.parentNode.offsetLeft - 12, behavior: "smooth" });
      });
      render();
    }
    tabs.forEach(function (t, i) {
      t.tabIndex = t.dataset.tab === active ? 0 : -1;
      t.addEventListener("click", function () { select(t.dataset.tab); });
      t.addEventListener("keydown", function (e) {
        var step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (!step) return;
        e.preventDefault();
        var n = tabs[(i + step + tabs.length) % tabs.length];
        n.focus();
        select(n.dataset.tab);
      });
    });
    search.addEventListener("input", render);
    all.addEventListener("change", render);
    unit.addEventListener("change", render);

    var want = new URLSearchParams(location.search).get("nhom");
    if (want && D.data.services.some(function (s) { return s.key === want; })) select(want);
  });
})();
