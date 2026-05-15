import { readCms, syncProjectsDataFile } from "./cms-lib.mjs";

const cms = readCms();
syncProjectsDataFile(cms);
console.log("Synced assets/js/projects-data.js from data/cms.json");
