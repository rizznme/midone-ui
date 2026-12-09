// node tests/site.mjs (with `npm run site` running; SITE=<url> for another address): opens every
// docs page in every stack and checks the demo mounts and only that stack's code shows.
import { chromium } from "playwright";
import { components } from "../registry/manifest.js";
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const errors = []; p.on("console", (m) => m.type() === "error" && errors.push(m.text())); p.on("pageerror", (e) => errors.push(String(e)));
let bad = 0;
for (const name of Object.keys(components)) {
  await p.goto(`${process.env.SITE ?? "http://localhost:4330"}/docs/${name}/`, { waitUntil: "networkidle" });
  for (const stack of ["react", "vue", "svelte", "vanilla"]) {
    await p.click(`[data-set-stack="${stack}"]`);
    await p.waitForTimeout(stack === "react" ? 300 : 700);
    const r = await p.evaluate(() => ({
      kids: document.querySelector("[data-live-demo] > div")?.childElementCount ?? 0,
      code: [...document.querySelectorAll("[data-stack-only]")].filter((el) => el.offsetParent).map((el) => el.dataset.stackOnly),
    }));
    const ok = r.kids > 0 && r.code.length >= 2 && r.code.every((s) => s === stack);
    if (!ok || errors.length) { bad++; console.log("BAD", name, stack, JSON.stringify(r), errors.splice(0).join(" | ")); }
  }
}
console.log(bad ? `${bad} bad` : `all ${Object.keys(components).length} pages x 4 stacks ok`);
await b.close();
