// `npx midone-ui mcp`: Midone UI as an MCP server, so a coding agent (Claude Code, Cursor,
// VS Code, Codex, Windsurf...) can look the components and blocks up and read their real source
// instead of guessing. It speaks JSON-RPC over stdin and stdout (the MCP stdio transport), one
// message per line, and needs no network: everything comes from the registry in this package.
// Nothing else may write to stdout while it runs, or the agent reads garbage.
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";
import { guide } from "./guide.js";
import * as pro from "./pro.js";
import { inspectProject, libAlias, readDependencies } from "./project.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const REGISTRY = join(ROOT, "registry");
const STACKS = ["react", "vue", "svelte", "vanilla"];
const VERSIONS = ["2025-06-18", "2025-03-26", "2024-11-05"];
const LANG = { tsx: "tsx", ts: "ts", vue: "vue", svelte: "svelte", js: "js", html: "html", css: "css" };

const readJson = async (path) => JSON.parse(await readFile(path, "utf8"));
const index = () => readJson(join(REGISTRY, "index.json"));

/** The project the agent works in: its midone.json, or what its files say, or React. */
async function project(cwd) {
  try {
    if (existsSync(join(cwd, "midone.json"))) return { ...(await readJson(join(cwd, "midone.json"))), setUp: true };
    return { ...(await inspectProject(cwd, await readDependencies(cwd))), setUp: false };
  } catch {
    return { stack: "react", kind: "React", dir: "src/components/ui", setUp: false };
  }
}

const stackArg = { type: "string", enum: STACKS, description: "react, vue, svelte or vanilla (plain HTML, also for Laravel Blade and Django). Leave it out for the project's own." };
const TOOLS = [
  {
    name: "list_items",
    description: "Every Midone UI component and block, by name, with one line on what it is. Start here to see what exists before writing any interface.",
    inputSchema: { type: "object", properties: { kind: { type: "string", enum: ["all", "components", "blocks"], description: "Only components, only blocks, or both (default)." } } },
  },
  {
    name: "search_items",
    description: "Find Midone UI components and blocks for a need, such as 'date range', 'confirm before delete' or 'chat input'. Matches names and descriptions.",
    inputSchema: { type: "object", properties: { query: { type: "string", description: "What the interface needs, in a few words." } }, required: ["query"] },
  },
  {
    name: "get_item",
    description: "One component or block in full: what it is, how to use it, the command that adds it, the packages it needs, and its whole source as it lands in the project. Read this before using a component, rather than guessing its props.",
    inputSchema: { type: "object", properties: { name: { type: "string", description: "The item's name, as list_items gives it (e.g. date-picker, agent-runs)." }, stack: stackArg }, required: ["name"] },
  },
  {
    name: "get_add_command",
    description: "The one command that adds these components and blocks to the project, with the components they are built from and the packages they need.",
    inputSchema: { type: "object", properties: { names: { type: "array", items: { type: "string" }, description: "Component and block names." } }, required: ["names"] },
  },
  {
    name: "get_project_rules",
    description: "How to build with Midone UI in this project: where the components live and how to import them, which color, corner and shadow classes to use, dark mode and color themes. Follow these rules for every interface you write.",
    inputSchema: { type: "object", properties: { stack: stackArg } },
  },
  {
    name: "list_pro_files",
    description: "Midone Pro (for buyers with a Pro key: npx midone-ui pro login <key>): the full Midone and Kez admin templates in every stack. Without a template, lists the templates (midone-vue, kez-react...); with one, every file in it. Use it to see how a whole page or app is built before writing one like it.",
    inputSchema: { type: "object", properties: { template: { type: "string", description: "A template folder, such as midone-react or kez-vue. Leave it out to list them." } } },
  },
  {
    name: "get_pro_file",
    description: "One file of a Midone Pro template, by the path list_pro_files gives (e.g. midone-react/src/pages/dashboard-overview-1.tsx). Needs a Pro key.",
    inputSchema: { type: "object", properties: { path: { type: "string", description: "The file's path, as list_pro_files gives it." } }, required: ["path"] },
  },
  {
    name: "get_pro_add_command",
    description: "Midone Pro (needs a Pro key): the command that brings one Pro file and everything it imports from its template into the project, with the files it would write and the npm packages to install. Use it to add a whole Pro page or part rather than copying files one by one.",
    inputSchema: { type: "object", properties: { path: { type: "string", description: "The file's path, as list_pro_files gives it (e.g. midone-react/src/pages/Dashboard.tsx)." } }, required: ["path"] },
  },
  {
    name: "get_theme",
    description: "midone.css: the theme's colors, corners and shadows as CSS variables and Tailwind tokens, in light, dark and each color theme.",
    inputSchema: { type: "object", properties: {} },
  },
];

