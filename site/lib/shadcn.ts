// Midone UI as a shadcn registry (ui.shadcn.com/docs/registry), for React projects that already use
// the shadcn CLI: every component and free block at /r/<name>.json, the theme at /r/midone-theme.json,
// and the whole list at /r/registry.json. Made from the same packed files the midone-ui CLI installs
// (cli/registry/react), so the two never differ.
//
//   npx shadcn@latest add https://midone-ui.com/r/select.json
//
// Each item brings cn.ts (the class merge its files import as "./cn") and the theme; a component
// it is built from (Dialog's Scroll Area) comes as a registry dependency.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { blocks, components } from "../../registry/manifest.js";
import { SITE } from "./seo";

// The project root, as lib/catalog.ts finds it (the build runs from there; import.meta.url is the bundle).
const ROOT = process.cwd();
const packed = (name: string) =>
  JSON.parse(readFileSync(join(ROOT, "cli/registry/react", `${name}.json`), "utf8")) as { files: { path: string; content: string }[]; dependencies: Record<string, string> };
const title = (name: string) => name.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");
const sentence = (s: string) => s[0].toUpperCase() + s.slice(1) + ".";
const url = (name: string) => `${SITE}/r/${name}.json`;
const SCHEMA = "https://ui.shadcn.com/schema/registry-item.json";

type Meta = { description: string; uses?: string[]; title?: string };
const all = { ...(components as Record<string, Meta>), ...(blocks as Record<string, Meta>) };
export const names = () => Object.keys(all);
const isBlock = (name: string) => name in (blocks as object);

/** The theme: midone.css, the colors, corners and shadows every component reads. */
export function themeItem() {
  return {
    $schema: SCHEMA,
    name: "midone-theme",
    type: "registry:file",
    title: "Midone theme",
    description: "midone.css: Midone UI's colors, corners and shadows as Tailwind CSS 4 tokens, light and dark and five color themes. Import it after Tailwind in your stylesheet: @import \"./midone.css\";",
    dependencies: ["tw-animate-css"],
    files: [{ path: "registry/midone/midone.css", type: "registry:file", target: "midone.css", content: readFileSync(join(ROOT, "cli/registry/theme.css"), "utf8") }],
  };
}

export function item(name: string) {
  const meta = all[name];
  const p = packed(name);
  const type = isBlock(name) ? "registry:block" : "registry:ui";
  return {
    $schema: SCHEMA,
    name,
    type,
    title: meta.title ?? title(name),
    description: sentence(meta.description),
    dependencies: Object.entries(p.dependencies).map(([pkg, range]) => `${pkg}@${range}`),
    registryDependencies: [url("midone-theme"), ...(meta.uses ?? []).map(url)],
    // Every file in the components folder, next to each other, as their "./" imports expect.
    files: p.files.map((f) => ({ path: `registry/midone/${f.path}`, type: "registry:ui", content: f.content })),
    docs: `Midone UI: ${SITE}/docs/${name}/ . Make sure midone.css is imported after Tailwind.`,
  };
}

export function registry() {
  return {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: "midone",
    homepage: SITE,
    items: [
      { name: "midone-theme", type: "registry:file", title: "Midone theme", description: themeItem().description },
      ...names().map((name) => ({ name, type: isBlock(name) ? "registry:block" : "registry:ui", title: all[name].title ?? title(name), description: sentence(all[name].description) })),
    ],
  };
}
