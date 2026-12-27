// Midone Pro for a buyer's CLI and AI agent: the license key Polar gives with every plan opens the
// Pro templates' files on midone-ui.com, so the MCP server can list and read them. Logging in takes
// one of the key's devices (3 for a personal plan) or seats (15 for Team), named after this machine;
// logging out gives it back, and so can the buyer on their Polar purchases page. The key and its
// activation are kept in ~/.config/midone-ui/pro.json (readable by you alone), or given as
// MIDONE_PRO_KEY and MIDONE_PRO_ACTIVATION (for CI: log in once, then use what it printed).
import { existsSync } from "node:fs";
import { chmod, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { homedir, hostname, userInfo } from "node:os";
import { dirname, join } from "node:path";

const API = (process.env.MIDONE_API ?? "https://midone-ui.com/api").replace(/\/$/, "") + "/pro";
const FILE = join(homedir(), ".config", "midone-ui", "pro.json");
export const WHERE_KEY = "Your key is on your purchases page at Polar (the link in your receipt), under \"Pro key for the Midone CLI and AI agents\" (or Team key).";
const FREE_ONE = "Free one: run npx midone-ui pro logout on a machine you no longer use, or remove it on your Polar purchases page.";

export class ProError extends Error {}

/** The key and its activation, from the environment or the file; null when not logged in. */
export async function readCredentials() {
  if (process.env.MIDONE_PRO_KEY) return { key: process.env.MIDONE_PRO_KEY.trim(), activation: process.env.MIDONE_PRO_ACTIVATION?.trim() ?? "" };
  try {
    const saved = JSON.parse(await readFile(FILE, "utf8"));
    return saved.key ? { key: saved.key, activation: saved.activation ?? "", label: saved.label } : null;
  } catch {
    return null;
  }
}

async function send(path, init) {
  try {
    return await fetch(`${API}${path}`, { ...init, headers: { "user-agent": "midone-ui-cli", ...init?.headers } });
  } catch {
    throw new ProError("Can't reach midone-ui.com. Check the connection and try again.");
  }
}

async function call(path, credentials) {
  if (!credentials) throw new ProError(`No Pro key here yet. Run: npx midone-ui pro login <key>\n${WHERE_KEY}`);
  const response = await send(path, { headers: { authorization: `Bearer ${credentials.key}`, "x-pro-activation": credentials.activation } });
  if (response.status === 401) throw new ProError(`The Pro key isn't valid here any more (its purchase was refunded, or this machine was removed from it). Log in again: npx midone-ui pro login <key>\n${WHERE_KEY}`);
  if (response.status === 404) throw new ProError("Not found. list_pro_files shows what there is.");
  if (response.status === 429) throw new ProError("Too many requests for now. Wait a minute and try again.");
  if (!response.ok) throw new ProError(`midone-ui.com answered ${response.status}. Try again in a moment.`);
  return response;
}

/** The templates the key opens. */
export async function templates(credentials = undefined) {
  return (await (await call("/key", credentials ?? (await readCredentials()))).json()).templates;
}

export async function files(template) {
  return (await (await call(`/files?template=${encodeURIComponent(template)}`, await readCredentials())).json()).files;
}

export async function file(path) {
  return (await call(`/file?path=${encodeURIComponent(path)}`, await readCredentials())).text();
}

const machine = () => {
  let user = "";
  try {
    user = userInfo().username;
  } catch {}
  return `${user ? `${user} on ` : ""}${hostname()}`.slice(0, 80);
};

/** Takes a device or seat for this machine (or keeps the one it has), then keeps the key. */
export async function login(key) {
  const saved = await readCredentials();
  // Logged in with this key already: keep that seat rather than take another.
  if (saved?.key === key && saved.activation) {
    try {
      return { found: await templates(saved), file: FILE, label: saved.label, reused: true };
    } catch (e) {
      if (!(e instanceof ProError)) throw e;
    }
  }
  const response = await send("/activate", { method: "POST", headers: { "content-type": "application/json", accept: "application/json" }, body: JSON.stringify({ key, label: machine() }) });
  if (response.status === 409) throw new ProError(`Every device or seat of this key is in use.\n${FREE_ONE}`);
  if (response.status === 401 || response.status === 422) throw new ProError(`The Pro key isn't valid.\n${WHERE_KEY}`);
  if (response.status === 429) throw new ProError("Too many tries for now. Wait a minute and try again.");
  if (!response.ok) throw new ProError(`midone-ui.com answered ${response.status}. Try again in a moment.`);
  const { activation, limit, templates: found } = await response.json();
  const label = machine();
  await mkdir(dirname(FILE), { recursive: true });
  await writeFile(FILE, JSON.stringify({ key, activation, label }, null, 2) + "\n", { mode: 0o600 });
  await chmod(FILE, 0o600);
  return { found, file: FILE, label, limit, activation };
}

/** Gives this machine's device or seat back, then forgets the key. */
export async function logout() {
  const saved = await readCredentials();
  let released = false;
  if (saved?.activation) {
    const response = await send("/deactivate", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ key: saved.key, activation: saved.activation }) }).catch(() => null);
    released = Boolean(response?.ok && (await response.json()).released);
  }
  if (existsSync(FILE)) await rm(FILE);
  return { file: FILE, released };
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
