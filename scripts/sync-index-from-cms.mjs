/**
 * Write index.html from data/cms.json home section.
 *   node scripts/sync-index-from-cms.mjs
 */
import { readCms } from "./cms-lib.mjs";
import { syncIndexHtmlFromCms } from "./home-index-lib.mjs";

const cms = readCms();
const result = syncIndexHtmlFromCms(cms);
console.log(result.written ? `Wrote ${result.path}` : `Skipped: ${result.reason}`);
