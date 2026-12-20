// After `next build`: mark the Norwegian and Arabic pages with their language (and right-to-left for
// Arabic) right in the HTML, so search engines and screen readers see it before any script runs.
import fs from "node:fs";
import path from "node:path";

const langs = { no: '<html lang="nb"', ar: '<html lang="ar" dir="rtl"' };

for (const [folder, tag] of Object.entries(langs)) {
  const pages = fs.readdirSync(path.join("out", folder), { recursive: true }).filter((f) => f.endsWith("index.html"));
  if (pages.length === 0) throw new Error(`no pages in out/${folder}`);
  for (const page of pages) {
    const file = path.join("out", folder, page);
    const html = fs.readFileSync(file, "utf8");
    const fixed = html.replace(/<html lang="en"/, tag);
    if (fixed === html) throw new Error(`${file}: <html lang="en"> not found`);
    fs.writeFileSync(file, fixed);
    console.log(`${file}: ${tag.slice(6)}`);
  }
}
