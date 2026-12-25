// Everything a ThemeForest upload of Rocketman's two items needs, one folder per item (as
// package.mjs does for Midone):
//   thumbnail.png        80 x 80, Rocketman's rocket on the covers' blue (the HTML item with its badge)
//   theme-preview.zip    01_preview.jpg only, the 590 x 300 (ThemeForest's rule; the user, 18-12)
//   main-files-*.zip     the buyer's download, from rocketman-docs/release (./package.sh there)
//   description.html     the item description, with the feature banners hosted on midone-ui.com
//   key-features.txt     three lines, ThemeForest's rules: 45 characters, one comma, no colon
//   tags.txt             at most 15
//
//   node marketing/themeforest/rocketman.mjs [out folder]   (default: ~/Desktop/Rocketman ThemeForest)
//
// Needs, first: marketing/banners/rocketman-cover.mjs (the 590 x 300 of rocketman-html and of
// rocketman, the item with all four) and the release zips.
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { chromium } from "playwright";
import { STACK_LOGOS } from "../../site/lib/stack-logos.ts";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "../..");
const PROJECTS = join(ROOT, "..");
const OUT = process.argv[2] ?? join(homedir(), "Desktop/Rocketman ThemeForest");
const VERSION = JSON.parse(readFileSync(join(PROJECTS, "rocketman-html/package.json"), "utf8")).version;

const PAGES = [
  "2 dashboard overviews",
  "Products and product detail pages",
  "Orders and order detail pages",
  "Customers list and add customer pages",
  "Inbox, email detail and compose pages",
  "Chat application",
  "Calendar application, month and list views",
  "File manager application",
  "Profile page",
  "Pricing page",
  "Invoice page, printable on its own",
  "FAQ page",
  "Timeline page",
  "3 Form wizard layouts",
  "Sign in and sign up pages",
  "Not found page",
];
const SHARED = [
  "Tailwind CSS 4+", "Vite 8", "__STACK__", "25 pages", "Midone UI components",
  "2 themes: Lucent and Waveform", "Light and dark mode", "18 colour schemes", "Full or icons-only side menu",
  "Responsive, from phone to wide screen", ...PAGES,
  "Working filters, sorting, paging and row actions on every list",
  "Quick search across every page (Ctrl K)", "Chart components (Chart.js)",
  "Date picker, combobox, select and tags fields", "Dialog, sheet, popover, menu and toast components",
  "A rich text editor with no license key", "Lucide icons",
  "AGENTS.md and MIDONE.md for AI coding tools (Claude Code, Cursor, Codex, Copilot)",
  "Documentation in HTML, from installing to deploying", "Free updates",
];
const CREDITS = [
  ["Midone UI", "https://midone-ui.com/"], ["Tailwind CSS", "https://tailwindcss.com/"], ["Vite", "https://vite.dev/"],
  ["Zag", "https://zagjs.com/"], ["Lucide Icons", "https://lucide.dev/"], ["Chart.js", "https://www.chartjs.org/"],
  ["Public Sans font", "https://fonts.google.com/specimen/Public+Sans"],
];

// The feature banners (marketing/banners/rocketman-features.mjs), served from
// midone-ui.com/marketing/<id>/ once the site is deployed.
const BANNERS = ["highlights", "bento", "zoom", "pages", "modes", "devices", "ai"];
const ALTS = {
  highlights: "highlights: 25 pages, 2 themes, light and dark, 18 colour schemes, ready for AI tools",
  bento: "in numbers: 25 pages, 18 colour schemes, 2 themes and the Midone UI components",
  zoom: "a close look at the dashboard's sales figures, filled with believable data",
  pages: "25 pages, ready to ship, in 2 themes, light and dark",
  modes: "every page in light and dark mode",
  devices: "every page laid out for desktop, tablet and phone",
  ai: "AGENTS.md and MIDONE.md for Claude Code, Cursor, Codex and Copilot",
};

