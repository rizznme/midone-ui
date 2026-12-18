// Packs the components into cli/registry/, so the CLI carries them and needs no server:
//   cli/registry/index.json               every component, its description and usage
//   cli/registry/<stack>/<name>.json       its files (with the shared ones) and npm packages
//   cli/registry/theme.css                 the tokens
// Run after npm run sync. With --check it only fails when cli/registry is out of date (npm test).
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { blocks, components, shared } from "../registry/manifest.js";

const ROOT = new URL("..", import.meta.url).pathname;
const OUT = join(ROOT, "cli/registry");
const STACKS = ["react", "vue", "svelte", "vanilla"];
const ADAPTER = { react: "@zag-js/react", vue: "@zag-js/vue", svelte: "@zag-js/svelte", vanilla: "@zag-js/vanilla" };
const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));
const version = (name) => pkg.dependencies[name] ?? pkg.devDependencies[name];

/** The npm packages a file imports, with the versions this repo is tested with. */
const packages = (text) => {
  const found = new Set();
  for (const [, spec] of text.matchAll(/from\s+["']([^"'./][^"']*)["']/g)) {
    const name = spec.startsWith("@") ? spec.split("/").slice(0, 2).join("/") : spec.split("/")[0];
    if (["react", "vue", "svelte"].includes(name)) continue; // the project has its framework
    found.add(name);
  }
  return [...found];
};

const check = process.argv.includes("--check");
const out = new Map(); // path under cli/registry -> content
const index = { version: JSON.parse(readFileSync(join(ROOT, "cli/package.json"), "utf8")).version, components: [] };
for (const [name, c] of Object.entries(components)) {
  index.components.push({ name, description: c.description, usage: c.usage });
  for (const stack of STACKS) {
    const paths = [...new Set([...shared[stack], ...c.files[stack]])];
    const files = paths.map((path) => ({ path, content: readFileSync(join(ROOT, "registry", stack, path), "utf8") }));
    const deps = new Set(files.flatMap((f) => packages(f.content)));
    const npm = Object.fromEntries([...deps].sort().map((d) => [d, version(d)]));
    for (const [d, v] of Object.entries(npm)) if (!v) throw new Error(`${stack}/${name}: ${d} is imported but not in package.json`);
    out.set(`${stack}/${name}.json`, JSON.stringify({ name, stack, files, ...(c.uses ? { uses: c.uses } : {}), dependencies: npm }, null, 2) + "\n");
  }
  for (const used of c.uses ?? []) if (!components[used]) throw new Error(`${name} uses ${used}, which is no component`);
}
// Blocks: only their own files (the components they use are added by name, so they stay shared),
// and the components they use.
index.blocks = [];
for (const [name, b] of Object.entries(blocks)) {
  for (const used of b.uses) if (!components[used]) throw new Error(`block ${name} uses ${used}, which is no component`);
  index.blocks.push({ name, title: b.title, group: b.group, description: b.description, uses: b.uses, usage: b.usage });
  for (const stack of STACKS) {
    // The shared helpers (cn.ts) too: a block may use them without any component that brings them.
    const files = [...shared[stack], ...b.files[stack]].map((path) => ({ path, content: readFileSync(join(ROOT, "registry", stack, path), "utf8") }));
    const deps = new Set(files.flatMap((f) => packages(f.content)));
    const npm = Object.fromEntries([...deps].sort().map((d) => [d, version(d)]));
    for (const [d, v] of Object.entries(npm)) if (!v) throw new Error(`${stack}/${name}: ${d} is imported but not in package.json`);
    out.set(`${stack}/${name}.json`, JSON.stringify({ name, stack, block: true, uses: b.uses, files, dependencies: npm }, null, 2) + "\n");
  }
}
// What every project gets with init.
index.base = { "tw-animate-css": version("tw-animate-css"), "tailwind-merge": version("tailwind-merge") };
out.set("index.json", JSON.stringify(index, null, 2) + "\n");
out.set("theme.css", readFileSync(join(ROOT, "registry/theme.css"), "utf8"));

const had = (dir = OUT, base = "") =>
  existsSync(dir) ? readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? had(join(dir, e.name), `${base}${e.name}/`) : [`${base}${e.name}`])) : [];
if (check) {
  const stale = [...out].filter(([p, text]) => !existsSync(join(OUT, p)) || readFileSync(join(OUT, p), "utf8") !== text).map(([p]) => p);
  const extra = had().filter((p) => !out.has(p));
  if (stale.length || extra.length) {
    console.error(`cli/registry is out of date, run npm run registry:\n${[...stale, ...extra].join("\n")}`);
    process.exit(1);
  }
  console.log("registry: up to date");
} else {
  rmSync(OUT, { recursive: true, force: true });
  for (const [p, text] of out) { mkdirSync(join(OUT, p, ".."), { recursive: true }); writeFileSync(join(OUT, p), text); }
  console.log(`registry: ${index.components.length} components and ${index.blocks.length} block${index.blocks.length === 1 ? "" : "s"} x ${STACKS.length} stacks`);
}
