// Everything a ThemeForest upload of each Midone template needs, in one folder per item:
//   thumbnail.png        80 x 80, the Midone mark with the stack's logo
//   theme-preview.zip    01_preview.jpg (590 x 300), then the cover and the feature banners
//   main-files.zip       the buyer's download, from midone-docs/release (./package.sh there)
//   description.html     the item description, with the banners hosted on midone-ui.com
//   key-features.txt     three lines, ThemeForest's rules: 45 characters, one comma, no colon
//   tags.txt
//
//   node marketing/themeforest/package.mjs [out folder]     (default: ~/Desktop/Midone ThemeForest)
//   ONLY=svelte node marketing/themeforest/package.mjs      one item, the others left as they are
//
// Needs, first: marketing/banners/render.mjs and features.mjs (the pictures), the site deployed
// (the description's images load from midone-ui.com/marketing/<id>/), and the release zips.
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";
import { chromium } from "playwright";
import { STACK_LOGOS } from "../../site/lib/stack-logos.ts";
import { TEMPLATES } from "../../site/lib/store.ts";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "../..");
const PROJECTS = join(ROOT, "..");
const OUT = process.argv[2] ?? join(homedir(), "Desktop/Midone ThemeForest");
const VERSION = "2.0.0";
const BANNERS = ["highlights", "bento", "zoom", "pages", "modes", "devices", "ai"];
const ALTS = {
  highlights: "highlights: 45 pages, 4 themes, light and dark, a side or top menu, 6 colours, ready for AI tools",
  bento: "in numbers: 45 pages, 6 colours, 4 themes and the Midone UI components",
  zoom: "a close look at the dashboard's stat cards, filled with believable data",
  pages: "45 pages, ready to ship, in 4 themes, 2 menus, light and dark",
  modes: "every page in light and dark mode",
  devices: "every page laid out for desktop, tablet and phone, with a side or top menu",
  ai: "AGENTS.md and MIDONE.md for Claude Code, Cursor, Codex and Copilot",
};

