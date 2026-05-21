/**
 * Compress images under assets/img (run locally before deploy).
 *
 *   npm install sharp --save-dev
 *   npm run images:optimize
 *
 * Targets: JPG/PNG/WebP over 400KB, max width 1600px (gallery), quality ~82.
 */
import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const IMG_ROOT = path.join(ROOT, "assets", "img");
const MIN_BYTES = 400 * 1024;
const MAX_WIDTH = 1600;
const QUALITY = 82;

async function getSharp() {
  try {
    return (await import("sharp")).default;
  } catch {
    console.error("Install sharp first: npm install sharp --save-dev");
    process.exit(1);
  }
}

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, out);
    else if (/\.(jpe?g|png|webp)$/i.test(ent.name)) out.push(p);
  }
  return out;
}

async function optimizeFile(sharp, filePath) {
  const stat = fs.statSync(filePath);
  if (stat.size < MIN_BYTES) return null;

  const img = sharp(filePath, { failOn: "none" });
  const meta = await img.metadata();
  const resize =
    meta.width && meta.width > MAX_WIDTH ? { width: MAX_WIDTH, withoutEnlargement: true } : null;

  const ext = path.extname(filePath).toLowerCase();
  let pipeline = img;
  if (resize) pipeline = pipeline.resize(resize);

  if (ext === ".png") {
    pipeline = pipeline.png({ quality: QUALITY, compressionLevel: 9, effort: 10 });
  } else if (ext === ".webp") {
    pipeline = pipeline.webp({ quality: QUALITY });
  } else {
    pipeline = pipeline.jpeg({ quality: QUALITY, mozjpeg: true });
  }

  const buf = await pipeline.toBuffer();
  if (buf.length >= stat.size) return null;

  fs.writeFileSync(filePath, buf);
  return { before: stat.size, after: buf.length };
}

async function main() {
  const sharp = await getSharp();
  const files = walk(IMG_ROOT);
  let saved = 0;
  let count = 0;

  for (const file of files) {
    const result = await optimizeFile(sharp, file);
    if (!result) continue;
    count += 1;
    saved += result.before - result.after;
    const rel = path.relative(ROOT, file);
    console.log(
      `${rel}: ${(result.before / 1024 / 1024).toFixed(2)}MB → ${(result.after / 1024 / 1024).toFixed(2)}MB`,
    );
  }

  console.log(`\nOptimized ${count} file(s), saved ${(saved / 1024 / 1024).toFixed(1)} MB total.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
