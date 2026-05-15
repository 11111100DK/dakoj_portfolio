/**
 * Seed projects.uiUx[].detail from ui-ux-case-study-data + regenerate HTML.
 *   node scripts/migrate-cms-ui-ux-detail.mjs
 */
import { readCms, writeCms, syncUiUxCaseStudyPages } from "./cms-lib.mjs";
import { PROJECTS } from "./ui-ux-case-study-data.mjs";
import {
  createDefaultDetail,
  legacyProjectToDetail,
  ensureProjectDetail,
  REFERENCE_SLUG,
} from "./ui-ux-case-study-lib.mjs";

const cms = readCms();
const list = [...(cms.projects?.uiUx || [])].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
const bySlug = Object.fromEntries(PROJECTS.map((p) => [p.slug, p]));

let updated = 0;
for (const card of list) {
  if (card.slug === REFERENCE_SLUG) continue;
  if (card.detail && typeof card.detail === "object") continue;
  const legacy = bySlug[card.slug];
  card.detail = legacy ? legacyProjectToDetail(legacy) : ensureProjectDetail(card, list);
  updated++;
}

writeCms(cms);
const { written } = await syncUiUxCaseStudyPages(cms);
console.log(`Migrated detail for ${updated} projects. Wrote ${written.length} HTML files.`);
