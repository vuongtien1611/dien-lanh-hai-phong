// Sinh toàn bộ trang HTML tĩnh từ assets/js/data.js. Chạy: node tools/build.mjs
import { writeFileSync, mkdirSync, existsSync } from "node:fs";
import "../assets/js/data.js";
import "../assets/js/icons.js";
import "../assets/js/components.js";

const D = globalThis.DLHP;
const { data, icon, esc } = D;
const { config: C, services, branches, posts, faqs, process: steps, values, reviews, gallery, galleryCats, categories } = data;
const ROOT = new URL("../", import.meta.url);
const SITE = (C.siteUrl || "https://www.example.com").replace(/\/$/, "");
const pages = [];

const NAV = [
  ["home", "Trang chủ", "index.html"], ["about", "Giới thiệu", "gioi-thieu.html"], ["services", "Dịch vụ sửa chữa", "dich-vu.html"],
  ["price", "Bảng báo giá", "bang-bao-gia.html"], ["branches", "Hệ thống cơ sở", "he-thong-co-so.html"], ["news", "Tin tức", "tin-tuc.html"],
  ["contact", "Liên hệ – Đặt lịch", "lien-he.html"]
];

const BUILD = Date.now().toString(36);

/* src kèm srcset khi có bản nhỏ (tools/responsive_images.py). Ảnh trong khung cắt cover: khai 900px để máy thường lấy bản 960, máy nét cao lấy bản gốc. */
function img(base, path, sizes = "900px") {
  const small = path.replace(/\.webp$/, "-w960.webp");
  const srcset = existsSync(new URL(small, ROOT)) ? ` srcset="${base}${small} 960w, ${base}${path} 1920w" sizes="${sizes}"` : "";
  return `src="${base}${path}"${srcset}`;
}

/* ---------- Khung trang ---------- */
function header(base, active) {
  const mega = services.map((s) => `<a class="mega-link" href="${base}dich-vu/${s.slug}.html">${icon(s.icon)}<span><strong>${esc(s.name)}</strong><small>${esc(s.summary)}</small></span></a>`).join("");
  const items = NAV.map(([id, label, url]) => {
    const link = `<a class="nav-link" href="${base}${url}"${id === active ? ' aria-current="page"' : ""}>${label}${id === "services" ? icon("down") : ""}</a>`;
    if (id !== "services") return `<li>${link}</li>`;
    return `<li class="has-mega">${link}<button type="button" class="sub-toggle" aria-expanded="false" aria-label="Mở danh sách dịch vụ">${icon("down")}</button>
      <div class="mega"><div class="container"><div class="mega-inner">${mega}
      <div class="mega-promo"><img loading="lazy" src="${base}assets/images/ai/team-sm.webp" alt="Ảnh minh họa: kỹ thuật viên trao đổi công việc" width="1024" height="576"><strong>Chưa rõ thiết bị hỏng ở đâu?</strong><span>Mô tả triệu chứng, kỹ thuật viên sẽ kiểm tra và tư vấn.</span><button type="button" class="btn btn-light btn-sm" data-book>Đặt lịch kiểm tra${icon("arrow")}</button></div></div></div></div></li>`;
  }).join("\n");
  return `<a class="skip-link" href="#main">Bỏ qua đến nội dung</a>
<div class="topbar"><div class="container">
  <ul><li>${icon("pin")}Phục vụ tại Hải Phòng</li><li>${icon("route")}Hệ thống 8 cơ sở</li>${C.workingHours ? `<li class="t-hide">${icon("clock")}${esc(C.workingHours)}</li>` : ""}</ul>
  <ul><li class="t-hide"><a href="${base}chinh-sach-bao-hanh.html">Chính sách bảo hành</a></li><li>${icon("phone")}Hotline: <a href="tel:${C.phone}">${C.phoneText}</a></li>${C.social.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a></li>`).join("")}</ul>
</div></div>
<header class="site-header"><div class="container header-inner">
  <a class="brand" href="${base}index.html"><img src="${base}assets/images/logo/logo.webp" srcset="${base}assets/images/logo/logo-320.webp 320w, ${base}assets/images/logo/logo.webp 480w" sizes="92px" alt="Điện Lạnh Hải Phòng – Trang chủ" width="480" height="381"></a>
  <nav class="main-nav" id="main-nav" aria-label="Menu chính"><ul>${items}</ul></nav>
  <div class="header-cta">
    <a class="header-phone" href="tel:${C.phone}">${icon("phone")}<span><small>Hotline</small><b>${C.phoneText}</b></span></a>
    <button type="button" class="btn btn-primary btn-sm" data-book>${icon("calendar")}Đặt lịch</button>
  </div>
  <button type="button" class="nav-toggle" aria-controls="main-nav" aria-expanded="false" aria-label="Mở menu">${icon("menu")}</button>
</div></header>`;
}

function footer(base) {
  return `<footer class="site-footer">${swoosh("swoosh-footer")}<div class="container footer-grid">
  <div><a class="footer-logo" href="${base}index.html"><img loading="lazy" src="${base}assets/images/logo/logo.webp" srcset="${base}assets/images/logo/logo-320.webp 320w, ${base}assets/images/logo/logo.webp 480w" sizes="120px" alt="Logo Điện Lạnh Hải Phòng" width="480" height="381"></a>
    <p>Sửa chữa, lắp đặt, bảo dưỡng thiết bị điện lạnh, sửa ống nước và rò rỉ âm tại Hải Phòng.</p></div>
  <div><h2>Dịch vụ</h2><ul>${services.map((s) => `<li><a href="${base}dich-vu/${s.slug}.html">Sửa ${esc(s.tab.toLowerCase())}</a></li>`).join("")}</ul></div>
  <div><h2>Liên kết nhanh</h2><ul>${NAV.map(([, l, u]) => `<li><a href="${base}${u}">${l}</a></li>`).join("")}</ul></div>
  <div><h2>Liên hệ</h2><a class="footer-hotline" href="tel:${C.phone}">${C.phoneText}</a>
    <ul><li>Khu vực hoạt động: Hải Phòng</li><li>Hệ thống 8 cơ sở</li>${C.email ? `<li><a href="mailto:${C.email}">${C.email}</a></li>` : ""}<li><a href="${base}chinh-sach-bao-hanh.html">Chính sách bảo hành</a></li><li><a href="${base}chinh-sach-bao-mat.html">Chính sách bảo mật thông tin</a></li>${C.social.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a></li>`).join("")}</ul></div>
</div>
<div class="footer-bottom"><div class="container"><span>© <span data-year>2026</span> Điện Lạnh Hải Phòng.</span><span>Hình ảnh trên website là ảnh minh họa, chưa phải ảnh hoạt động thực tế.</span></div></div></footer>
<div class="quick-contact" aria-label="Liên hệ nhanh">
  <a class="qc-call" href="tel:${C.phone}" aria-label="Gọi hotline ${C.phoneText}">${icon("phone")}<span>Gọi ${C.phoneText}</span></a>
  <button type="button" data-zalo aria-label="Chat Zalo">${icon("chat")}<span>Chat Zalo</span></button>
  <button type="button" data-book aria-label="Đặt lịch sửa chữa">${icon("calendar")}<span>Đặt lịch sửa chữa</span></button>
  <button type="button" class="to-top" data-top aria-label="Lên đầu trang">${icon("arrowUp")}<span>Lên đầu trang</span></button>
</div>
<nav class="mobile-bar" aria-label="Liên hệ nhanh trên di động">
  <a href="tel:${C.phone}">${icon("phone")}Gọi ngay</a>
  <button type="button" data-zalo>${icon("chat")}Chat Zalo</button>
  <button type="button" class="primary" data-book>${icon("calendar")}Đặt lịch</button>
</nav>`;
}

