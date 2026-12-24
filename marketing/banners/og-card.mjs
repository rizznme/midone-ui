// The site's share card (site/public/og/midone-ui-v2.jpg, 1200 x 630), drawn on the home page
// itself: everything on it is hidden but the ribbon, then the card's words go on top, in the
// site's own font, with the numbers read off the home page (components, ratings, sales), and a
// window on the right showing the Midone dashboard (demo.midone-ui.com/vue/).
//   node marketing/banners/og-card.mjs            (from midone-ui.com)
//   SITE=http://localhost:4330 node marketing/banners/og-card.mjs
import { join } from "node:path";
import { chromium } from "playwright";
import sharp from "sharp";

const SITE = process.env.SITE ?? "https://midone-ui.com";
const OUT = join(process.cwd(), "site/public/og/midone-ui-v2.jpg");
const browser = await chromium.launch({ channel: "chrome" });

// The dashboard, light, without the demo's "Bought Midone on ThemeForest?" card.
const demo = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
await demo.route("**/embed/claim.js", (r) => r.abort());
const dp = await demo.newPage();
await dp.goto("https://demo.midone-ui.com/vue/", { waitUntil: "networkidle" });
await dp.evaluate(() => { localStorage.setItem("midone-theme", "rubick"); localStorage.setItem("midone-color", "default"); localStorage.setItem("midone-dark", "0"); });
await dp.reload({ waitUntil: "networkidle" });
await dp.waitForTimeout(1200);
const shot = (await dp.screenshot()).toString("base64");
await demo.close();

const ctx = await browser.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2, colorScheme: "dark" });
const page = await ctx.newPage();
await page.goto(`${SITE}/`, { waitUntil: "networkidle" });
await page.waitForTimeout(1500);
await page.evaluate((shot) => {
  const h1 = document.querySelector("h1");
  const font = getComputedStyle(h1).fontFamily;
  const text = document.body.innerText;
  const components = /(\d+) free components/.exec(text)?.[1] ?? "";
  const rating = /(\d\.\d) from ([\d,]+) ratings/.exec(text);
  const sales = /([\d,]+) template sales since (\d{4})/.exec(text);
  const style = document.createElement("style");
  style.textContent = `body * { visibility: hidden !important; } canvas[data-ribbon], #og, #og * { visibility: visible !important; } .sticky canvas[data-ribbon] { visibility: hidden !important; }`;
  document.head.append(style);
  const star = '<svg viewBox="0 0 24 24" width="17" height="17" fill="#facc15"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/></svg>';
  const mark = '<svg viewBox="26.52 36.92 202.96 182.16" fill="#fff" style="height:26px;width:auto"><path fill-rule="evenodd" d="M26.52 151.42L94.17 83.76L161.83 151.42L94.17 219.08Z M94.17 104.58L161.83 36.92L229.48 104.58L161.83 172.24Z"/></svg>';
  const og = document.createElement("div");
  og.id = "og";
  og.style.cssText = `position:fixed;inset:0;z-index:2147483647;font-family:${font};color:#fff;-webkit-font-smoothing:antialiased`;
  og.innerHTML = `
    <div style="position:absolute;left:64px;top:56px;display:flex;align-items:center;gap:12px;font-size:21px;font-weight:600;letter-spacing:-.3px">${mark}Midone UI</div>
    <div style="position:absolute;left:64px;top:150px;width:520px">
      <div style="font-size:50px;line-height:1.04;font-weight:600;letter-spacing:-2px">The Midone look, as components for React, Vue, Svelte and HTML</div>
      <div style="margin-top:22px;font-size:20px;line-height:1.45;color:rgba(255,255,255,.66)">${components} free components, the blocks built from them, and the admin templates.</div>
      ${rating ? `<div style="margin-top:26px;display:flex;align-items:center;gap:3px;font-size:17px;color:rgba(255,255,255,.66)">${star.repeat(5)}<b style="margin-left:8px;color:#fff;font-weight:600">${rating[1]}</b>&nbsp;from ${rating[2]} ratings${sales ? ` · ${sales[1]} template sales` : ""}</div>` : ""}
    </div>
    <div style="position:absolute;left:640px;top:96px;width:720px;height:450px;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,.16);box-shadow:0 30px 80px -20px rgba(0,0,0,.7),0 0 0 6px rgba(255,255,255,.04)">
      <img src="data:image/png;base64,${shot}" style="width:100%;height:auto;display:block">
    </div>`;
  document.body.append(og);
}, shot);
await page.waitForTimeout(400);
const png = await page.screenshot();
await browser.close();
await sharp(png).resize(1200, 630).jpeg({ quality: 88, mozjpeg: true }).toFile(OUT);
console.log("og card", OUT);
