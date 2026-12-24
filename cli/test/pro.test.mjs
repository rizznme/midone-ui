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

/** midone-ui.com's /api/pro, with one good key and two files. */
async function site() {
  const server = createServer((req, res) => {
    const url = new URL(req.url, "http://x");
    if (req.headers.authorization !== `Bearer ${GOOD}`) return res.writeHead(401).end();
    if (url.pathname === "/api/pro/key") return res.end(JSON.stringify({ ok: true, templates: ["kez-react", "midone-vue"] }));
    if (url.pathname === "/api/pro/files" && url.searchParams.get("template") === "midone-vue") return res.end(JSON.stringify({ files: ["midone-vue/src/App.vue"] }));
    if (url.pathname === "/api/pro/file" && url.searchParams.get("path") === "midone-vue/src/App.vue") return res.end("<template>Hi</template>\n");
    res.writeHead(404).end();
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  return { server, api: `http://127.0.0.1:${server.address().port}/api` };
}

function env(api, home) {
  const { MIDONE_PRO_KEY, ...rest } = process.env;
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
