// Copies each component's classes from spec/<name>.js into its React, Vue, Svelte
// and Vanilla files, between "@midone-classes <name>" and "@end", as plain text.
// Specs that export `snippets` also get registry/vanilla/<name>.html written out.
// Logic several stacks share (registry/core/<name>.ts, e.g. the chart and map engines) is
// copied into React, Vue and Svelte as <name>-core.ts and into Vanilla as <name>-core.js,
// its types taken out.
//   node scripts/sync.mjs          write
//   node scripts/sync.mjs --check  fail if any file is out of date (for tests)
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { extendTailwindMerge } from "tailwind-merge";

// The same merge the components' cn() does, Midone's corners and shadows included.
const twMerge = extendTailwindMerge({ extend: { theme: { radius: ["item", "control", "box"], shadow: ["control", "box", "popup", "raised", "pressed"] } } });
const strings = (v) => (typeof v === "string" ? [v] : Object.values(v).flatMap(strings));

const ROOT = new URL("..", import.meta.url).pathname;
const check = process.argv.includes("--check");
const key = (k) => (/^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k));
const literal = (v, pad) => {
  if (typeof v === "string") return JSON.stringify(v);
  const inner = Object.entries(v).map(([k, x]) => `${pad}  ${key(k)}: ${literal(x, pad + "  ")},`);
  return `{\n${inner.join("\n")}\n${pad}}`;
};

// The components' files (blocks/, which only use components, is left alone).
const files = ["react", "vue", "svelte", "vanilla"].flatMap((dir) =>
  readdirSync(join(ROOT, "registry", dir), { withFileTypes: true }).filter((e) => e.isFile()).map((e) => join(ROOT, "registry", dir, e.name)),
);
let stale = [];
for (const specFile of readdirSync(join(ROOT, "spec")).filter((f) => f.endsWith(".js") && !f.startsWith("_"))) {
  const spec = await import(pathToFileURL(join(ROOT, "spec", specFile)).href);
  // Every combination must hold no two classes that clash, so Vanilla (which only joins
  // them) draws what React, Vue and Svelte (which merge them) draw.
  for (const combo of [...strings(spec.classes).map((c) => [c]), ...(spec.combinations?.(spec.classes) ?? [])]) {
    const joined = combo.filter(Boolean).join(" ");
    const merged = twMerge(joined);
    if (merged.split(" ").length !== joined.split(/\s+/).length) {
      const lost = joined.split(/\s+/).filter((c) => !merged.split(" ").includes(c));
      console.error(`spec/${specFile}: classes that clash: ${lost.join(" ")}`); process.exitCode = 1;
    }
  }
  for (const file of files) {
    const src = readFileSync(file, "utf8");
    const re = new RegExp(`^([ \\t]*)// @midone-classes ${spec.name}\\b[^\\n]*\\n[\\s\\S]*?^[ \\t]*// @end`, "m");
    if (!re.test(src)) continue;
    const out = src.replace(re, (_, pad) =>
      `${pad}// @midone-classes ${spec.name} (written by npm run sync from spec/${specFile}: change them there)\n` +
      `${pad}const classes = ${literal(spec.classes, pad)} as const;\n${pad}// @end`.replace(" as const;", file.endsWith(".js") ? ";" : " as const;"),
    );
    if (out !== src) (check ? stale.push(file) : writeFileSync(file, out));
  }
  if (spec.snippets) {
    const file = join(ROOT, "registry", "vanilla", `${spec.name}.html`);
    const html = `<!-- ${spec.name}: copy what you need. Written by npm run sync from spec/${specFile}. -->\n${spec.snippets(spec.classes)}\n`;
    let had = ""; try { had = readFileSync(file, "utf8"); } catch {}
    if (had !== html) (check ? stale.push(file) : writeFileSync(file, html));
  }
}
// The shared logic, one source for four stacks.
const ts = (await import("typescript")).default;
for (const coreFile of readdirSync(join(ROOT, "registry", "core")).filter((f) => f.endsWith(".ts"))) {
  const name = coreFile.replace(/\.ts$/, "");
  const src = readFileSync(join(ROOT, "registry", "core", coreFile), "utf8");
  const head = (ext) => `// Written by npm run sync from registry/core/${coreFile}: change it there.\n`;
  const js = ts.transpileModule(src, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, verbatimModuleSyntax: false } }).outputText;
  const outs = [
    ...["react", "vue", "svelte"].map((stack) => [join(ROOT, "registry", stack, `${name}-core.ts`), head("ts") + src]),
    [join(ROOT, "registry", "vanilla", `${name}-core.js`), head("js") + js],
  ];
  for (const [file, text] of outs) {
    let had = ""; try { had = readFileSync(file, "utf8"); } catch {}
    if (had !== text) (check ? stale.push(file) : writeFileSync(file, text));
  }
}
if (check && stale.length) { console.error("out of date, run npm run sync:\n" + stale.join("\n")); process.exit(1); }
console.log(check ? "sync: up to date" : "sync: done");
