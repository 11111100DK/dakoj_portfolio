import fs from "fs";
import path from "path";

const dir = path.join(process.cwd(), "projects");
const oldPat =
  /circle cx="10" cy="10" r="7\.5"[\s\S]*?<span class="pd-card__label">Industry<\/span>/;
const newPat =
  /x="3" y="7" width="14"[\s\S]*?<span class="pd-card__label">Industry<\/span>/;

for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".html"))) {
  const t = fs.readFileSync(path.join(dir, f), "utf8");
  if (!t.includes(">Industry<")) continue;
  let status = "UNKNOWN";
  if (oldPat.test(t)) status = "OLD";
  else if (newPat.test(t)) status = "OK";
  console.log(`${f}: ${status}`);
}