const localBusiness = () => ({
  "@type": "LocalBusiness", "@id": SITE + "/#business", name: C.brand, telephone: "+84" + C.phone.slice(1),
  url: SITE + "/", image: SITE + "/assets/images/logo/og-image.jpg", areaServed: { "@type": "City", name: "Hải Phòng" }
});

function page({ file, title, desc, active, body, crumbs, schema = [], scripts = [], swiper = false, og = "website", noindex = false, absBase = false }) {
  const depth = file.split("/").length - 1;
  const base = absBase ? "" : "../".repeat(depth);
  const url = SITE + "/" + (file === "index.html" ? "" : file);
  const graph = [...schema];
  if (crumbs) graph.push({ "@type": "BreadcrumbList", itemListElement: [["Trang chủ", ""], ...crumbs].map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: SITE + "/" + (u ?? file) })) });
  const html = `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">${absBase ? `\n<script>if (location.protocol !== "file:") document.write('<base href="/">')</script>` : ""}
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex">\n' : ""}${C.siteUrl && !noindex ? `<link rel="canonical" href="${url}">\n<link rel="alternate" hreflang="vi" href="${url}">\n<link rel="alternate" hreflang="x-default" href="${url}">\n` : ""}<meta property="og:type" content="${og}">
<meta property="og:locale" content="vi_VN">
<meta property="og:site_name" content="${C.brand}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/assets/images/logo/og-image.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#081F5C">
<link rel="icon" href="${base}assets/images/logo/favicon.ico" sizes="48x48">
<link rel="icon" type="image/png" sizes="96x96" href="${base}assets/images/logo/favicon-96.png">
<link rel="apple-touch-icon" href="${base}assets/images/logo/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap">
${swiper ? `<link rel="stylesheet" href="${base}assets/vendor/swiper-bundle.min.css">\n` : ""}${["variables", "base", "components", "layout", "pages", "animations", "responsive"].map((n) => `<link rel="stylesheet" href="${base}assets/css/${n}.css?v=${BUILD}">`).join("\n")}
<script>document.documentElement.classList.add("js")</script>
${C.gaId ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${C.gaId}"></script>\n<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","${C.gaId}")</script>\n` : ""}${graph.length ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph })}</script>` : ""}
</head>
<body data-base="${base}">
${header(base, active)}
<main id="main">
${body(base)}
</main>
${footer(base)}
<script defer src="${base}assets/vendor/gsap.min.js"></script>
<script defer src="${base}assets/vendor/ScrollTrigger.min.js"></script>
${swiper ? `<script defer src="${base}assets/vendor/swiper-bundle.min.js"></script>\n` : ""}${["data", "icons", "components", "main", "animations", "booking", ...scripts].map((n) => `<script defer src="${base}assets/js/${n}.js?v=${BUILD}"></script>`).join("\n")}
</body>
</html>
`;
  const out = new URL(file, ROOT);
  mkdirSync(new URL("./", out), { recursive: true });
  writeFileSync(out, html.replaceAll("{{base}}", base));
  if (!noindex) pages.push(file);
}

/* ---------- Khối dùng lại ---------- */
// Đường cong nhận diện lấy từ vòng quỹ đạo quanh chữ HP trong logo
function swoosh(cls = "") {
  return `<svg class="swoosh ${cls}" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path class="sw-fill" d="M0 92C300 128 640 112 920 70S1300 4 1440 22V121H0Z"/><path class="sw-line" d="M0 80C300 116 640 100 920 58S1300 -8 1440 10"/><path class="sw-thin" d="M180 100C520 126 800 92 1040 54S1330 22 1440 40"/></svg>`;
}
const flakeMark = `<svg class="flake-mark" viewBox="-50 -50 100 100" aria-hidden="true">${[0, 60, 120, 180, 240, 300].map((a) => `<path d="M0 0V-44M0 -26l-12 -12M0 -26l12 -12" transform="rotate(${a})"/>`).join("")}</svg>`;
const lines = (arr) => arr.map((t, i) => `<span class="mask" style="--delay:${i * 130}ms"><span>${t}</span></span>`).join("");
const head = (title, desc, extra = "", cls = "") => `<div class="section-head ${cls}" data-reveal><div><h2>${title}</h2>${desc ? `<p>${desc}</p>` : ""}</div>${extra}</div>`;
const headPlain = (title, desc) => `<div class="section-head" data-reveal><h2>${title}</h2>${desc ? `<p>${desc}</p>` : ""}</div>`;
const crumbNav = (base, crumbs) => `<nav class="breadcrumb" aria-label="Breadcrumb"><ol><li><a href="${base}index.html">Trang chủ</a></li>${crumbs.map(([n, u], i) => i === crumbs.length - 1 ? `<li aria-current="page">${esc(n)}</li>` : `<li><a href="${base}${u}">${esc(n)}</a></li>`).join("")}</ol></nav>`;
const branchPhoto = (i) => `assets/images/branches/service-${["aircon", "electrical", "appliance"][i % 3]}.webp`;
const directory = (base, items) => `<ul class="directory">${items.map(([no, name, note, url], i) => `<li data-reveal style="--delay:${(i % 2) * 90}ms"><a href="${base}${url}"><span class="dir-no">${no}</span><span><b>${name}</b><small>${note}</small></span>${icon("arrow")}</a></li>`).join("")}</ul>`;

function pageHero(base, { crumbs, eyebrow, h1, lead, image, actions = "", h1Attr = "", focus = "70% 30%" }) {
  return `<section class="page-hero${image ? " has-photo" : ""}">
  ${image ? `<figure class="page-hero-media"><img src="${base}${image}" alt="${esc(crumbs.at(-1)[0])}" width="2048" height="1152" style="object-position:${focus}" data-parallax="14" fetchpriority="high"></figure>` : flakeMark}
  <div class="container">${crumbNav(base, crumbs)}<div class="page-hero-copy in-load"><p class="eyebrow">${eyebrow}</p><h1${h1Attr}>${lines([h1.replace("tại Hải Phòng", '<span class="nowrap">tại Hải Phòng</span>')])}</h1>${lead ? `<p class="lead" data-reveal style="--delay:250ms">${lead}</p>` : ""}${actions ? `<div class="hero-actions" data-reveal style="--delay:350ms">${actions}</div>` : ""}</div></div>${swoosh("swoosh-hero")}</section>`;
}
const heroButtons = (attrs = "") => `<button type="button" class="btn btn-primary" data-book ${attrs}>${icon("calendar")}Đặt lịch sửa chữa</button><a class="btn btn-outline" href="tel:${C.phone}">${icon("phone")}Gọi ${C.phoneText}</a>`;

const svcCard = (base, s, i, h = "h3") => `<a class="svc-card" href="${base}dich-vu/${s.slug}.html" data-reveal style="--delay:${(i % 3) * 90}ms" data-svc="${s.key}">
  <div class="media"><img loading="lazy" ${img(base, s.photo)} alt="Dịch vụ sửa ${esc(s.tab.toLowerCase())}" width="800" height="600"${s.focus ? ` style="object-position:${s.focus}"` : ""}></div>
  <div class="svc-body"><span class="svc-icon">${icon(s.icon)}</span><${h}>${esc(s.name)}</${h}><p>${esc(s.summary)}</p><span class="link-arrow">Xem chi tiết${icon("arrow")}</span></div></a>`;

