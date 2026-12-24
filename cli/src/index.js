#!/usr/bin/env node
// midone-ui: adds Midone UI components to a project. Asks nothing, so it works the same
// typed by a person or run by an AI. Checks everything first and writes after.
//
//   npx midone-ui add dialog select      the components, with what they need
//   npx midone-ui add --all
//   npx midone-ui init                   only the setup: theme, config, MIDONE.md
//   npx midone-ui list [--json]
//   npx midone-ui guide                  write MIDONE.md again
//   npx midone-ui mcp                    an MCP server for coding agents (src/mcp.js)
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { findTailwind, importPath, inspectProject, libAlias, packageManager, planTailwind, readDependencies } from "./project.js";
import { guide } from "./guide.js";

const REGISTRY = join(dirname(fileURLToPath(import.meta.url)), "..", "registry");
const CONFIG = "midone.json";
const STACKS = ["react", "vue", "svelte", "vanilla"];

const tty = process.stdout.isTTY && !process.env.NO_COLOR;
const paint = (code) => (s) => (tty ? `\x1b[${code}m${s}\x1b[0m` : s);
const c = { green: paint(32), dim: paint(2), bold: paint(1), red: paint(31) };
const ok = (msg) => console.log(`${c.green("ok")} ${msg}`);
function fail(msg, hint) {
  console.error(`${c.red("error")} ${msg}`);
  if (hint) console.error(c.dim(hint));
  process.exit(1);
}

const readJson = async (path) => JSON.parse(await readFile(path, "utf8"));
const index = () => readJson(join(REGISTRY, "index.json"));

function parse(argv) {
  const flags = { names: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--all") flags.all = true;
    else if (a === "--overwrite") flags.overwrite = true;
    else if (a === "--no-install") flags.noInstall = true;
    else if (a === "--json") flags.json = true;
    else if (a === "--framework" || a === "--stack") flags.stack = argv[++i];
    else if (a === "--dir") flags.dir = argv[++i];
    else if (a === "--css") flags.css = argv[++i];
    else if (a === "-h" || a === "--help") flags.help = true;
    else if (a.startsWith("-")) fail(`unknown option ${a}`, "See: npx midone-ui --help");
    else flags.names.push(a);
  }
  return flags;
}

/** The project's setup, made on first use: which stack, where files go, which stylesheet. */
async function setup(cwd, flags) {
  const configPath = join(cwd, CONFIG);
  if (existsSync(configPath)) return { config: await readJson(configPath), fresh: false };
  const deps = await readDependencies(cwd);
  const found = await inspectProject(cwd, deps);
  const stack = flags.stack ?? found.stack;
  if (!STACKS.includes(stack)) fail(`unknown stack "${stack}"`, `Use one of: ${STACKS.join(", ")}`);

  let css = flags.css ? resolve(cwd, flags.css) : null;
  let tailwindPlan = null;
  if (!css) {
    const tw = await findTailwind(cwd);
    if (tw.outdated) fail("this project uses Tailwind CSS 3, and version 4 is needed", "Upgrade it: npx @tailwindcss/upgrade  Then run this again.");
    css = tw.css;
    if (!css) {
      tailwindPlan = await planTailwind(cwd, deps);
      if (!tailwindPlan)
        fail(
          "Tailwind CSS 4 is not set up in this project",
          'Set it up first (https://tailwindcss.com/docs/installation): one of your CSS files needs @import "tailwindcss";\nOr name the stylesheet: --css path/to/app.css',
        );
      css = tailwindPlan.css;
    }
  }
  const config = { stack, kind: flags.stack ? stack : found.kind, dir: flags.dir ?? found.dir, css: relative(cwd, css), client: found.client };
  return { config, fresh: true, tailwindPlan, deps };
}

