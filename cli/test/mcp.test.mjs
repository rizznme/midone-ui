// The MCP server (src/mcp.js) as an agent talks to it: one JSON-RPC message per line on stdin,
// the answers on stdout, nothing else there.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const CLI = new URL("../src/index.js", import.meta.url).pathname;

/** Sends the messages to a fresh server in `cwd` and returns its answers, by id. */
function talk(messages, cwd = mkdtempSync(join(tmpdir(), "midone-mcp-"))) {
  const input = messages.map((m, i) => JSON.stringify({ jsonrpc: "2.0", ...(m.method.startsWith("notifications/") ? {} : { id: i + 1 }), ...m })).join("\n") + "\n";
  const out = execFileSync("node", [CLI, "mcp"], { cwd, input, encoding: "utf8" });
  const lines = out.trim().split("\n");
  // Every line is a JSON-RPC answer: anything else on stdout breaks the agent.
  const answers = lines.map((l) => JSON.parse(l));
  for (const a of answers) assert.equal(a.jsonrpc, "2.0");
  return answers;
}
const call = (name, args = {}) => ({ method: "tools/call", params: { name, arguments: args } });
const text = (answer) => answer.result.content[0].text;

test("starts, lists its tools, answers in order and leaves notifications unanswered", () => {
  const answers = talk([
    { method: "initialize", params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "t", version: "1" } } },
    { method: "notifications/initialized" },
    { method: "tools/list" },
    { method: "ping" },
  ]);
  assert.deepEqual(answers.map((a) => a.id), [1, 3, 4]);
  assert.equal(answers[0].result.protocolVersion, "2025-06-18");
  assert.equal(answers[0].result.serverInfo.name, "midone-ui");
  assert.deepEqual(answers[1].result.tools.map((t) => t.name), ["list_items", "search_items", "get_item", "get_add_command", "get_project_rules", "list_pro_files", "get_pro_file", "get_pro_add_command", "get_theme"]);
});

test("an unknown protocol version gets the newest; an unknown method an error", () => {
  const [init, other] = talk([{ method: "initialize", params: { protocolVersion: "1999-01-01" } }, { method: "resources/list" }]);
  assert.equal(init.result.protocolVersion, "2025-06-18");
  assert.equal(other.error.code, -32601);
});

test("lists and finds components and blocks", () => {
  const [list, search, blocks] = talk([call("list_items"), call("search_items", { query: "date range" }), call("list_items", { kind: "blocks" })]);
  assert.match(text(list), /- button: /);
  assert.match(text(list), /- agent-runs \(block/);
  assert.match(text(search).split("\n")[0], /^- date-picker:/);
  assert.doesNotMatch(text(blocks), /- button: /);
});

test("gives a component's source in the project's stack, or the one asked for", () => {
  const vue = mkdtempSync(join(tmpdir(), "midone-mcp-"));
  writeFileSync(join(vue, "package.json"), JSON.stringify({ dependencies: { vue: "*" } }));
  const [own, asked] = talk([call("get_item", { name: "button" }), call("get_item", { name: "button", stack: "svelte" })], vue);
  assert.match(text(own), /# button \(component, vue\)/);
  assert.match(text(own), /### Button\.vue/);
  assert.match(text(own), /npx midone-ui add button/);
  assert.match(text(asked), /### Button\.svelte/);
});

test("a block says what it is built from; the add command brings it along", () => {
  const [item, command] = talk([call("get_item", { name: "agent-runs", stack: "react" }), call("get_add_command", { names: ["agent-runs"] })]);
  assert.match(text(item), /Built from: .*badge/);
  assert.match(text(command), /npx midone-ui add agent-runs/);
  assert.match(text(command), /also adds what the blocks are built from/);
});

test("rules for the project, and the theme", () => {
  const [rules, theme] = talk([call("get_project_rules", { stack: "react" }), call("get_theme")]);
  assert.match(text(rules), /## Rules/);
  assert.match(text(rules), /isn't set up in this project yet/);
  assert.match(text(theme), /--radius/);
});

test("a wrong name is a tool error the agent can read, not a crash", () => {
  const [item, command, tool] = talk([call("get_item", { name: "carousel-3d" }), call("get_add_command", { names: ["button", "nope"] }), call("make_coffee")]);
  for (const a of [item, command, tool]) assert.equal(a.result.isError, true);
  assert.match(text(command), /no nope/);
});