class ToolError extends Error {}

/** Lower-case words of a text, for matching. */
const words = (text) => text.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);

async function callTool(name, args, cwd) {
  const idx = await index();
  const blocks = idx.blocks ?? [];
  const all = [...idx.components.map((c) => ({ ...c, kind: "component" })), ...blocks.map((b) => ({ ...b, kind: "block" }))];
  const find = (n) => all.find((item) => item.name === String(n ?? "").trim().toLowerCase());
  const line = (item) => `- ${item.name}${item.kind === "block" ? ` (block: ${item.title}, uses ${item.uses.join(", ")})` : ""}: ${item.description}`;

  if (name === "list_items") {
    const kind = args.kind ?? "all";
    const parts = [];
    if (kind !== "blocks") parts.push(`## Components (${idx.components.length})\n\n${all.filter((i) => i.kind === "component").map(line).join("\n")}`);
    if (kind !== "components") parts.push(`## Blocks (${blocks.length})\n\nWhole pieces of a screen made from the components; adding one adds the components it uses.\n\n${all.filter((i) => i.kind === "block").map(line).join("\n")}`);
    return parts.join("\n\n") + "\n\nRead one with get_item before using it.";
  }

  if (name === "search_items") {
    const query = words(String(args.query ?? ""));
    if (!query.length) throw new ToolError("Give a query, such as 'date range' or 'chat input'.");
    const scored = all
      .map((item) => {
        const name = words(`${item.name} ${item.title ?? ""}`);
        const text = words(`${item.description} ${item.group ?? ""}`);
        const score = query.reduce((s, q) => s + (name.some((w) => w.startsWith(q)) ? 3 : 0) + (text.some((w) => w.startsWith(q)) ? 1 : 0), 0);
        return { item, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);
    if (!scored.length) return `Nothing matches "${args.query}". list_items shows everything there is.`;
    return `${scored.map((x) => line(x.item)).join("\n")}\n\nRead one with get_item before using it.`;
  }

  if (name === "get_item") {
    const item = find(args.name);
    if (!item) throw new ToolError(`There is no "${args.name}". list_items shows every name.`);
    const here = await project(cwd);
    const stack = STACKS.includes(args.stack) ? args.stack : here.stack;
    const packed = await readJson(join(REGISTRY, stack, `${item.name}.json`));
    const files = packed.files.filter((f) => f.path !== "cn.ts");
    const deps = Object.keys(packed.dependencies ?? {});
    const where = item.kind === "block" ? `${here.dir}/blocks` : here.dir;
    return [
      `# ${item.title ?? item.name} (${item.kind}, ${stack})`,
      item.description[0].toUpperCase() + item.description.slice(1) + ".",
      item.kind === "block" ? `Built from: ${item.uses.join(", ")}. Adding it adds them too.` : "",
      `## Add it\n\n\`\`\`bash\nnpx midone-ui add ${item.name}\n\`\`\`\n\nIt writes the files below into \`${where}\`${deps.length ? ` and installs ${deps.join(", ")}` : ""}. Run it in the project's folder; don't copy the files by hand.`,
      `## Use it\n\n\`\`\`${stack === "vanilla" ? "text" : stack === "react" ? "tsx" : stack}\n${item.usage[stack]}\n\`\`\``,
      `## Source\n\nThe classes are written out in the file: change them there, or pass \`class\`/\`className\` where it is used.\n\n${files.map((f) => `### ${f.path}\n\n\`\`\`${LANG[f.path.split(".").pop()] ?? "text"}\n${f.content.trimEnd()}\n\`\`\``).join("\n\n")}`,
    ]
      .filter(Boolean)
      .join("\n\n");
  }

  if (name === "get_add_command") {
    const names = (Array.isArray(args.names) ? args.names : [args.names]).map((n) => String(n ?? "").trim().toLowerCase()).filter(Boolean);
    if (!names.length) throw new ToolError("Name at least one component or block.");
    const unknown = names.filter((n) => !find(n));
    if (unknown.length) throw new ToolError(`There is no ${unknown.join(", ")}. list_items shows every name.`);
    const uses = [...new Set(names.flatMap((n) => find(n).uses ?? []))].filter((n) => !names.includes(n));
    return `\`\`\`bash\nnpx midone-ui add ${names.join(" ")}\n\`\`\`\n\nRun it in the project's folder. The first time it sets the project up (the theme in midone.css, midone.json, MIDONE.md) without asking anything.${uses.length ? ` It also adds what the blocks are built from: ${uses.join(", ")}.` : ""}`;
  }

  if (name === "get_project_rules") {
    const here = await project(cwd);
    const stack = STACKS.includes(args.stack) ? args.stack : here.stack;
    const dir = stack === here.stack ? here.dir : { react: "src/components/ui", vue: "src/components/ui", svelte: "src/lib/components/ui", vanilla: "src/midone" }[stack];
    const installed = [];
    if (here.setUp && stack === here.stack) {
      for (const { name } of idx.components) {
        const own = (await readJson(join(REGISTRY, stack, `${name}.json`))).files.filter((f) => f.path !== "cn.ts");
        if (own.every((f) => existsSync(join(cwd, dir, f.path)))) installed.push(name);
      }
    }
    const note = here.setUp ? "" : "\n\nMidone UI isn't set up in this project yet: the first `npx midone-ui add <name>` does it.";
    return guide({ stack, kind: here.kind ?? stack, dir, lib: await libAlias(cwd), installed, index: idx }) + note;
  }

  if (name === "list_pro_files" || name === "get_pro_file" || name === "get_pro_add_command") {
    try {
      if (name === "get_pro_add_command") {
        const { template, files, packages } = await pro.plan(String(args.path ?? ""));
        const paths = [...files.keys()].map((p) => p.slice(template.length + 1));
        return `\`\`\`bash\nnpx midone-ui pro add ${args.path}\n\`\`\`\n\nRun it in the project's folder. It writes ${paths.length} files (files already there are left alone; --overwrite replaces them):\n${paths.map((p) => `- ${p}`).join("\n")}${packages.length ? `\n\nThey import: ${packages.map((p) => p.name).join(", ")}. The command says which the project doesn't have yet.` : ""}`;
      }
      if (name === "get_pro_file") return await pro.file(String(args.path ?? ""));
      if (!args.template) return `Midone Pro templates:\n${(await pro.templates()).map((t) => `- ${t}`).join("\n")}\n\nList one's files with list_pro_files { template }.`;
      const list = await pro.files(String(args.template));
      return `${list.length} files in ${args.template}:\n${list.join("\n")}\n\nRead one with get_pro_file { path }.`;
    } catch (e) {
      // No key, or not a good one: say how to get one, and don't make the Pro template up.
      if (e instanceof pro.ProError) throw new ToolError(`${e.message}\nWithout Pro access, don't recreate the Pro templates: build from the free components and blocks (list_items).`);
      throw e;
    }
  }
  if (name === "get_theme") return `\`\`\`css\n${(await readFile(join(REGISTRY, "theme.css"), "utf8")).trimEnd()}\n\`\`\``;

  throw new ToolError(`There is no tool "${name}".`);
}

async function handle(message, cwd) {
  const { id, method, params = {} } = message;
  const result = (value) => ({ jsonrpc: "2.0", id, result: value });
  const error = (code, text) => ({ jsonrpc: "2.0", id, error: { code, message: text } });
  switch (method) {
    case "initialize": {
      const { version } = await readJson(join(ROOT, "package.json"));
      return result({
        protocolVersion: VERSIONS.includes(params.protocolVersion) ? params.protocolVersion : VERSIONS[0],
        capabilities: { tools: {} },
        serverInfo: { name: "midone-ui", title: "Midone UI", version },
        instructions: "Midone UI components and blocks for React, Vue, Svelte and plain HTML. Before writing an interface, call get_project_rules once, then search_items or list_items, and get_item for each component you use. Add them with the command get_item gives; never invent props.",
      });
    }
    case "ping":
      return result({});
    case "tools/list":
      return result({ tools: TOOLS });
    case "tools/call":
      try {
        return result({ content: [{ type: "text", text: await callTool(params.name, params.arguments ?? {}, cwd) }] });
      } catch (e) {
        // A wrong name or argument is the agent's to fix, so it reads as a tool result it can see.
        if (e instanceof ToolError) return result({ content: [{ type: "text", text: e.message }], isError: true });
        return error(-32603, String(e?.message ?? e));
      }
    default:
      return method?.startsWith("notifications/") ? null : error(-32601, `Unknown method: ${method}`);
  }
}

export async function serve(cwd) {
  const send = (message) => process.stdout.write(JSON.stringify(message) + "\n");
  const lines = createInterface({ input: process.stdin, crlfDelay: Infinity });
  // One message at a time, so answers come back in the order they were asked.
  let queue = Promise.resolve();
  lines.on("line", (text) => {
    if (!text.trim()) return;
    let message;
    try {
      message = JSON.parse(text);
    } catch {
      return send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
    }
    queue = queue.then(async () => {
      const reply = await handle(message, cwd).catch((e) => ({ jsonrpc: "2.0", id: message.id, error: { code: -32603, message: String(e?.message ?? e) } }));
      // Notifications (no id) get no answer.
      if (reply && message.id !== undefined && message.id !== null) send(reply);
    });
  });
  await new Promise((done) => lines.on("close", done));
  await queue;
}