const timeline = () => `<ol class="timeline" data-timeline>${steps.map(([ic, t, d], i) => `<li class="step" data-reveal style="--delay:${i * 160}ms"><span class="step-ico">${icon(ic)}</span><span class="step-no" aria-hidden="true">0${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join("")}</ol>`;
const processSection = (cls = "") => `<section class="section ${cls}"><div class="container">${head("Quy trình sửa chữa chuyên nghiệp", "Bạn biết việc gì đang diễn ra ở mỗi bước và chỉ sửa khi đã đồng ý với phương án.", `<button type="button" class="btn btn-outline" data-book>${icon("calendar")}Bắt đầu từ bước 1</button>`, "split")}${timeline()}</div></section>`;

const gallerySection = (base, items = gallery) => `<section class="section gallery-section"><div class="container" data-gallery>
  ${headPlain("Chất lượng đến từ những công việc thực tế")}
  <div class="toolbar"><div class="chips" role="group" aria-label="Lọc hình ảnh"><button type="button" class="chip is-active" data-filter="">Tất cả</button>${galleryCats.map((c) => `<button type="button" class="chip" data-filter="${c}">${c}</button>`).join("")}</div></div>
  <div class="gallery-grid">${items.map((g, i) => D.galleryItem(g, i, base)).join("")}</div></div></section>`;

const reviewSection = (base, cls = "") => `<section class="section review-section ${cls}"><div class="container">
  <div class="section-head split" data-reveal><div><h2>Đánh giá từ khách hàng</h2><p>Các thẻ dưới đây là nội dung minh họa bố cục, chưa phải phản hồi thật.</p></div>
  <div class="carousel-nav"><div class="dots rv-dots"></div><button type="button" class="round-btn rv-prev" aria-label="Đánh giá trước">${icon("left")}</button><button type="button" class="round-btn rv-next" aria-label="Đánh giá tiếp theo">${icon("right")}</button></div></div>
  <div class="swiper reviews-swiper" data-reveal><div class="swiper-wrapper">${reviews.map((r) => D.reviewCard(r, base)).join("")}</div></div></div></section>`;

const bookingSection = (base, { preset = {}, id = "dat-lich", title = "Thiết bị của bạn đang gặp sự cố?", uid = "sec" } = {}) => `<section class="section booking-section" id="${id}"><div class="container booking-grid">
  <div class="booking-intro" data-reveal="left"><h2>${title}</h2><p>Để lại thông tin và thời gian mong muốn, hoặc gọi thẳng cho chúng tôi để được hỗ trợ ngay.</p>
    <a class="hotline-xl" href="tel:${C.phone}"><span class="hotline-ico">${icon("phone")}</span><span><small>Hotline sửa chữa</small>${C.phoneText}</span></a>
    <figure class="booking-photo"><img loading="lazy" src="${base}assets/images/ai/booking.webp" alt="Kỹ thuật viên nhận lịch qua điện thoại" width="1920" height="1080"></figure></div>
  <div class="form-card" data-reveal="right"><h3>Thông tin đặt lịch</h3><p class="form-sub">Các mục có dấu * là bắt buộc.</p>${D.bookingForm(uid, preset)}</div></div></section>`;

const faqSection = (items, { title = "Câu hỏi thường gặp", desc = "Chưa thấy câu trả lời bạn cần? Hãy gọi hotline.", cls = "", uid = "faq" } = {}) => `<section class="section ${cls}"><div class="container faq-grid">
  <div class="section-head" data-reveal><h2>${title}</h2><p>${desc}</p><a class="link-arrow" href="tel:${C.phone}">${icon("phone")}${C.phoneText}</a></div><div data-reveal>${D.faqList(items, uid)}</div></div></section>`;

const ctaSection = (base) => `<section class="cta-band">
  <figure class="cta-media"><img loading="lazy" src="${base}assets/images/ai/team.webp" alt="Hai kỹ thuật viên trao đổi công việc" width="1920" height="1080"></figure>
  ${flakeMark}
  <div class="container"><div class="cta-text" data-reveal><h2>Bạn cần hỗ trợ sửa chữa ngay hôm nay?</h2><a class="cta-phone" href="tel:${C.phone}">${C.phoneText}</a>
  <div class="cta-actions"><a class="btn btn-light" href="tel:${C.phone}">${icon("phone")}Gọi ngay</a><button type="button" class="btn btn-glass" data-book>${icon("calendar")}Đặt lịch trực tuyến</button></div></div></div></section>`;

const locator = (base, { areaFilter = false } = {}) => `<div class="locator" data-locator>
  <div class="locator-side">
    <label class="search-field">${icon("search")}<input type="search" data-branch-search placeholder="Tìm theo tên hoặc khu vực" aria-label="Tìm cơ sở"></label>
    ${areaFilter ? `<div class="chips" role="group" aria-label="Lọc theo khu vực">${["", "Dương Kinh", "Kiến An", "Đang cập nhật"].map((a, i) => `<button type="button" class="chip${i ? "" : " is-active"}" data-area="${a}">${a || "Tất cả"}</button>`).join("")}</div>` : ""}
    <div class="branch-list" data-branch-list>${branches.map((b) => D.branchItem(b, base)).join("")}</div>
  </div>
  <div class="map-box" data-map data-reveal="image"><div class="map-empty">${icon("pin")}<b>Chọn một cơ sở để xem bản đồ</b><span class="muted">Đang chờ bản đồ Google.</span></div></div></div>`;

function whySection(title, desc) {
  return `<section class="section bg-navy why">${flakeMark}<div class="container why-grid">
  ${headPlain(title, desc)}
  <ol class="why-list">${values.map(([ic, t, d], i) => `<li data-reveal style="--delay:${(i % 3) * 90}ms"><span class="why-no" aria-hidden="true">0${i + 1}</span>${icon(ic)}<h3>${t}</h3><p>${d}</p></li>`).join("")}</ol></div></section>`;
}

/* ---------- Trang chủ ---------- */
/* Banner thiết kế sẵn (có chữ, logo, hotline trong ảnh). call = vùng nút gọi trên ảnh: [trái, trên, rộng, cao] theo % */
const heroSlides = [
  { file: "sua-may-giat", key: "may-giat", name: "Sửa máy giặt", call: [4.6, 77, 36.9, 15.2],
    alt: "Sửa máy giặt: có mặt nhanh, báo giá trước, linh kiện chính hãng, bảo hành dài hạn, phục vụ tận nhà tại Hải Phòng" },
  { file: "sua-dieu-hoa-16x9", key: "dieu-hoa", name: "Sửa điều hòa", call: [2.2, 74.2, 35.6, 11.6], width: 1774, height: 998,
    alt: "Sửa điều hòa: nhanh chóng, uy tín, tận tâm, linh kiện chính hãng, bảo hành dài hạn" },
  { file: "sua-tu-lanh", key: "tu-lanh", name: "Sửa tủ lạnh", call: [3.7, 80.5, 47.4, 11.8],
    alt: "Sửa tủ lạnh: nhận sửa tại nhà, linh kiện chính hãng, chi phí hợp lý, bảo hành dài hạn" },
  { file: "sua-binh-nong-lanh", key: "binh-nong-lanh", name: "Sửa bình nóng lạnh", call: [2.8, 82, 43.2, 12],
    alt: "Sửa bình nóng lạnh: an toàn, nhanh chóng, tận tâm, bảo hành dài hạn" },
  { file: "sua-ong-nuoc", key: "ong-nuoc", name: "Sửa ống nước", call: [3, 78, 35.8, 15.8],
    alt: "Sửa ống nước: xử lý nhanh rò rỉ, vỡ ống, thay van, lắp đặt, xử lý tắc và nước yếu" },
  { file: "sieu-am", key: "ro-ri-am", name: "Sửa rò rỉ âm", call: [58.3, 82, 39.4, 14],
    alt: "Sửa rò rỉ âm: dò tìm chính xác, không đục phá nhiều, xử lý triệt để, bảo hành uy tín" }
];

function heroSlideHtml(base, slide, index) {
  const src = `${base}assets/images/banner/${slide.file}`;
  const w = slide.width || 1672, h = slide.height || 941;
  const [x, y, cw, ch] = slide.call;
  return `<div class="swiper-slide hero-slide">
    <img class="hero-slide-bg" src="${src}-edge.webp" alt="Nền banner ${slide.name.toLowerCase()}" aria-hidden="true" width="160" height="90">
    <div class="hero-slide-media">
      <img src="${src}.webp" srcset="${src}-sm.webp 900w, ${src}-md.webp 1280w, ${src}.webp ${w}w" sizes="(max-width: 1100px) 100vw, 75vw" alt="${slide.alt}" width="${w}" height="${h}"${index ? ' loading="lazy"' : ' fetchpriority="high"'}>
      <button type="button" class="hero-slide-book" data-book data-service="${slide.key}" aria-label="Đặt lịch: ${slide.name}"></button>
      <a class="hero-slide-call" href="tel:${C.phone}" aria-label="Gọi ngay ${C.phoneText}" style="left:${x}%;top:${y}%;width:${cw}%;height:${ch}%"></a>
    </div>
  </div>`;
}

page({
  file: "index.html", active: "home", swiper: true, scripts: ["pricing", "branches", "gallery"],
  title: "Sửa chữa điện lạnh tại Hải Phòng | Gọi 0342 647 066",
  desc: "Sửa máy giặt, điều hòa, tủ lạnh, bình nóng lạnh, ống nước, rò rỉ âm tại Hải Phòng. Hệ thống 8 cơ sở. Hotline 0342 647 066.",
  schema: [localBusiness()],
  body: (base) => `
