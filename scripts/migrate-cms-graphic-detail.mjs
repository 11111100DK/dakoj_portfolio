/**
 * Seed projects.graphic[].detail and regenerate HTML.
 *   node scripts/migrate-cms-graphic-detail.mjs
 */
import fs from "fs";
import path from "path";
import { readCms, writeCms, syncGraphicProjectPages } from "./cms-lib.mjs";
import { createDefaultGraphicDetail, normalizeImageFolder } from "./graphic-detail-lib.mjs";

const root = process.cwd();

function inferDetailFromHtml(slug, card) {
  const htmlPath = path.join(root, "projects", `${slug}.html`);
  if (!fs.existsSync(htmlPath)) return createDefaultGraphicDetail(card);

  const html = fs.readFileSync(htmlPath, "utf8");
  const layout = html.includes("card-showcase:generated:start") ? "cards" : "gallery";
  let imageFolder = "";
  const srcMatch = html.match(/src="\.\.\/assets\/img\/([^"]+)"/);
  if (srcMatch) {
    const parts = decodeURIComponent(srcMatch[1]).split("/");
    parts.pop();
    imageFolder = parts.join("/");
  }
  if (!imageFolder) imageFolder = createDefaultGraphicDetail(card).imageFolder;

  const ariaMatch =
    html.match(/card-showcase" aria-label="([^"]+)"/) ||
    html.match(/illustration-masonry" aria-label="([^"]+)"/);
  const label = ariaMatch?.[1] || `${card.title} gallery`;
  return {
    layout,
    imageFolder: normalizeImageFolder(imageFolder),
    galleryLabel: label === "Section navigation" ? `${card.title} gallery` : label,
  };
}

const cms = readCms();
let updated = 0;
for (const card of cms.projects?.graphic || []) {
  if (!card.slug) continue;
  if (!card.detail?.layout) {
    card.detail = inferDetailFromHtml(card.slug, card);
    updated++;
  } else if (
    !card.detail.galleryLabel ||
    card.detail.galleryLabel === "Section navigation"
  ) {
    card.detail.galleryLabel = `${card.title} gallery`;
    updated++;
  }
}

writeCms(cms);
const { written } = await syncGraphicProjectPages(cms);
console.log(`Migrated detail for ${updated} graphic projects. Wrote ${written.length} HTML files.`);
