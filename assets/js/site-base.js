/** Base path for GitHub Pages project sites (e.g. /Portfolio-2026/). */

let cachedBase = null;

export function getSiteBase() {
  if (cachedBase !== null) return cachedBase;

  const meta = document.querySelector('meta[name="site-base"]')?.content?.trim();
  if (meta) {
    cachedBase = meta.endsWith("/") ? meta : `${meta}/`;
    return cachedBase;
  }

  for (const script of document.querySelectorAll("script[src]")) {
    const src = script.getAttribute("src") || "";
    if (!src.includes("assets/js/main.js")) continue;
    try {
      let path = new URL(src, location.href).pathname;
      path = path.replace(/assets\/js\/main\.js(?:\?.*)?$/i, "");
      cachedBase = path.endsWith("/") ? path : `${path}/`;
      return cachedBase;
    } catch {
      break;
    }
  }

  cachedBase = "/";
  return cachedBase;
}

/** Path from site root: /Portfolio-2026/data/cms.json or /data/cms.json */
export function sitePath(relativePath) {
  const rel = String(relativePath || "").replace(/^\//, "");
  const base = getSiteBase();
  if (base === "/") return `/${rel}`;
  return `${base.replace(/\/$/, "")}/${rel}`;
}
