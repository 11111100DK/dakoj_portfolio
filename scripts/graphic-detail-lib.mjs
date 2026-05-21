/**
 * Graphic project detail pages — gallery masonry or card showcase grid.
 */
import fs from "fs";
import path from "path";

const IMG_EXT = new Set([".jpg", ".jpeg", ".png", ".gif", ".webp", ".svg", ".avif"]);
const GRAPHIC_ROOT = "Graphic";

export function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function naturalSortKey(name) {
  return name.toLowerCase().replace(/\d+/g, (m) => m.padStart(12, "0"));
}

export function normalizeImageFolder(folder) {
  if (!folder) return "";
  let f = String(folder).replace(/\\/g, "/").trim().replace(/^\/+/, "");
  if (f.toLowerCase().startsWith("assets/img/")) f = f.slice("assets/img/".length);
  if (!f.toLowerCase().startsWith("graphic/")) f = `${GRAPHIC_ROOT}/${f.replace(/^Graphic\//i, "")}`;
  return f;
}

export function toPageSrc(folderUnderAssets, fileName) {
  const norm = normalizeImageFolder(folderUnderAssets);
  const folderEnc = norm.split("/").map((p) => encodeURIComponent(p)).join("/");
  return `../assets/img/${folderEnc}/${encodeURIComponent(fileName)}`;
}

export function listGraphicFolders(rootDir = process.cwd()) {
  const base = path.join(rootDir, "assets", "img", GRAPHIC_ROOT);
  if (!fs.existsSync(base)) return [];
  return fs
    .readdirSync(base, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => `${GRAPHIC_ROOT}/${d.name}`)
    .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
}

function listImageFiles(imgDir) {
  if (!fs.existsSync(imgDir)) return [];
  return fs
    .readdirSync(imgDir, { withFileTypes: true })
    .filter((d) => d.isFile() && IMG_EXT.has(path.extname(d.name).toLowerCase()))
    .map((d) => d.name)
    .sort((a, b) => naturalSortKey(a).localeCompare(naturalSortKey(b)));
}

function cardCaption(label) {
  const t = String(label || "").trim();
  const i = t.indexOf(" ");
  return i >= 0 && i < t.length - 1 ? t.slice(i + 1).trim() : t;
}

export function getCardPairs(imgDir) {
  const files = listImageFiles(imgDir);
  const used = new Set();
  const pairs = [];

  for (const name of files) {
    if (used.has(name)) continue;
    const base = path.parse(name).name;
    const ext = path.parse(name).ext;
    let matched = false;
    for (const suffix of ["s", "S"]) {
      const backName = `${base}${suffix}${ext}`;
      if (files.includes(backName)) {
        pairs.push({ front: name, back: backName, label: base });
        used.add(name);
        used.add(backName);
        matched = true;
        break;
      }
    }
    if (!matched) {
      /* paired later */
    }
  }

  const remaining = files.filter((n) => !used.has(n));
  for (let i = 0; i < remaining.length; i += 2) {
    if (i + 1 >= remaining.length) {
      pairs.push({ front: remaining[i], back: remaining[i], label: path.parse(remaining[i]).name });
      break;
    }
    pairs.push({
      front: remaining[i],
      back: remaining[i + 1],
      label: path.parse(remaining[i]).name,
    });
  }

  return pairs;
}

export function createDefaultGraphicDetail(card) {
  const title = card.title || "New Project";
  return {
    layout: "gallery",
    imageFolder: `${GRAPHIC_ROOT}/${title}`,
    galleryLabel: `${title} gallery`,
  };
}

export function ensureGraphicDetail(card) {
  if (card.detail?.layout) {
    return {
      ...createDefaultGraphicDetail(card),
      ...card.detail,
      imageFolder: normalizeImageFolder(card.detail.imageFolder || `${GRAPHIC_ROOT}/${card.title}`),
    };
  }
  return createDefaultGraphicDetail(card);
}

