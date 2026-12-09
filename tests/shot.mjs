// node tests/shot.mjs <out.png> [dark] [selector]: a screenshot of the running playground (:5320).
import { chromium } from "playwright";
const [out, mode, sel] = process.argv.slice(2);
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1500, height: 900 } });
await p.goto("http://localhost:5320/", { waitUntil: "networkidle" });
if (mode === "dark") await p.evaluate(() => document.documentElement.classList.add("dark"));
await p.waitForTimeout(400);
if (sel) await p.locator(sel).first().screenshot({ path: out }); else await p.screenshot({ path: out, fullPage: true });
await b.close();
