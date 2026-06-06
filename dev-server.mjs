/**
 * Local static server with extensionless /projects/:slug URLs (matches production rewrites).
 * Run: node dev-server.mjs   → http://localhost:3000
 *
 * Optional: set ADMIN_REGEN_TOKEN to enable POST /api/admin/regenerate (see admin/regenerate.html).
 * Easiest: create a file `.env` in the project root (see `.env.example`). Or in PowerShell before `npm run dev`:
 *   $env:ADMIN_REGEN_TOKEN = "your-secret"
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";
import {
  readCms,
  writeCms,
  syncProjectsDataFile,
  syncAllUiUxCardsFromDetail,
  syncAllUiUxNextFromOrder,
  syncAllGraphicNextFromOrder,
  syncUiUxCaseStudyPages,
  syncGraphicProjectPages,
  syncIndexHtmlFromCms,
  UPLOAD_DIR,
  CMS_PATH,
} from "./scripts/cms-lib.mjs";
import {
  listGraphicFolders,
  buildGraphicPageHtml,
  writeGraphicPage,
  ensureGraphicDetail,
} from "./scripts/graphic-detail-lib.mjs";
import {
  fetchGoogleFormMeta,
  submitGoogleFormResponse,
} from "./scripts/google-form-contact.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = __dirname;

/** Load .env from project root (does not override variables already set in the shell). */
function loadEnvFile(root) {
  const envPath = path.join(root, ".env");
  if (!fs.existsSync(envPath)) return;
  const text = fs.readFileSync(envPath, "utf8");
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (process.env[key] === undefined) process.env[key] = val;
  }
}
loadEnvFile(ROOT);

const PORT = Number(process.env.PORT) || 3000;
const ADMIN_REGEN_TOKEN = (process.env.ADMIN_REGEN_TOKEN || "").trim();
const OUT_MAX = 48_000;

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

function readBodyBuffer(req, limit = 12 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (c) => {
      size += c.length;
      if (size > limit) {
        reject(new Error("Body too large"));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

function readBody(req) {
  return readBodyBuffer(req).then((b) => b.toString("utf8"));
}

function checkAdminAuth(req, payload = {}) {
  if (!ADMIN_REGEN_TOKEN) return { ok: false, status: 503, error: "Server chưa bật admin API (đặt ADMIN_REGEN_TOKEN)" };
  const authHeader = (req.headers.authorization || "").trim();
  const bearer = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  const token = bearer || String(payload.token || "").trim();
  if (token !== ADMIN_REGEN_TOKEN) return { ok: false, status: 401, error: "Sai token" };
  return { ok: true };
}

function parseMultipart(buffer, boundary) {
  const parts = [];
  const delim = Buffer.from(`--${boundary}`);
  let start = buffer.indexOf(delim) + delim.length;
  if (buffer[start] === 13) start += 2;
  else if (buffer[start] === 10) start += 1;

  while (start < buffer.length) {
    const next = buffer.indexOf(delim, start);
    if (next === -1) break;
    const chunk = buffer.subarray(start, next);
    const headerEnd = chunk.indexOf("\r\n\r\n");
    if (headerEnd === -1) break;
    const headerText = chunk.subarray(0, headerEnd).toString("utf8");
    const body = chunk.subarray(headerEnd + 4, chunk.length - 2);
    const nameMatch = headerText.match(/name="([^"]+)"/);
    const fileMatch = headerText.match(/filename="([^"]+)"/);
    const typeMatch = headerText.match(/Content-Type:\s*([^\r\n]+)/i);
    parts.push({
      name: nameMatch?.[1] || "",
      filename: fileMatch?.[1] || "",
      contentType: typeMatch?.[1] || "application/octet-stream",
      body,
    });
    start = next + delim.length;
    if (buffer[start] === 45) break;
    if (buffer[start] === 13) start += 2;
    else if (buffer[start] === 10) start += 1;
  }
  return parts;
}

async function handleAdminCmsGet(req, res) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  const auth = checkAdminAuth(req);
  if (!auth.ok) {
    res.writeHead(auth.status);
    return res.end(JSON.stringify({ ok: false, error: auth.error }));
  }
  if (!fs.existsSync(CMS_PATH)) {
    res.writeHead(404);
    return res.end(JSON.stringify({ ok: false, error: "Chưa có data/cms.json — chạy node scripts/seed-cms.mjs" }));
  }
  res.writeHead(200);
  const data = readCms();
  syncAllUiUxCardsFromDetail(data);
  syncAllUiUxNextFromOrder(data);
  syncAllGraphicNextFromOrder(data);
  return res.end(JSON.stringify({ ok: true, data }));
}

