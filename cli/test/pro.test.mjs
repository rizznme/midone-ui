// Midone Pro through the CLI and the MCP server, against a stand-in for midone-ui.com/api/pro:
// the key is checked before it is kept, a bad one is said plainly, and without a key the agent is
// told how to get one instead of the files being made up.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";

const run = promisify(execFile);
const CLI = new URL("../src/index.js", import.meta.url).pathname;
const GOOD = "MIDONE-GOOD";
/** The key's taken devices: activation to the machine's name. */
const SEATS = new Map();
let made = 0;
// A page that imports a component (relative), data (the @/ alias) and a package; and one it doesn't.
const FILES = {
  "midone-vue/src/App.vue": "<template>Hi</template>\n",
  "midone-vue/src/pages/Sales.vue": '<script setup>\nimport Card from "../components/Card.vue";\nimport { rows } from "@/lib/data";\nimport { Chart } from "chart.js";\n</script>\n',
  "midone-vue/src/components/Card.vue": "<template><div>card</div></template>\n",
  "midone-vue/src/lib/data.ts": "export const rows = [];\n",
  "midone-vue/src/pages/Other.vue": "<template>other</template>\n",
  "midone-vue/package.json": JSON.stringify({ dependencies: { "chart.js": "^4.4.0", vue: "^3.5.0" } }),
};