const ITEMS = [
  {
    folder: "Rocketman HTML",
    id: "rocketman-html",
    name: "Rocketman HTML",
    zip: `rocketman-html-${VERSION}.zip`,
    preview: "rocketman-html",
    badge: "vanilla",
    heading: "Tailwind 4+ HTML Admin Dashboard Template",
    intro: `Rocketman HTML is a responsive admin dashboard template for an online shop's back office, built with plain HTML, JavaScript and Vite 8, styled with <a href="https://tailwindcss.com/">Tailwind CSS 4</a>. The pages are written once in Nunjucks and built to real HTML files, so they fit any backend or a static host, with no framework to learn.`,
    stack: ["Plain HTML and JavaScript, no framework", "Nunjucks templates, one source for both themes"],
    needs: ["Working on the template needs Node.js 22 or newer. The build is a static site that any host can serve."],
    files: ["HTML", "JavaScript", "CSS", "Nunjucks", "SVG and PNG images", "Documentation in HTML"],
    keyFeatures: ["25 plain HTML pages that fit any backend", "2 themes in light and dark, 18 colours", "AGENTS.md guides for Claude Code and Cursor"],
    tags: ["html", "html5", "nunjucks", "javascript", "admin", "admin dashboard", "admin template", "dashboard", "tailwind", "tailwind css 4", "vite", "dark mode", "responsive", "ecommerce", "back office"],
  },
  {
    folder: "Rocketman",
    id: "rocketman",
    name: "Rocketman",
    zip: `rocketman-${VERSION}.zip`,
    preview: "rocketman",
    badge: null,
    heading: "Tailwind 4+ Vue, React, HTML and Laravel Admin Dashboard Template",
    intro: `Rocketman is a responsive admin dashboard template for an online shop's back office, in four editions in one download: Vue 3, React 19, plain HTML and Laravel 13, each built with Vite 8 and styled with <a href="https://tailwindcss.com/">Tailwind CSS 4</a>. The four are the same 25 pages, page for page, so you pick the one your project runs on and keep the same design.`,
    stack: [
      "Vue 3.5 with script setup, Vue Router 5 and TypeScript",
      "React 19 with function components, React Router 8 and TypeScript",
      "Plain HTML and JavaScript, built from Nunjucks templates",
      "Laravel 13 with Blade views, routes and controllers, no database needed",
    ],
    needs: [
      "Working on the Vue, React and HTML editions needs Node.js 22 or newer. Their build is a static site that any host can serve.",
      "The Laravel edition needs PHP 8.3 or newer, Composer and Node.js 22 or newer. Its demo data is plain PHP classes, so it runs without a database.",
    ],
    files: ["Vue", "TSX", "TypeScript", "HTML", "JavaScript", "PHP", "Blade", "CSS", "SVG and PNG images", "Documentation in HTML"],
    keyFeatures: ["4 editions in one, from Vue to Laravel", "2 themes in light and dark, 18 colours", "AGENTS.md guides for Claude Code and Cursor"],
    tags: ["vue", "react", "laravel", "html", "typescript", "blade", "admin dashboard", "admin template", "dashboard", "tailwind", "tailwind css 4", "vite", "dark mode", "responsive", "ecommerce"],
  },
];

