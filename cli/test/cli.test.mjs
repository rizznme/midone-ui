// The CLI end to end: a fresh project per stack, `midone-ui add --all`, then a real Vite
// build of that project, so the copied files are proven to compile where buyers put them.
// node_modules comes from the repo (a link), so nothing is downloaded.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const ROOT = new URL("../..", import.meta.url).pathname;
const CLI = join(ROOT, "cli/src/index.js");
const VITE = join(ROOT, "node_modules/vite/bin/vite.js");
const NAMES = JSON.parse(readFileSync(join(ROOT, "cli/registry/index.json"), "utf8")).components.map((c) => c.name);

function project(files) {
  const dir = mkdtempSync(join(tmpdir(), "midone-"));
  for (const [path, text] of Object.entries(files)) {
    mkdirSync(join(dir, path, ".."), { recursive: true });
    writeFileSync(join(dir, path), text);
  }
  symlinkSync(join(ROOT, "node_modules"), join(dir, "node_modules"), "dir");
  return dir;
}
const run = (dir, ...args) => execFileSync("node", [CLI, ...args], { cwd: dir, encoding: "utf8" });
const build = (dir) => execFileSync("node", [VITE, "build", "--logLevel", "error"], { cwd: dir, encoding: "utf8" });
const html = `<!doctype html><html><body><div id="app"></div><script type="module" src="/src/main.ts"></script></body></html>`;
const pkg = (deps) => JSON.stringify({ name: "t", type: "module", dependencies: deps });
const tw = `@import "tailwindcss";\n`;