<section class="hero-slider" aria-roledescription="carousel" aria-label="Banner dịch vụ">
  <h1 class="sr-only">Sửa chữa điện lạnh tại Hải Phòng – Tận tâm, chuyên nghiệp</h1>
  <div class="swiper banner-swiper">
    <div class="swiper-wrapper">${heroSlides.map((s, k) => heroSlideHtml(base, s, k)).join("")}</div>
    <button type="button" class="round-btn bn-prev" aria-label="Banner trước">${icon("left")}</button>
    <button type="button" class="round-btn bn-next" aria-label="Banner tiếp theo">${icon("right")}</button>
    <div class="bn-bar"><div class="dots bn-dots"></div><button type="button" class="bn-pause" aria-label="Tạm dừng tự chuyển banner" data-pause><svg class="ico i-pause" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg><svg class="ico i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"/></svg></button></div>
  </div>
</section>
<div class="trust-bar"><div class="container"><ul data-reveal>
  ${[["pin", "8 cơ sở", "Mạng lưới tại Hải Phòng"], ["receipt", "Báo giá rõ ràng", "Đồng ý mới tiến hành"], ["route", "Quy trình chuyên nghiệp", "Năm bước dễ theo dõi"], ["shield", "Bảo hành dịch vụ", "Theo từng hạng mục"]].map(([ic, t, d]) => `<li>${icon(ic)}<span><b>${t}</b><small>${d}</small></span></li>`).join("")}
</ul></div></div>

<section class="section price-section" id="bang-gia"><div class="container">
  ${head("Bảng báo giá sửa chữa", "Tra cứu chi phí sửa chữa theo từng thiết bị và hạng mục dịch vụ.", `<a class="btn btn-outline" href="${base}bang-bao-gia.html">Xem trang báo giá${icon("arrow")}</a>`, "split")}
  <div data-reveal>${D.priceBoard({})}</div></div></section>

<section class="section bg-light services-section"><div class="container">
  ${head("Giải pháp điện lạnh toàn diện cho mọi nhà", "Sáu dịch vụ cho thiết bị điện lạnh và đường nước trong nhà.", `<a class="btn btn-outline" href="${base}dich-vu.html">Tất cả dịch vụ${icon("arrow")}</a>`, "split")}
  <div class="bento">${services.map((s, i) => svcCard(base, s, i)).join("")}</div></div></section>

<section class="section about-section"><div class="container editorial">
  <div class="collage">
    <div class="media main" data-reveal="image"><img loading="lazy" src="${base}assets/images/ai/team.webp" alt="Hai kỹ thuật viên trao đổi phương án" width="1920" height="1080"></div>
    <div class="media sub" data-reveal style="--delay:250ms"><img loading="lazy" ${img(base, "assets/images/ai/washer.webp")} alt="Kỹ thuật viên sửa máy giặt" width="1920" height="1080"></div>
    <p class="tagline" data-reveal><b data-count="8">8</b><span>cơ sở tại<br>Hải Phòng</span></p>
  </div>
  <div data-reveal="right">
    <h2>Đội ngũ tận tâm – Giải pháp chuyên nghiệp</h2>
    <p class="prose-lead">Điện Lạnh Hải Phòng cung cấp dịch vụ sửa chữa, lắp đặt, bảo dưỡng thiết bị điện lạnh, sửa ống nước và rò rỉ âm cho gia đình, cửa hàng trên địa bàn thành phố.</p>
    <ul class="feature-list"><li><b>Năng lực kỹ thuật</b><span>Sáu dịch vụ từ máy giặt, điều hòa đến ống nước, rò rỉ âm.</span></li><li><b>Mạng lưới 8 cơ sở</b><span>Thuận tiện chọn điểm hỗ trợ gần bạn.</span></li><li><b>Quy trình làm việc</b><span>Năm bước, thống nhất chi phí trước khi sửa.</span></li><li><b>Chính sách bảo hành</b><span>Thông báo rõ theo hạng mục và linh kiện.</span></li></ul>
    <a class="btn btn-primary" href="${base}gioi-thieu.html">Tìm hiểu thêm${icon("arrow")}</a>
  </div></div></section>

${whySection("Vì sao lựa chọn chúng tôi?", "Sáu điều chúng tôi chú trọng trong mỗi lần đến nhà khách hàng.")}

${processSection()}

<section class="section bg-light"><div class="container">
  ${head("Hệ thống 8 cơ sở tại Hải Phòng", "Hai khu vực đã công bố: Dương Kinh và Kiến An. Sáu cơ sở còn lại đang chờ cập nhật thông tin.", `<a class="btn btn-outline" href="${base}he-thong-co-so.html">Xem hệ thống${icon("arrow")}</a>`, "split")}
  ${locator(base)}</div></section>

${gallerySection(base, gallery.slice(0, 12))}
${reviewSection(base)}
${bookingSection(base)}
${faqSection(faqs)}

<section class="section bg-light"><div class="container">
  ${head("Tin tức và kiến thức điện lạnh", "Mẹo sử dụng, bảo dưỡng và tiết kiệm điện cho gia đình.", `<a class="btn btn-outline" href="${base}tin-tuc.html">Xem tất cả tin tức${icon("arrow")}</a>`, "split")}
  <div class="news-editorial">${D.postCard(posts[0], base, true)}<div class="news-side">${posts.slice(1, 4).map((p) => D.postCard(p, base)).join("")}</div></div></div></section>

${ctaSection(base)}`
});

/* ---------- Giới thiệu ---------- */
const aboutCrumbs = [["Giới thiệu", "gioi-thieu.html"]];
page({
  file: "gioi-thieu.html", active: "about", scripts: ["gallery"], crumbs: aboutCrumbs,
  title: "Giới thiệu Điện Lạnh Hải Phòng | Đội ngũ kỹ thuật, 8 cơ sở",
  desc: "Tìm hiểu về Điện Lạnh Hải Phòng: dịch vụ sửa chữa điện lạnh, ống nước, rò rỉ âm, quy trình làm việc rõ ràng và hệ thống 8 cơ sở.",
  body: (base) => `
