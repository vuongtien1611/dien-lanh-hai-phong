// Trích icon Lucide (giấy phép ISC) dùng trong website. Chạy: node tools/make_icons.mjs <đường-dẫn lucide-static/icons>
import { readFileSync, writeFileSync } from "node:fs";
const dir = process.argv[2];
const map = { phone: "phone", pin: "map-pin", calendar: "calendar-days", clock: "clock", search: "search", receipt: "receipt-text", wrench: "wrench",
  shield: "shield-check", users: "users", route: "route", arrow: "arrow-right", arrowUp: "arrow-up", left: "chevron-left", right: "chevron-right",
  down: "chevron-down", close: "x", menu: "menu", check: "circle-check", plus: "plus", chat: "message-circle", star: "star", snow: "snowflake",
  airVent: "air-vent", heater: "heater", fridge: "refrigerator", washer: "washing-machine", microwave: "microwave", plug: "plug", globe: "globe",
  share: "share-2", copy: "copy", info: "info", bolt: "zap", image: "image" };
const out = {};
for (const [k, v] of Object.entries(map)) out[k] = readFileSync(`${dir}/${v}.svg`, "utf8").replace(/[\s\S]*?<svg[^>]*>/, "").replace("</svg>", "").replace(/\s*\n\s*/g, "").trim();
writeFileSync(new URL("../assets/js/icons.js", import.meta.url), "/* Lucide Icons (ISC) – sinh bởi tools/make_icons.mjs */\n(function (r) { r.DLHP = r.DLHP || {}; r.DLHP.icons = " + JSON.stringify(out) + "; })(typeof window !== \"undefined\" ? window : globalThis);\n");
console.log("icons", Object.keys(out).length);
