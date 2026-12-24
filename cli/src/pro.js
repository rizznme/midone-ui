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