function description(it) {
  const li = (x) => `<li>${x}</li>`;
  const link = ([name, href]) => `<li>${name} – <a href="${href}" rel="nofollow">${href}</a></li>`;
  return `<h3><strong>${it.heading}</strong></h3>
<p>${it.intro}</p>

<p>Version 2 is the new Rocketman: the same design, rebuilt under it. 25 pages, from two dashboards to products, orders, customers, an inbox, a chat, a calendar and a file manager, in two themes, Lucent and Waveform, each in light and dark and 18 colour schemes. Every filter, list and form works, the numbers agree from page to page, and a step-by-step guide takes you from installing to deploying. Check out the live preview to try both themes, light and dark, and every colour.</p>

${BANNERS.map((b, i) => `<p><img src="https://midone-ui.com/marketing/${it.id}/${String(i + 1).padStart(2, "0")}-${b}.webp" alt="${it.name}, ${ALTS[b]}"></p>`).join("\n")}

<h3><strong>Features</strong></h3>
<ul>
${SHARED.flatMap((f) => (f === "__STACK__" ? it.stack : [f])).map(li).join("\n")}
</ul>

<h3><strong>Important Notes</strong></h3>
<ul>
<li>Version 2 is a full rewrite. Its pages, components and files differ from version 1, so it is not a drop-in update for a project built on version 1.</li>
${it.needs.map(li).join("\n")}
<li>Every image in the preview is included: the product drawings, and the avatars drawn with DiceBear (CC0).</li>
<li>The shop, its people and its numbers are demo data.</li>
</ul>

<h3><strong>File Formats Included</strong></h3>
<ul>
${it.files.map(li).join("\n")}
</ul>

<h3><strong>Credits</strong></h3>
<ul>
${CREDITS.map(link).join("\n")}
<li>Notionists avatars by Zoish, drawn with DiceBear – <a href="https://www.dicebear.com/styles/notionists" rel="nofollow">https://www.dicebear.com/styles/notionists</a></li>
</ul>
`;
}

// The thumbnail: Rocketman's rocket on the covers' blue tile, the HTML item with its badge.
const rocket = readFileSync(join(PROJECTS, "rocketman-html/public/images/logo.svg"), "utf8").replace(/<\?xml[^>]*>/, "");
const thumbHtml = (badge) => `<!doctype html><html><body style="margin:0;width:80px;height:80px;background:transparent">
  <div style="position:relative;width:80px;height:80px;border-radius:18px;background:linear-gradient(160deg,#2547a6,#1e3a8a 55%,#172f72)">
    <div style="position:absolute;left:${badge ? 14 : 18}px;top:${badge ? 12 : 18}px;width:44px;height:44px">${rocket.replace("<svg", '<svg width="44" height="44"')}</div>
    ${badge ? `<div style="position:absolute;right:5px;bottom:5px;width:28px;height:28px;border-radius:999px;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 2px #1e3a8a">
      <svg viewBox="0 0 24 24" width="17" height="17" fill="${STACK_LOGOS[badge].hex}"><path d="${STACK_LOGOS[badge].path}"/></svg></div>` : ""}
  </div></body></html>`;

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
for (const it of ITEMS) {
  const dir = join(OUT, it.folder);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });

  const page = await browser.newPage({ viewport: { width: 80, height: 80 }, deviceScaleFactor: 4 });
  await page.setContent(thumbHtml(it.badge));
  const big = await page.screenshot({ omitBackground: true });
  await sharp(big).resize(80, 80).png().toFile(join(dir, "thumbnail.png"));
  await page.close();

  const stage = join(dir, ".preview");
  mkdirSync(stage);
  copyFileSync(join(ROOT, `marketing/banners/out/${it.preview}-themeforest-590x300.jpg`), join(stage, "01_preview.jpg"));
  execFileSync("zip", ["-q", "-j", "-X", join(dir, "theme-preview.zip"), join(stage, "01_preview.jpg")]);
  rmSync(stage, { recursive: true });

  const release = join(PROJECTS, `rocketman-docs/release/${it.zip}`);
  if (existsSync(release)) copyFileSync(release, join(dir, `main-files-${it.zip}`));
  else console.warn(`no ${release}: run ./package.sh in rocketman-docs`);

  for (const k of it.keyFeatures) if (k.length > 45 || (k.match(/,/g) ?? []).length > 1 || k.includes(":")) throw new Error(`key feature breaks ThemeForest's rules: ${k}`);
  if (it.tags.length > 15) throw new Error(`${it.folder}: ${it.tags.length} tags, at most 15`);
  writeFileSync(join(dir, "description.html"), description(it));
  writeFileSync(join(dir, "key-features.txt"), it.keyFeatures.join("\n") + "\n");
  writeFileSync(join(dir, "tags.txt"), it.tags.join(", ") + "\n");
  console.log(it.folder);
}
await browser.close();
