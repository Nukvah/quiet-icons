// Writes every icon as a standalone SVG (svg/ui, svg/files, svg/files-dark) and preview.html,
// a sheet of all of them in light and dark. Run: node scripts/build.ts
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { icons } from "../src/ui.ts";
import { fileArt, fileSvg, type FileKind } from "../src/files.ts";

const ui = (d: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;

rmSync("svg", { recursive: true, force: true });
for (const dir of ["svg/ui", "svg/files", "svg/files-dark"]) mkdirSync(dir, { recursive: true });
for (const [name, d] of Object.entries(icons)) writeFileSync(`svg/ui/${name}.svg`, ui(d) + "\n");
const kinds = Object.keys(fileArt) as FileKind[];
for (const k of kinds) {
  writeFileSync(`svg/files/${k}.svg`, fileSvg(k, "light") + "\n");
  writeFileSync(`svg/files-dark/${k}.svg`, fileSvg(k, "dark") + "\n");
}

const sheet = (theme: "light" | "dark") => `
<section class="${theme}">
  <h2>File types</h2>
  <div class="grid files">${kinds.map((k) => `<figure>${fileSvg(k, theme, 32)}<span>${fileSvg(k, theme, 16)}${fileSvg(k, theme, 18)}</span><figcaption>${k}</figcaption></figure>`).join("")}</div>
  <h2>UI</h2>
  <div class="grid">${Object.entries(icons).map(([n, d]) => `<figure>${ui(d).replace('width="24" height="24"', 'width="20" height="20"')}<figcaption>${n}</figcaption></figure>`).join("")}</div>
</section>`;

writeFileSync("preview.html", `<!doctype html>
<meta charset="utf-8">
<title>quiet-icons</title>
<style>
  body { margin: 0; font: 13px system-ui, sans-serif; }
  section { padding: 24px 32px; }
  .light { background: #fff; color: #1d1d1f; }
  .dark { background: #141416; color: #e8e8ea; }
  h2 { margin: 0 0 12px; font-size: 14px; font-weight: 600; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(104px, 1fr)); gap: 8px; margin-bottom: 24px; }
  figure { display: grid; justify-items: center; gap: 6px; margin: 0; padding: 12px 4px; border-radius: 10px; }
  .light figure { background: #f5f5f7; } .dark figure { background: #1e1e22; }
  figure span { display: flex; gap: 8px; align-items: center; }
  figcaption { opacity: .6; font-size: 11.5px; }
</style>
${sheet("light")}
${sheet("dark")}
`);
console.log(`${Object.keys(icons).length} UI icons, ${kinds.length} file types`);