export function buildGallerySection(subfolder, ariaLabel, rootDir) {
  const folder = normalizeImageFolder(subfolder);
  const imgDir = path.join(rootDir, "assets", "img", ...folder.split("/"));
  const files = listImageFiles(imgDir);
  const PRIORITY = 12;
  const items = files
    .map((name, i) => {
      const src = toPageSrc(folder, name);
      if (i < PRIORITY) {
        const priority = i < 4 ? ' fetchpriority="high"' : "";
        return `            <div class="illustration-masonry__item" data-lightbox><img src="${esc(src)}" alt="" loading="eager" decoding="async"${priority} /></div>`;
      }
      return `            <div class="illustration-masonry__item" data-lightbox><img data-src="${esc(src)}" alt="" loading="lazy" decoding="async" class="is-deferred" /></div>`;
    })
    .join("\n");

  const inner =
    files.length > 0
      ? items
      : `            <p class="pd-body" style="padding:1rem 0;color:#888;">Chưa có ảnh trong <code>assets/img/${esc(folder)}</code> — thêm file rồi Lưu để gen lại grid.</p>`;

  return `        <!-- gallery:generated:start -->
        <!-- Gallery: auto-generated (${esc(folder)}) -->
        <section class="pd-section illustration-gallery" id="pd-gallery" data-label="Gallery" data-reveal>
          <div class="illustration-masonry" aria-label="${esc(ariaLabel)}">
${inner}
          </div>
        </section>
        <!-- gallery:generated:end -->`;
}

function buildDecadeHtml(pairs, subfolder, imgCounter) {
  const imgAttrs = (src) => {
    const i = imgCounter.value++;
    if (i < 12) {
      const priority = i < 4 ? ' fetchpriority="high"' : "";
      return `src="${esc(src)}" loading="eager" decoding="async"${priority}`;
    }
    return `data-src="${esc(src)}" loading="lazy" decoding="async" class="is-deferred"`;
  };

  const tiles = pairs
    .map((p) => {
      const srcF = toPageSrc(subfolder, p.front);
      const srcB = toPageSrc(subfolder, p.back);
      const label = esc(cardCaption(p.label));
      return `            <article class="card-tile" data-card-tile tabindex="0" role="button" aria-label="View ${label}">
              <div class="card-tile__glass">
                <div class="card-tile__flip">
                  <div class="card-tile__face card-tile__face--front">
                    <div class="card-tile__media"><img ${imgAttrs(srcF)} alt="" /></div>
                  </div>
                  <div class="card-tile__face card-tile__face--back">
                    <div class="card-tile__media"><img ${imgAttrs(srcB)} alt="" /></div>
                  </div>
                </div>
                <p class="card-tile__caption">${label}</p>
              </div>
            </article>`;
    })
    .join("\n");

  return `          <div class="card-grid-decade" aria-hidden="false">
${tiles}
          </div>`;
}

export function buildCardShowcaseSection(subfolder, ariaLabel, rootDir) {
  const folder = normalizeImageFolder(subfolder);
  const imgDir = path.join(rootDir, "assets", "img", ...folder.split("/"));
  const pairs = getCardPairs(imgDir);
  const decades = [];
  const imgCounter = { value: 0 };
  let off = 0;
  while (off + 10 <= pairs.length) {
    decades.push(buildDecadeHtml(pairs.slice(off, off + 10), folder, imgCounter));
    off += 10;
  }
  if (off < pairs.length) {
    const tail = buildDecadeHtml(pairs.slice(off), folder, imgCounter).replace(
      'class="card-grid-decade"',
      'class="card-grid-decade card-grid-decade--tail"'
    );
    decades.push(tail);
  }

  const grid =
    decades.length > 0
      ? decades.join("\n")
      : `          <p class="pd-body" style="padding:1rem 0;color:#888;">Chưa có cặp thẻ trong <code>assets/img/${esc(folder)}</code>.</p>`;

  return `        <!-- card-showcase:generated:start -->
        <!-- Gallery: card showcase (${esc(folder)}) -->
        <section class="pd-section card-showcase-section" id="pd-gallery" data-label="Gallery" data-reveal>
          <div class="card-showcase" aria-label="${esc(ariaLabel)}">
${grid}
          </div>
        </section>
        <!-- card-showcase:generated:end -->`;
}

export function buildGridSection(detail, rootDir) {
  const d = ensureGraphicDetail({ title: "", detail });
  const label = d.galleryLabel || "Gallery";
  if (d.layout === "cards") return buildCardShowcaseSection(d.imageFolder, label, rootDir);
  return buildGallerySection(d.imageFolder, label, rootDir);
}

const CLOSE_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M1 1l16 16M17 1L1 17" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

const NAV_PREV_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const NAV_NEXT_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const FLIP_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 16V4M7 4L3 8M7 4L11 8M17 8V20M17 20L21 16M17 20L13 16" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/** Masonry / single-image project detail lightbox */
export const GALLERY_LIGHTBOX_HTML = `  <div class="pd-lightbox" role="dialog" aria-modal="true" aria-label="Image preview">
    <button class="pd-lightbox__close" type="button" aria-label="Close image preview">
      ${CLOSE_SVG}
    </button>
    <img class="pd-lightbox__img" src="" alt="" />
  </div>`;

