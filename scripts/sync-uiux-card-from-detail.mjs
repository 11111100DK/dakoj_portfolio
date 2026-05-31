/**
 * Sync UI/UX homepage card title/tags/description from project detail (detail is source of truth).
 *   node scripts/sync-uiux-card-from-detail.mjs
 */
import { readCms, writeCms, syncProjectsDataFile, syncAllUiUxCardsFromDetail } from "./cms-lib.mjs";

const cms = readCms();
const before = (cms.projects?.uiUx || []).map((p) => ({
  slug: p.slug,
  description: p.description,
  eyebrow: p.detail?.hero?.eyebrow || "",
}));

syncAllUiUxCardsFromDetail(cms);
writeCms(cms);
syncProjectsDataFile(cms);

const changed = before.filter((b) => {
  const after = cms.projects.uiUx.find((p) => p.slug === b.slug);
  return after && after.description !== b.description;
});

console.log(`Synced ${cms.projects.uiUx.length} UI/UX cards. Updated descriptions: ${changed.length}`);
for (const c of changed) {
  const after = cms.projects.uiUx.find((p) => p.slug === c.slug);
  console.log(`  ${c.slug}:`);
  console.log(`    was: ${c.description}`);
  console.log(`    now: ${after.description}`);
}
