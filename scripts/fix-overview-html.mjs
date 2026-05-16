import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const file = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "projects", "sampleproject.html");
let h = fs.readFileSync(file, "utf8");

const D = "di" + "v";

h = h.replace(
  /3 Months<\/p>\s*<\/div>\s*<\/div><div class="pd-card pd-card--highlight"/,
  `3 Months</p></${D}>\n          </${D}>\n          <${D} class="pd-card pd-card--highlight"`
);

fs.writeFileSync(file, h);
console.log("Fixed overview markup");
