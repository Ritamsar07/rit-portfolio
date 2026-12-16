// Lists every placeholder (TODO("...")) in /src/content, grouped by file.
// Usage: pnpm placeholders
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

const root = new URL("../src/content/", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const files = readdirSync(root).filter((f) => f.endsWith(".ts") && f !== "types.ts");
let total = 0;
for (const f of files) {
  const text = readFileSync(join(root, f), "utf8");
  const items = [...text.matchAll(/TODO\(\s*"([^"]+)"\s*,?\s*\)/g)].map((m) => {
    const line = text.slice(0, m.index).split("\n").length;
    return `  - ${m[1]}  (line ${line})`;
  });
  if (items.length) {
    console.log(`\n${relative(process.cwd(), join(root, f))}: ${items.length}`);
    console.log(items.join("\n"));
    total += items.length;
  }
}
console.log(`\n${total} placeholders to supply.`);
