// Pictures of real components for the README's images: each one's live demo on the site
// (npm run site), as it shows in light mode. Written to marketing/readme/parts/<name>.png.
//   node marketing/readme/parts.mjs
import { join } from "node:path";
import { chromium } from "playwright";

const SITE = process.env.SITE_URL ?? "http://localhost:4330";
const OUT = join(process.cwd(), "marketing/readme/parts");
const NAMES = ["button", "tabs", "select", "date-picker", "chart", "table", "toast", "alert", "switch", "slider", "avatar", "badge", "progress", "dialog", "combobox", "map", "accordion", "pagination"];

const browser = await chromium.launch();
for (const name of NAMES) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 2 });
  await page.addInitScript(() => { try { localStorage.setItem("midone-theme", "light"); } catch {} });
  await page.goto(`${SITE}/docs/${name}/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  const demo = page.locator("main [data-live-demo]").first();
  await demo.screenshot({ path: join(OUT, `${name}.png`) });
  console.log(name);
  await page.close();
}
await browser.close();
