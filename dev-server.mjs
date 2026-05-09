/**
 * Local static server with extensionless /projects/:slug URLs (matches production rewrites).
 * Run: node dev-server.mjs   → http://localhost:3000
 * Strips .html from the address bar for project pages via redirect.
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 3000;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript",
  ".mjs": "application/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".txt": "text/plain; charset=utf-8",
};

function safeJoin(root, rel) {
  const p = path.normalize(path.join(root, rel));
  if (!p.startsWith(root)) return null;
  return p;
}

const server = http.createServer((req, res) => {
  if (!req.url) {
    res.writeHead(400);
    return res.end();
  }

  let pathname = decodeURIComponent(new URL(req.url, `http://${req.headers.host || "localhost"}`).pathname);
  if (pathname.includes("..")) {
    res.writeHead(400);
    return res.end();
  }

  if (pathname !== "/" && pathname.endsWith("/")) pathname = pathname.slice(0, -1);

  if (pathname.startsWith("/projects/") && pathname.endsWith(".html")) {
    res.writeHead(302, { Location: pathname.slice(0, -5) || "/" });
    return res.end();
  }

  let rel = pathname === "/" ? "index.html" : pathname.slice(1);
  let filePath = safeJoin(ROOT, rel);

  if (pathname.startsWith("/projects/") && !path.extname(pathname)) {
    filePath = safeJoin(ROOT, `${pathname.slice(1)}.html`);
  }

  if (!filePath || !fs.existsSync(filePath)) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Not found");
  }

  if (fs.statSync(filePath).isDirectory()) {
    const idx = path.join(filePath, "index.html");
    if (fs.existsSync(idx)) filePath = idx;
    else {
      res.writeHead(404);
      return res.end("Not found");
    }
  }

  const ext = path.extname(filePath);
  res.setHeader("Content-Type", MIME[ext] || "application/octet-stream");
  fs.createReadStream(filePath).pipe(res);
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(`Port ${PORT} is already in use. Stop the other server, or run:`);
    console.error(`  PORT=5173 node dev-server.mjs   (Unix) or   $env:PORT=5173; node dev-server.mjs   (PowerShell)`);
  }
  throw err;
});

server.listen(PORT, () => {
  console.log(`Portfolio dev: http://localhost:${PORT}`);
  console.log("Pretty URLs: /projects/l7-design (redirects away from .html)");
});
