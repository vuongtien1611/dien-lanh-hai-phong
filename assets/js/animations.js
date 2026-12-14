/* Hiệu ứng cuộn: IntersectionObserver cho reveal/counter, GSAP ScrollTrigger cho parallax */
(function () {
  "use strict";
  var D = window.DLHP;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canObserve = "IntersectionObserver" in window && !reduce;

  function count(el) {
    var end = +el.dataset.count, start = null;
    (function tick(t) {
      if (start === null) start = t || null;
      var k = start === null ? 0 : Math.min((t - start) / 1200, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(tick);
    })();
  }

  var io = canObserve && new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target;
      io.unobserve(el);
      el.classList.add("in");
      if (el.dataset.count) count(el);
      var delay = parseInt(el.style.getPropertyValue("--delay"), 10) || 0;
      setTimeout(function () { el.classList.add("done"); }, delay + 800);
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });

  D.observe = function (root) {
    var els = D.$$("[data-reveal], [data-count], [data-timeline], .in-load, h2 .mask", root);
    els.forEach(function (el) {
      if (io) io.observe(el);
      else el.classList.add("in", "done");
    });
  };

  // Tiêu đề H2 của mỗi section: hiện theo mask
  D.$$(".section-head h2, .why-grid h2, .editorial h2, .booking-intro h2").forEach(function (h) {
    if (reduce || !h.textContent.trim()) return;
    h.innerHTML = '<span class="mask"><span>' + h.innerHTML + "</span></span>";
  });
  D.observe(document);

  if (!reduce && window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.gsap.matchMedia().add("(min-width: 901px)", function () {
      D.$$("[data-parallax]").forEach(function (el) {
        var d = +el.dataset.parallax || 16;
        window.gsap.fromTo(el, { y: -d, scale: el.closest(".media") ? 1.08 : 1 }, {
          y: d, ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: 0.6 }
        });
      });
    });
    window.addEventListener("load", function () { window.ScrollTrigger.refresh(); });
  }
})();
