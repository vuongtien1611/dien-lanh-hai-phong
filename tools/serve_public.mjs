// Máy chủ tĩnh cho link demo (cloudflared): chỉ trả tệp của website, không lộ .git, ghi chú, công cụ.
// Chạy: node tools/serve_public.mjs [cổng]   (mặc định 8081)
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PORT = Number(process.argv[2]) || 8081;
const FOLDERS = ["assets", "dich-vu"];
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

/** Đường dẫn tệp được phép công khai, hoặc null. */
function publicFile(url) {
  let parts;
  try {
    parts = decodeURIComponent(url.split("?")[0]).split(/[\\/]+/).filter(Boolean);
  } catch {
    return null;
  }
  if (!parts.length) parts = ["index.html"];
  if (parts.some((p) => p.startsWith(".") || /[:\0]/.test(p))) return null;
  if (parts.length > 1 && !FOLDERS.includes(parts[0])) return null;
  const file = path.join(ROOT, ...parts);
  return TYPES[path.extname(file).toLowerCase()] ? file : null;
}

function send(res, status, file, head, https) {
  fs.readFile(file, (err, data) => {
    if (err) {
      if (status === 200) return send(res, 404, path.join(ROOT, "404.html"), head, https);
      res.writeHead(404);
      return res.end("Not Found");
    }
    res.writeHead(status, {
      "Content-Type": TYPES[path.extname(file).toLowerCase()],
      "Content-Length": data.length,
      "Cache-Control": "no-cache",
      "X-Content-Type-Options": "nosniff",
      // Chỉ khi khách vào bằng HTTPS (cloudflared gửi X-Forwarded-Proto).
      ...(https ? { "Strict-Transport-Security": "max-age=31536000" } : {}),
    });
    res.end(head ? undefined : data);
  });
}

http
  .createServer((req, res) => {
    const head = req.method === "HEAD";
    if (req.method !== "GET" && !head) {
      res.writeHead(405);
      return res.end();
    }
    const file = publicFile(req.url || "/");
    send(res, file ? 200 : 404, file || path.join(ROOT, "404.html"), head, req.headers["x-forwarded-proto"] === "https");
  })
  .listen(PORT, "127.0.0.1", () => console.log(`http://127.0.0.1:${PORT} -> ${ROOT}`));