${pageHero(base, { crumbs: aboutCrumbs, eyebrow: "Giới thiệu", h1: "Người thợ bạn có thể yên tâm mời vào nhà", lead: "Chúng tôi sửa chữa, lắp đặt, bảo dưỡng thiết bị điện lạnh, sửa ống nước và rò rỉ âm tại Hải Phòng, với cách làm việc rõ ràng từ lúc tiếp nhận đến khi bàn giao.", image: "assets/images/ai/team.webp", actions: heroButtons(), focus: "50% 20%" })}
<section class="section"><div class="container editorial">
  <div data-reveal="left"><h2>Bắt đầu từ những sự cố rất đời thường</h2>
    <p class="prose-lead">Một chiếc điều hòa ngừng mát giữa trưa hè, bình nóng lạnh trục trặc ngày rét, đường ống rò rỉ lúc nửa đêm. Đó là những lúc gia đình cần một người thợ đến đúng hẹn, nói rõ lỗi và sửa đúng việc.</p>
    <p class="prose-lead">Điện Lạnh Hải Phòng được xây dựng quanh mong muốn đó. Biểu tượng bông tuyết và luồng gió trong logo nhắc đến công việc hằng ngày của chúng tôi: trả lại sự mát mẻ, ấm áp và an toàn cho ngôi nhà.</p></div>
  <div class="media story-photo" data-reveal="image"><img loading="lazy" ${img(base, "assets/images/ai/water-heater.webp")} alt="Kỹ thuật viên kiểm tra bình nóng lạnh" width="1920" height="1080" data-parallax="14"></div></div></section>
<section class="section bg-light"><div class="container">${headPlain("Tầm nhìn, sứ mệnh và giá trị cốt lõi")}
  <div class="value-rows">${[["Tầm nhìn", "Trở thành địa chỉ quen thuộc về dịch vụ điện lạnh, ống nước mà các gia đình Hải Phòng nghĩ đến đầu tiên."], ["Sứ mệnh", "Giúp thiết bị trong nhà vận hành ổn định, an toàn và tiết kiệm bằng dịch vụ đúng kỹ thuật, dễ tiếp cận."], ["Trung thực", "Nói đúng tình trạng, chỉ đề xuất thay thế khi cần, thống nhất chi phí trước khi làm."], ["Cẩn thận", "Ngắt điện đúng quy trình, giữ gìn đồ đạc, dọn sạch khu vực sau khi sửa."], ["Trách nhiệm", "Ghi nhận phạm vi bảo hành rõ ràng và tiếp nhận phản hồi sau sửa chữa."]].map(([t, d]) => `<article data-reveal><h3>${t}</h3><p>${d}</p></article>`).join("")}</div></div></section>
<section class="section"><div class="container">${headPlain("Năng lực doanh nghiệp", "Chúng tôi chỉ công bố những số liệu đã xác thực.")}
  <div class="stats">${[[8, "Cơ sở tại Hải Phòng"], [services.length, "Dịch vụ sửa chữa"], [5, "Bước trong quy trình làm việc"], [data.prices.length, "Hạng mục có thể đặt lịch"]].map(([n, l], i) => `<div class="stat" data-reveal style="--delay:${i * 100}ms"><b data-count="${n}">${n}</b><span>${l}</span></div>`).join("")}</div></div></section>
${whySection("Tác phong gọn gàng, giải thích dễ hiểu", "Đồng phục xanh nhận diện, mang theo dụng cụ đo kiểm và trao đổi với bạn trước khi thao tác.")}
<section class="section"><div class="container">${head("Hệ thống cơ sở", "8 cơ sở tại Hải Phòng.", `<a class="btn btn-outline" href="${base}he-thong-co-so.html">Xem đầy đủ${icon("arrow")}</a>`, "split")}
  ${directory(base, [["01", "Cơ sở Dương Kinh", "Khu vực Dương Kinh", "chi-tiet-co-so.html?id=1"], ["02", "Cơ sở Kiến An", "Khu vực Kiến An", "chi-tiet-co-so.html?id=2"], ["+6", "Sáu cơ sở khác", "Đang cập nhật địa chỉ", "he-thong-co-so.html"]])}</div></section>
${gallerySection(base, gallery.slice(0, 12))}
${ctaSection(base)}`
});

/* ---------- Danh mục dịch vụ ---------- */
const svcCrumbs = [["Dịch vụ sửa chữa", "dich-vu.html"]];
page({
  file: "dich-vu.html", active: "services", scripts: ["services"], crumbs: svcCrumbs,
  title: "Dịch vụ sửa chữa điện lạnh, ống nước tại Hải Phòng",
  desc: "6 dịch vụ: sửa máy giặt, điều hòa, tủ lạnh, bình nóng lạnh, ống nước và rò rỉ âm tại Hải Phòng.",
  body: (base) => `
${pageHero(base, { crumbs: svcCrumbs, eyebrow: "Danh mục dịch vụ", h1: "Dịch vụ sửa chữa tại Hải Phòng", lead: "Chọn đúng nhóm thiết bị để xem dấu hiệu hỏng hóc, hạng mục sửa chữa và đặt lịch.", image: "assets/images/ai/fridge.webp", actions: heroButtons(), focus: "45% 20%" })}
<section class="section"><div class="container" data-service-browser>
  <h2 class="sr-only">Danh sách dịch vụ</h2>
  <div class="toolbar"><div class="chips" role="group" aria-label="Lọc dịch vụ">${[["", "Tất cả"], ["lanh", "Thiết bị điện lạnh"], ["nuoc", "Ống nước, rò rỉ"]].map(([v, l], i) => `<button type="button" class="chip${i ? "" : " is-active"}" data-group="${v}">${l}</button>`).join("")}</div>
  <label class="search-field">${icon("search")}<input type="search" data-service-search placeholder="Tìm dịch vụ hoặc lỗi, ví dụ: không mát" aria-label="Tìm dịch vụ"></label></div>
  <div class="svc-grid featured">${services.map((s, i) => svcCard(base, s, i)).join("")}<div class="svc-more" data-more data-reveal><h3>Không thấy thiết bị của bạn trong danh sách?</h3><p>Mô tả thiết bị và hiện tượng, chúng tôi sẽ xác nhận có nhận sửa hay không.</p><a class="btn btn-light" href="tel:${C.phone}">${icon("phone")}Gọi ${C.phoneText}</a></div><p class="empty-state" data-empty hidden>Không tìm thấy dịch vụ phù hợp. Vui lòng gọi ${C.phoneText} để được tư vấn.</p></div></div></section>
${processSection("bg-light")}
${ctaSection(base)}`
});

/* ---------- 6 trang chi tiết dịch vụ ---------- */
services.forEach((s, idx) => {
  const file = `dich-vu/${s.slug}.html`;
  const crumbs = [["Dịch vụ sửa chữa", "dich-vu.html"], [s.tab, file]];
  const related = [1, 2, 3].map((k) => services[(idx + k) % services.length]);
  const pics = {
    "dieu-hoa": ["assets/images/ai/hero-aircon.webp", "aircon-cleaning", "aircon-unit"],
    "binh-nong-lanh": ["assets/images/ai/water-heater.webp", "laundry-room", "plumbing-repair"],
    "tu-lanh": ["assets/images/ai/fridge.webp", "freezer-repair", "freezer-interior"],
    "may-giat": ["assets/images/ai/washer.webp", "washer-laundry", "laundry-room"],
    "ong-nuoc": ["assets/images/ai/plumbing.webp", "plumbing-repair", "faucet-parts"],
    "ro-ri-am": ["assets/images/services/ro-ri-am.webp", "assets/images/ai/plumbing.webp", "faucet-parts"]
  }[s.key];
  page({
    file, active: "services", scripts: ["gallery"], crumbs,
    title: `${s.h1} – Báo giá trước khi sửa`,
    desc: `${s.summary} Kiểm tra, báo giá trước khi sửa tại Hải Phòng. Hotline ${C.phoneText}.`,
    schema: [localBusiness(), { "@type": "Service", name: s.name, serviceType: s.name, areaServed: "Hải Phòng", provider: { "@id": SITE + "/#business" } }],
    body: (base) => `
