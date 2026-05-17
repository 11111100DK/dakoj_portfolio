/**
 * Bake cms.home into index.html (static snapshot for deploy without runtime CMS fetch).
 */
import fs from "fs";
import path from "path";
import { parseHTML } from "linkedom";
import { applyHomeContent } from "../assets/js/home-content-apply.mjs";

const SYNC_MARKER = "<!-- cms-home-sync -->";

export function syncIndexHtmlFromCms(cms, options = {}) {
  const rootDir = options.rootDir || process.cwd();
  const indexPath = path.join(rootDir, "index.html");
  if (!fs.existsSync(indexPath)) {
    throw new Error(`Missing ${indexPath}`);
  }

  const original = fs.readFileSync(indexPath, "utf8");
  const { document } = parseHTML(original);

  if (!cms?.home) {
    return { path: indexPath, written: false, reason: "no home in cms" };
  }

  applyHomeContent(cms.home, document);

  const doctype = original.match(/^<!DOCTYPE[^>]*>\s*/i)?.[0] ?? "";
  let htmlEl = document.documentElement;
  if (!htmlEl) {
    throw new Error("Failed to parse index.html");
  }

  let out = doctype + htmlEl.outerHTML;
  if (!out.endsWith("\n")) out += "\n";

  if (!out.includes(SYNC_MARKER)) {
    out = out.replace(
      /<head>/i,
      `<head>\n  ${SYNC_MARKER} last synced from data/cms.json`,
    );
  } else {
    out = out.replace(
      /<!-- cms-home-sync -->[^\n]*/,
      `${SYNC_MARKER} last synced from data/cms.json`,
    );
  }

  fs.writeFileSync(indexPath, out, "utf8");
  return { path: indexPath, written: true };
}
