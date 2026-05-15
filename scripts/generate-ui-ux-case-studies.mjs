/**
 * Generate UI/UX case study pages from connectortag.html layout.
 *   node scripts/generate-ui-ux-case-studies.mjs
 *   node scripts/generate-ui-ux-case-studies.mjs weddi
 */
import path from "path";
import { fileURLToPath } from "url";
import { PROJECTS } from "./ui-ux-case-study-data.mjs";
import {
  legacyProjectToDetail,
  buildCaseStudyHtml,
  writeCaseStudyPage,
  REFERENCE_SLUG,
} from "./ui-ux-case-study-lib.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

const slugArg = process.argv[2];
const list = slugArg ? PROJECTS.filter((p) => p.slug === slugArg) : PROJECTS;
if (!list.length) {
  console.error(slugArg ? `Unknown slug: ${slugArg}` : "No projects");
  process.exit(1);
}

for (const p of list) {
  if (p.slug === REFERENCE_SLUG) continue;
  const card = {
    slug: p.slug,
    title: p.title,
    description: p.lead,
    tags: p.tags,
    image: `assets/img/Project/${p.img}`,
  };
  const detail = legacyProjectToDetail(p);
  const html = buildCaseStudyHtml(card, detail);
  const out = writeCaseStudyPage(root, p.slug, html);
  console.log("Wrote", out);
}
