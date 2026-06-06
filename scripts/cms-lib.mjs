/**
 * Shared CMS helpers (dev-server + generators).
 */
import fs from "fs";
import path from "path";

export const CMS_PATH = path.join(process.cwd(), "data", "cms.json");
export const UPLOAD_DIR = path.join(process.cwd(), "assets", "img", "cms");

export function readCms() {
  const raw = fs.readFileSync(CMS_PATH, "utf8");
  return JSON.parse(raw);
}

export function writeCms(data) {
  syncAllUiUxCardsFromDetail(data);
  syncAllUiUxNextFromOrder(data);
  syncAllGraphicNextFromOrder(data);
  stripUiUxCoreFeatures(data);
  data.updatedAt = new Date().toISOString();
  fs.mkdirSync(path.dirname(CMS_PATH), { recursive: true });
  fs.writeFileSync(CMS_PATH, JSON.stringify(data, null, 2), "utf8");
}

/** UI/UX homepage card text mirrors project detail (detail.hero.eyebrow → card.description). */
export function syncUiUxCardFromDetail(card) {
  if (!card || typeof card !== "object") return card;
  const eyebrow = String(card.detail?.hero?.eyebrow || "").trim();
  if (eyebrow) card.description = eyebrow;
  return card;
}

export function syncAllUiUxCardsFromDetail(cms) {
  for (const card of cms.projects?.uiUx || []) syncUiUxCardFromDetail(card);
  return cms;
}

/** Visible UI/UX projects in homepage display order. */
export function orderedUiUxForDisplay(list) {
  return (list || [])
    .filter((p) => p.visible !== false && p.slug)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

/** Next project in circular display order (last → first). */
export function resolveUiUxNext(slug, list) {
  const ordered = orderedUiUxForDisplay(list);
  if (ordered.length < 2) return { slug: "", title: "" };
  const idx = ordered.findIndex((p) => p.slug === slug);
  if (idx < 0) return { slug: "", title: "" };
  const next = ordered[(idx + 1) % ordered.length];
  return { slug: next.slug, title: next.title || "" };
}

export function syncAllUiUxNextFromOrder(cms) {
  const list = cms.projects?.uiUx || [];
  for (const card of list) {
    if (!card.detail || typeof card.detail !== "object") continue;
    card.detail.next = resolveUiUxNext(card.slug, list);
  }
  return cms;
}

/** Visible graphic projects in homepage display order. */
export function orderedGraphicForDisplay(list) {
  return (list || [])
    .filter((p) => p.visible !== false && p.slug)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

/** Next graphic project in circular display order (last → first). */
export function resolveGraphicNext(slug, list) {
  const ordered = orderedGraphicForDisplay(list);
  if (ordered.length < 2) return { slug: "", title: "" };
  const idx = ordered.findIndex((p) => p.slug === slug);
  if (idx < 0) return { slug: "", title: "" };
  const next = ordered[(idx + 1) % ordered.length];
  return { slug: next.slug, title: next.title || "" };
}

export function syncAllGraphicNextFromOrder(cms) {
  const list = cms.projects?.graphic || [];
  for (const card of list) {
    if (!card.detail || typeof card.detail !== "object") card.detail = {};
    card.detail.next = resolveGraphicNext(card.slug, list);
  }
  return cms;
}

/** Remove legacy Core Features data from UI/UX project details. */
export function stripUiUxCoreFeatures(cms) {
  for (const card of cms.projects?.uiUx || []) {
    const research = card.detail?.research;
    if (research && typeof research === "object" && "worksWell" in research) {
      delete research.worksWell;
    }
  }
  return cms;
}

function uiUxCardDescription(card) {
  const eyebrow = String(card.detail?.hero?.eyebrow || "").trim();
  return eyebrow || String(card.description || "").trim();
}

export function cmsProjectsToCards(list, { fromDetail = false } = {}) {
  const visible = (list || [])
    .filter((p) => p.visible !== false)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  return visible.map((p, i) => ({
    slug: p.slug,
    title: p.title,
    tags: p.tags || [],
    description: fromDetail ? uiUxCardDescription(p) : p.description || "",
    image: p.image,
    href: p.href,
    ctaLabel: p.ctaLabel,
    row: i < 2 ? (i === 0 ? "large" : "tall") : undefined,
  }));
}

function formatProjectList(arr) {
  const items = (arr || [])
    .map((p) => {
      const fields = [
        ["slug", p.slug],
        ["title", p.title],
      ];
      if (p.ctaLabel) fields.push(["ctaLabel", p.ctaLabel]);
      if (p.tags?.length) fields.push(["tags", p.tags]);
      if (p.description) fields.push(["description", p.description]);
      fields.push(["image", p.image], ["href", p.href]);
      const lines = fields.map(([key, val]) => `    ${key}: ${JSON.stringify(val)},`);
      return `  {\n${lines.join("\n")}\n  }`;
    })
    .join(",\n");
  return `[\n${items}\n]`;
}

export function generateProjectsDataJs(cms) {
  const ui = cmsProjectsToCards(cms.projects?.uiUx, { fromDetail: true });
  const graphic = cmsProjectsToCards(cms.projects?.graphic);
  const fe = cmsProjectsToCards(cms.projects?.frontend);

  return `/**
 * AUTO-GENERATED from data/cms.json — edit via admin or data/cms.json
 * Run: node scripts/sync-projects-data.mjs
 */

/** Figma rhythm: 2 wide + 3 tall (+ repeat). */
function withLayoutRows(list) {
  const largeAt = new Set([0, 1]);
  return list.map((p, i) => ({
    ...p,
    row: largeAt.has(i) ? "large" : "tall",
  }));
}

export const uiUxProjects = withLayoutRows(${formatProjectList(ui)});

export const graphicProjects = withLayoutRows(${formatProjectList(graphic)});

export const feProjects = withLayoutRows(${formatProjectList(fe)});
`;
}

export function syncProjectsDataFile(cms) {
  const out = path.join(process.cwd(), "assets", "js", "projects-data.js");
  fs.writeFileSync(out, generateProjectsDataJs(cms), "utf8");
}

/** Regenerate projects/*.html for UI/UX entries from cms.projects.uiUx[].detail. */
export async function syncUiUxCaseStudyPages(cms, options = {}) {
  const { regenerateUiUxFromCms } = await import("./ui-ux-case-study-lib.mjs");
  return regenerateUiUxFromCms(cms, { rootDir: process.cwd(), ...options });
}

export async function syncGraphicProjectPages(cms, options = {}) {
  const { regenerateGraphicFromCms } = await import("./graphic-detail-lib.mjs");
  return regenerateGraphicFromCms(cms, { rootDir: process.cwd(), ...options });
}

/** Bake cms.home into index.html (same fields as runtime home-content.js). */
export async function syncIndexHtmlFromCms(cms, options = {}) {
  const { syncIndexHtmlFromCms: sync } = await import("./home-index-lib.mjs");
  return sync(cms, { rootDir: process.cwd(), ...options });
}