${pageHero(base, { crumbs, eyebrow: "Dịch vụ sửa chữa", h1: s.h1, lead: s.summary + " Kỹ thuật viên kiểm tra, báo phương án và chi phí trước khi làm.", image: s.photo, actions: heroButtons(`data-service="${s.key}"`), focus: { "dieu-hoa": "68% 25%", "may-giat": "55% 25%", "tu-lanh": "50% 20%", "binh-nong-lanh": "55% 30%" }[s.key] || s.focus })}
<nav class="subnav" aria-label="Nội dung trang"><div class="container">${[["gioi-thieu", "Giới thiệu"], ["dau-hieu", "Dấu hiệu"], ["loi", "Lỗi thường gặp"], ["bang-gia", "Bảng giá"], ["quy-trinh", "Quy trình"], ["hoi-dap", "Hỏi đáp"], ["dat-lich", "Đặt lịch"]].map(([a, l]) => `<a href="#${a}">${l}</a>`).join("")}</div></nav>
<section class="section"><div class="container service-layout">
  <div class="service-main">
    <section data-reveal id="gioi-thieu"><h2>Giới thiệu dịch vụ</h2>${s.intro.map((p, i) => `<p${i ? "" : ' class="intro-lead"'}>${p}</p>`).join("")}</section>
    <section id="dau-hieu"><h2 data-reveal>Dấu hiệu thiết bị cần sửa chữa</h2><ul class="signs">${s.signs.map((t, i) => `<li data-reveal style="--delay:${(i % 2) * 100}ms">${icon("check")}${t}</li>`).join("")}</ul></section>
    <aside class="safety" data-reveal>${icon("bolt")}<div><h3>Trong lúc chờ kỹ thuật viên</h3><ul>${s.tips.map((t) => `<li>${t}</li>`).join("")}</ul></div></aside>
    <section id="loi"><h2 data-reveal>Các lỗi thường gặp</h2><ul class="faults">${s.faults.map(([t, d], i) => `<li data-reveal><b class="no">0${i + 1}</b><h3>${t}</h3><p>${d}</p></li>`).join("")}</ul></section>
    <section data-reveal><h2>Hạng mục sửa chữa</h2><p class="muted">Chọn hạng mục để điền sẵn vào phiếu đặt lịch.</p><div class="tags" style="margin-top:16px">${s.items.map((it, i) => `<button type="button" data-book data-service="${s.key}" data-item="${s.key}-${i + 1}">${it[0]}</button>`).join("")}</div></section>
    <section data-reveal id="bang-gia"><h2>Bảng báo giá ${s.tab.toLowerCase()}</h2><div class="box-table">${D.priceTable(data.prices.filter((p) => p.service === s.key), "Bảng giá " + s.tab)}</div><p class="price-foot">${icon("info")}<span>Giá được báo sau khi kiểm tra thực tế. <a href="${base}bang-bao-gia.html?nhom=${s.key}">Xem trang báo giá đầy đủ</a>.</span></p></section>
    <section data-gallery><h2 data-reveal>Hình ảnh hoạt động</h2><div class="photo-row">${pics.map((p) => D.galleryItem(gallery.find((g) => g.image === p), 1, base).replace("g-item g-1", "g-item")).join("")}</div></section>
    <section id="quy-trinh"><h2 data-reveal>Quy trình sửa chữa</h2><ol class="mini-steps">${steps.map(([, t, d], i) => `<li data-reveal style="--delay:${i * 90}ms"><b>${t}</b><span class="muted">${d}</span></li>`).join("")}</ol></section>
    <section data-reveal><h2>Chính sách bảo hành</h2><div class="note-box">${icon("shield")}<div><p>Thời hạn và phạm vi bảo hành được thông báo theo từng hạng mục, linh kiện trước khi sửa và ghi nhận khi bàn giao.</p><p><a class="link-arrow" href="${base}chinh-sach-bao-hanh.html">Đọc chính sách bảo hành${icon("arrow")}</a></p></div></div></section>
    <section data-reveal id="hoi-dap"><h2>Câu hỏi về ${s.tab.toLowerCase()}</h2>${D.faqList(s.faq, "faq-" + s.key)}</section>
  </div>
  <aside class="sidebar" aria-label="Hỗ trợ nhanh">
    <div class="side-card dark">${flakeMark}<h2>Cần hỗ trợ ngay?</h2><p>Gọi để mô tả sự cố và hẹn kỹ thuật viên.</p><a class="btn btn-light btn-block" href="tel:${C.phone}">${icon("phone")}${C.phoneText}</a><button type="button" class="btn btn-glass btn-block" data-book data-service="${s.key}">${icon("calendar")}Đặt lịch</button></div>
    <div class="side-card"><h2>Dịch vụ sửa chữa</h2><ul class="side-links">${services.map((o) => `<li><a href="${base}dich-vu/${o.slug}.html"${o.key === s.key ? ' aria-current="page"' : ""}>${icon(o.icon)}${o.tab}</a></li>`).join("")}</ul></div>
  </aside></div></section>
<section class="section bg-light"><div class="container">${headPlain("Dịch vụ liên quan")}<div class="svc-grid">${related.map((o, i) => svcCard(base, o, i)).join("")}</div></div></section>
${bookingSection(base, { preset: { service: s.key }, title: `Đặt lịch sửa ${s.tab.toLowerCase()}` })}`
  });
});

/* ---------- Bảng báo giá ---------- */
const priceCrumbs = [["Bảng báo giá", "bang-bao-gia.html"]];
page({
  file: "bang-bao-gia.html", active: "price", scripts: ["pricing"], crumbs: priceCrumbs,
  title: "Bảng báo giá sửa chữa điện lạnh, ống nước tại Hải Phòng",
  desc: "Tra cứu hạng mục sửa chữa điều hòa, tủ lạnh, máy giặt, bình nóng lạnh, ống nước, rò rỉ âm. Báo giá sau khi kiểm tra thực tế.",
  body: (base) => `
${pageHero(base, { crumbs: priceCrumbs, eyebrow: "Chi phí dịch vụ", h1: "Bảng báo giá sửa chữa", lead: "Tìm thiết bị, chọn hạng mục và đặt lịch. Chi phí cụ thể được báo sau khi kỹ thuật viên kiểm tra.", image: "assets/images/ai/washer.webp", focus: "55% 25%" })}
<section class="section price-section"><div class="container"><h2 class="sr-only">Danh sách hạng mục</h2>${D.priceBoard({})}</div></section>
<section class="section bg-light"><div class="container">${headPlain("Ghi chú về chi phí")}
  <div class="value-rows">${[["Công và vật tư", "Chi phí gồm công sửa chữa và linh kiện, vật tư thay thế nếu có. Hai khoản được tách rõ khi báo giá."], ["Yếu tố ảnh hưởng", "Loại thiết bị, công suất, mức độ hư hỏng, vị trí lắp đặt (độ cao, khoảng cách) có thể làm chi phí khác nhau."], ["Đồng ý mới làm", "Bạn được thông báo phương án trước. Nếu không đồng ý sửa, hãy hỏi về phí kiểm tra ngay khi đặt lịch."]].map(([t, d]) => `<article data-reveal><h3>${t}</h3><p>${d}</p></article>`).join("")}</div></div></section>
${ctaSection(base)}`
});

/* ---------- Hệ thống cơ sở ---------- */
const brCrumbs = [["Hệ thống cơ sở", "he-thong-co-so.html"]];
page({
  file: "he-thong-co-so.html", active: "branches", scripts: ["branches"], crumbs: brCrumbs,
  title: "Hệ thống 8 cơ sở sửa chữa | Điện Lạnh Hải Phòng",
  desc: "Danh sách cơ sở Điện Lạnh Hải Phòng tại Dương Kinh, Kiến An và các khu vực đang cập nhật. Hotline 0342 647 066.",
  body: (base) => `
