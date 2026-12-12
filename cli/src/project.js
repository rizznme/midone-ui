// Finds out what kind of project this is, so the CLI can fit in instead of asking.
// Everything here only reads.
import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { dirname, join, relative } from "node:path";

const SKIP = new Set(["node_modules", "dist", "build", "out", "coverage", "public", "vendor", "storage", ".svelte-kit", ".nuxt", ".next"]);

const readText = async (path) => (existsSync(path) ? readFile(path, "utf8") : "");

/** All dependencies in package.json, {} without one. */
export async function readDependencies(cwd) {
  try {
    const pkg = JSON.parse(await readText(join(cwd, "package.json")) || "{}");
    return { ...pkg.dependencies, ...pkg.devDependencies };
  } catch {
    return {};
  }
}

/** How SvelteKit code reaches src/lib: "#lib" when package.json's "imports" maps it (SvelteKit 3), else "$lib". */
export async function libAlias(cwd) {
  try {
    const imports = JSON.parse((await readText(join(cwd, "package.json"))) || "{}").imports ?? {};
    return "#lib/*" in imports || "#lib" in imports ? "#lib" : "$lib";
  } catch {
    return "$lib";
  }
}

/**
 * The stack and where things go.
 * @returns {{ stack: "react"|"vue"|"svelte"|"vanilla", kind: string, dir: string, client: boolean }}
 */
export async function inspectProject(cwd, deps) {
  const src = existsSync(join(cwd, "src")) ? "src" : "";
  if (existsSync(join(cwd, "artisan"))) return { stack: "vanilla", kind: "Laravel", dir: "resources/js/midone", client: false };
  if (existsSync(join(cwd, "manage.py"))) return { stack: "vanilla", kind: "Django", dir: "static/midone", client: false };
  if (deps.svelte || deps["@sveltejs/kit"]) return { stack: "svelte", kind: deps["@sveltejs/kit"] ? "SvelteKit" : "Svelte", dir: join(src, deps["@sveltejs/kit"] ? "lib/components/ui" : "components/ui"), client: false };
  if (deps.vue || deps.nuxt) return { stack: "vue", kind: deps.nuxt ? "Nuxt" : "Vue", dir: join(deps.nuxt && existsSync(join(cwd, "app")) ? "app" : src, "components/ui"), client: false };
  if (deps.react) return { stack: "react", kind: deps.next ? "Next.js" : "React", dir: join(src, "components/ui"), client: Boolean(deps.next) };
  return { stack: "vanilla", kind: "HTML", dir: join(src, "midone"), client: false };
}

/** Every stylesheet, nearest first, so the app's own comes before a nested package's. */
async function stylesheets(cwd) {
  const found = [];
  const walk = async (dir, depth) => {
    if (depth > 6) return;
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      if (entry.name.startsWith(".") || SKIP.has(entry.name)) continue;
      const path = join(dir, entry.name);
      if (entry.isDirectory()) await walk(path, depth + 1);
      else if (/^(?!midone\.css$).*\.css$/.test(entry.name)) found.push({ path, depth });
    }
  };
  await walk(cwd, 0);
  return found.sort((a, b) => a.depth - b.depth).map((f) => f.path);
}

/** The stylesheet Tailwind is imported in; `outdated` when it is set up the way version 3 was. */
export async function findTailwind(cwd) {
  let outdated = false;
  for (const path of await stylesheets(cwd)) {
    const text = (await readFile(path, "utf8")).replace(/\/\*[\s\S]*?\*\//g, "");
    if (/@import\s+(url\()?["']tailwindcss["']/.test(text)) return { css: path, outdated: false };
    if (/@tailwind\s+(base|utilities)/.test(text)) outdated = true;
  }
  return { css: null, outdated };
}

/**
 * What it takes to add Tailwind to a plain Vite project, or null when this isn't one
 * that looks the way Vite makes them: editing a config by guesswork is worse than
 * saying what has to be done.
 */
export async function planTailwind(cwd, deps) {
  if (!deps.vite || deps.tailwindcss || deps.next || deps.nuxt) return null;
  const config = (await readdir(cwd)).find((f) => /^vite\.config\.(ts|js|mts|mjs)$/.test(f));
  const entry = ["main.tsx", "main.ts", "main.jsx", "main.js"].map((f) => join(cwd, "src", f)).find(existsSync);
  if (!config || !entry) return null;
  const before = await readText(join(cwd, config));
  const plugins = before.match(/plugins:\s*\[/g);
  const lastImport = [...before.matchAll(/^import .*$/gm)].pop();
  const style = (await readText(entry)).match(/import\s+["'](\.[^"']+\.css)["']/);
  if (plugins?.length !== 1 || !lastImport || !style) return null;
  const css = join(dirname(entry), style[1]);
  const end = lastImport.index + lastImport[0].length;
  return {
    config: join(cwd, config),
    configText: `${before.slice(0, end)}\nimport tailwindcss from '@tailwindcss/vite'${lastImport[0].endsWith(";") ? ";" : ""}${before.slice(end)}`.replace(
      /plugins:\s*\[/,
      (found) => `${found}tailwindcss(), `,
    ),
    css,
    cssText: `@import "tailwindcss";\n\n${await readText(css)}`,
  };
}

/** The package manager the project already uses. */
export function packageManager(cwd) {
  if (existsSync(join(cwd, "pnpm-lock.yaml"))) return "pnpm";
  if (existsSync(join(cwd, "yarn.lock"))) return "yarn";
  if (existsSync(join(cwd, "bun.lockb")) || existsSync(join(cwd, "bun.lock"))) return "bun";
  return "npm";
}

/** How one file imports another, as "./x" or "../y/x". */
export function importPath(fromDir, to) {
  const path = relative(fromDir, to).split("\\").join("/");
  return path.startsWith(".") ? path : `./${path}`;
}