/** What differs per item; the rest of the description is shared. */
const ITEM = {
  vue: {
    heading: "Tailwind 4+ Vue 3 Admin Dashboard Template",
    intro: `Midone Vue is a responsive admin dashboard template built with Vue 3.5, Vue Router 4, TypeScript and Vite 8, styled with <a href="https://tailwindcss.com/">Tailwind CSS 4</a>. Every page is a single-file component with script setup, and each one loads only when it is opened, so the app stays fast as it grows.`,
    stack: ["Vue 3.5 with script setup", "Vue Router 4, each page loaded on demand", "TypeScript 5.9"],
    needs: "Working on the template needs Node.js 22 or newer. The build is a static site that any host can serve.",
    files: ["Vue", "TypeScript", "CSS", "SVG and PNG images", "JSON", "Documentation in HTML"],
    credits: [],
    tags: ["vue", "vue 3", "vuejs", "typescript", "admin", "admin dashboard", "admin template", "dashboard", "tailwind", "tailwindcss", "tailwind css 4", "vite", "dark mode", "responsive", "crm"],
  },
  react: {
    heading: "Tailwind 4+ React 19 Admin Dashboard Template",
    intro: `Midone React is a responsive admin dashboard template built with React 19, React Router 7, TypeScript and Vite 8, styled with <a href="https://tailwindcss.com/">Tailwind CSS 4</a>. Pages are plain function components and hooks, each one loaded only when it is opened, and they work with TanStack Query and the like when you bring your own data.`,
    stack: ["React 19 with function components and hooks", "React Router 7, each page loaded on demand", "TypeScript 5.9"],
    needs: "Working on the template needs Node.js 22 or newer. The build is a static site that any host can serve.",
    files: ["TSX", "TypeScript", "CSS", "SVG and PNG images", "JSON", "Documentation in HTML"],
    credits: [],
    tags: ["react", "react 19", "reactjs", "typescript", "admin", "admin dashboard", "admin template", "dashboard", "tailwind", "tailwindcss", "tailwind css 4", "vite", "dark mode", "responsive", "crm"],
  },
  svelte: {
    heading: "Tailwind 4+ SvelteKit Admin Dashboard Template",
    intro: `Midone Svelte is a responsive admin dashboard template built with SvelteKit 3, Svelte 5, TypeScript and Vite 8, styled with <a href="https://tailwindcss.com/">Tailwind CSS 4</a>. Every page is a route folder written with Svelte 5's runes, each one loaded only when it is opened, and the app builds to static files that any host can serve. The HTML version comes with it too.`,
    stack: ["SvelteKit 3, each page loaded on demand", "Svelte 5 with runes ($state, $derived, $props)", "TypeScript 6", "The HTML version included"],
    needs: "Working on the template needs Node.js 22.17 or newer. The build is a static site that any host can serve.",
    files: ["Svelte", "TypeScript", "CSS", "HTML (the HTML version)", "SVG and PNG images", "JSON", "Documentation in HTML"],
    credits: [["Nunjucks (the HTML version)", "https://mozilla.github.io/nunjucks/"]],
    tags: ["svelte", "svelte 5", "sveltekit", "typescript", "admin", "admin dashboard", "admin template", "dashboard", "tailwind", "tailwindcss", "tailwind css 4", "vite", "dark mode", "responsive", "crm"],
  },
  html: {
    heading: "Tailwind 4+ HTML Admin Dashboard Template",
    intro: `Midone HTML is a responsive admin dashboard template built with <a href="https://tailwindcss.com/">Tailwind CSS 4</a>, plain HTML and plain JavaScript. There is no framework to learn: every page is a real HTML file that drops into Django, Rails, Go, PHP or any other backend's templates as it is.`,
    stack: ["Plain HTML and JavaScript", "Nunjucks templates, built to plain HTML"],
    needs: "Working on the template needs Node.js 22 or newer. The built pages are plain HTML, CSS and JavaScript, so your server needs no Node.js.",
    files: ["HTML", "Nunjucks (NJK)", "JS", "CSS", "SVG and PNG images", "Documentation in HTML"],
    credits: [["Nunjucks", "https://mozilla.github.io/nunjucks/"]],
    tags: ["html", "html5", "admin", "admin dashboard", "admin template", "dashboard", "tailwind", "tailwindcss", "tailwind css 4", "vite", "dark mode", "responsive", "crm", "pos", "backend"],
  },
  laravel: {
    heading: "Tailwind 4+ Laravel 13 Admin Dashboard Template",
    intro: `Midone Laravel is a responsive admin dashboard template built with Laravel 13 and Blade components, styled with <a href="https://tailwindcss.com/">Tailwind CSS 4</a> and built with Vite 8. Every page is a Blade view with its route, the components are Blade components you call like &lt;x-ui.button&gt;, and the demo data is plain PHP, so it runs with no database. The HTML version comes with it too.`,
    stack: ["Laravel 13 with Blade views and Blade components", "PHP 8.3 or newer", "Demo data as plain PHP classes, no database needed", "The HTML version included"],
    needs: "Working on the template needs PHP 8.3 or newer, Composer and Node.js 22 or newer. The server needs only PHP and Composer: the styles and scripts are built before they go up.",
    files: ["PHP", "Blade", "JS", "CSS", "HTML (the HTML version)", "SVG and PNG images", "JSON", "Documentation in HTML"],
    credits: [["Laravel", "https://laravel.com/"], ["TailwindMerge for PHP", "https://github.com/gehrisandro/tailwind-merge-php"], ["Nunjucks (the HTML version)", "https://mozilla.github.io/nunjucks/"]],
    tags: ["laravel", "laravel 13", "blade", "php", "admin", "admin dashboard", "admin template", "dashboard", "tailwind", "tailwindcss", "tailwind css 4", "vite", "dark mode", "responsive", "crm"],
  },
};