${pageHero(base, { crumbs: brCrumbs, eyebrow: "Mạng lưới phục vụ", h1: "Hệ thống 8 cơ sở tại Hải Phòng", lead: "Tìm cơ sở theo khu vực, xem bản đồ và đặt lịch tại nơi thuận tiện.", image: "assets/images/ai/water-heater.webp", focus: "45% 30%" })}
<section class="section"><div class="container"><h2 class="sr-only">Tra cứu cơ sở</h2>${locator(base, { areaFilter: true })}</div></section>
<section class="section bg-light"><div class="container">${headPlain("Tất cả cơ sở", "Cơ sở chưa có địa chỉ sẽ được bổ sung khi thông tin được xác nhận.")}
  ${directory(base, branches.map((b) => [String(b.id).padStart(2, "0"), b.name, b.address, `chi-tiet-co-so.html?id=${b.id}`]))}</div></section>
${ctaSection(base)}`
});

/* ---------- Chi tiết cơ sở ---------- */
const bdCrumbs = [["Hệ thống cơ sở", "he-thong-co-so.html"], ["Chi tiết cơ sở", "chi-tiet-co-so.html"]];
const b0 = branches[0];
page({
  file: "chi-tiet-co-so.html", active: "branches", scripts: ["branches"], crumbs: bdCrumbs,
  title: "Chi tiết cơ sở: địa chỉ, bản đồ | Điện Lạnh Hải Phòng",
  desc: "Thông tin cơ sở Điện Lạnh Hải Phòng: địa chỉ, hotline, dịch vụ cung cấp, bản đồ và đặt lịch.",
  body: (base) => `
<div data-branch-detail>
${pageHero(base, { crumbs: bdCrumbs, eyebrow: "Cơ sở phục vụ", h1: b0.name, h1Attr: " data-bd-name", lead: "Đặt lịch tại cơ sở này hoặc gọi hotline để được xác nhận khu vực phục vụ.", actions: heroButtons('data-branch-id="1" data-bd-book') })}
<section class="section"><div class="container detail-grid">
  <div><div class="media detail-img" data-reveal="image"><img data-bd-img src="${base}${branchPhoto(0)}" alt="Kỹ thuật viên đang làm việc" width="800" height="600"></div>
    <h2>Thông tin cơ sở</h2><ul class="info-list" data-reveal>
      <li>${icon("pin")}<b>Địa chỉ</b><span data-bd-address>${b0.address}</span></li>
      <li>${icon("phone")}<b>Hotline</b><a href="tel:${C.phone}">${C.phoneText}</a></li>
      <li>${icon("clock")}<b>Giờ hoạt động</b><span>${C.workingHours || "Đang cập nhật, vui lòng gọi hotline"}</span></li></ul></div>
  <div><h2>Dịch vụ cung cấp</h2><ul class="side-links" data-reveal>${services.map((s) => `<li><a href="${base}dich-vu/${s.slug}.html">${icon(s.icon)}${s.name}</a></li>`).join("")}</ul></div></div></section>
<section class="section bg-light"><div class="container">${headPlain("Đường đến cơ sở")}
  <div class="map-box" data-map data-reveal="image"><div class="map-empty">${icon("pin")}<b>Bản đồ đang chờ địa chỉ</b></div></div>
  <p class="hero-actions" style="margin-top:18px" data-bd-directions></p></div></section>
</div>
${bookingSection(base, { preset: { branch: 1 }, title: "Đặt lịch tại cơ sở này" })}`
});

/* ---------- Tin tức ---------- */
const newsCrumbs = [["Tin tức", "tin-tuc.html"]];
page({
  file: "tin-tuc.html", active: "news", scripts: ["news"], crumbs: newsCrumbs,
  title: "Tin tức và kiến thức điện lạnh | Điện Lạnh Hải Phòng",
  desc: "Kiến thức điện lạnh, mẹo sử dụng thiết bị, bảo dưỡng và tiết kiệm điện cho gia đình tại Hải Phòng.",
  body: (base) => `
${pageHero(base, { crumbs: newsCrumbs, eyebrow: "Góc chia sẻ", h1: "Tin tức và kiến thức điện lạnh", lead: "Những hướng dẫn ngắn gọn giúp thiết bị bền hơn, an toàn hơn và ít tốn điện hơn.", image: "assets/images/gallery/aircon-unit.webp", focus: "50% 40%" })}
<section class="section"><div class="container">
  <h2 class="sr-only">Bài viết</h2>
  <div class="featured-post">${D.postCard(posts[0], base, true)}</div>
  <div class="news-layout" data-news><div>
    <div class="toolbar"><div class="chips" role="group" aria-label="Danh mục tin tức"><button type="button" class="chip is-active" data-cat="">Tất cả</button>${categories.map((c) => `<button type="button" class="chip" data-cat="${c}">${c}</button>`).join("")}</div>
    <label class="search-field">${icon("search")}<input type="search" data-news-search placeholder="Tìm bài viết" aria-label="Tìm bài viết"></label></div>
    <div class="post-grid" data-news-list>${posts.slice(0, 4).map((p) => D.postCard(p, base)).join("")}</div>
    <nav class="pagination" data-news-pages aria-label="Phân trang"></nav></div>
  <aside class="sidebar" aria-label="Bài viết liên quan"><div class="side-card"><h2>Bài viết nên đọc</h2><ul class="side-links">${posts.slice(1, 5).map((p) => `<li><a href="${base}chi-tiet-tin-tuc.html?id=${p.slug}">${p.title}</a></li>`).join("")}</ul></div>
    <div class="side-card dark"><h2>Thiết bị đang lỗi?</h2><p>Đặt lịch để kỹ thuật viên kiểm tra.</p><button type="button" class="btn btn-light btn-block" data-book>${icon("calendar")}Đặt lịch</button></div></aside></div></div></section>
${ctaSection(base)}`
});

/* ---------- Chi tiết tin tức ---------- */
const p0 = posts[0];
const artCrumbs = [["Tin tức", "tin-tuc.html"], ["Bài viết", "chi-tiet-tin-tuc.html"]];
page({
  file: "chi-tiet-tin-tuc.html", active: "news", scripts: ["news"], crumbs: artCrumbs, og: "article",
  title: D.pageTitle(p0.title), desc: p0.excerpt,
  schema: [{ "@type": "Article", headline: p0.title, datePublished: p0.date, image: SITE + `/assets/images/blog/${p0.image}.webp`, publisher: { "@type": "Organization", name: C.brand } }],
  body: (base) => `
<div data-article>
${pageHero(base, { crumbs: artCrumbs, eyebrow: `<span data-a-cat>${p0.category}</span>`, h1: p0.title, h1Attr: " data-a-title", lead: `<span data-a-meta>Đăng ngày ${D.fmtDate(p0.date)}</span>` })}
<section class="section"><div class="container article-layout">
  <nav class="toc" aria-label="Mục lục"><b>Mục lục</b><div data-toc></div></nav>
  <article class="article">
    <figure data-reveal="image"><img data-a-img src="${base}assets/images/blog/${p0.image}.webp" alt="Ảnh bài viết" width="800" height="600"></figure>
    <div class="prose" data-a-body>${articleBody(p0, base)}</div>
    <div class="share"><span>Chia sẻ:</span><button type="button" class="btn btn-ghost btn-sm" data-share="facebook">${icon("share")}Facebook</button><button type="button" class="btn btn-ghost btn-sm" data-share="native">${icon("chat")}Zalo / ứng dụng khác</button><button type="button" class="btn btn-ghost btn-sm" data-share="copy">${icon("copy")}Sao chép liên kết</button></div>
    <div class="note-box">${icon("wrench")}<div><h2 style="font-size:1.2rem">Cần kỹ thuật viên kiểm tra?</h2><p>Đặt lịch hoặc gọi ${C.phoneText}.</p><p style="margin-top:12px"><button type="button" class="btn btn-primary btn-sm" data-book data-service="${p0.service}" data-a-book>${icon("calendar")}Đặt lịch sửa chữa</button></p></div></div>
  </article></div></section>
