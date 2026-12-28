// Everything the site says about a component, read from the registry: what it is, how
// it is used, its files in each stack and what it installs.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { components as manifest } from "../../registry/manifest.js";

const ROOT = process.cwd();

export const STACKS = [
  { id: "react", label: "React" },
  { id: "vue", label: "Vue" },
  { id: "svelte", label: "Svelte" },
  { id: "vanilla", label: "HTML" },
] as const;
export type Stack = (typeof STACKS)[number]["id"];

export const GROUPS = [
  { title: "Actions", names: ["button", "hold-to-confirm", "toggle-group", "menu", "context-menu", "menubar", "pagination", "breadcrumb"] },
  { title: "Forms", names: ["input", "textarea", "field", "select", "native-select", "combobox", "checkbox", "radio-group", "switch", "slider", "elastic-slider", "range-histogram", "date-picker", "number-input", "pin-input", "tags-input", "rating", "file-upload"] },
  { title: "Overlays", names: ["dialog", "sheet", "popover", "tooltip", "hover-card", "toast", "command", "floating-panel"] },
  { title: "Layout and data", names: ["box", "separator", "splitter", "skeleton", "tabs", "accordion", "table", "avatar", "badge", "alert", "progress", "steps", "animated-number", "timeline", "image-compare", "scroll-area", "carousel", "file-icon", "illustration"] },
  { title: "Charts and maps", names: ["chart", "activity-heatmap", "calendar", "map"] },
];

/** Components shown by another one's demo, which has them both. */
const DEMO: Record<string, string> = { textarea: "input", "radio-group": "checkbox", tooltip: "popover", separator: "box", "native-select": "field" };

const LANG: Record<string, string> = { tsx: "tsx", ts: "ts", vue: "vue", svelte: "svelte", js: "js", html: "html" };

export type SourceFile = { path: string; lang: string; code: string };
export type Entry = {
  name: string;
  label: string;
  group: string;
  description: string;
  demo: string;
  usage: Record<Stack, string>;
  files: Record<Stack, SourceFile[]>;
  installs: Record<Stack, string[]>;
};

/** A group's anchor on the docs' first page: "Layout and data" is #layout-and-data. */
export const groupId = (title: string) => title.toLowerCase().replace(/[^a-z]+/g, "-");

// Title case, the small words kept small after the first ("Hold to Confirm").
const SMALL = new Set(["to", "of", "and", "or", "in", "on"]);
export const label = (name: string) => name.split("-").map((w, i) => (i && SMALL.has(w) ? w : w[0].toUpperCase() + w.slice(1))).join(" ");

/** Components out in the last weeks, tagged New in the menu and the gallery. */
export const NEW = new Set(["context-menu", "menubar", "splitter", "skeleton", "pin-input", "rating", "tags-input", "number-input", "file-upload", "toggle-group", "steps", "hover-card"]);
const sentence = (s: string) => s[0].toUpperCase() + s.slice(1) + ".";

let cache: Entry[] | null = null;
export function entries(): Entry[] {
  if (cache) return cache;
  cache = GROUPS.flatMap((group) =>
    group.names.map((name) => {
      const item = (manifest as Record<string, { description: string; usage: Record<Stack, string> }>)[name];
      const files = {} as Record<Stack, SourceFile[]>;
      const installs = {} as Record<Stack, string[]>;
      for (const { id } of STACKS) {
        const packed = JSON.parse(readFileSync(join(ROOT, "cli/registry", id, `${name}.json`), "utf8"));
        files[id] = packed.files
          .filter((f: { path: string }) => f.path !== "cn.ts")
          .map((f: { path: string; content: string }) => ({ path: f.path, lang: LANG[f.path.split(".").pop()!] ?? "text", code: f.content.trimEnd() }));
        installs[id] = Object.keys(packed.dependencies);
      }
      return { name, label: label(name), group: group.title, description: sentence(item.description), demo: DEMO[name] ?? name, usage: item.usage, files, installs };
    }),
  );
  return cache;
}

export const entry = (name: string) => entries().find((e) => e.name === name)!;

// Blocks: pieces of a screen made from the components. Their pages read the same packed files.
import { blocks as blockManifest } from "../../registry/manifest.js";
export type Block = {
  name: string;
  title: string;
  group: string;
  description: string;
  uses: string[];
  usage: Record<Stack, string>;
  files: Record<Stack, SourceFile[]>;
};
let blockCache: Block[] | null = null;
export function blockEntries(): Block[] {
  if (blockCache) return blockCache;
  blockCache = Object.entries(blockManifest as Record<string, { title: string; group: string; description: string; uses: string[]; usage: Record<Stack, string> }>).map(([name, b]) => {
    const files = {} as Record<Stack, SourceFile[]>;
    for (const { id } of STACKS) {
      const packed = JSON.parse(readFileSync(join(ROOT, "cli/registry", id, `${name}.json`), "utf8"));
      files[id] = packed.files
        .filter((f: { path: string }) => f.path !== "cn.ts")
        .map((f: { path: string; content: string }) => ({ path: f.path, lang: LANG[f.path.split(".").pop()!] ?? "text", code: f.content.trimEnd() }));
    }
    return { name, title: b.title, group: b.group, description: sentence(b.description), uses: b.uses, usage: b.usage, files };
  });
  return blockCache;
}