test("react, without Tailwind yet: sets it up, adds everything, builds", () => {
  const dir = project({
    "package.json": pkg({ react: "*", "react-dom": "*", vite: "*", "@vitejs/plugin-react": "*" }),
    "vite.config.ts": `import { defineConfig } from 'vite'\nimport react from '@vitejs/plugin-react'\nexport default defineConfig({ plugins: [react()] })\n`,
    "index.html": html.replace("main.ts", "main.tsx"),
    "src/index.css": "body { margin: 0 }\n",
    "src/main.tsx": `import './index.css'\nimport { createRoot } from 'react-dom/client'\nimport App from './App'\ncreateRoot(document.getElementById('app')!).render(<App />)\n`,
    "src/App.tsx": `import { Button } from './components/ui/button'\nimport { Input, Textarea } from './components/ui/input'\nimport { Switch } from './components/ui/switch'\nimport { Checkbox } from './components/ui/checkbox'\nimport { RadioGroup } from './components/ui/radio-group'\nimport { Tabs } from './components/ui/tabs'\nimport { Dialog } from './components/ui/dialog'\nimport { Menu } from './components/ui/menu'\nimport { Select } from './components/ui/select'\nexport default function App() {\n  return <div><Button>Go</Button><Input /><Textarea /><Switch label="a" /><Checkbox label="b" /><RadioGroup items={[{ value: 'a', label: 'A' }]} /><Tabs items={[{ value: 'a', label: 'A', content: 'x' }]} /><Dialog title="t" trigger={(p) => <Button {...p}>o</Button>} /><Menu items={[{ value: 'a', label: 'A' }]} trigger={(p) => <Button {...p}>m</Button>} /><Select items={[{ value: 'a', label: 'A' }]} /></div>\n}\n`,
  });
  const out = run(dir, "add", "--all", "--no-install");
  assert.match(out, /Tailwind CSS added/);
  assert.match(readFileSync(join(dir, "vite.config.ts"), "utf8"), /tailwindcss\(\), react\(\)/);
  assert.match(readFileSync(join(dir, "src/index.css"), "utf8"), /@import "tailwindcss";\n@import "\.\/midone\.css";/);
  assert.ok(existsSync(join(dir, "src/components/ui/cn.ts")));
  assert.match(readFileSync(join(dir, "MIDONE.md"), "utf8"), /### dialog/);
  build(dir);
  const css = readFileSync(join(dir, "dist/assets", execFileSync("ls", [join(dir, "dist/assets")], { encoding: "utf8" }).split("\n").find((f) => f.endsWith(".css"))), "utf8");
  assert.match(css, /bg-primary/, "the components' classes are in the built CSS");
  rmSync(dir, { recursive: true, force: true });
});

test("vue: adds everything and builds", () => {
  const dir = project({
    "package.json": pkg({ vue: "*", vite: "*", "@vitejs/plugin-vue": "*", tailwindcss: "*", "@tailwindcss/vite": "*" }),
    "vite.config.ts": `import { defineConfig } from 'vite'\nimport vue from '@vitejs/plugin-vue'\nimport tailwindcss from '@tailwindcss/vite'\nexport default defineConfig({ plugins: [tailwindcss(), vue()] })\n`,
    "index.html": html,
    "src/style.css": tw,
    "src/main.ts": `import './style.css'\nimport { createApp } from 'vue'\nimport App from './App.vue'\ncreateApp(App).mount('#app')\n`,
    "src/App.vue": `<script setup lang="ts">\nimport Button from './components/ui/Button.vue'\nimport Input from './components/ui/Input.vue'\nimport Textarea from './components/ui/Textarea.vue'\nimport Switch from './components/ui/Switch.vue'\nimport Checkbox from './components/ui/Checkbox.vue'\nimport RadioGroup from './components/ui/RadioGroup.vue'\nimport Tabs from './components/ui/Tabs.vue'\nimport Dialog from './components/ui/Dialog.vue'\nimport Menu from './components/ui/Menu.vue'\nimport Select from './components/ui/Select.vue'\n</script>\n<template><Button>Go</Button><Input /><Textarea /><Switch label="a" /><Checkbox label="b" /><RadioGroup :items="[{ value: 'a', label: 'A' }]" /><Tabs :items="[{ value: 'a', label: 'A' }]" /><Dialog title="t" /><Menu :items="[{ value: 'a', label: 'A' }]" /><Select :items="[{ value: 'a', label: 'A' }]" /></template>\n`,
  });
  run(dir, "add", "--all", "--no-install");
  assert.ok(existsSync(join(dir, "src/components/ui/Dialog.vue")));
  build(dir);
  rmSync(dir, { recursive: true, force: true });
});

test("svelte: adds everything and builds", () => {
  const dir = project({
    "package.json": pkg({ svelte: "*", vite: "*", "@sveltejs/vite-plugin-svelte": "*", tailwindcss: "*", "@tailwindcss/vite": "*" }),
    "vite.config.ts": `import { defineConfig } from 'vite'\nimport { svelte } from '@sveltejs/vite-plugin-svelte'\nimport tailwindcss from '@tailwindcss/vite'\nexport default defineConfig({ plugins: [tailwindcss(), svelte()] })\n`,
    "index.html": html,
    "src/app.css": tw,
    "src/main.ts": `import './app.css'\nimport { mount } from 'svelte'\nimport App from './App.svelte'\nmount(App, { target: document.getElementById('app')! })\n`,
    "src/App.svelte": `<script lang="ts">\nimport Button from './components/ui/Button.svelte'\nimport Input from './components/ui/Input.svelte'\nimport Textarea from './components/ui/Textarea.svelte'\nimport Switch from './components/ui/Switch.svelte'\nimport Checkbox from './components/ui/Checkbox.svelte'\nimport RadioGroup from './components/ui/RadioGroup.svelte'\nimport Tabs from './components/ui/Tabs.svelte'\nimport Dialog from './components/ui/Dialog.svelte'\nimport Menu from './components/ui/Menu.svelte'\nimport Select from './components/ui/Select.svelte'\n</script>\n<Button>Go</Button><Input /><Textarea /><Switch label="a" /><Checkbox label="b" /><RadioGroup items={[{ value: 'a', label: 'A' }]} /><Tabs items={[{ value: 'a', label: 'A' }]}>{#snippet content(v)}{v}{/snippet}</Tabs><Dialog title="t" /><Menu items={[{ value: 'a', label: 'A' }]}>{#snippet trigger(p)}<Button {...p}>m</Button>{/snippet}</Menu><Select items={[{ value: 'a', label: 'A' }]} />\n`,
  });
  run(dir, "add", "--all", "--no-install");
  build(dir);
  rmSync(dir, { recursive: true, force: true });
});

test("plain HTML with Vite: adds everything; the scripts and snippets build", () => {
  const dir = project({
    "package.json": pkg({ vite: "*", tailwindcss: "*", "@tailwindcss/vite": "*" }),
    "vite.config.js": `import { defineConfig } from 'vite'\nimport tailwindcss from '@tailwindcss/vite'\nexport default defineConfig({ plugins: [tailwindcss()] })\n`,
    "index.html": html.replace("main.ts", "main.js"),
    "src/style.css": tw,
    "src/main.js": `import './style.css'\nimport { initSwitch } from './midone/switch.js'\nimport { initCheckbox, initRadioGroup } from './midone/checkbox.js'\nimport { initTabs } from './midone/tabs.js'\nimport { initDialog } from './midone/dialog.js'\nimport { initMenu } from './midone/menu.js'\nimport { initSelect } from './midone/select.js'\nconsole.log(initSwitch, initCheckbox, initRadioGroup, initTabs, initDialog, initMenu, initSelect)\n`,
  });
  const out = run(dir, "add", "--all", "--no-install");
  assert.match(out, /copy the markup/);
  assert.ok(existsSync(join(dir, "src/midone/dialog.html")));
  assert.ok(!existsSync(join(dir, "src/midone/cn.ts")), "plain HTML gets no cn()");
  assert.doesNotMatch(out, /tailwind-merge/);
  build(dir);
  rmSync(dir, { recursive: true, force: true });
});

test("blocks bring only the components they use, and build in every stack", () => {
  const blocks = JSON.parse(readFileSync(join(ROOT, "cli/registry/index.json"), "utf8")).blocks;
  const pascal = (n) => n.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase());
  const svelteCfg = `import { defineConfig } from 'vite'\nimport { svelte } from '@sveltejs/vite-plugin-svelte'\nimport tailwindcss from '@tailwindcss/vite'\nexport default defineConfig({ plugins: [tailwindcss(), svelte()] })\n`;
  const projects = {
    react: {
      "package.json": pkg({ react: "*", "react-dom": "*", vite: "*", "@vitejs/plugin-react": "*", tailwindcss: "*", "@tailwindcss/vite": "*" }),
      "vite.config.ts": `import { defineConfig } from 'vite'\nimport react from '@vitejs/plugin-react'\nimport tailwindcss from '@tailwindcss/vite'\nexport default defineConfig({ plugins: [tailwindcss(), react()] })\n`,
      "index.html": html.replace("main.ts", "main.tsx"),
      "src/index.css": tw,
      "src/main.tsx": `import './index.css'\nimport { createRoot } from 'react-dom/client'\n${blocks.map((b) => `import { ${pascal(b.name)} } from './components/ui/blocks/${b.name}'`).join("\n")}\ncreateRoot(document.getElementById('app')!).render(<>${blocks.map((b) => `<${pascal(b.name)} />`).join("")}</>)\n`,
    },
    vue: {
      "package.json": pkg({ vue: "*", vite: "*", "@vitejs/plugin-vue": "*", tailwindcss: "*", "@tailwindcss/vite": "*" }),
      "vite.config.ts": `import { defineConfig } from 'vite'\nimport vue from '@vitejs/plugin-vue'\nimport tailwindcss from '@tailwindcss/vite'\nexport default defineConfig({ plugins: [tailwindcss(), vue()] })\n`,
      "index.html": html,
      "src/style.css": tw,
      "src/main.ts": `import './style.css'\nimport { createApp } from 'vue'\nimport App from './App.vue'\ncreateApp(App).mount('#app')\n`,
      "src/App.vue": `<script setup lang="ts">\n${blocks.map((b) => `import ${pascal(b.name)} from './components/ui/blocks/${pascal(b.name)}.vue'`).join("\n")}\n</script>\n<template>${blocks.map((b) => `<${pascal(b.name)} />`).join("")}</template>\n`,
    },
    svelte: {
      "package.json": pkg({ svelte: "*", vite: "*", "@sveltejs/vite-plugin-svelte": "*", tailwindcss: "*", "@tailwindcss/vite": "*" }),
      "vite.config.ts": svelteCfg,
      "index.html": html,
      "src/app.css": tw,
      "src/main.ts": `import './app.css'\nimport { mount } from 'svelte'\nimport App from './App.svelte'\nmount(App, { target: document.getElementById('app')! })\n`,
      "src/App.svelte": `<script lang="ts">\n${blocks.map((b) => `import ${pascal(b.name)} from './components/ui/blocks/${pascal(b.name)}.svelte'`).join("\n")}\n</script>\n${blocks.map((b) => `<${pascal(b.name)} />`).join("")}\n`,
    },
    vanilla: {
      "package.json": pkg({ vite: "*", tailwindcss: "*", "@tailwindcss/vite": "*" }),
      "vite.config.js": `import { defineConfig } from 'vite'\nimport tailwindcss from '@tailwindcss/vite'\nexport default defineConfig({ plugins: [tailwindcss()] })\n`,
      "index.html": html.replace("main.ts", "main.js"),
      "src/style.css": tw,
      "src/main.js": `import './style.css'\n${blocks.map((b) => `import { init${pascal(b.name)} } from './midone/blocks/${b.name}.js'`).join("\n")}\nconsole.log(${blocks.map((b) => `init${pascal(b.name)}`).join(", ")})\n`,
    },
  };
  const file = { react: (n) => `blocks/${n}.tsx`, vue: (n) => `blocks/${pascal(n)}.vue`, svelte: (n) => `blocks/${pascal(n)}.svelte`, vanilla: (n) => `blocks/${n}.js` };
  const comp = { react: (n) => `${n}.tsx`, vue: (n) => `${pascal(n)}.vue`, svelte: (n) => `${pascal(n)}.svelte`, vanilla: (n) => `${n}.js` };
  const used = [...new Set(blocks.flatMap((b) => b.uses))];
  for (const [stack, files] of Object.entries(projects)) {
    const dir = project(files);
    const out = run(dir, "add", ...blocks.map((b) => b.name), "--no-install");
    assert.match(out, new RegExp(`${blocks.length} blocks? in `), stack);
    const ui = join(dir, "src", stack === "vanilla" ? "midone" : "components/ui");
    for (const b of blocks) assert.ok(existsSync(join(ui, file[stack](b.name))), `${stack}: ${b.name}`);
    for (const u of used) assert.ok(existsSync(join(ui, comp[stack](u))), `${stack}: ${u}`);
    assert.ok(!existsSync(join(ui, comp[stack]("dialog"))), `${stack}: only what the blocks use`);
    build(dir);
    rmSync(dir, { recursive: true, force: true });
  }
});

