// The tests: specs and component files in sync, the playground loads without errors,
// and every component renders the same DOM in React, Vue, Svelte and Vanilla.
//   npm test             (starts the playground itself)
import { spawn, execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { chromium } from "playwright";
import { interactions } from "./interactions.mjs";

const ROOT = new URL("..", import.meta.url).pathname;
execFileSync("node", ["scripts/sync.mjs", "--check"], { cwd: ROOT, stdio: "inherit" });

const PORT = 5321;
const server = spawn("npx", ["vite", "playground", "--host", "127.0.0.1", "--port", String(PORT), "--strictPort", "--bypass-lock"], { cwd: ROOT, stdio: "pipe" });
for (let i = 0; ; i++) {
  try { if ((await fetch(`http://127.0.0.1:${PORT}/`)).ok) break; } catch {}
  if (i > 60) throw new Error("playground did not start");
  await new Promise((r) => setTimeout(r, 500));
}

let failed = 0;
const fail = (msg) => { failed++; console.error("FAIL " + msg); };
try {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto(`http://127.0.0.1:${PORT}/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  if (errors.length) fail("console errors:\n  " + errors.join("\n  "));

  // What a stack rendered, as one string: tags, sorted classes, and the attributes that
  // carry meaning. Ids and the attributes that hold them differ per framework, so they stay
  // out, and so do data-side and data-placement: where a popup opens depends on the room
  // around each stack's cell on this page, not on the component. data-value too: plain HTML
  // takes an item's value in it, which Zag doesn't always write back; the states the value
  // drives (data-state, aria-selected, aria-expanded) are compared.
  const KEEP = /^(data-(midone|part|scope|state|disabled|checked|selected|orientation|highlighted|focus|invalid|readonly|required|type|align)|aria-(checked|selected|expanded|disabled|haspopup|hidden|invalid|modal|orientation|pressed|required)|role|type|disabled|tabindex|hidden|name|value|placeholder|dir)$/;
  const shape = (stack, name) => page.evaluate(({ stack, name, keep }) => {
    const re = new RegExp(keep);
    const walk = (el, depth) => {
      // A field's value is what it holds, set as an attribute by some frameworks and a property
      // by others: compare the property (not for checkboxes and radios, whose value is fixed).
      const field = el.tagName === "SELECT" || (el.tagName === "INPUT" && !["checkbox", "radio"].includes(el.type));
      const attrs = [...el.attributes].filter((a) => re.test(a.name) && !(field && a.name === "value")).map((a) => `${a.name}=${a.value}`);
      if (field) attrs.push(`(value)=${el.value}`);
      attrs.sort();
      // MapLibre's own classes (maplibregl-*) change while tiles load; ours are compared.
      const cls = [...el.classList].filter((c) => !c.startsWith("maplibregl-")).sort().join(" ");
      // Text a framework splits into several nodes ({p}%) reads as one.
      const text = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join("").replace(/\s+/g, " ").trim();
      const self = `${"  ".repeat(depth)}<${el.tagName.toLowerCase()}${attrs.length ? " " + attrs.join(" ") : ""}${cls ? ` class="${cls}"` : ""}>${text}`;
      // Inside MapLibre's controls (the attribution) is its own, and changes as tiles load.
      const ours = (c) => c.tagName !== "SCRIPT" && c.tagName !== "TEMPLATE" && !c.classList.contains("maplibregl-control-container");
      return [self, ...[...el.children].filter(ours).map((c) => walk(c, depth + 1))].join("\n");
    };
    const root = document.getElementById(`${name}-${stack}`);
    return [...root.children].map((c) => walk(c, 0)).join("\n");
  }, { stack, name, keep: KEEP.source });

  const components = await page.evaluate(() => [...new Set([...document.querySelectorAll("[data-component]")].map((e) => e.dataset.component))]);
  for (const name of components) {
    const steps = [{ label: "at rest", run: async () => {} }, ...(interactions[name] ?? [])];
    for (const step of steps) {
      // Each stack acts, lets go of focus, and is recorded, before the next one acts.
      const got = {};
      for (const stack of ["react", "vue", "svelte", "vanilla"]) {
        await step.run(page, `#${name}-${stack}`);
        // Popups give focus back a frame after they close; let that land before blurring.
        if (!step.keepFocus) { await page.waitForTimeout(120); await page.evaluate(() => document.activeElement?.blur()); }
        await page.waitForTimeout(250);
        got[stack] = await shape(stack, name);
        if (step.after) { await step.after(page, `#${name}-${stack}`); await page.waitForTimeout(250); }
      }
      const ref = got.react;
      if (!ref.trim()) fail(`${name} (${step.label}): react rendered nothing`);
      for (const stack of ["vue", "svelte", "vanilla"]) {
        if (got[stack] !== ref) {
          const a = ref.split("\n"), b = got[stack].split("\n"); const i = a.findIndex((l, k) => l !== b[k]);
          fail(`${name} (${step.label}): ${stack} differs from react at line ${i + 1}\n  react:  ${a[i]}\n  ${stack}: ${b[i]}`);
        }
      }
      console.log(`ok ${name}: ${step.label}`);
    }
  }

  // Right to left: with <html dir="rtl"> before the components start, every zag part says rtl,
  // the stacks still render the same, and the sliders move the way the eye reads (left = more).
  const rtl = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
  // Set as soon as there is an <html>, before the components' scripts run.
  await rtl.addInitScript(() => {
    const set = () => document.documentElement?.setAttribute("dir", "rtl");
    set();
    document.addEventListener("readystatechange", set);
  });
  await rtl.goto(`http://127.0.0.1:${PORT}/`, { waitUntil: "networkidle" });
  await rtl.waitForTimeout(500);
  const ltrLeft = await rtl.evaluate(() => [...new Set([...document.querySelectorAll('[dir="ltr"]')].map((e) => e.closest("[data-component]")?.getAttribute("data-component") ?? e.tagName))]);
  if (ltrLeft.length) fail(`rtl: parts still left to right in ${ltrLeft.join(", ")}`);
  else console.log("ok rtl: every part follows the page");
  const shapeOn = (pg, stack, name) => pg.evaluate(({ stack, name }) => {
    const root = document.getElementById(`${name}-${stack}`);
    const attrs = (el) => [...el.attributes].filter((a) => /^(dir|data-(part|state|orientation)|aria-(orientation|valuenow))$/.test(a.name)).map((a) => `${a.name}=${a.value}`).sort().join(" ");
    const walk = (el, d) => [`${"  ".repeat(d)}<${el.tagName.toLowerCase()} ${attrs(el)}>`, ...[...el.children].filter((c) => c.tagName !== "SCRIPT" && c.tagName !== "TEMPLATE" && !c.classList.contains("maplibregl-control-container")).map((c) => walk(c, d + 1))].join("\n");
    return root ? [...root.children].map((c) => walk(c, 0)).join("\n") : "";
  }, { stack, name });
  for (const name of components) {
    const ref = await shapeOn(rtl, "react", name);
    for (const stack of ["vue", "svelte", "vanilla"]) if ((await shapeOn(rtl, stack, name)) !== ref) fail(`rtl ${name}: ${stack} differs from react`);
  }
  console.log("ok rtl: the stacks render alike");
  for (const name of ["slider", "elastic-slider", "range-histogram"]) {
    for (const stack of ["react", "vue", "svelte", "vanilla"]) {
      const thumb = rtl.locator(`#${name}-${stack} [role="slider"]`).first();
      if (!(await thumb.count())) continue;
      const before = Number(await thumb.getAttribute("aria-valuenow"));
      await thumb.focus();
      await rtl.keyboard.press("ArrowLeft");
      await rtl.waitForTimeout(150);
      const after = Number(await thumb.getAttribute("aria-valuenow"));
      if (!(after > before)) fail(`rtl ${name} (${stack}): the left arrow should raise the value (${before} -> ${after})`);
    }
    console.log(`ok rtl ${name}: the left arrow raises the value`);
  }
  // WCAG 2.1 AA with axe, every component in all four stacks, light and dark. A disabled slider's
  // value is left out: WCAG 1.4.3 has no contrast requirement for an inactive control.
  const axeSource = readFileSync(new URL("../node_modules/axe-core/axe.min.js", import.meta.url), "utf8");
  for (const theme of ["light", "dark"]) {
    const a11y = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
    await a11y.goto(`http://127.0.0.1:${PORT}/`, { waitUntil: "networkidle" });
    await a11y.waitForTimeout(500);
    // Then wait out the color transitions, or axe reads colors halfway between the themes.
    if (theme === "dark") { await a11y.evaluate(() => document.documentElement.classList.add("dark")); await a11y.waitForTimeout(800); }
    await a11y.addScriptTag({ content: axeSource });
    const found = await a11y.evaluate(async () => {
      const r = await window.axe.run({ exclude: [['[data-scope="slider"][data-part="value-text"][data-disabled]']] }, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] } });
      return r.violations.map((v) => `${v.id}: ${[...new Set(v.nodes.map((n) => n.target.join(" ").match(/#([a-z-]+)-(react|vue|svelte|vanilla)/)?.[1] ?? n.target.join(" ")))].join(", ")}`);
    });
    for (const f of found) fail(`axe (${theme}) ${f}`);
    if (!found.length) console.log(`ok axe: WCAG AA, ${theme}`);
    await a11y.close();
  }
  // What only shows once opened: a dialog's and a sheet's own buttons (the close icon) need names too.
  const opened = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
  await opened.goto(`http://127.0.0.1:${PORT}/`, { waitUntil: "networkidle" });
  await opened.addScriptTag({ content: axeSource });
  const before = failed;
  for (const name of ["dialog", "sheet"]) {
    for (const stack of ["react", "vue", "svelte", "vanilla"]) {
      await opened.locator(`#${name}-${stack} [data-scope="${name === "sheet" ? "dialog" : name}"][data-part="trigger"]`).first().click();
      const content = opened.locator(`[data-scope="dialog"][data-part="content"][data-state="open"]`);
      await content.first().waitFor();
      const found = await opened.evaluate(async () => {
        const r = await window.axe.run({ include: [['[data-scope="dialog"][data-part="content"][data-state="open"]']] }, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] } });
        return r.violations.map((v) => v.id);
      });
      for (const f of found) fail(`axe ${name} (${stack}), open: ${f}`);
      await opened.keyboard.press("Escape");
      await content.first().waitFor({ state: "detached" }).catch(() => opened.waitForTimeout(400));
    }
  }
  if (failed === before) console.log("ok axe: dialog and sheet, open");
  await opened.close();
  await browser.close();
} finally {
  server.kill();
}
if (failed) { console.error(`\n${failed} failed`); process.exit(1); }
console.log("\nall passed");
