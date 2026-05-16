import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const file = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "projects", "sampleproject.html");
let h = fs.readFileSync(file, "utf8");

const M = "mo" + "tion";
const openBad = "<" + M + " ";
const closeBad = "</" + M + ">";
h = h.replaceAll(openBad, "<div ");
h = h.replaceAll(closeBad, "</div>");

const metaRe =
  /\s*<motion class="pd-grid-3 pd-overview-meta"[\s\S]*?<\/div>\s*(?=<div class="pd-card pd-card--highlight" style="margin-top:20px")/;
// fix regex - use div not motion
const metaRe2 =
  /\s*<div class="pd-grid-3 pd-overview-meta"[\s\S]*?<\/div>\s*(?=<div class="pd-card pd-card--highlight" style="margin-top:20px")/;
const metaMatch = h.match(metaRe2);
if (metaMatch) {
  const inner = metaMatch[0]
    .replace(/^\s*<div class="pd-grid-3 pd-overview-meta"[^>]*>\s*/m, "")
    .replace(/\s*<\/div>\s*$/m, "")
    .trim();
  h = h.replace(metaRe2, "");
  h = h.replace(
    /(<p class="pd-card__value">4 Members<\/p><\/div>)\s*<\/div>/,
    `$1\n            ${inner}\n          </div>`
  );
}

h = h.replace(
  /<div class="pd-body"><p>The user flow focuses on minimizing friction from onboarding to first conversation — Create Account, Select Interests, Generate Matches, View Shared Tags, and Start Conversation\.<\/p><\/div>/,
  `<div class="pd-body">
            <p>The user flow focuses on minimizing friction from onboarding to first conversation.</p>
            <ul class="pd-card__list" style="margin: 16px 0 24px">
              <li>Create Account</li>
              <li>Select Interests</li>
              <li>Generate Matches</li>
              <li>View Shared Tags</li>
              <li>Start Conversation</li>
            </ul>
            <p class="pd-card__body"><strong>Edge cases:</strong> no matching users, empty tag setup, duplicate interests, location mismatch.</p>
          </div>`
);

if (!h.includes('subtitle">Components</h3>')) {
  h = h.replace(
    /(<div class="pd-image pd-image--wide" data-lightbox><img src="\.\.\/assets\/img\/placeholders\/design-system\.svg" alt="Connector Tags design system" loading="lazy" \/><\/div>)(\s*<\/section>)/,
    `$1
          <h3 class="pd-section__subtitle">Components</h3>
          <div class="pd-tags" data-reveal-stagger style="margin-top:24px">
            <span class="pd-tag">Buttons</span><span class="pd-tag">Inputs</span><span class="pd-tag">Tags</span><span class="pd-tag">Match cards</span><span class="pd-tag">Navigation</span><span class="pd-tag">Modals</span>
          </div>
        $2`
  );
}

fs.writeFileSync(file, h);
console.log("Polished", file);