const FEATURES = [
  "Tailwind CSS 4+", "Vite 8", "__STACK__", "45 pages", "30+ Midone UI components",
  "4 themes: Rubick, Icewall, Tinker and Enigma", "Side menu and top menu layouts", "Light and dark mode", "6 colour schemes",
  "Responsive, from phone to wide screen", "4 dashboards: analytics, sales, finance, projects",
  "Products, add product and categories pages", "Orders and order detail pages", "Sellers, seller profile and reviews pages",
  "Point of sale application", "Inbox application", "Chat application", "Calendar application", "File manager application",
  "CRUD records: list and form", "3 Users layouts", "3 Profile pages: overview, projects, activity",
  "Account settings and change password pages", "3 Form wizard layouts", "Blog grid, list and article pages, and a post editor",
  "2 Pricing layouts", "2 Invoice layouts", "3 FAQ layouts", "Sign in and sign up pages", "Not found and coming soon pages",
  "Quick search across every page (Ctrl K)", "Chart components (Chart.js)", "Map components (MapLibre)",
  "Date picker, combobox, select and slider components", "Dialog, sheet, popover, menu and toast components",
  "Table, tabs, accordion, carousel and pagination components", "Lucide icons",
  "AGENTS.md and MIDONE.md for AI coding tools (Claude Code, Cursor, Codex, Copilot)",
  "Documentation in HTML, from installing to deploying", "Free updates",
];
const CREDITS = [
  ["Midone UI", "https://midone-ui.com/"], ["Tailwind CSS", "https://tailwindcss.com/"], ["Vite", "https://vite.dev/"],
  ["Zag", "https://zagjs.com/"], ["Lucide Icons", "https://lucide.dev/"], ["Chart.js", "https://www.chartjs.org/"],
  ["MapLibre GL JS", "https://maplibre.org/"],
];

function description(t) {
  const it = ITEM[t.id];
  const li = (x) => `<li>${x}</li>`;
  const link = ([name, href]) => `<li>${name} – <a href="${href}" rel="nofollow">${href}</a></li>`;
  return `<h3><strong>${it.heading}</strong></h3>
<p>${it.intro}</p>

<p>Version 2 is the new Midone, rebuilt from scratch: 45 pages, from analytics and sales dashboards to orders, a point of sale, an inbox, a chat and a calendar, in four themes with a side or a top menu, each in light and dark. The interface is built from the Midone UI components, and a step-by-step guide takes you from installing to deploying. Check out the live preview to try every theme, layout and colour.</p>

${BANNERS.map((b, i) => `<p><img src="https://midone-ui.com/marketing/${t.id}/${String(i + 1).padStart(2, "0")}-${b}.webp" alt="${t.name}, ${ALTS[b]}"></p>`).join("\n")}

<h3><strong>Features</strong></h3>
<ul>
${FEATURES.flatMap((f) => (f === "__STACK__" ? it.stack : [f])).map(li).join("\n")}
</ul>

<h3><strong>Important Notes</strong></h3>
<ul>
<li>Version 2 is a full rewrite. Its pages, components and files differ from version 1, so it is not a drop-in update for a project built on version 1.</li>
<li>${it.needs}</li>
<li>Every image in the preview is included: the illustrations, and the avatars drawn with DiceBear (CC0).</li>
<li>Maps load their tiles from OpenFreeMap, so they need an internet connection.</li>
<li>The café, its people and its numbers are demo data.</li>
</ul>

<h3><strong>File Formats Included</strong></h3>
<ul>
${it.files.map(li).join("\n")}
</ul>

<h3><strong>Credits</strong></h3>
<ul>
${[...CREDITS, ...it.credits].map(link).join("\n")}
<li>OpenFreeMap – <a href="https://openfreemap.org/" rel="nofollow">https://openfreemap.org/</a>, map data © OpenStreetMap contributors</li>
<li>Notionists avatars by Zoish, drawn with DiceBear – <a href="https://www.dicebear.com/styles/notionists" rel="nofollow">https://www.dicebear.com/styles/notionists</a></li>
</ul>
`;
}

