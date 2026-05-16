/**
 * Replace simple .pd-lightbox with .pd-lightbox--card on pages that use card-showcase.js
 */
import fs from "fs";
import path from "path";
import { CARD_LIGHTBOX_HTML } from "./graphic-detail-lib.mjs";

const projectsDir = path.join(process.cwd(), "projects");

const SIMPLE_LIGHTBOX_RE =
  /  <div class="pd-lightbox" role="dialog" aria-modal="true" aria-label="Image preview">[\s\S]*?  <\/div>\r?\n\r?\n  <footer/;

let fixed = 0;
for (const name of fs.readdirSync(projectsDir)) {
  if (!name.endsWith(".html")) continue;
  const file = path.join(projectsDir, name);
  const html = fs.readFileSync(file, "utf8");
  if (!html.includes("card-showcase.js")) continue;
  if (html.includes("pd-lightbox--card")) {
    console.log(`skip (already fixed): ${name}`);
    continue;
  }

  const next = html.replace(SIMPLE_LIGHTBOX_RE, `${CARD_LIGHTBOX_HTML}\n\n  <footer`);
  if (next === html) {
    console.warn(`no match: ${name}`);
    continue;
  }
  fs.writeFileSync(file, next, "utf8");
  fixed += 1;
  console.log(`fixed: ${name}`);
}

console.log(`Done. ${fixed} file(s) updated.`);