/** midone-ui.com's /api/pro, with one good key and two files. */
async function site() {
  const server = createServer((req, res) => {
    const url = new URL(req.url, "http://x");
    // Logging in takes an activation; giving it back frees it. Reads need both.
    if (url.pathname === "/api/pro/activate" || url.pathname === "/api/pro/deactivate") {
      let body = "";
      req.on("data", (d) => (body += d));
      req.on("end", () => {
        const input = JSON.parse(body);
        if (url.pathname === "/api/pro/deactivate") {
          SEATS.delete(input.activation);
          return res.end(JSON.stringify({ released: true }));
        }
        if (input.key !== GOOD) return res.writeHead(401).end();
        if (SEATS.size >= 3) return res.writeHead(409).end(JSON.stringify({ error: "full" }));
        const id = `act-${++made}`;
        SEATS.set(id, input.label);
        res.end(JSON.stringify({ activation: id, limit: 3, templates: ["kez-react", "midone-vue"] }));
      });
      return;
    }
    if (req.headers.authorization !== `Bearer ${GOOD}` || !SEATS.has(req.headers["x-pro-activation"])) return res.writeHead(401).end();
    if (url.pathname === "/api/pro/key") return res.end(JSON.stringify({ ok: true, templates: ["kez-react", "midone-vue"] }));
    if (url.pathname === "/api/pro/files" && url.searchParams.get("template") === "midone-vue") return res.end(JSON.stringify({ files: Object.keys(FILES) }));
    if (url.pathname === "/api/pro/file" && FILES[url.searchParams.get("path")] !== undefined) return res.end(FILES[url.searchParams.get("path")]);
    res.writeHead(404).end();
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  return { server, api: `http://127.0.0.1:${server.address().port}/api` };
}

function env(api, home) {
  const { MIDONE_PRO_KEY, MIDONE_PRO_ACTIVATION, ...rest } = process.env;
  return { ...rest, HOME: home, MIDONE_API: api };
}

async function mcp(messages, environment) {
  const input = messages.map((m, i) => JSON.stringify({ jsonrpc: "2.0", id: i + 1, method: "tools/call", params: { name: m[0], arguments: m[1] ?? {} } })).join("\n") + "\n";
  const child = execFile("node", [CLI, "mcp"], { env: environment, cwd: mkdtempSync(join(tmpdir(), "midone-pro-")) });
  child.stdin.end(input);
  let out = "";
  child.stdout.on("data", (d) => (out += d));
  await new Promise((done) => child.on("close", done));
  return out.trim().split("\n").map((l) => JSON.parse(l).result);
}

test("login checks the key, keeps it for you alone; the agent then lists and reads the files", async () => {
  const { server, api } = await site();
  const home = mkdtempSync(join(tmpdir(), "midone-home-"));
  try {
    const bad = await run("node", [CLI, "pro", "login", "MIDONE-BAD"], { env: env(api, home) }).catch((e) => e);
    assert.notEqual(bad.code, 0);
    assert.match(bad.stderr, /isn't valid/);
    assert.equal(existsSync(join(home, ".config/midone-ui/pro.json")), false);

    const { stdout } = await run("node", [CLI, "pro", "login", GOOD], { env: env(api, home) });
    assert.match(stdout, /kez-react, midone-vue/);
    const saved = join(home, ".config/midone-ui/pro.json");
    assert.equal(JSON.parse(readFileSync(saved, "utf8")).key, GOOD);
    assert.equal(statSync(saved).mode & 0o777, 0o600);

    const [list, files, file] = await mcp([["list_pro_files"], ["list_pro_files", { template: "midone-vue" }], ["get_pro_file", { path: "midone-vue/src/App.vue" }]], env(api, home));
    assert.match(list.content[0].text, /- midone-vue/);
    assert.match(files.content[0].text, /midone-vue\/src\/App\.vue/);
    assert.equal(file.content[0].text, "<template>Hi</template>\n");

    await run("node", [CLI, "pro", "logout"], { env: env(api, home) });
    assert.equal(existsSync(saved), false);
  } finally {
    server.close();
  }
});

test("without a key the agent hears how to get one, and not to make the templates up", async () => {
  const { server, api } = await site();
  try {
    const [answer] = await mcp([["list_pro_files"]], env(api, mkdtempSync(join(tmpdir(), "midone-home-"))));
    assert.equal(answer.isError, true);
    assert.match(answer.content[0].text, /npx midone-ui pro login/);
    assert.match(answer.content[0].text, /don't recreate the Pro templates/);
  } finally {
    server.close();
  }
});

test("pro add writes a page and what it imports, under the project, and names the packages to install", async () => {
  const { server, api } = await site();
  const home = mkdtempSync(join(tmpdir(), "midone-home-"));
  const project = mkdtempSync(join(tmpdir(), "midone-project-"));
  try {
    await run("node", [CLI, "pro", "login", GOOD], { env: env(api, home) });
    const { writeFileSync } = await import("node:fs");
    writeFileSync(join(project, "package.json"), JSON.stringify({ dependencies: { vue: "^3.5.0" } }));
    const dry = await run("node", [CLI, "pro", "add", "midone-vue/src/pages/Sales.vue", "--dry-run"], { env: env(api, home), cwd: project });
    assert.match(dry.stdout, /Would add 3 files/);
    assert.equal(existsSync(join(project, "src/pages/Sales.vue")), false);

    const { stdout } = await run("node", [CLI, "pro", "add", "midone-vue/src/pages/Sales.vue"], { env: env(api, home), cwd: project });
    assert.match(stdout, /Added 3 files/);
    assert.match(stdout, /npm install chart\.js@\^4\.4\.0/);
    assert.doesNotMatch(stdout, /vue@/);
    for (const f of ["src/pages/Sales.vue", "src/components/Card.vue", "src/lib/data.ts"]) assert.equal(existsSync(join(project, f)), true, f);
    assert.equal(existsSync(join(project, "src/pages/Other.vue")), false);

    // Again: what is there is left alone.
    const again = await run("node", [CLI, "pro", "add", "midone-vue/src/pages/Sales.vue"], { env: env(api, home), cwd: project });
    assert.match(again.stdout, /Added 0 files/);
    assert.match(again.stdout, /Left alone/);

    const [plan] = await mcp([["get_pro_add_command", { path: "midone-vue/src/pages/Sales.vue" }]], env(api, home));
    assert.match(plan.content[0].text, /npx midone-ui pro add midone-vue\/src\/pages\/Sales\.vue/);
    assert.match(plan.content[0].text, /- src\/components\/Card\.vue/);
  } finally {
    server.close();
  }
});

test("a key takes one device per machine, says so when all are taken, and logout gives it back", async () => {
  SEATS.clear();
  const { server, api } = await site();
  try {
    const homes = [0, 1, 2, 3].map(() => mkdtempSync(join(tmpdir(), "midone-home-")));
    for (const home of homes.slice(0, 3)) await run("node", [CLI, "pro", "login", GOOD], { env: env(api, home) });
    assert.equal(SEATS.size, 3);
    // Logging in again on the same machine keeps its device.
    await run("node", [CLI, "pro", "login", GOOD], { env: env(api, homes[0]) });
    assert.equal(SEATS.size, 3);
    const full = await run("node", [CLI, "pro", "login", GOOD], { env: env(api, homes[3]) }).catch((e) => e);
    assert.notEqual(full.code, 0);
    assert.match(full.stderr, /in use/);
    assert.match(full.stderr, /pro logout/);
    const out = await run("node", [CLI, "pro", "logout"], { env: env(api, homes[1]) });
    assert.match(out.stdout, /gave this machine's seat back/);
    assert.equal(SEATS.size, 2);
    await run("node", [CLI, "pro", "login", GOOD], { env: env(api, homes[3]) });
    assert.equal(SEATS.size, 3);
  } finally {
    server.close();
  }
});
