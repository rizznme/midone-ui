// Phone- and tablet-sized screens of the live demo, for the phones and tablets in the banners:
// the dashboard in each template's look. Written to marketing/banners/phones/ (tablets are
// named tablet-<theme>-<mode>.png).
//   node marketing/banners/phones.mjs
import { join } from "node:path";
import { chromium } from "playwright";

const DEMO = "https://demo.midone-ui.com/vue";
const OUT = join(process.cwd(), "marketing/banners/phones");
const LOOKS = [
  ["rubick", "light", "/"], ["enigma", "light", "/"], ["icewall", "light", "/"], ["tinker", "dark", "/"],
  ["rubick", "light", "/dashboards/sales"], ["rubick", "light", "/chat"],
];
const TABLETS = [["rubick", "light"], ["enigma", "light"], ["icewall", "light"], ["tinker", "dark"]];
const browser = await chromium.launch();
for (const [theme, mode, path] of LOOKS) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, reducedMotion: "reduce", isMobile: true, hasTouch: true });
  await context.addInitScript(({ theme, mode }) => {
    try {
      localStorage.setItem("midone-theme", theme);
      localStorage.setItem("midone-layout", "side");
      localStorage.setItem("midone-dark", mode === "dark" ? "1" : "0");
      localStorage.setItem("midone-compact", "0");
      localStorage.setItem("midone-color", "default");
    } catch {}
  }, { theme, mode });
  const page = await context.newPage();
  await page.goto(`${DEMO}${path}`, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: "button:has(> .lucide-swatch-book), .fixed.end-5.bottom-5 { display: none !important; }" });
  await page.waitForTimeout(1800);
  const name = `${theme}-${mode}${path === "/" ? "" : "-" + path.split("/").pop()}`;
  await page.screenshot({ path: join(OUT, `${name}.png`) });
  console.log(name);
  await context.close();
}
for (const [theme, mode] of TABLETS) {
  const context = await browser.newContext({ viewport: { width: 820, height: 1180 }, deviceScaleFactor: 2, reducedMotion: "reduce", isMobile: true, hasTouch: true });
  await context.addInitScript(({ theme, mode }) => {
    try {
      localStorage.setItem("midone-theme", theme);
      localStorage.setItem("midone-layout", "side");
      localStorage.setItem("midone-dark", mode === "dark" ? "1" : "0");
      localStorage.setItem("midone-compact", "0");
      localStorage.setItem("midone-color", "default");
    } catch {}
  }, { theme, mode });
  const page = await context.newPage();
  await page.goto(`${DEMO}/`, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: "button:has(> .lucide-swatch-book), .fixed.end-5.bottom-5 { display: none !important; }" });
  await page.waitForTimeout(1800);
  await page.screenshot({ path: join(OUT, `tablet-${theme}-${mode}.png`) });
  console.log(`tablet-${theme}-${mode}`);
  await context.close();
}
await browser.close();