async function handleAdminCmsPut(req, res) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  let body = "";
  try {
    body = await readBody(req);
  } catch {
    res.writeHead(400);
    return res.end(JSON.stringify({ ok: false, error: "Bad body" }));
  }
  let payload = {};
  try {
    payload = body ? JSON.parse(body) : {};
  } catch {
    res.writeHead(400);
    return res.end(JSON.stringify({ ok: false, error: "JSON không hợp lệ" }));
  }
  const auth = checkAdminAuth(req, payload);
  if (!auth.ok) {
    res.writeHead(auth.status);
    return res.end(JSON.stringify({ ok: false, error: auth.error }));
  }
  if (!payload.data || typeof payload.data !== "object") {
    res.writeHead(400);
    return res.end(JSON.stringify({ ok: false, error: "Thiếu trường data" }));
  }
  try {
    writeCms(payload.data);
    if (payload.syncProjects !== false) syncProjectsDataFile(payload.data);
    let uiUxPages = null;
    let graphicPages = null;
    if (payload.regenerateUiUx !== false) {
      try {
        uiUxPages = await syncUiUxCaseStudyPages(payload.data, {
          slug: payload.uiUxSlug || null,
        });
      } catch (e) {
        res.writeHead(500);
        return res.end(
          JSON.stringify({
            ok: false,
            error: `Lưu cms OK nhưng gen UI/UX pages lỗi: ${e.message || e}`,
          })
        );
      }
    }
    if (payload.regenerateGraphic !== false) {
      try {
        graphicPages = await syncGraphicProjectPages(payload.data, {
          slug: payload.graphicSlug || null,
        });
      } catch (e) {
        res.writeHead(500);
        return res.end(
          JSON.stringify({
            ok: false,
            error: `Lưu cms OK nhưng gen Graphic pages lỗi: ${e.message || e}`,
          })
        );
      }
    }
    let indexHtml = null;
    if (payload.regenerateIndex !== false) {
      try {
        indexHtml = await syncIndexHtmlFromCms(payload.data);
      } catch (e) {
        res.writeHead(500);
        return res.end(
          JSON.stringify({
            ok: false,
            error: `Lưu cms OK nhưng ghi index.html lỗi: ${e.message || e}`,
          })
        );
      }
    }
    res.writeHead(200);
    return res.end(
      JSON.stringify({
        ok: true,
        updatedAt: payload.data.updatedAt,
        uiUxPagesWritten: uiUxPages?.written?.length ?? 0,
        graphicPagesWritten: graphicPages?.written?.length ?? 0,
        indexHtmlWritten: indexHtml?.written === true,
      })
    );
  } catch (e) {
    res.writeHead(500);
    return res.end(JSON.stringify({ ok: false, error: String(e.message || e) }));
  }
}

