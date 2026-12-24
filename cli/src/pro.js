// Midone Pro for a buyer's CLI and AI agent: the license key Polar gives with every plan opens the
// Pro templates' files on midone-ui.com, so the MCP server can list and read them. The key is kept
// in ~/.config/midone-ui/pro.json (readable by you alone), or given as MIDONE_PRO_KEY.
import { existsSync } from "node:fs";
import { chmod, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { dirname, join } from "node:path";

const API = (process.env.MIDONE_API ?? "https://midone-ui.com/api").replace(/\/$/, "") + "/pro";
const FILE = join(homedir(), ".config", "midone-ui", "pro.json");
export const WHERE_KEY = "Your key is on your purchases page at Polar (the link in your receipt), under \"Pro key for the Midone CLI and AI agents\".";

export class ProError extends Error {}

export async function readKey() {
  if (process.env.MIDONE_PRO_KEY) return process.env.MIDONE_PRO_KEY.trim();
  try {
    return JSON.parse(await readFile(FILE, "utf8")).key ?? null;
  } catch {
    return null;
  }
}

async function call(path, key) {
  if (!key) throw new ProError(`No Pro key here yet. Run: npx midone-ui pro login <key>\n${WHERE_KEY}`);
  let response;
  try {
    response = await fetch(`${API}${path}`, { headers: { authorization: `Bearer ${key}`, "user-agent": "midone-ui-cli" } });
  } catch {
    throw new ProError("Can't reach midone-ui.com. Check the connection and try again.");
  }
  if (response.status === 401) throw new ProError(`The Pro key isn't valid (or its yearly plan ended).\n${WHERE_KEY}`);
  if (response.status === 404) throw new ProError("Not found. list_pro_files shows what there is.");
  if (response.status === 429) throw new ProError("Too many requests for now. Wait a minute and try again.");
  if (!response.ok) throw new ProError(`midone-ui.com answered ${response.status}. Try again in a moment.`);
  return response;
}

/** The templates the key opens. */
export async function templates(key = undefined) {
  return (await (await call("/key", key ?? (await readKey()))).json()).templates;
}

export async function files(template) {
  return (await (await call(`/files?template=${encodeURIComponent(template)}`, await readKey())).json()).files;
}

export async function file(path) {
  return (await call(`/file?path=${encodeURIComponent(path)}`, await readKey())).text();
}

/** Checks the key with midone-ui.com, then keeps it. */
export async function login(key) {
  const found = await templates(key);
  await mkdir(dirname(FILE), { recursive: true });
  await writeFile(FILE, JSON.stringify({ key }, null, 2) + "\n", { mode: 0o600 });
  await chmod(FILE, 0o600);
  return { found, file: FILE };
}

export async function logout() {
  if (existsSync(FILE)) await rm(FILE);
  return FILE;
}

// pro add: one file of a Pro template and everything it imports from the template (relative imports
// and the template's "@/" alias), written into the project at the same place under src/, with the npm
// packages they need that the project doesn't have yet.
const EXTS = ["", ".ts", ".tsx", ".js", ".jsx", ".mjs", ".vue", ".svelte", "/index.ts", "/index.tsx", "/index.js"];
const IMPORT = /(?:import|export)\s[^'"`;]*?from\s*["']([^"']+)["']|import\s*["']([^"']+)["']|import\(\s*["']([^"']+)["']\s*\)/g;
const MAX_FILES = 300;

const joinPath = (from, spec) => {
  const parts = from.split("/").slice(0, -1);
  for (const seg of spec.split("/")) {
    if (seg === "..") parts.pop();
    else if (seg !== ".") parts.push(seg);
  }
  return parts.join("/");
};
const packageOf = (spec) => (spec.startsWith("@") ? spec.split("/").slice(0, 2).join("/") : spec.split("/")[0]);

/** What `pro add <path>` would bring: the files (path to text) and the packages, without writing. */
export async function plan(entry) {
  const template = entry.split("/")[0];
  const all = new Set(await files(template));
  if (!all.has(entry)) throw new ProError(`There is no ${entry}. list_pro_files ${template} shows what there is.`);
  const found = (base) => EXTS.map((e) => base + e).find((p) => all.has(p));
  const got = new Map();
  const packages = new Set();
  const queue = [entry];
  while (queue.length && got.size < MAX_FILES) {
    const path = queue.shift();
    if (got.has(path)) continue;
    const text = await file(path);
    got.set(path, text);
    for (const m of text.matchAll(IMPORT)) {
      const spec = m[1] ?? m[2] ?? m[3];
      if (!spec || spec.startsWith("node:") || spec.startsWith("http")) continue;
      const local = spec.startsWith(".") ? found(joinPath(path, spec)) : spec.startsWith("@/") ? found(`${template}/src/${spec.slice(2)}`) : undefined;
      if (local) queue.push(local);
      else if (!spec.startsWith(".") && !spec.startsWith("@/") && !spec.startsWith("~") && !spec.startsWith("$") && !spec.startsWith("#")) packages.add(packageOf(spec));
    }
  }
  // Versions from the template's own package.json, when it has one.
  let versions = {};
  if (all.has(`${template}/package.json`)) {
    try {
      const pkg = JSON.parse(await file(`${template}/package.json`));
      versions = { ...pkg.devDependencies, ...pkg.dependencies };
    } catch {}
  }
  return { template, files: got, packages: [...packages].sort().map((name) => ({ name, version: versions[name] })) };
}

/** Writes what plan() found into `dir`, the template's folder name taken off each path. */
export async function add(entry, { dir = process.cwd(), overwrite = false, dryRun = false } = {}) {
  const { join: joinFs, dirname: dirOf } = await import("node:path");
  const { existsSync: exists, readFileSync } = await import("node:fs");
  const { template, files: got, packages } = await plan(entry);
  const written = [];
  const kept = [];
  for (const [path, text] of got) {
    const to = joinFs(dir, path.slice(template.length + 1));
    // Never outside the project, whatever a path says.
    if (!to.startsWith(joinFs(dir, "/"))) throw new ProError(`Refused a path outside the project: ${path}`);
    if (exists(to) && !overwrite) {
      kept.push(path);
      continue;
    }
    if (!dryRun) {
      await mkdir(dirOf(to), { recursive: true });
      await writeFile(to, text);
    }
    written.push(path);
  }
  let have = {};
  try {
    const pkg = JSON.parse(readFileSync(joinFs(dir, "package.json"), "utf8"));
    have = { ...pkg.devDependencies, ...pkg.dependencies };
  } catch {}
  const missing = packages.filter((p) => !have[p.name]);
  return { template, written, kept, missing };
}