// The thumbnail: the Midone mark on its blue tile, the stack's logo in a white badge.
const mark = readFileSync(join(PROJECTS, "midone-vue/brand/midone-symbol-white.svg"), "utf8").replace(/<\?xml[^>]*>/, "");
const thumbHtml = (logo) => `<!doctype html><html><body style="margin:0;width:80px;height:80px;background:transparent">
  <div style="position:relative;width:80px;height:80px;border-radius:18px;background:linear-gradient(160deg,#2547a6,#1e3a8a 55%,#172f72)">
    <div style="position:absolute;left:12px;top:10px;width:48px;height:48px">${mark.replace("<svg", '<svg width="48" height="48"')}</div>
    <div style="position:absolute;right:5px;bottom:5px;width:28px;height:28px;border-radius:999px;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 2px #1e3a8a">
      <svg viewBox="0 0 24 24" width="17" height="17" fill="${STACK_LOGOS[logo].hex}"><path d="${STACK_LOGOS[logo].path}"/></svg></div>
  </div></body></html>`;

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
for (const t of TEMPLATES.filter((x) => !process.env.ONLY || x.id === process.env.ONLY)) {
  const dir = join(OUT, t.name);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });

  // Thumbnail.
  const page = await browser.newPage({ viewport: { width: 80, height: 80 }, deviceScaleFactor: 4 });
  await page.setContent(thumbHtml(t.id === "html" ? "vanilla" : t.id));
  const big = await page.screenshot({ omitBackground: true });
  await sharp(big).resize(80, 80).png().toFile(join(dir, "thumbnail.png"));
  await page.close();

  // Theme preview: 01 the 590 x 300, then the cover, then the banners, as JPG.
  const stage = join(dir, ".preview");
  mkdirSync(stage);
  copyFileSync(join(ROOT, `marketing/banners/out/${t.id}-themeforest-590x300.jpg`), join(stage, `01_midone-${t.id}.jpg`));
  await sharp(join(ROOT, `marketing/banners/out/${t.id}-cover.png`)).resize(1600, 1000).jpeg({ quality: 88, mozjpeg: true }).toFile(join(stage, `02_cover.jpg`));
  for (const [i, b] of BANNERS.entries()) {
    await sharp(join(ROOT, `marketing/banners/out/features/${t.id}-${b}.png`)).resize(1600, 1000).jpeg({ quality: 88, mozjpeg: true }).toFile(join(stage, `${String(i + 3).padStart(2, "0")}_${b}.jpg`));
  }
  execFileSync("zip", ["-q", "-j", "-X", join(dir, "theme-preview.zip"), ...BANNERS.map((b, i) => join(stage, `${String(i + 3).padStart(2, "0")}_${b}.jpg`)), join(stage, `01_midone-${t.id}.jpg`), join(stage, "02_cover.jpg")]);
  rmSync(stage, { recursive: true });

  // Main files: the release zip.
  const release = join(PROJECTS, `midone-docs/release/midone-${t.id}-${VERSION}.zip`);
  if (existsSync(release)) copyFileSync(release, join(dir, `main-files-midone-${t.id}-${VERSION}.zip`));
  else console.warn(`no ${release}: run ./package.sh in midone-docs`);

  // The words.
  const it = ITEM[t.id];
  writeFileSync(join(dir, "description.html"), description(t));
  writeFileSync(join(dir, "key-features.txt"), t.keyFeatures.join("\n") + "\n");
  writeFileSync(join(dir, "tags.txt"), it.tags.join(", ") + "\n");
  console.log(t.name);
}
await browser.close();