async function writeSetup(cwd, { config, tailwindPlan }, idx) {
  if (tailwindPlan) {
    await writeFile(tailwindPlan.config, tailwindPlan.configText);
    await writeFile(tailwindPlan.css, tailwindPlan.cssText);
    ok(`Tailwind CSS added to ${relative(cwd, tailwindPlan.config)}`);
  }
  const css = join(cwd, config.css);
  const themePath = join(dirname(css), "midone.css");
  // The colors are the project's to change, so the theme is only ever written once.
  if (!existsSync(themePath)) await writeFile(themePath, await readFile(join(REGISTRY, "theme.css"), "utf8"));
  const text = await readFile(css, "utf8");
  const line = `@import "${importPath(dirname(css), themePath)}";`;
  if (!text.includes(line)) {
    // Right after Tailwind's own import, so the tokens are there for everything below.
    const out = text.replace(/(@import\s+(url\()?["']tailwindcss["']\)?[^;\n]*;?)/, `$1\n${line}`);
    await writeFile(css, out === text ? `${line}\n${text}` : out);
  }
  await writeFile(join(cwd, CONFIG), JSON.stringify({ stack: config.stack, kind: config.kind, dir: config.dir, css: config.css, client: config.client || undefined }, null, 2) + "\n");
  ok(`${config.kind}: components go in ${config.dir}, theme in ${relative(cwd, themePath)}`);
  // Plain HTML has no cn() helper, so no tailwind-merge.
  return Object.keys(idx.base).filter((p) => config.stack !== "vanilla" || p !== "tailwind-merge");
}

/** What is installed already, by the files it left. */
async function installed(cwd, config, idx) {
  const names = [];
  for (const { name } of idx.components) {
    const item = await readJson(join(REGISTRY, config.stack, `${name}.json`));
    const own = item.files.filter((f) => f.path !== "cn.ts");
    if (own.every((f) => existsSync(join(cwd, config.dir, f.path)))) names.push(name);
  }
  return names;
}

function install(cwd, packages, flags) {
  if (!packages.length) return;
  const pm = packageManager(cwd);
  const args = pm === "npm" ? ["install", ...packages] : ["add", ...packages];
  if (flags.noInstall || !existsSync(join(cwd, "package.json"))) {
    console.log(`${c.bold("to do")} install: ${pm} ${args.join(" ")}`);
    return;
  }
  console.log(c.dim(`${pm} ${args.join(" ")}`));
  const run = spawnSync(pm, args, { cwd, stdio: "inherit", shell: process.platform === "win32" });
  if (run.status !== 0) fail("installing the packages failed", `Run it yourself: ${pm} ${args.join(" ")}`);
}

async function writeGuide(cwd, config, idx) {
  const names = await installed(cwd, config, idx);
  await writeFile(join(cwd, "MIDONE.md"), guide({ ...config, lib: await libAlias(cwd), installed: names, index: idx }));
  ok(`MIDONE.md ${c.dim("(how to use them, for you or your AI)")}`);
}

async function cmdAdd(cwd, flags, { onlySetup = false } = {}) {
  const idx = await index();
  const known = idx.components.map((x) => x.name);
  const blocks = idx.blocks ?? [];
  const asked = onlySetup ? [] : flags.all ? known : flags.names;
  if (!onlySetup && !asked.length) fail("name the components to add", `For example: npx midone-ui add button dialog   (or --all)\nThere are: ${known.join(", ")}`);
  const unknown = asked.filter((n) => !known.includes(n) && !blocks.some((b) => b.name === n));
  if (unknown.length) fail(`there is no ${unknown.join(", ")}`, `There are: ${known.join(", ")}${blocks.length ? `\nBlocks: ${blocks.map((b) => b.name).join(", ")}` : ""}`);
  // A block brings the components it uses; they are added (or kept) like any other.
  const blockNames = asked.filter((n) => blocks.some((b) => b.name === n));
  const names = [...new Set([...asked.filter((n) => known.includes(n)), ...blockNames.flatMap((n) => blocks.find((b) => b.name === n).uses)])];

  const s = await setup(cwd, flags);
  const { config } = s;
  // A component brings the ones it's built from (a sheet's body is a Scroll Area), and those theirs.
  for (let i = 0; i < names.length; i++) {
    const item = await readJson(join(REGISTRY, config.stack, `${names[i]}.json`));
    for (const used of item.uses ?? []) if (!names.includes(used)) names.push(used);
  }
  const packages = new Set(s.fresh ? await writeSetup(cwd, s, idx) : []);
  if (s.tailwindPlan) ["tailwindcss", "@tailwindcss/vite"].forEach((p) => packages.add(p));

  let written = 0, kept = 0;
  const done = new Set(); // files several components share (cn.ts) are written once
  for (const name of names) {
    const item = await readJson(join(REGISTRY, config.stack, `${name}.json`));
    for (const file of item.files) {
      const target = join(cwd, config.dir, file.path);
      if (done.has(target)) continue;
      done.add(target);
      if (existsSync(target) && !flags.overwrite) { kept++; continue; }
      await mkdir(dirname(target), { recursive: true });
      // Next.js renders on the server unless a file says it runs in the browser.
      const content = config.client && /\.(tsx|ts)$/.test(file.path) && file.path !== "cn.ts" ? `"use client";\n\n${file.content}` : file.content;
      await writeFile(target, content);
      written++;
    }
    for (const [pkg, version] of Object.entries(item.dependencies)) packages.add(`${pkg}@${version}`);
  }
  if (names.length) ok(`${names.length} component${names.length > 1 ? "s" : ""} in ${config.dir} ${c.dim(`(${written} files written${kept ? `, ${kept} kept: --overwrite replaces them` : ""})`)}`);

  // Blocks go in blocks/ beside the components, which they import as ../<name>.
  written = 0;
  kept = 0;
  for (const name of blockNames) {
    const item = await readJson(join(REGISTRY, config.stack, `${name}.json`));
    for (const file of item.files) {
      const target = join(cwd, config.dir, file.path);
      if (existsSync(target) && !flags.overwrite) { kept++; continue; }
      await mkdir(dirname(target), { recursive: true });
      const content = config.client && /\.(tsx|ts)$/.test(file.path) ? `"use client";\n\n${file.content}` : file.content;
      await writeFile(target, content);
      written++;
    }
    for (const [pkg, version] of Object.entries(item.dependencies)) packages.add(`${pkg}@${version}`);
  }
  if (blockNames.length) ok(`${blockNames.length} block${blockNames.length > 1 ? "s" : ""} in ${join(config.dir, "blocks")} ${c.dim(`(${written} files written${kept ? `, ${kept} kept: --overwrite replaces them` : ""})`)}`);

  // One entry per package, its version from the registry; only those the project lacks.
  const deps = await readDependencies(cwd);
  const wanted = new Map();
  for (const p of packages) {
    const name = p.replace(/(?<=.)@[^@]*$/, "");
    wanted.set(name, p.includes("@", 1) ? p : idx.base[name] ? `${name}@${idx.base[name]}` : name);
  }
  const missing = [...wanted].filter(([name]) => !deps[name]).map(([, spec]) => spec);
  install(cwd, missing, flags);
  await writeGuide(cwd, config, idx);
  if (config.stack === "vanilla" && names.length) console.log(`${c.bold("next")} copy the markup from ${config.dir}/<name>.html into your pages; ${c.dim("MIDONE.md says how to start each one")}`);
  console.log(`\n${c.bold("Midone UI is ready.")} Read MIDONE.md before building any interface.`);
}

async function cmdList(flags) {
  const idx = await index();
  const blocks = idx.blocks ?? [];
  if (flags.json) return console.log(JSON.stringify({ components: idx.components.map(({ name, description }) => ({ name, description })), blocks: blocks.map(({ name, description, uses }) => ({ name, description, uses })) }, null, 2));
  for (const x of idx.components) console.log(`${c.bold(x.name.padEnd(12))} ${x.description}`);
  if (blocks.length) console.log(`\n${c.bold("Blocks")} ${c.dim("(they add the components they use)")}`);
  for (const x of blocks) console.log(`${c.bold(x.name.padEnd(12))} ${x.description}`);
}

async function cmdGuide(cwd) {
  if (!existsSync(join(cwd, CONFIG))) fail("this project has no midone.json yet", "Start with: npx midone-ui add button");
  await writeGuide(cwd, await readJson(join(cwd, CONFIG)), await index());
}

async function cmdPro([sub, key, ...more]) {
  const pro = await import("./pro.js");
  try {
    if (sub === "login") {
      if (!key) fail("give the key: npx midone-ui pro login <key>", pro.WHERE_KEY);
      const { found, file, label, limit, reused, activation } = await pro.login(key.trim());
      // A Team key has seats (10), a personal one devices (3).
      const unit = limit === 10 ? "seats" : "devices";
      console.log(`${c.green("✔")} Pro key ${reused ? "already saved" : "saved"} in ${file}`);
      console.log(reused ? `  This machine (${label}) keeps the one it had.` : `  This machine (${label}) takes one of the key's ${limit ?? ""} ${unit}; npx midone-ui pro logout gives it back.`.replace("  ", " "));
      console.log(`  It opens ${found.length} templates: ${found.join(", ")}`);
      console.log(`  Your AI agent reads them through ${c.bold("npx midone-ui mcp")} (list_pro_files, get_pro_file).`);
      if (activation) console.log(c.dim(`  For CI: MIDONE_PRO_KEY=<key> MIDONE_PRO_ACTIVATION=${activation}`));
    } else if (sub === "add") {
      if (!key) fail("give the file: npx midone-ui pro add <path>", "list_pro_files in your AI agent, or the path on a Pro block's page, says which.");
      const dryRun = more.includes("--dry-run");
      const result = await pro.add(key, { overwrite: more.includes("--overwrite"), dryRun });
      const cut = (p) => p.slice(result.template.length + 1);
      console.log(`${c.green("✔")} ${dryRun ? "Would add" : "Added"} ${result.written.length} files from ${result.template}:`);
      for (const p of result.written) console.log(`  ${cut(p)}`);
      if (result.kept.length) console.log(`  Left alone, already there (--overwrite replaces them): ${result.kept.map(cut).join(", ")}`);
      if (result.missing.length) console.log(`  Install what they need: npm install ${result.missing.map((p) => (p.version ? `${p.name}@${p.version}` : p.name)).join(" ")}`);
    } else if (sub === "status") {
      const found = await pro.templates();
      console.log(`${c.green("✔")} The Pro key works. It opens: ${found.join(", ")}`);
    } else if (sub === "logout") {
      const { file, released } = await pro.logout();
      console.log(`${c.green("✔")} Forgot the key (${file})${released ? ", and gave this machine's seat back" : ""}`);
    } else fail(`unknown pro command "${sub ?? ""}"`, "Use: npx midone-ui pro login <key> | status | add <path> | logout");
  } catch (e) {
    if (e instanceof pro.ProError) fail(e.message.split("\n")[0], e.message.split("\n").slice(1).join(" "));
    throw e;
  }
}

const HELP = `${c.bold("midone-ui")} adds Midone UI components to React, Vue, Svelte, Laravel, Django or HTML projects.

  npx midone-ui add <name...>     add components and what they need (sets the project up the first time)
  npx midone-ui add --all
  npx midone-ui init              only the setup: theme, midone.json, MIDONE.md
  npx midone-ui list [--json]     every component
  npx midone-ui guide             write MIDONE.md again
  npx midone-ui mcp               an MCP server, for Claude Code, Cursor, VS Code, Codex...
  npx midone-ui pro login <key>   let the MCP server read the Pro templates (key from your Polar purchase)
  npx midone-ui pro status        which templates the key opens
  npx midone-ui pro add <path>    a Pro file and what it imports, into this project (--dry-run, --overwrite)
  npx midone-ui pro logout        forget the key

  --framework <react|vue|svelte|vanilla>   instead of what it finds
  --dir <path>       where the components go
  --css <path>       the stylesheet that imports Tailwind
  --overwrite        replace files that are there already
  --no-install       print the install command instead of running it`;

const [command, ...rest] = process.argv.slice(2);
// pro has its own words (add <path> --dry-run); the others share the options above.
const flags = command === "pro" ? {} : parse(rest);
const cwd = process.cwd();
if (!command || flags.help || command === "help" || command === "--help" || command === "-h") console.log(HELP);
else if (command === "add") await cmdAdd(cwd, flags);
else if (command === "init") await cmdAdd(cwd, flags, { onlySetup: true });
else if (command === "list") await cmdList(flags);
else if (command === "guide") await cmdGuide(cwd);
else if (command === "mcp") await (await import("./mcp.js")).serve(cwd);
else if (command === "pro") await cmdPro(process.argv.slice(3));
else fail(`unknown command "${command}"`, "See: npx midone-ui --help");
