/**
 * Regenerate UI/UX pages and ensure Industry meta uses briefcase icon (not clock).
 *   node scripts/sync-industry-icon.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { readCms, syncUiUxCaseStudyPages } from "./cms-lib.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const INDUSTRY_ICON = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="3" y="7" width="14" height="10" rx="1.5" stroke="#888" stroke-width="1.5"/><path d="M7 7V5.5C7 4.67157 7.67157 4 8.5 4H11.5C12.3284 4 13 4.67157 13 5.5V7" stroke="#888" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 10h14" stroke="#888" stroke-width="1.5"/></svg>`;

const OLD_INDUSTRY_RE =
  /<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="7\.5" stroke="#888" stroke-width="1\.5"\/><path d="M10 6v4l3 2" stroke="#888" stroke-width="1\.5" stroke-linecap="round"\/><\/svg><span class="pd-card__label">Industry<\/span>/g;

const cms = readCms();
const { written } = await syncUiUxCaseStudyPages(cms, { rootDir: root });
console.log(`Regenerated ${written.length} UI/UX pages from cms.json`);

const projectsDir = path.join(root, "projects");
let patched = 0;
for (const file of fs.readdirSync(projectsDir)) {
  if (!file.endsWith(".html")) continue;
  const filePath = path.join(projectsDir, file);
  const html = fs.readFileSync(filePath, "utf8");
  if (!OLD_INDUSTRY_RE.test(html)) continue;
  OLD_INDUSTRY_RE.lastIndex = 0;
  const next = html.replace(
    OLD_INDUSTRY_RE,
    `${INDUSTRY_ICON}<span class="pd-card__label">Industry</span>`
  );
  fs.writeFileSync(filePath, next, "utf8");
  patched++;
  console.log(`Patched Industry icon: ${file}`);
}

console.log(patched ? `Done — ${patched} extra file(s) patched.` : "All Industry icons are up to date.");