test("a component brings the ones it's built from: a sheet adds its scroll area, and builds", () => {
  const dir = project({
    "package.json": pkg({ react: "*", "react-dom": "*", vite: "*", "@vitejs/plugin-react": "*", tailwindcss: "*", "@tailwindcss/vite": "*" }),
    "vite.config.ts": `import { defineConfig } from 'vite'\nimport react from '@vitejs/plugin-react'\nimport tailwindcss from '@tailwindcss/vite'\nexport default defineConfig({ plugins: [tailwindcss(), react()] })\n`,
    "index.html": html.replace("main.ts", "main.tsx"),
    "src/index.css": tw,
    "src/main.tsx": `import './index.css'\nimport { createRoot } from 'react-dom/client'\nimport { Sheet } from './components/ui/sheet'\ncreateRoot(document.getElementById('app')!).render(<Sheet title="t">x</Sheet>)\n`,
  });
  run(dir, "add", "sheet", "--no-install");
  assert.ok(existsSync(join(dir, "src/components/ui/sheet.tsx")));
  assert.ok(existsSync(join(dir, "src/components/ui/scroll-area.tsx")), "adding a sheet adds the scroll area its body uses");
  build(dir);
  rmSync(dir, { recursive: true, force: true });
});

test("Laravel: files go in resources/js/midone, theme next to resources/css/app.css", () => {
  const dir = project({
    artisan: "",
    "package.json": pkg({ vite: "*", tailwindcss: "*", "@tailwindcss/vite": "*", "laravel-vite-plugin": "*" }),
    "resources/css/app.css": `@import 'tailwindcss';\n@source '../views';\n`,
  });
  run(dir, "add", "dialog", "--no-install");
  assert.ok(existsSync(join(dir, "resources/js/midone/dialog.js")));
  assert.ok(existsSync(join(dir, "resources/css/midone.css")));
  assert.match(readFileSync(join(dir, "resources/css/app.css"), "utf8"), /@import 'tailwindcss';\n@import "\.\/midone\.css";/);
  assert.match(readFileSync(join(dir, "MIDONE.md"), "utf8"), /This Laravel project/);
  rmSync(dir, { recursive: true, force: true });
});

test("running it again keeps edited files, and names what it doesn't know", () => {
  const dir = project({
    "package.json": pkg({ vite: "*", tailwindcss: "*" }),
    "src/style.css": tw,
  });
  run(dir, "add", "button", "--no-install");
  writeFileSync(join(dir, "src/midone/button.js"), "// mine\n");
  const again = run(dir, "add", "button", "switch", "--no-install");
  assert.match(again, /kept/);
  assert.equal(readFileSync(join(dir, "src/midone/button.js"), "utf8"), "// mine\n");
  assert.throws(() => run(dir, "add", "spaceship"), /there is no spaceship/);
  rmSync(dir, { recursive: true, force: true });
});

test("every component in the manifest is in the registry, for every stack", async () => {
  const { components } = await import(join(ROOT, "registry/manifest.js"));
  assert.deepEqual([...NAMES].sort(), Object.keys(components).sort());
  for (const stack of ["react", "vue", "svelte", "vanilla"]) for (const name of NAMES) assert.ok(existsSync(join(ROOT, "cli/registry", stack, `${name}.json`)), `${stack}/${name}`);
});
