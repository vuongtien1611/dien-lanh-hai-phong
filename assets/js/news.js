/* Tin tức: lọc, tìm kiếm, phân trang; chi tiết bài viết, mục lục, chia sẻ */
(function () {
  "use strict";
  var D = window.DLHP, $ = D.$, $$ = D.$$;
  var posts = D.data.posts;
  var fold = function (s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d"); };

  var news = $("[data-news]");
  if (news) {
    var PER = 4, page = 1, cat = "", search = $("[data-news-search]"), list = $("[data-news-list]"), pager = $("[data-news-pages]");
    var render = function () {
      var q = fold(search.value.trim());
      var rows = posts.filter(function (p) { return (!cat || p.category === cat) && (!q || fold(p.title + " " + p.excerpt).indexOf(q) > -1); });
      var total = Math.ceil(rows.length / PER);
      page = Math.min(page, total || 1);
      list.innerHTML = rows.length ? rows.slice((page - 1) * PER, page * PER).map(function (p) { return D.postCard(p, D.base); }).join("") : '<p class="empty-state">Chưa có bài viết phù hợp.</p>';
      pager.innerHTML = "";
      for (var i = 1; total > 1 && i <= total; i++) pager.insertAdjacentHTML("beforeend", '<button type="button" data-page="' + i + '"' + (i === page ? ' class="is-active" aria-current="page"' : "") + ' aria-label="Trang ' + i + '">' + i + "</button>");
      D.observe(list);
    };
    search.addEventListener("input", function () { page = 1; render(); });
    $$("[data-cat]", news).forEach(function (c) {
      c.addEventListener("click", function () {
        cat = c.dataset.cat;
        page = 1;
        $$("[data-cat]", news).forEach(function (x) { x.classList.toggle("is-active", x === c); });
        render();
      });
    });
    pager.addEventListener("click", function (e) {
      var b = e.target.closest("[data-page]");
      if (!b) return;
      page = +b.dataset.page;
      render();
      news.scrollIntoView({ behavior: "smooth" });
    });
    render();
  }

  var art = $("[data-article]");
  if (art) {
    var id = new URLSearchParams(location.search).get("id");
    var p = posts.filter(function (x) { return x.slug === id; })[0] || posts[0];
    if (p !== posts[0]) {
      var n = 0, e = D.esc;
      document.title = p.title + " | Điện Lạnh Hải Phòng";
      $('meta[name="description"]').content = p.excerpt;
      var ld = $('script[type="application/ld+json"]');
      if (ld) {
        var j = JSON.parse(ld.textContent);
        j["@graph"].forEach(function (g) { if (g["@type"] === "Article") { g.headline = p.title; g.datePublished = p.date; g.image = g.image.replace(/blog\/.*$/, "blog/" + p.image + ".webp"); } });
        ld.textContent = JSON.stringify(j);
      }
      $("[data-a-title] .mask > span").textContent = p.title;
      $("[data-a-cat]").textContent = p.category;
      $("[data-a-meta]").textContent = "Đăng ngày " + D.fmtDate(p.date);
      $("[data-a-img]").src = D.img(p.image, "blog", D.base);
      $("[data-a-book]").dataset.service = p.service;
      $("[data-a-body]").innerHTML = "<p><strong>" + e(p.excerpt) + "</strong></p>" + p.body.map(function (b) {
        if (b[0] === "h2") return '<h2 id="muc-' + ++n + '">' + e(b[1]) + "</h2>";
        if (b[0] === "ul") return "<ul>" + b[1].map(function (x) { return "<li>" + e(x) + "</li>"; }).join("") + "</ul>";
        if (b[0] === "img") return '<figure><img loading="lazy" src="' + D.img(b[1], "gallery", D.base) + '" alt="' + e(b[2]) + '" width="800" height="600"><figcaption>' + e(b[2]) + " (ảnh minh họa)</figcaption></figure>";
        return "<p>" + e(b[1]) + "</p>";
      }).join("");
      var rel = posts.filter(function (x) { return x !== p; }).sort(function (a, b) { return (b.category === p.category) - (a.category === p.category); }).slice(0, 3);
      var box = $("[data-a-related]");
      box.innerHTML = rel.map(function (x) { return D.postCard(x, D.base); }).join("");
      D.observe(box);
    }
    /* Mục lục tự động từ các H2 */
    var heads = $$("[data-a-body] h2"), toc = $("[data-toc]");
    toc.innerHTML = heads.map(function (h) { return '<a href="#' + h.id + '">' + D.esc(h.textContent) + "</a>"; }).join("");
    if ("IntersectionObserver" in window) {
      var spy = new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          if (en.isIntersecting) $$("a", toc).forEach(function (a) { a.classList.toggle("is-active", a.hash === "#" + en.target.id); });
        });
      }, { rootMargin: "-100px 0px -60% 0px" });
      heads.forEach(function (h) { spy.observe(h); });
    }
    $$("[data-share]").forEach(function (b) {
      b.addEventListener("click", function () {
        var url = location.href;
        if (b.dataset.share === "facebook") window.open("https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url), "_blank", "noopener,width=640,height=560");
        else if (b.dataset.share === "native" && navigator.share) navigator.share({ title: document.title, url: url }).catch(function () {});
        else D.copy(url, "Đã sao chép liên kết bài viết.");
      });
    });
  }
})();
