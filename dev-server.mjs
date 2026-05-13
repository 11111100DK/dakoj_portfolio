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

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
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

const server = http.createServer(async (req, res) => {
  if (!req.url) {
    res.writeHead(400);
    return res.end();
  }

  const pathname = decodeURIComponent(new URL(req.url, `http://${req.headers.host || "localhost"}`).pathname);

  if (pathname === "/api/admin/regenerate" && req.method === "POST") {
    return handleAdminRegenerate(req, res);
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
    console.log(`Admin regen UI: http://localhost:${PORT}/admin/regenerate.html`);
  } else {
    console.warn("Admin regen API: tắt (đặt ADMIN_REGEN_TOKEN để bật /admin/regenerate.html)");
  }
});