/** Card showcase flip gallery (used with card-showcase.js) */
export const CARD_LIGHTBOX_HTML = `  <div class="pd-lightbox pd-lightbox--card" role="dialog" aria-modal="true" aria-label="Card preview">
    <button class="pd-lightbox__close" type="button" aria-label="Close card preview">
      ${CLOSE_SVG}
    </button>
    <button class="pd-lightbox__nav pd-lightbox__prev pd-lightbox__cardnav" type="button" hidden aria-label="Previous card">
      ${NAV_PREV_SVG}
    </button>
    <button class="pd-lightbox__nav pd-lightbox__next pd-lightbox__cardnav" type="button" hidden aria-label="Next card">
      ${NAV_NEXT_SVG}
    </button>
    <div class="pd-lightbox__cardflip-wrap">
      <div class="pd-lightbox__cardflip">
        <div class="pd-lightbox__face pd-lightbox__face--front">
          <img class="pd-lightbox__img" src="" alt="" />
        </div>
        <div class="pd-lightbox__face pd-lightbox__face--back">
          <img class="pd-lightbox__img" src="" alt="" />
        </div>
      </div>
    </div>
    <button class="pd-lightbox__flip-btn pd-lightbox__icon-btn" type="button" aria-label="Xem mặt sau">
      ${FLIP_SVG}
    </button>
  </div>`;

export function buildGraphicPageHtml(card, detail, rootDir = process.cwd()) {
  const d = ensureGraphicDetail({ ...card, detail });
  const t = esc(card.title);
  const meta = esc(card.description || card.title || "");
  const tags = (card.tags || []).slice(0, 3);
  const tagsHtml = tags.map((tag) => `            <span class="pd-tag">${esc(tag)}</span>`).join("\n");
  const grid = buildGridSection(d, rootDir);
  const extraScript =
    d.layout === "cards" ? '\n  <script src="../assets/js/card-showcase.js"></script>' : "";
  const lightboxHtml = d.layout === "cards" ? CARD_LIGHTBOX_HTML : GALLERY_LIGHTBOX_HTML;

  let html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <link rel="icon" href="../assets/favicon.svg" type="image/svg+xml" />
  <title>${t} - da'Koj</title>
  <meta name="description" content="${meta}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Poppins:wght@600&family=Plus+Jakarta+Sans:wght@500;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../assets/css/main.css" />
</head>
<body>

  <header class="site-header" data-include="../components/header-inner.html"></header>
  <nav class="pd-progress" aria-label="Section navigation"></nav>

  <main class="pd-page pd-page--graphic">
    <div class="container">
      <div class="pd-article">

        <section class="pd-hero" id="pd-hero" data-label="Overview" data-reveal>
          <div class="pd-tags pd-tags--center" data-reveal-stagger>
${tagsHtml || `            <span class="pd-tag">Graphic</span>`}
          </div>
          <div class="pd-hero__text">
            <h1 class="pd-hero__title">${t}</h1>
            <p class="pd-hero__lead">${meta}</p>
          </div>
        </section>

${grid}

      </div>
    </div>
  </main>

${lightboxHtml}

  <footer class="site-footer" data-include="../components/footer-inner.html"></footer>
  <div data-include="../components/backtotop.html"></div>
  <script type="module" src="../assets/js/layout-shell.js"></script>
  <script src="../assets/js/project-detail.js"></script>${extraScript}
</body>
</html>`;

  return html;
}

export function writeGraphicPage(rootDir, slug, html) {
  const out = path.join(rootDir, "projects", `${slug}.html`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html, "utf8");
  return out;
}

export function regenerateGraphicFromCms(cms, options = {}) {
  const rootDir = options.rootDir || process.cwd();
  const slugFilter = options.slug ? String(options.slug) : null;
  const list = [...(cms.projects?.graphic || [])].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  const written = [];

  for (const card of list) {
    if (!card.slug) continue;
    if (slugFilter && card.slug !== slugFilter) continue;
    const detail = ensureGraphicDetail(card);
    card.detail = detail;
    const html = buildGraphicPageHtml(card, detail, rootDir);
    written.push(writeGraphicPage(rootDir, card.slug, html));
  }

  return { written, list };
}