<section class="section bg-light"><div class="container">${headPlain("Bài viết liên quan")}<div class="svc-grid" data-a-related>${posts.slice(1, 4).map((p) => D.postCard(p, base)).join("")}</div></div></section>
</div>`
});
function articleBody(p, base) {
  let n = 0;
  return `<p><strong>${p.excerpt}</strong></p>` + p.body.map(([t, v, c]) => t === "h2" ? `<h2 id="muc-${++n}">${v}</h2>` : t === "ul" ? `<ul>${v.map((x) => `<li>${x}</li>`).join("")}</ul>` : t === "img" ? `<figure><img loading="lazy" src="${base}assets/images/gallery/${v}.webp" alt="${c}" width="800" height="600"><figcaption>${c}</figcaption></figure>` : `<p>${v}</p>`).join("");
}

/* ---------- Liên hệ ---------- */
const ctCrumbs = [["Liên hệ – Đặt lịch", "lien-he.html"]];
page({
  file: "lien-he.html", active: "contact", scripts: ["branches"], crumbs: ctCrumbs, schema: [localBusiness()],
  title: "Liên hệ và đặt lịch sửa chữa tại Hải Phòng | 0342 647 066",
  desc: "Gọi 0342 647 066 hoặc đặt lịch sửa chữa điện lạnh, ống nước trực tuyến tại Hải Phòng.",
  body: (base) => `
${pageHero(base, { crumbs: ctCrumbs, eyebrow: "Liên hệ", h1: "Liên hệ – Đặt lịch sửa chữa", lead: "Gọi hotline khi cần gấp, hoặc điền phiếu bên dưới để chọn thời gian thuận tiện.", image: "assets/images/ai/team.webp", focus: "50% 20%" })}
<section class="section"><div class="container"><h2 class="sr-only">Thông tin liên hệ</h2><div class="contact-strip" data-reveal>
  <div><p class="muted">Hotline sửa chữa</p><a class="big" href="tel:${C.phone}">${C.phoneText}</a><p class="muted">Bấm để gọi trên điện thoại</p></div>
  <div><p class="muted">Khu vực hoạt động</p><h3>Hải Phòng</h3><p><a class="link-arrow" href="${base}he-thong-co-so.html">8 cơ sở${icon("arrow")}</a></p></div>
  <div><p class="muted">Nhắn tin</p><h3>Zalo</h3><p><button type="button" class="link-arrow" data-zalo>Mở Zalo${icon("arrow")}</button></p></div></div></div></section>
${bookingSection(base, { title: "Gửi yêu cầu đặt lịch" })}
<section class="section"><div class="container">${headPlain("Danh sách cơ sở và bản đồ")}${locator(base)}</div></section>
${faqSection(faqs, { cls: "bg-light" })}`
});

/* ---------- Chính sách ---------- */
function legal(file, name, desc, sections, title = D.pageTitle(name)) {
  const crumbs = [[name, file]];
  page({
    file, crumbs, title, desc,
    body: (base) => `${pageHero(base, { crumbs, eyebrow: "Chính sách", h1: name, lead: desc })}
<section class="section"><div class="container legal prose"><p class="draft-note"><strong>Bản dự thảo.</strong> Nội dung cần được doanh nghiệp rà soát và xác nhận trước khi công bố chính thức.</p>
${sections.map(([t, ps]) => `<div data-reveal><h2>${t}</h2>${ps.map((p) => Array.isArray(p) ? `<ul>${p.map((x) => `<li>${x}</li>`).join("")}</ul>` : `<p>${p}</p>`).join("")}</div>`).join("")}
<div data-reveal><h2>Liên hệ</h2><p>Mọi thắc mắc xin gọi <a href="tel:${C.phone}">${C.phoneText}</a>.</p></div></div></section>`
  });
}
legal("chinh-sach-bao-hanh.html", "Chính sách bảo hành", "Phạm vi, điều kiện và cách yêu cầu bảo hành sau sửa chữa.", [
  ["Phạm vi bảo hành", ["Bảo hành áp dụng cho hạng mục đã sửa và linh kiện đã thay bởi kỹ thuật viên của Điện Lạnh Hải Phòng."]],
  ["Thời hạn", ["Thời hạn khác nhau theo hạng mục và loại linh kiện, được thông báo trước khi sửa và ghi trên phiếu bàn giao."]],
  ["Trường hợp không áp dụng", [["Hư hỏng do thiên tai, ngập nước, sét, nguồn điện bất thường", "Thiết bị đã bị tự ý tháo lắp hoặc sửa bởi bên khác", "Hỏng ở bộ phận không nằm trong hạng mục đã sửa", "Không còn thông tin xác nhận lần sửa chữa"]]],
  ["Cách yêu cầu bảo hành", ["Gọi hotline, cung cấp số điện thoại đã đặt lịch, thiết bị và mô tả hiện tượng. Vui lòng giữ phiếu bàn giao."]]
], "Chính sách bảo hành sửa chữa | Điện Lạnh Hải Phòng");
legal("chinh-sach-bao-mat.html", "Chính sách bảo mật thông tin", "Cách chúng tôi thu thập, sử dụng và bảo vệ thông tin khách hàng.", [
  ["Thông tin thu thập", [["Họ tên, số điện thoại, địa chỉ sửa chữa", "Thiết bị, tình trạng hỏng hóc và thời gian mong muốn"]]],
  ["Mục đích sử dụng", ["Chỉ dùng để liên hệ, sắp xếp lịch, thực hiện sửa chữa và bảo hành."]],
  ["Chia sẻ thông tin", ["Không bán hay trao đổi thông tin cá nhân. Chỉ cung cấp khi pháp luật yêu cầu."]],
  ["Quyền của bạn", ["Bạn có thể yêu cầu xem, sửa hoặc xóa thông tin của mình."]],
  ["Phiên bản trình diễn", ["Website hiện chỉ là giao diện trình diễn: biểu mẫu không lưu và không gửi dữ liệu. Phông chữ được tải từ Google Fonts và bản đồ từ Google Maps khi trang hiển thị bản đồ."]]
]);

/* ---------- 404 ---------- */
page({
  file: "404.html", noindex: true, absBase: true, title: "Không tìm thấy trang | Điện Lạnh Hải Phòng", desc: "Trang bạn tìm không tồn tại.",
  body: (base) => `<section class="error-page"><div class="container"><p class="error-code" aria-hidden="true">404</p><h1>Trang này đã “mất lạnh”</h1><p>Đường dẫn không tồn tại hoặc đã được thay đổi.</p>
  <div class="hero-actions"><a class="btn btn-primary" href="${base}index.html">Về trang chủ${icon("arrow")}</a><a class="btn btn-outline" href="${base}dich-vu.html">Xem dịch vụ</a></div></div></section>`
});

/* ---------- Địa chỉ dịch vụ cũ: chuyển hướng để liên kết đã lưu không bị lỗi ---------- */
for (const [old, to] of [["sua-dien-nuoc", "sua-ong-nuoc.html"], ["sua-lo-vi-song", "../dich-vu.html"], ["sua-thiet-bi-gia-dung", "../dich-vu.html"]]) {
  writeFileSync(new URL(`dich-vu/${old}.html`, ROOT), `<!DOCTYPE html>\n<html lang="vi"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${to}"><title>Đang chuyển trang | ${C.brand}</title></head><body><p><a href="${to}">Chuyển đến trang dịch vụ</a></p></body></html>\n`);
}

/* ---------- SEO ---------- */
writeFileSync(new URL("sitemap.xml", ROOT), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((f) => `  <url><loc>${SITE}/${f === "index.html" ? "" : f}</loc></url>`).join("\n")}\n</urlset>\n`);
writeFileSync(new URL("robots.txt", ROOT), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log("built", pages.length + 1, "pages");
