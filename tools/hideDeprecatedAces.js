// Runs automatically after `npm run build` (npm "postbuild" script).
//
// Construct hides an ACE from the pickers when aces.json has "isDeprecated", but
// the CAW build writes the config's "deprecated" key instead, which Construct
// ignores. This renames the key inside the packaged addon. Projects that already
// use a deprecated ACE keep working.
import AdmZip from "adm-zip";
import { fileURLToPath } from "url";
import { id, version } from "../config.caw.js";

const addonPath = fileURLToPath(
  new URL(`../dist/${id}-${version}.c3addon`, import.meta.url)
);
const zip = new AdmZip(addonPath);
const categories = JSON.parse(zip.readAsText("aces.json"));

let hidden = 0;
for (const category of Object.values(categories)) {
  for (const ace of Object.values(category).flat()) {
    if (ace.deprecated) {
      ace.isDeprecated = true;
      hidden++;
    }
    delete ace.deprecated;
  }
}

zip.updateFile("aces.json", Buffer.from(JSON.stringify(categories, null, 2)));
zip.writeZip(addonPath);
console.log(`Hid ${hidden} deprecated ACEs in ${id}-${version}.c3addon`);
