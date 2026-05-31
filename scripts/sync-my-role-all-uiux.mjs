/**
 * Sync My Role + checklist across all UI/UX project details (Connector Tag standard).
 *   node scripts/sync-my-role-all-uiux.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { regenerateUiUxFromCms } from "./ui-ux-case-study-lib.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const cmsPath = path.join(root, "data", "cms.json");
const cms = JSON.parse(fs.readFileSync(cmsPath, "utf8"));

export const STANDARD_MY_ROLE = "Product Designer — End-to-End";
export const STANDARD_MY_ROLE_CHECKLIST = [
  "Feature research and analysis",
  "UX strategy and problem definition",
  "User flow and information architecture",
  "Wireframes and UI design",
  "Interactive prototyping",
  "Design QA and developer collaboration",
];

let updated = 0;
for (const card of cms.projects?.uiUx || []) {
  if (!card.detail) continue;
  if (!card.detail.overview) card.detail.overview = {};
  card.detail.overview.role = STANDARD_MY_ROLE;
  card.detail.overview.checklist = [...STANDARD_MY_ROLE_CHECKLIST];
  updated++;
}

fs.writeFileSync(cmsPath, JSON.stringify(cms, null, 2) + "\n", "utf8");
console.log(`Updated My Role on ${updated} UI/UX projects in data/cms.json`);

const { written } = regenerateUiUxFromCms(cms, { rootDir: root });
console.log(`Regenerated ${written.length} pages`);
