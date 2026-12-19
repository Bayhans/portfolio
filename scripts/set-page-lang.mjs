// After `next build`: mark the Norwegian page as Norwegian (bokmål) in its HTML,
// so search engines and screen readers see the right language before any script runs.
import fs from "node:fs";

const file = "out/no/index.html";
const html = fs.readFileSync(file, "utf8");
const fixed = html.replace(/<html lang="en"/, '<html lang="nb"');
if (fixed === html) throw new Error(`${file}: <html lang="en"> not found`);
fs.writeFileSync(file, fixed);
console.log(`${file}: lang set to nb`);
