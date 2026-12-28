/* Cơ sở: tìm kiếm, lọc khu vực, Google Maps, trang chi tiết */
(function () {
  "use strict";
  var D = window.DLHP, $ = D.$, $$ = D.$$;
  var list = D.data.branches, key = D.data.config.googleMapsApiKey;
  var byId = function (id) { return list.filter(function (b) { return b.id === +id; })[0]; };
  var hasCoords = function (b) { return b.lat != null && b.lng != null; };
  var query = function (b) { return hasCoords(b) ? b.lat + "," + b.lng : b.mapQuery; };
  var dirUrl = function (b) { return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(query(b)); };

  function info(b) {
    return "<span><b>" + D.esc(b.name) + "</b><br>" + D.esc(b.official ? b.address : b.mapQuery ? "Bản đồ hiển thị khu vực, chưa phải vị trí chính xác" : b.address) + "</span>" +
      (b.official ? '<a class="btn btn-primary btn-sm" target="_blank" rel="noopener" href="' + dirUrl(b) + '">Chỉ đường</a>' : '<button type="button" class="btn btn-ghost btn-sm" data-book data-branch-id="' + b.id + '">Đặt lịch</button>');
  }

  function showMap(box, b) {
    if (!query(b)) {
      box.innerHTML = '<div class="map-empty">' + D.icon("pin") + "<b>" + D.esc(b.name) + '</b><span class="muted">Chưa có địa chỉ nên chưa thể hiển thị bản đồ.</span></div>';
      box._map = null;
      return;
    }
    if (key && hasCoords(b)) return apiMap(box, b);
    box.innerHTML = '<iframe title="Bản đồ ' + D.esc(b.name) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=' + encodeURIComponent(query(b)) + "&z=" + (b.official ? 16 : 13) + '&output=embed"></iframe><div class="map-note">' + info(b) + "</div>";
    var pins = list.filter(hasCoords);
    if (pins.length) {
      var layer = document.createElement("div");
      layer.className = "map-markers";
      layer.innerHTML = pins.map(function (p) { return '<button type="button" data-marker="' + p.id + '">' + D.icon("pin") + D.esc(p.name) + "</button>"; }).join("");
      layer.addEventListener("click", function (e) { var m = e.target.closest("[data-marker]"); if (m) showMap(box, byId(m.dataset.marker)); });
      box.appendChild(layer);
    }
  }

  /* Khi có API key + toạ độ: nhiều marker kèm InfoWindow */
  var loading;
  function loadApi() {
    return loading || (loading = new Promise(function (ok, fail) {
      var s = document.createElement("script");
      s.src = "https://maps.googleapis.com/maps/api/js?key=" + encodeURIComponent(key);
      s.onload = ok;
      s.onerror = fail;
      document.head.appendChild(s);
    }));
  }
  function apiMap(box, b) {
    loadApi().then(function () {
      var g = window.google.maps;
      if (!box._map) {
        box.innerHTML = '<div class="map-canvas"></div>';
        var map = new g.Map($(".map-canvas", box), { zoom: 14, center: { lat: b.lat, lng: b.lng } });
        var win = new g.InfoWindow(), markers = {};
        list.filter(hasCoords).forEach(function (p) {
          var mk = new g.Marker({ position: { lat: p.lat, lng: p.lng }, map: map, title: p.name });
          mk.addListener("click", function () { win.setContent(info(p)); win.open(map, mk); });
          markers[p.id] = mk;
        });
        box._map = { map: map, win: win, markers: markers };
      }
      box._map.map.panTo({ lat: b.lat, lng: b.lng });
      box._map.win.setContent(info(b));
      box._map.win.open(box._map.map, box._map.markers[b.id]);
    }, function () { D.toast("Không tải được Google Maps.", "err"); });
  }

  /* Store locator */
  var fold = function (s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d"); };
  $$("[data-locator]").forEach(function (root) {
    var box = $("[data-map]", root), wrap = $("[data-branch-list]", root), search = $("[data-branch-search]", root), area = "";
    function select(el) {
      $$(".branch-item", wrap).forEach(function (i) { i.classList.toggle("is-active", i === el); });
      showMap(box, byId(el.dataset.branch));
    }
    wrap.addEventListener("click", function (e) {
      var item = e.target.closest(".branch-item");
      if (item && !e.target.closest("a, button")) select(item);
    });
    wrap.addEventListener("keydown", function (e) {
      if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("branch-item")) { e.preventDefault(); select(e.target); }
    });
    function filter() {
      var q = fold(search.value.trim());
      var rows = list.filter(function (b) { return (!area || b.area === area) && (!q || fold(b.name + " " + b.area + " " + b.address).indexOf(q) > -1); });
      wrap.innerHTML = rows.length ? rows.map(function (b) { return D.branchItem(b, D.base); }).join("") : '<p class="empty-state">Không tìm thấy cơ sở phù hợp.</p>';
    }
    search.addEventListener("input", filter);
    // Tự hiển thị cơ sở đầu tiên khi khối bản đồ cuộn tới
    if ("IntersectionObserver" in window) {
      var seen = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return;
        seen.disconnect();
        var first = $(".branch-item", wrap);
        if (first && !$(".branch-item.is-active", wrap)) select(first);
      }, { rootMargin: "120px" });
      seen.observe(box);
    }
    $$("[data-area]", root).forEach(function (c) {
      c.addEventListener("click", function () {
        area = c.dataset.area;
        $$("[data-area]", root).forEach(function (x) { x.classList.toggle("is-active", x === c); });
        filter();
      });
    });
  });

  /* Trang chi tiết cơ sở: ?id= */
  var detail = $("[data-branch-detail]");
  if (detail) {
    var b = byId(new URLSearchParams(location.search).get("id")) || list[0];
    var wanted = new URLSearchParams(location.search).get("id");
    if (wanted) D.setHead(D.pageTitle(b.name), "", b.id);
    $("[data-bd-name] .mask > span").textContent = b.name;
    $(".breadcrumb li:last-child").textContent = b.name;
    $("[data-bd-address]").textContent = b.address;
    $("[data-bd-img]").src = D.base + "assets/images/branches/service-" + ["aircon", "electrical", "appliance"][(b.id - 1) % 3] + ".webp";
    $("[data-bd-book]").dataset.branchId = b.id;
    var sel = $("main form[data-booking] [name=branch]");
    if (sel) sel.value = b.id;
    showMap($("[data-map]", detail), b);
    $("[data-bd-directions]").innerHTML = b.official
      ? '<a class="btn btn-primary" target="_blank" rel="noopener" href="' + dirUrl(b) + '">' + D.icon("route") + "Chỉ đường bằng Google Maps</a>"
      : '<span class="muted">Chỉ đường sẽ khả dụng khi cơ sở có địa chỉ chính thức.</span>';
  }
})();