async function handleAdminUpload(req, res) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  const auth = checkAdminAuth(req);
  if (!auth.ok) {
    res.writeHead(auth.status);
    return res.end(JSON.stringify({ ok: false, error: auth.error }));
  }
  const ctype = req.headers["content-type"] || "";
  if (!ctype.startsWith("multipart/form-data")) {
    res.writeHead(400);
    return res.end(JSON.stringify({ ok: false, error: "Content-Type phải là multipart/form-data" }));
  }
  const boundaryMatch = ctype.match(/boundary=(.+)$/i);
  if (!boundaryMatch) {
    res.writeHead(400);
    return res.end(JSON.stringify({ ok: false, error: "Thiếu boundary" }));
  }
  let buffer;
  try {
    buffer = await readBodyBuffer(req);
  } catch {
    res.writeHead(413);
    return res.end(JSON.stringify({ ok: false, error: "File quá lớn (max 12MB)" }));
  }
  const parts = parseMultipart(buffer, boundaryMatch[1]);
  const filePart = parts.find((p) => p.filename);
  if (!filePart) {
    res.writeHead(400);
    return res.end(JSON.stringify({ ok: false, error: "Không có file" }));
  }
  const ext = path.extname(filePart.filename).toLowerCase();
  const allowed = new Set([".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg"]);
  if (!allowed.has(ext)) {
    res.writeHead(400);
    return res.end(JSON.stringify({ ok: false, error: "Định dạng không hỗ trợ" }));
  }
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  const safeName = `${Date.now()}-${filePart.filename.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
  const diskPath = path.join(UPLOAD_DIR, safeName);
  fs.writeFileSync(diskPath, filePart.body);
  const publicPath = `assets/img/cms/${safeName}`.replace(/\\/g, "/");
  res.writeHead(200);
  return res.end(JSON.stringify({ ok: true, path: publicPath }));
}

function truncate(s) {
  if (!s || s.length <= OUT_MAX) return s || "";
  return s.slice(0, OUT_MAX) + "\n… (truncated)";
}

function powershellCmd() {
  if (process.platform === "win32") return "powershell.exe";
  return "pwsh";
}

function runPs1(relFromRoot, args) {
  return new Promise((resolve, reject) => {
    const scriptPath = path.join(ROOT, relFromRoot);
    if (!fs.existsSync(scriptPath)) {
      resolve({ code: 1, stdout: "", stderr: `Missing script: ${relFromRoot}` });
      return;
    }
    const exe = powershellCmd();
    const child = spawn(
      exe,
      ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", scriptPath, ...args],
      { cwd: ROOT, windowsHide: true }
    );
    let stdout = "";
    let stderr = "";
    child.stdout?.on("data", (d) => {
      stdout += d.toString();
    });
    child.stderr?.on("data", (d) => {
      stderr += d.toString();
    });
    child.on("error", (err) => {
      reject(err);
    });
    child.on("close", (code) => {
      resolve({ code: code ?? 1, stdout, stderr });
    });
  });
}

async function handleAdminRegenerate(req, res) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (!ADMIN_REGEN_TOKEN) {
    res.writeHead(503);
    return res.end(
      JSON.stringify({
        ok: false,
        error: "Server chưa bật regen: đặt biến môi trường ADMIN_REGEN_TOKEN rồi chạy lại node dev-server.mjs",
      })
    );
  }

  let body = "";
  try {
    body = await readBody(req);
  } catch {
    res.writeHead(400);
    return res.end(JSON.stringify({ ok: false, error: "Bad body" }));
  }

  let payload = {};
  try {
    payload = body ? JSON.parse(body) : {};
  } catch {
    res.writeHead(400);
    return res.end(JSON.stringify({ ok: false, error: "JSON không hợp lệ" }));
  }

  const authHeader = (req.headers.authorization || "").trim();
  const bearer = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  const token = bearer || String(payload.token || "").trim();
  if (token !== ADMIN_REGEN_TOKEN) {
    res.writeHead(401);
    return res.end(JSON.stringify({ ok: false, error: "Sai token" }));
  }

  const target = String(payload.target || "all").toLowerCase();
  if (!["gallery", "cards", "all"].includes(target)) {
    res.writeHead(400);
    return res.end(JSON.stringify({ ok: false, error: 'target phải là "gallery", "cards" hoặc "all"' }));
  }

  const steps = [];
  try {
    if (target === "gallery" || target === "all") {
      steps.push(["generate-gallery-from-folder.ps1", await runPs1("scripts\\generate-gallery-from-folder.ps1", ["-All"])]);
    }
    if (target === "cards" || target === "all") {
      steps.push(["generate-card-showcase.ps1", await runPs1("scripts\\generate-card-showcase.ps1", ["-All"])]);
    }
  } catch (e) {
    res.writeHead(500);
    return res.end(
      JSON.stringify({
        ok: false,
        error: String(e && e.message ? e.message : e),
      })
    );
  }

  const combined = steps.map(([name, r]) => ({
    script: name,
    code: r.code,
    stdout: truncate(r.stdout),
    stderr: truncate(r.stderr),
  }));
  const ok = combined.every((s) => s.code === 0);
  res.writeHead(ok ? 200 : 500);
  return res.end(JSON.stringify({ ok, steps: combined }));
}

async function handleAdminGenerateGraphicPage(req, res) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  let body = "";
  try {
    body = await readBody(req);
  } catch {
    res.writeHead(400);
    return res.end(JSON.stringify({ ok: false, error: "Bad body" }));
  }
  let payload = {};
  try {
    payload = body ? JSON.parse(body) : {};
  } catch {
    res.writeHead(400);
    return res.end(JSON.stringify({ ok: false, error: "JSON không hợp lệ" }));
  }
  const auth = checkAdminAuth(req, payload);
  if (!auth.ok) {
    res.writeHead(auth.status);
    return res.end(JSON.stringify({ ok: false, error: auth.error }));
  }

  let card = payload.card;
  if (!card?.slug && payload.slug && payload.data?.projects?.graphic) {
    card = payload.data.projects.graphic.find((p) => p.slug === payload.slug);
  }
  if (!card?.slug) {
    res.writeHead(400);
    return res.end(JSON.stringify({ ok: false, error: "Thiếu slug / card" }));
  }

  try {
    const graphicList = payload.data?.projects?.graphic || [];
    const detail = ensureGraphicDetail(card, graphicList);
    card.detail = detail;
    const html = buildGraphicPageHtml(card, detail, ROOT);
    const out = writeGraphicPage(ROOT, card.slug, html);
    res.writeHead(200);
    return res.end(JSON.stringify({ ok: true, path: out.replace(/\\/g, "/"), layout: detail.layout }));
  } catch (e) {
    res.writeHead(500);
    return res.end(JSON.stringify({ ok: false, error: String(e.message || e) }));
  }
}

const server = http.createServer(async (req, res) => {
  if (!req.url) {
    res.writeHead(400);
    return res.end();
  }

  const pathname = decodeURIComponent(new URL(req.url, `http://${req.headers.host || "localhost"}`).pathname);

  if (pathname === "/api/admin/regenerate" && req.method === "POST") {
    return handleAdminRegenerate(req, res);
  }

  if (pathname === "/api/admin/cms" && req.method === "GET") {
    return handleAdminCmsGet(req, res);
  }

  if (pathname === "/api/admin/cms" && req.method === "PUT") {
    return handleAdminCmsPut(req, res);
  }

  if (pathname === "/api/admin/upload" && req.method === "POST") {
    return handleAdminUpload(req, res);
  }

  if (pathname === "/api/admin/graphic-folders" && req.method === "GET") {
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    const auth = checkAdminAuth(req);
    if (!auth.ok) {
      res.writeHead(auth.status);
      return res.end(JSON.stringify({ ok: false, error: auth.error }));
    }
    res.writeHead(200);
    return res.end(JSON.stringify({ ok: true, folders: listGraphicFolders(ROOT) }));
  }

  if (pathname === "/api/admin/generate-graphic-page" && req.method === "POST") {
    return handleAdminGenerateGraphicPage(req, res);
  }

  if (pathname === "/api/google-form-meta" && req.method === "GET") {
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Access-Control-Allow-Origin", "*");
    try {
      const meta = await fetchGoogleFormMeta();
      res.writeHead(200);
      return res.end(JSON.stringify({ ok: true, fbzx: meta.fbzx || "" }));
    } catch (e) {
      res.writeHead(500);
      return res.end(JSON.stringify({ ok: false, error: String(e.message || e) }));
    }
  }

  if (pathname === "/api/contact" && req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    res.writeHead(204);
    return res.end();
  }

  if (pathname === "/api/contact" && req.method === "POST") {
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Access-Control-Allow-Origin", "*");
    try {
      const body = JSON.parse((await readBody(req)) || "{}");
      const result = await submitGoogleFormResponse({
        name: body.name,
        phone: body.phone,
        email: body.email,
        message: body.message,
      });
      res.writeHead(result.ok ? 200 : 502);
      return res.end(
        JSON.stringify({
          ok: result.ok,
          status: result.status,
          error: result.ok ? undefined : "Google Form rejected the submission",
        })
      );
    } catch (e) {
      res.writeHead(500);
      return res.end(JSON.stringify({ ok: false, error: String(e.message || e) }));
    }
  }

  if (pathname.includes("..")) {
    res.writeHead(400);
    return res.end();
  }

  let p = pathname;
  if (p !== "/" && p.endsWith("/")) p = p.slice(0, -1);

  if (p.startsWith("/projects/") && p.endsWith(".html")) {
    res.writeHead(302, { Location: p.slice(0, -5) || "/" });
    return res.end();
  }

  let rel = p === "/" ? "index.html" : p.slice(1);
  let filePath = safeJoin(ROOT, rel);

  if (p.startsWith("/projects/") && !path.extname(p)) {
    filePath = safeJoin(ROOT, `${p.slice(1)}.html`);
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
  if (ADMIN_REGEN_TOKEN) {
    console.log(`Admin CMS: http://localhost:${PORT}/admin/`);
    console.log(`Admin regen: http://localhost:${PORT}/admin/regenerate.html`);
  } else {
    console.warn("Admin API: tắt (đặt ADMIN_REGEN_TOKEN trong .env để bật /admin/)");
  }
});
