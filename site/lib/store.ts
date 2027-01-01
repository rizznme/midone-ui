// Midone Templates, the one thing sold: what it costs, where to pay, what comes with it, and
// what people ask before paying. The store page and its parts read from here, so they always
// say the same.

/** Where buyers find their purchases and connect GitHub (the thanks page passes their session on). */
export const PORTAL_URL = "https://polar.sh/midone-ui/portal";

/**
 * The plans, set by the owner on 27-12-2026 (they replace the yearly, lifetime and team plans of
 * 23-12, whose yearly ones are gone). Both are one payment, for good, and cover every template, the
 * ones that come later too; Pro is for one developer, Team for up to TEAM_SEATS people at one company.
 * Each is a Polar product of its own, "Midone Templates, Pro" and "Midone Templates, Team", in the org
 * midone-ui since 01-01-2027 (Polar approved left4code-studio for Cosmic UI only and asked for one
 * per brand; the plans there are archived, and their buyers keep their keys and repository access).
 * ops/scripts/polar-setup.py made them. A visitor in a REGIONS country gets the regional price and
 * checkout of a plan that has one, with the list price struck through: the pages render both, and
 * lib/client.ts swaps [data-list-price] for [data-regional], an href for its data-regional-href, and
 * writes the country into [data-region-name].
 * Regional products (30-12-2026, set by the owner: about half price, Pro $75 and Team $225):
 * "Midone Templates, Pro, regional price" and "Midone Templates, Team, regional price". Polar cannot
 * check the buyer's country, so one regional product per plan serves every REGIONS country.
 */
export type Plan = { name: string; list: string; regional?: string; unit: string; short: string; checkout: string; regionalCheckout?: string };
export const PLANS = {
  pro: { name: "Pro", list: "$149", regional: "$75", unit: "once", short: " once", checkout: "https://buy.polar.sh/polar_cl_GV8z7R9Cacvte4MKDojCU5HJjD6GiikR8N3wh2ksEzl", regionalCheckout: "https://buy.polar.sh/polar_cl_uG3txfMbxgiSg9EZXbBgke2cvDsOIHsreuZL23N24BD" },
  team: { name: "Team", list: "$449", regional: "$225", unit: "once", short: " once", checkout: "https://buy.polar.sh/polar_cl_rFiLDj1zJ6dSV6ug2dOKXOCVkRyMl3mhOa3Pd4M5XWl", regionalCheckout: "https://buy.polar.sh/polar_cl_pYYJ8MjaRSA5stCAkIQLQoDEEtB902U6bxyrP4S8PfO" },
} satisfies Record<string, Plan>;
/** How many people a Team license covers: its Team key's seats (the Polar benefit's activation limit). */
export const TEAM_SEATS = 15;
/**
 * Where the regional prices apply: countries whose buying power is near Indonesia's, told apart by
 * the browser's time zone (no request needed). Each lists its IANA zones, old aliases included,
 * since browsers report either. Chosen by the owner on 30-12-2026 after checkouts from Brazil,
 * India, Vietnam and Nepal were opened and none paid.
 */
export const REGIONS: { country: string; zones: string[] }[] = [
  { country: "Indonesia", zones: ["Asia/Jakarta", "Asia/Pontianak", "Asia/Makassar", "Asia/Jayapura"] },
  { country: "India", zones: ["Asia/Kolkata", "Asia/Calcutta"] },
  { country: "Vietnam", zones: ["Asia/Ho_Chi_Minh", "Asia/Saigon"] },
  { country: "the Philippines", zones: ["Asia/Manila"] },
  { country: "Pakistan", zones: ["Asia/Karachi"] },
  { country: "Bangladesh", zones: ["Asia/Dhaka", "Asia/Dacca"] },
  { country: "Sri Lanka", zones: ["Asia/Colombo"] },
  { country: "Nepal", zones: ["Asia/Kathmandu", "Asia/Katmandu"] },
  {
    country: "Brazil",
    zones: [
      "America/Sao_Paulo", "America/Rio_Branco", "America/Manaus", "America/Cuiaba", "America/Campo_Grande", "America/Belem",
      "America/Fortaleza", "America/Recife", "America/Bahia", "America/Maceio", "America/Araguaina", "America/Santarem",
      "America/Porto_Velho", "America/Boa_Vista", "America/Eirunepe", "America/Noronha",
      "Brazil/East", "Brazil/West", "Brazil/Acre", "Brazil/DeNoronha",
    ],
  },
  { country: "Colombia", zones: ["America/Bogota"] },
  { country: "Peru", zones: ["America/Lima"] },
  {
    country: "Argentina",
    zones: [
      "America/Argentina/Buenos_Aires", "America/Argentina/Cordoba", "America/Argentina/Salta", "America/Argentina/Jujuy",
      "America/Argentina/Tucuman", "America/Argentina/Catamarca", "America/Argentina/La_Rioja", "America/Argentina/San_Juan",
      "America/Argentina/Mendoza", "America/Argentina/San_Luis", "America/Argentina/Rio_Gallegos", "America/Argentina/Ushuaia",
      "America/Buenos_Aires", "America/Cordoba", "America/Catamarca", "America/Jujuy", "America/Mendoza",
    ],
  },
  { country: "Egypt", zones: ["Africa/Cairo", "Egypt"] },
  { country: "Nigeria", zones: ["Africa/Lagos"] },
  { country: "Kenya", zones: ["Africa/Nairobi"] },
  { country: "Morocco", zones: ["Africa/Casablanca"] },
  { country: "Ukraine", zones: ["Europe/Kyiv", "Europe/Kiev", "Europe/Uzhgorod", "Europe/Zaporozhye"] },
];
/** The REGIONS country a time zone belongs to, or undefined (then the list prices stand). */
export const regionOf = (zone: string) => REGIONS.find((r) => r.zones.includes(zone))?.country;

/** Said beside the prices: Polar adds tax on top (exclusive), so a buyer in the EU pays about a fifth more. */
export const TAX_NOTE = "plus local tax where it applies";
export const SUPPORT_EMAIL = "leftforcode@gmail.com";
export const DEMO_URL = "https://demo.midone-ui.com";
export const DOCS_URL = "https://midone-ui.com/templates";

/** INCLUDED, short enough for one line each in a template page's price card. */
export const INCLUDED_SHORT = [
  "All seven versions, 45 pages each",
  "Unlimited projects, client work too",
  "Updates in a private GitHub repo",
  "Guides for you and your AI",
];

export const INCLUDED = [
  "The Midone admin dashboard (45 pages) and Kez's twelve SaaS apps (172 pages)",
  "Vue, React, Svelte, HTML and Laravel versions of each",
  "Every template that comes later, for good",
  "Unlimited projects, client and commercial work",
  "Updates in a private GitHub repository",
  "Guides for you and for your AI coding tools",
  "Help by email from the people who made it",
];

/** The maker's record, as it stands on ThemeForest (December 2026). */
export const MAKER = [
  ["9,274", "template sales on ThemeForest"],
  ["193", "ratings, a five-star author"],
  ["Elite", "Author, selling since 2018"],
] as const;

export const THEMES = [
  { id: "rubick", name: "Rubick", text: "The page is one white sheet on a deep blue frame, and the menu entry you are on joins it like a tab." },
  { id: "icewall", name: "Icewall", text: "Your account sits on top of the menu, and the sheet curves in to meet the entry you are on." },
  { id: "tinker", name: "Tinker", text: "The header floats as its own bar above the page, for a lighter, more open frame." },
  { id: "enigma", name: "Enigma", text: "A light frame with a blue bar across the top, for apps that should feel calm and bright." },
] as const;

/** The pages the gallery shows: the screenshot's name, its title and its address in the demo. */
export const PAGES = [
  ["sales", "Sales dashboard", "/dashboards/sales"],
  ["pos", "Point of sale", "/pos"],
  ["orders", "Orders", "/orders"],
  ["inbox", "Inbox", "/inbox"],
  ["calendar", "Calendar", "/calendar"],
  ["chat", "Chat", "/chat"],
  ["products", "Products", "/products/grid"],
  ["finance", "Finance", "/dashboards/finance"],
  ["files", "File manager", "/files"],
  ["order-detail", "Order detail", "/orders/detail"],
  ["users", "Team", "/users/cards"],
  ["invoice", "Invoice", "/invoice/detailed"],
] as const;

/** The families the store sells: the Midone admin template, Kez's SaaS apps, the Rocketman and Tailwise admin templates, the Octarine web desktop and the Bryo AI-ready admin (FAMILIES). */
export type Family = "midone" | "kez" | "rocketman" | "tailwise" | "octarine" | "bryo";
type Template = {
  id: string;
  family: Family;
  /** Its stack, as STACKS names it: one template per family shares each (Rocketman and Tailwise have no Svelte). */
  stack: "vue" | "react" | "next" | "svelte" | "html" | "laravel";
  name: string;
  title: string;
  /** The words people search for it by, used in its page's headings. */
  keyword: string;
  /** The look its gallery shows (a theme in site/assets/shots). */
  theme: string;
  tagline: string;
  /** When it first went on sale on ThemeForest (the item's first capture in the Internet Archive). */
  created: string;
  /** Three selling points for ThemeForest's "key features" field (its rules: 45 characters at most, one comma at most, no colon), also the page's first section. */
  keyFeatures: [string, string, string];
  about: string[];
  /** What it is built with, a line each. */
  builtWith: string[];
  /** The kinds of files in the download, a line each. */
  files: string[];
  /** Credits besides the ones every template has (CREDITS). */
  credits: [string, string, string][];
  /** Getting it running: what to install first, then the commands, then where it opens. */
  setup: { needs: string; commands: string; opens: string };
  /** The folders you work in, as the template's README shows them (shortened). */
  structure: string;
  deploy: string;
  /** The details table, as on a marketplace's item page: [label, value]. */
  specs: [string, string][];
  tags: string[];
};

/** The templates the store lists, one card and one page each; the cover is site/assets/covers/<id>.webp. */
export const TEMPLATES: Template[] = [
  {
    id: "vue", family: "midone", stack: "vue", name: "Midone Vue", title: "Midone Vue: Admin Dashboard Template", keyword: "Vue admin dashboard template", theme: "rubick",
    tagline: "The Midone admin dashboard in Vue 3 and TypeScript: 45 finished pages, four themes, light and dark.",
    created: "Aug 2020",
    keyFeatures: ["45 Vue 3 pages in TypeScript and Tailwind 4", "4 themes in light and dark, side or top menu", "AGENTS.md guides for Claude Code and Cursor"],
    about: [
      "Midone Vue is a Vue admin dashboard template built with Vue 3.5, Vue Router 4, TypeScript and Vite 8, styled with Tailwind CSS 4. It gives you the whole back office of a business, ready to make your own: 45 pages, from analytics and sales dashboards to orders, a point of sale, an inbox, a chat and a calendar.",
      "Every page is a single-file component with script setup, and each one loads only when it is opened, so the app stays fast as it grows. The pages are built from Midone UI's components, which sit in your project as plain files you own: change any of them and every page follows.",
      "Pick one of four themes, a side or a top menu, light or dark mode and one of six colours, and every page, chart and map follows. Swap the demo data for your API and the dashboard is yours.",
    ],
    files: ["Vue single-file components (.vue)", "TypeScript (.ts)", "CSS (Tailwind CSS 4)", "SVG and PNG images", "JSON configuration", "Markdown guides: README.md, AGENTS.md and MIDONE.md", "HTML documentation (documentation/index.html)"],
    credits: [],
    builtWith: ["Vue 3.5 with script setup", "Vue Router 4, each page loaded on demand", "TypeScript 5.9", "Vite 8", "Tailwind CSS 4", "Chart.js 4", "Midone UI components"],
    setup: { needs: "Node.js 22 or newer", commands: "npm install\nnpm run dev", opens: "http://localhost:5173" },
    structure: "src/\n  pages/          one file per page (Orders.vue, Pos.vue, ...)\n  layouts/        the side menu, top menu and header\n  components/ui/  the Midone UI components\n  composables/    shared data and helpers\n  menu.ts         the menu: groups, entries, icons\n  router.ts       which page each link opens\n  midone.css      the colours, corners and shadows",
    deploy: "`npm run build` makes a static site in `dist/` that any host serves: Netlify, Vercel, Cloudflare Pages, GitHub Pages, nginx, Apache or shared hosting. The build checks the TypeScript first, so a mistake stops it before it reaches your visitors.",
    specs: [["Framework", "Vue 3.5"], ["Router", "Vue Router 4"], ["Language", "TypeScript 5.9"], ["Build", "Vite 8"], ["Styling", "Tailwind CSS 4"], ["Charts", "Chart.js 4"], ["Files", "Vue, TS, CSS"]],
    tags: ["vue", "vue 3", "typescript", "admin dashboard", "tailwind css", "vite"],
  },
  {
    id: "react", family: "midone", stack: "react", name: "Midone React", title: "Midone React: Admin Dashboard Template", keyword: "React admin dashboard template", theme: "enigma",
    tagline: "The Midone admin dashboard in React 19 and TypeScript: 45 finished pages, four themes, light and dark.",
    created: "Apr 2022",
    keyFeatures: ["45 React 19 pages in TypeScript and Tailwind", "4 themes in light and dark, side or top menu", "AGENTS.md guides for Claude Code and Cursor"],
    about: [
      "Midone React is a React admin dashboard template built with React 19, React Router 7, TypeScript and Vite 8, styled with Tailwind CSS 4. It gives you the whole back office of a business, ready to make your own: 45 pages, from analytics and sales dashboards to orders, a point of sale, an inbox, a chat and a calendar.",
      "Pages are plain function components and hooks, and each one loads only when it is opened. They are built from Midone UI's components, which sit in your project as plain files you own, and they work with TanStack Query and the like when you bring your own data.",
      "Pick one of four themes, a side or a top menu, light or dark mode and one of six colours, and every page, chart and map follows. Swap the demo data for your API and the dashboard is yours.",
    ],
    files: ["React components (.tsx)", "TypeScript (.ts)", "CSS (Tailwind CSS 4)", "SVG and PNG images", "JSON configuration", "Markdown guides: README.md, AGENTS.md and MIDONE.md", "HTML documentation (documentation/index.html)"],
    credits: [],
    builtWith: ["React 19, function components and hooks", "React Router 7, each page loaded on demand", "TypeScript 5.9", "Vite 8", "Tailwind CSS 4", "Chart.js 4", "Midone UI components"],
    setup: { needs: "Node.js 22 or newer", commands: "npm install\nnpm run dev", opens: "http://localhost:5173" },
    structure: "src/\n  pages/          one file per page (Orders.tsx, Pos.tsx, ...)\n  layouts/        the side menu, top menu and header\n  components/ui/  the Midone UI components\n  lib/            shared data and helpers\n  menu.ts         the menu: groups, entries, icons\n  router.tsx      which page each link opens\n  midone.css      the colours, corners and shadows",
    deploy: "`npm run build` makes a static site in `dist/` that any host serves: Netlify, Vercel, Cloudflare Pages, GitHub Pages, nginx, Apache or shared hosting. The build checks the TypeScript first, so a mistake stops it before it reaches your visitors.",
    specs: [["Framework", "React 19"], ["Router", "React Router 7"], ["Language", "TypeScript 5.9"], ["Build", "Vite 8"], ["Styling", "Tailwind CSS 4"], ["Charts", "Chart.js 4"], ["Files", "TSX, TS, CSS"]],
    tags: ["react", "react 19", "typescript", "admin dashboard", "tailwind css", "vite"],
  },
  {
    id: "svelte", family: "midone", stack: "svelte", name: "Midone Svelte", title: "Midone Svelte: Admin Dashboard Template", keyword: "Svelte admin dashboard template", theme: "enigma",
    tagline: "The Midone admin dashboard in SvelteKit 3 and Svelte 5: 45 finished pages, four themes, light and dark.",
    created: "Jul 2023",
    keyFeatures: ["45 SvelteKit 3 pages in Svelte 5 and Tailwind", "4 themes in light and dark, side or top menu", "AGENTS.md guides for Claude Code and Cursor"],
    about: [
      "Midone Svelte is a Svelte admin dashboard template built with SvelteKit 3, Svelte 5, TypeScript and Vite 8, styled with Tailwind CSS 4. It gives you the whole back office of a business, ready to make your own: 45 pages, from analytics and sales dashboards to orders, a point of sale, an inbox, a chat and a calendar.",
      "Every page is a route folder with its own +page.svelte, written with Svelte 5's runes, and each one loads only when it is opened. It builds to static files, so any host can serve it. The pages are built from Midone UI's components, which sit in your project as plain files you own: change any of them and every page follows.",
      "Pick one of four themes, a side or a top menu, light or dark mode and one of six colours, and every page, chart and map follows. Swap the demo data for your API and the dashboard is yours.",
    ],
    files: ["Svelte components (.svelte)", "TypeScript (.ts)", "CSS (Tailwind CSS 4)", "SVG and PNG images", "JSON configuration", "Markdown guides: README.md, AGENTS.md and MIDONE.md", "HTML documentation (documentation/index.html)"],
    credits: [],
    builtWith: ["SvelteKit 3, each page loaded on demand", "Svelte 5 with runes", "TypeScript 6", "Vite 8", "Tailwind CSS 4", "Chart.js 4", "Midone UI components"],
    setup: { needs: "Node.js 22.17 or newer", commands: "npm install\nnpm run dev", opens: "http://localhost:5173" },
    structure: "src/\n  routes/             one folder per page (orders/+page.svelte, ...)\n  lib/layouts/        the side menu, top menu and header\n  lib/components/ui/  the Midone UI components\n  lib/                shared data and helpers\n  lib/menu.ts         the menu: groups, entries, icons\n  midone.css          the colours, corners and shadows",
    deploy: "`npm run build` makes a static site in `build/` that any host serves: Netlify, Vercel, Cloudflare Pages, GitHub Pages, nginx, Apache or shared hosting. The build checks the TypeScript and Svelte files first, so a mistake stops it before it reaches your visitors.",
    specs: [["Framework", "SvelteKit 3"], ["UI", "Svelte 5"], ["Language", "TypeScript 6"], ["Build", "Vite 8"], ["Styling", "Tailwind CSS 4"], ["Charts", "Chart.js 4"], ["Files", "Svelte, TS, CSS"]],
    tags: ["svelte", "sveltekit", "svelte 5", "typescript", "admin dashboard", "tailwind css"],
  },
  {
    id: "html", family: "midone", stack: "html", name: "Midone HTML", title: "Midone HTML: Admin Dashboard Template", keyword: "HTML admin dashboard template", theme: "icewall",
    tagline: "The Midone admin dashboard as plain HTML and JavaScript, ready for any backend.",
    created: "Apr 2020",
    keyFeatures: ["45 plain HTML pages that fit any backend", "4 themes in light and dark, side or top menu", "AGENTS.md guides for Claude Code and Cursor"],
    about: [
      "Midone HTML is an HTML admin dashboard template: 45 pages of plain HTML and JavaScript, styled with Tailwind CSS 4. There is no framework to learn, so the pages drop into Django, Rails, Go, PHP or any other backend's templates as they are.",
      "While you work, the pages are Nunjucks templates that share one layout, one menu and one set of components; Vite 8 runs them and builds every page as a real HTML file. The interactive parts, such as menus and dialogs, are Midone UI's plain JavaScript components.",
      "Pick one of four themes, a side or a top menu, light or dark mode and one of six colours, and every page, chart and map follows.",
    ],
    files: ["HTML pages (.html)", "Nunjucks layouts and partials (.njk)", "JavaScript (.js)", "CSS (Tailwind CSS 4)", "SVG and PNG images", "Markdown guides: README.md, AGENTS.md and MIDONE.md", "HTML documentation (documentation/index.html)"],
    credits: [["Nunjucks", "https://mozilla.github.io/nunjucks/", "BSD-2-Clause"]],
    builtWith: ["Plain HTML pages and JavaScript", "Nunjucks templates for the shared layout", "Vite 8", "Tailwind CSS 4", "Chart.js 4", "Midone UI's plain JavaScript components"],
    setup: { needs: "Node.js 22 or newer", commands: "npm install\nnpm run dev", opens: "http://localhost:5173" },
    structure: "src/\n  index.html       the Analytics page\n  orders/index.html  every page in a folder named like its address\n  _layouts/        the frame: side, top and sign-in layouts\n  _partials/       the menus and the components as macros\n  js/pages/        each page's own script\n  menu.js          the menu: groups, entries, icons\n  midone.css       the colours, corners and shadows",
    deploy: "`npm run build` writes every page as a plain HTML file in `dist/`, with its styles and scripts. Upload it to any host that serves files, or copy the pages into your backend's templates. Every page is a real file, so no server rules are needed.",
    specs: [["Framework", "None"], ["Templates", "Nunjucks"], ["Build", "Vite 8"], ["Styling", "Tailwind CSS 4"], ["Charts", "Chart.js 4"], ["Files", "HTML, JS, CSS"]],
    tags: ["html", "javascript", "admin dashboard", "tailwind css", "vite", "any backend"],
  },
  {
    id: "laravel", family: "midone", stack: "laravel", name: "Midone Laravel", title: "Midone Laravel: Admin Dashboard Template", keyword: "Laravel admin dashboard template", theme: "tinker",
    tagline: "The Midone admin dashboard in Laravel 13 and Blade, with no database needed to start.",
    created: "Apr 2020",
    keyFeatures: ["45 Laravel 13 Blade pages, no database needed", "4 themes in light and dark, side or top menu", "AGENTS.md guides for Claude Code and Cursor"],
    about: [
      "Midone Laravel is a Laravel admin dashboard template built with Laravel 13 and Blade components, styled with Tailwind CSS 4 and built with Vite 8. It gives you the whole back office of a business, ready to make your own: 45 pages, from analytics and sales dashboards to orders, a point of sale, an inbox, a chat and a calendar.",
      "Every page is a Blade view with its route, and the Midone UI components are Blade components you call like `<x-ui.button>`. The demo data is plain PHP classes, so it runs with no database: swap them for your Eloquent models when you are ready.",
      "Pick one of four themes, a side or a top menu, light or dark mode and one of six colours, and every page, chart and map follows.",
    ],
    files: ["PHP (.php)", "Blade views (.blade.php)", "JavaScript (.js)", "CSS (Tailwind CSS 4)", "SVG and PNG images", "JSON configuration (composer.json, package.json)", "Markdown guides: README.md, AGENTS.md and MIDONE.md", "HTML documentation (documentation/index.html)"],
    credits: [["Laravel", "https://laravel.com", "MIT"], ["TailwindMerge for PHP", "https://github.com/gehrisandro/tailwind-merge-php", "MIT"]],
    builtWith: ["Laravel 13", "Blade views and Blade components", "PHP 8.3 or newer", "Vite 8", "Tailwind CSS 4", "Chart.js 4", "Midone UI components"],
    setup: { needs: "PHP 8.3 or newer, Composer and Node.js 22 or newer", commands: "composer install\ncp .env.example .env\nphp artisan key:generate\nnpm install\ncomposer run dev", opens: "http://127.0.0.1:8000" },
    structure: "app/\n  Demo/                each page's demo data: swap for your models\n  Http/Controllers/    PageController shows a page with its data\nconfig/midone.php      the theme, layout, menu and quick search\nroutes/web.php         every page's address, view and data\nresources/views/\n  pages/               one Blade view per page\n  components/ui/       the Midone UI components: <x-ui.button>, ...",
    deploy: "`npm run build` compiles the styles and scripts into `public/build/`, so the server needs only PHP 8.3 and Composer, no Node.js. Then `composer install`, your `.env` and `php artisan key:generate`, as on any Laravel app.",
    specs: [["Framework", "Laravel 13"], ["Views", "Blade"], ["Language", "PHP 8.3+"], ["Build", "Vite 8"], ["Styling", "Tailwind CSS 4"], ["Charts", "Chart.js 4"], ["Files", "PHP, Blade, JS, CSS"]],
    tags: ["laravel", "blade", "php", "admin dashboard", "tailwind css", "vite"],
  },
  {
    id: "laravel-react", family: "midone", stack: "laravel", name: "Midone Laravel React", title: "Midone Laravel React: Admin Dashboard Template", keyword: "Laravel React admin dashboard template", theme: "enigma",
    tagline: "The Midone admin dashboard as a Laravel 13 app with React 19 pages through Inertia, plus the HTML version.",
    created: "Dec 2023",
    keyFeatures: ["45 React pages on Laravel 13 and Inertia", "4 themes in light and dark, side or top menu", "AGENTS.md guides for Claude Code and Cursor"],
    about: [
      "Midone Laravel React is a Laravel admin dashboard template built with Laravel 13, Inertia 3, React 19 and TypeScript, styled with Tailwind CSS 4 and built with Vite 8. It gives you the whole back office of a business, ready to make your own: 45 pages, from analytics and sales dashboards to orders, a point of sale, an inbox, a chat and a calendar.",
      "Laravel answers every address and hands each page its props; Inertia turns the app into a single-page app, so moving between pages loads only the page and the menu keeps its state. Your controllers and Eloquent models stay in Laravel, the pages in React, with no API to write in between.",
      "Pick one of four themes, a side or a top menu, light or dark mode and one of six colours, and every page, chart and map follows. The plain HTML version comes with it.",
    ],
    files: ["React components (.tsx)", "TypeScript (.ts)", "PHP (.php) and a Blade root view", "CSS (Tailwind CSS 4)", "SVG and PNG images", "JSON configuration (composer.json, package.json)", "Markdown guides: README.md, AGENTS.md and MIDONE.md", "HTML documentation (documentation/index.html)", "The HTML version (midone-html)"],
    credits: [["Laravel", "https://laravel.com", "MIT"], ["Inertia", "https://inertiajs.com", "MIT"]],
    builtWith: ["Laravel 13", "Inertia 3", "React 19 and TypeScript", "PHP 8.3 or newer", "Vite 8", "Tailwind CSS 4", "Chart.js 4", "Midone UI components"],
    setup: { needs: "PHP 8.3 or newer, Composer and Node.js 22 or newer", commands: "composer install\ncp .env.example .env\nphp artisan key:generate\nnpm install\ncomposer run dev", opens: "http://127.0.0.1:8000" },
    structure: "routes/pages.php       every page: its address, page component and title\napp/Http/Controllers/  PageController renders a page with Inertia\nresources/js/\n  pages/               one React component per page\n  layouts/             the side menu, top menu and header\n  components/ui/       the Midone UI components\n  lib/router.tsx       Link and useNavigate on Inertia\n  menu.ts              the menu: groups, entries, icons",
    deploy: "`npm run build` compiles the pages into `public/build/`, so the server needs only PHP 8.3 and Composer, no Node.js. Then `composer install`, your `.env` and `php artisan key:generate`, as on any Laravel app.",
    specs: [["Framework", "Laravel 13, Inertia 3"], ["Pages", "React 19"], ["Language", "PHP 8.3+, TypeScript"], ["Build", "Vite 8"], ["Styling", "Tailwind CSS 4"], ["Charts", "Chart.js 4"], ["Files", "PHP, TSX, TS, CSS"]],
    tags: ["laravel", "react", "inertia", "typescript", "admin dashboard", "tailwind css"],
  },
  {
    id: "laravel-alpine", family: "midone", stack: "laravel", name: "Midone Laravel Alpine", title: "Midone Laravel Alpine: Admin Dashboard Template", keyword: "Laravel Alpine.js admin dashboard template", theme: "icewall",
    tagline: "The Midone admin dashboard in Laravel 13, Blade and Alpine.js, with no database needed to start.",
    created: "Jun 2025",
    keyFeatures: ["45 Blade pages with Alpine.js on Laravel 13", "4 themes in light and dark, side or top menu", "AGENTS.md guides for Claude Code and Cursor"],
    about: [
      "Midone Laravel Alpine is a Laravel admin dashboard template built with Laravel 13, Blade and Alpine.js, styled with Tailwind CSS 4 and built with Vite 8. It gives you the whole back office of a business, ready to make your own: 45 pages, from analytics and sales dashboards to orders, a point of sale, an inbox, a chat and a calendar.",
      "Every page is a Blade view with its route; Alpine.js makes it interactive, with no build of a JavaScript framework to learn. The Midone UI components are Blade parts you include with their props, and the demo data sits in plain modules, so it runs with no database: hand the pages your own data from Laravel when you are ready.",
      "Pick one of four themes, a side or a top menu, light or dark mode and one of six colours, and every page, chart and map follows.",
    ],
    files: ["Blade views (.blade.php)", "JavaScript (.js) with Alpine.js", "PHP (.php)", "CSS (Tailwind CSS 4)", "SVG and PNG images", "JSON configuration (composer.json, package.json)", "Markdown guides: README.md, AGENTS.md and MIDONE.md", "HTML documentation (documentation/index.html)"],
    credits: [["Laravel", "https://laravel.com", "MIT"], ["Alpine.js", "https://alpinejs.dev", "MIT"]],
    builtWith: ["Laravel 13", "Blade views", "Alpine.js 3", "PHP 8.3 or newer", "Vite 8", "Tailwind CSS 4", "Chart.js 4", "Midone UI components"],
    setup: { needs: "PHP 8.3 or newer, Composer and Node.js 22 or newer", commands: "composer install\ncp .env.example .env\nphp artisan key:generate\nnpm install\ncomposer run dev", opens: "http://127.0.0.1:8000" },
    structure: "routes/web.php         every page's address and view\nresources/views/\n  pages/<route>/       each page around its part\n  midone/routes/       what each page shows\n  midone/lib/components/ui/  the Midone UI components\nresources/js/\n  pages/               each page's script: its parts, then Alpine\n  lib/menu.js          the menu: groups, entries, icons",
    deploy: "`npm run build` compiles the styles and scripts into `public/build/`, so the server needs only PHP 8.3 and Composer, no Node.js. Then `composer install`, your `.env` and `php artisan key:generate`, as on any Laravel app.",
    specs: [["Framework", "Laravel 13"], ["Views", "Blade"], ["Interactivity", "Alpine.js 3"], ["Language", "PHP 8.3+"], ["Build", "Vite 8"], ["Styling", "Tailwind CSS 4"], ["Charts", "Chart.js 4"], ["Files", "PHP, Blade, JS, CSS"]],
    tags: ["laravel", "alpine.js", "blade", "php", "admin dashboard", "tailwind css"],
  },
  {
    id: "kez-react", family: "kez", stack: "react", name: "Kez React", title: "Kez React: SaaS Dashboard Template", keyword: "React SaaS dashboard template", theme: "kez",
    tagline: "Twelve SaaS apps in React 19 and TypeScript: billing, CRM, inventory, retail, real estate and seven more, 172 pages in light, dark and cosmic.",
    created: "Dec 2026",
    keyFeatures: ["12 SaaS apps and 172 pages in React 19", "3 looks and 9 menu layouts", "AGENTS.md and a skill for your AI tools"],
    about: [
      "Kez React is a React SaaS dashboard template built with React 19, React Router 8, TypeScript and Vite 8, styled with Tailwind CSS 4 on Midone UI's components.",
      "Twelve made-up companies each get their own app: Billing (customers, subscriptions, invoices, usage, a price builder), Workforce (shifts, time tracking, timesheets, leave, payroll), Energy installs (leads, quotes, system design, agreements, crews and inventory), Resource planning (bookings, forecast, skills, utilization), CRM (a pipeline board, deals, quotes, a forecast), Inventory (stock per warehouse, reorders, purchase orders, counts), Mail (folders, labels, rules), Calendar (month, week, day, agenda and a booking link), AI Chat (cited answers, prompts, knowledge, usage), Todo (your tasks, a board, projects), Retail (a register for the counter, online orders, stock per shelf, promotions) and Real estate (listings on a map, viewings, offers, clients). They share one workspace: account, team, people and sign-in pages. The sample data adds up across pages: a customer's balance comes from their unpaid invoices, and the overview's numbers from the same records.",
      "Pick light, dark or cosmic, one of nine menu layouts, one of six colours, three corner styles and right-to-left, and every page follows. Ask AI answers questions about each app's own data, and a short tour opens each app the first time.",
    ],
    files: ["React components (.tsx)", "TypeScript (.ts)", "CSS (Tailwind CSS 4)", "SVG and PNG images", "JSON configuration", "Markdown guides: README.md, AGENTS.md and MIDONE.md", "A kez-ui skill for AI coding tools (.claude/skills)"],
    credits: [],
    builtWith: ["React 19, function components and hooks", "React Router 8", "TypeScript 7", "Vite 8", "Tailwind CSS 4", "Chart.js 4 and MapLibre GL", "Midone UI components"],
    setup: { needs: "Node.js 22 or newer", commands: "npm install\nnpm run dev", opens: "http://localhost:5173" },
    structure: "src/\n  presets/<app>/      one app: its menu, data, assistant, tour and pages\n  pages/              the workspace, sign-in and error pages\n  layouts/            the admin shell and its nine menu layouts\n  components/ui/      the Midone UI components\n  components/blocks   page blocks: Panel, StatGroup, FilterTabs...\n  assistant/          the Ask AI panel\n  router.tsx          which page each address opens",
    deploy: "`npm run build` makes a static site in `dist/` that any host serves: Netlify, Vercel, Cloudflare Pages, nginx or Apache. It is a single-page app, so have the host answer every address with `index.html`. The build checks the TypeScript first, so a mistake stops it before it reaches your visitors.",
    specs: [["Framework", "React 19"], ["Router", "React Router 8"], ["Language", "TypeScript 7"], ["Build", "Vite 8"], ["Styling", "Tailwind CSS 4"], ["Files", "TSX, TS, CSS"]],
    tags: ["react", "react 19", "typescript", "saas dashboard", "tailwind css", "vite"],
  },
  {
    id: "kez-next", family: "kez", stack: "next", name: "Kez Next.js", title: "Kez Next.js: SaaS Dashboard Template", keyword: "Next.js SaaS dashboard template", theme: "kez",
    tagline: "Twelve SaaS apps on the Next.js 16 App Router: billing, CRM, inventory, retail, real estate and seven more, 172 pages in light, dark and cosmic.",
    created: "Dec 2026",
    keyFeatures: ["12 SaaS apps and 172 pages in Next.js 16", "3 looks and 9 menu layouts", "AGENTS.md and a skill for your AI tools"],
    about: [
      "Kez Next.js is a Next.js SaaS dashboard template on the App Router, built with Next.js 16, React 19 and TypeScript, styled with Tailwind CSS 4 on Midone UI's components. Every address is a folder in src/app, and the server is there for your route handlers, server actions and server components.",
      "Twelve made-up companies each get their own app: Billing (customers, subscriptions, invoices, usage, a price builder), Workforce (shifts, time tracking, timesheets, leave, payroll), Energy installs (leads, quotes, system design, agreements, crews and inventory), Resource planning (bookings, forecast, skills, utilization), CRM (a pipeline board, deals, quotes, a forecast), Inventory (stock per warehouse, reorders, purchase orders, counts), Mail (folders, labels, rules), Calendar (month, week, day, agenda and a booking link), AI Chat (cited answers, prompts, knowledge, usage), Todo (your tasks, a board, projects), Retail (a register for the counter, online orders, stock per shelf, promotions) and Real estate (listings on a map, viewings, offers, clients). They share one workspace: account, team, people and sign-in pages. The sample data adds up across pages: a customer's balance comes from their unpaid invoices, and the overview's numbers from the same records.",
      "Pick light, dark or cosmic, one of nine menu layouts, one of six colours, three corner styles and right-to-left, and every page follows. Ask AI answers questions about each app's own data, and a short tour opens each app the first time.",
    ],
    files: ["React components (.tsx)", "TypeScript (.ts)", "CSS (Tailwind CSS 4)", "SVG and PNG images", "JSON configuration", "Markdown guides: README.md, AGENTS.md and MIDONE.md", "A kez-ui skill for AI coding tools (.claude/skills)"],
    credits: [],
    builtWith: ["Next.js 16, App Router", "React 19, function components and hooks", "TypeScript", "Tailwind CSS 4", "Chart.js 4 and MapLibre GL", "Midone UI components"],
    setup: { needs: "Node.js 22 or newer", commands: "npm install\nnpm run dev", opens: "http://localhost:3000" },
    structure: "src/\n  app/                a folder per address; (admin) holds the shell\n  presets/<app>/      one app: its menu, data, assistant, tour and pages\n  views/              the workspace, sign-in and error pages\n  layouts/            the admin shell and its nine menu layouts\n  components/ui/      the Midone UI components\n  components/blocks   page blocks: Panel, StatGroup, FilterTabs...\n  assistant/          the Ask AI panel",
    deploy: "`npm run build` builds the app into `.next/`, and `npm run start` serves it. Deploy it where Next.js runs: Vercel with no settings, Netlify or Cloudflare through their adapters, or your own server behind nginx. `NEXT_PUBLIC_BASE_PATH` serves it under a path. The build checks the TypeScript first, so a mistake stops it before it reaches your visitors.",
    specs: [["Framework", "Next.js 16"], ["Router", "App Router"], ["UI", "React 19"], ["Language", "TypeScript"], ["Styling", "Tailwind CSS 4"], ["Files", "TSX, TS, CSS"]],
    tags: ["nextjs", "next.js 16", "react", "typescript", "saas dashboard", "tailwind css"],
  },
  {
    id: "kez-vue", family: "kez", stack: "vue", name: "Kez Vue", title: "Kez Vue: SaaS Dashboard Template", keyword: "Vue SaaS dashboard template", theme: "kez",
    tagline: "Twelve SaaS apps in Vue 3 and TypeScript: billing, CRM, inventory, retail, real estate and seven more, 172 pages in light, dark and cosmic.",
    created: "Dec 2026",
    keyFeatures: ["12 SaaS apps and 172 pages in Vue 3.5", "3 looks and 9 menu layouts", "AGENTS.md and a skill for your AI tools"],
    about: [
      "Kez Vue is a Vue SaaS dashboard template built with Vue 3.5, Vue Router 4, TypeScript and Vite 8, styled with Tailwind CSS 4 on Midone UI's components. Every page and part is a single-file component with script setup.",
      "Twelve made-up companies each get their own app: Billing (customers, subscriptions, invoices, usage, a price builder), Workforce (shifts, time tracking, timesheets, leave, payroll), Energy installs (leads, quotes, system design, agreements, crews and inventory), Resource planning (bookings, forecast, skills, utilization), CRM (a pipeline board, deals, quotes, a forecast), Inventory (stock per warehouse, reorders, purchase orders, counts), Mail (folders, labels, rules), Calendar (month, week, day, agenda and a booking link), AI Chat (cited answers, prompts, knowledge, usage), Todo (your tasks, a board, projects), Retail (a register for the counter, online orders, stock per shelf, promotions) and Real estate (listings on a map, viewings, offers, clients). They share one workspace: account, team, people and sign-in pages. The sample data adds up across pages: a customer's balance comes from their unpaid invoices, and the overview's numbers from the same records.",
      "Pick light, dark or cosmic, one of nine menu layouts, one of six colours, three corner styles and right-to-left, and every page follows. Ask AI answers questions about each app's own data, and a short tour opens each app the first time.",
    ],
    files: ["Vue single-file components (.vue)", "TypeScript (.ts)", "CSS (Tailwind CSS 4)", "SVG and PNG images", "JSON configuration", "Markdown guides: README.md, AGENTS.md and MIDONE.md", "A kez-ui skill for AI coding tools (.claude/skills)"],
    credits: [],
    builtWith: ["Vue 3.5 with script setup", "Vue Router 4", "TypeScript 5.9", "Vite 8", "Tailwind CSS 4", "Chart.js 4 and MapLibre GL", "Midone UI components"],
    setup: { needs: "Node.js 22 or newer", commands: "npm install\nnpm run dev", opens: "http://localhost:5211" },
    structure: "src/\n  presets/<id>/       one app: index.ts, data.ts, assistant.ts, pages/\n  pages/              the workspace, sign-in and error pages\n  layouts/            the admin shell and its nine menu layouts\n  components/ui/      the Midone UI components\n  components/blocks/  page blocks: Panel, StatGroup, FilterTabs...\n  assistant/          the Ask AI panel\n  lib/                use-list, store, format, router",
    deploy: "`npm run build` makes a static site in `dist/` that any host serves: Netlify, Vercel, Cloudflare Pages, nginx or Apache. It is a single-page app, so have the host answer every address with `index.html`. The build checks the TypeScript first, so a mistake stops it before it reaches your visitors.",
    specs: [["Framework", "Vue 3.5"], ["Router", "Vue Router 4"], ["Language", "TypeScript 5.9"], ["Build", "Vite 8"], ["Styling", "Tailwind CSS 4"], ["Files", "Vue, TS, CSS"]],
    tags: ["vue", "vue 3", "typescript", "saas dashboard", "tailwind css", "vite"],
  },
  {
    id: "kez-svelte", family: "kez", stack: "svelte", name: "Kez Svelte", title: "Kez Svelte: SaaS Dashboard Template", keyword: "Svelte SaaS dashboard template", theme: "kez",
    tagline: "Twelve SaaS apps in SvelteKit 3 and Svelte 5: billing, CRM, inventory, retail, real estate and seven more, 172 pages in light, dark and cosmic.",
    created: "Dec 2026",
    keyFeatures: ["12 SaaS apps and 172 pages in Svelte 5", "3 looks and 9 menu layouts", "AGENTS.md and a skill for your AI tools"],
    about: [
      "Kez Svelte is a Svelte SaaS dashboard template built with SvelteKit 3, Svelte 5's runes, TypeScript and Vite 8, styled with Tailwind CSS 4 on Midone UI's components. It builds to static files, so any host can serve it.",
      "Twelve made-up companies each get their own app: Billing (customers, subscriptions, invoices, usage, a price builder), Workforce (shifts, time tracking, timesheets, leave, payroll), Energy installs (leads, quotes, system design, agreements, crews and inventory), Resource planning (bookings, forecast, skills, utilization), CRM (a pipeline board, deals, quotes, a forecast), Inventory (stock per warehouse, reorders, purchase orders, counts), Mail (folders, labels, rules), Calendar (month, week, day, agenda and a booking link), AI Chat (cited answers, prompts, knowledge, usage), Todo (your tasks, a board, projects), Retail (a register for the counter, online orders, stock per shelf, promotions) and Real estate (listings on a map, viewings, offers, clients). They share one workspace: account, team, people and sign-in pages. The sample data adds up across pages: a customer's balance comes from their unpaid invoices, and the overview's numbers from the same records.",
      "Pick light, dark or cosmic, one of nine menu layouts, one of six colours, three corner styles and right-to-left, and every page follows. Ask AI answers questions about each app's own data, and a short tour opens each app the first time.",
    ],
    files: ["Svelte components (.svelte)", "TypeScript (.ts)", "CSS (Tailwind CSS 4)", "SVG and PNG images", "JSON configuration", "Markdown guides: README.md, AGENTS.md and MIDONE.md", "A kez-ui skill for AI coding tools (.claude/skills)"],
    credits: [],
    builtWith: ["SvelteKit 3, static build", "Svelte 5 with runes", "TypeScript 6", "Vite 8", "Tailwind CSS 4", "Chart.js 4 and MapLibre GL", "Midone UI components"],
    setup: { needs: "Node.js 22.17 or newer", commands: "npm install\nnpm run dev", opens: "http://localhost:5214" },
    structure: "src/\n  routes/                 a thin +page.svelte per address\n  lib/presets/<id>/       one app: index.ts, data.ts, assistant.ts, pages/\n  lib/pages/              the workspace, sign-in and error pages\n  lib/layouts/            the admin shell and its nine menu layouts\n  lib/components/ui/      the Midone UI components\n  lib/components/blocks/  page blocks: Panel, StatGroup, FilterTabs...\n  lib/assistant/          the Ask AI panel",
    deploy: "`npm run build` makes a static site in `build/` that any host serves: Netlify, Vercel, Cloudflare Pages, nginx or Apache, with `index.html` as the answer for every address. The build checks the TypeScript and Svelte files first, so a mistake stops it before it reaches your visitors.",
    specs: [["Framework", "SvelteKit 3"], ["UI", "Svelte 5"], ["Language", "TypeScript 6"], ["Build", "Vite 8"], ["Styling", "Tailwind CSS 4"], ["Files", "Svelte, TS, CSS"]],
    tags: ["svelte", "sveltekit", "svelte 5", "typescript", "saas dashboard", "tailwind css"],
  },
  {
    id: "kez-html", family: "kez", stack: "html", name: "Kez HTML", title: "Kez HTML: SaaS Dashboard Template", keyword: "HTML SaaS dashboard template", theme: "kez",
    tagline: "Twelve SaaS apps as plain HTML pages with Alpine.js: billing, CRM, inventory, retail, real estate and seven more, ready for any backend.",
    created: "Dec 2026",
    keyFeatures: ["12 SaaS apps and 172 plain HTML pages", "3 looks and 9 menu layouts", "AGENTS.md and a skill for your AI tools"],
    about: [
      "Kez HTML is an HTML SaaS dashboard template: plain HTML pages with Alpine.js for what changes on a page, styled with Tailwind CSS 4 on Midone UI's components. There is no framework to learn, so the pages drop into Django, Rails, Go, PHP or any other backend's templates.",
      "Twelve made-up companies each get their own app: Billing (customers, subscriptions, invoices, usage, a price builder), Workforce (shifts, time tracking, timesheets, leave, payroll), Energy installs (leads, quotes, system design, agreements, crews and inventory), Resource planning (bookings, forecast, skills, utilization), CRM (a pipeline board, deals, quotes, a forecast), Inventory (stock per warehouse, reorders, purchase orders, counts), Mail (folders, labels, rules), Calendar (month, week, day, agenda and a booking link), AI Chat (cited answers, prompts, knowledge, usage), Todo (your tasks, a board, projects), Retail (a register for the counter, online orders, stock per shelf, promotions) and Real estate (listings on a map, viewings, offers, clients). They share one workspace: account, team, people and sign-in pages. The sample data adds up across pages: a customer's balance comes from their unpaid invoices, and the overview's numbers from the same records.",
      "Pick light, dark or cosmic, one of nine menu layouts, one of six colours, three corner styles and right-to-left, and every page follows. Ask AI answers questions about each app's own data, and a short tour opens each app the first time.",
    ],
    files: ["HTML pages (.html)", "Nunjucks parts (.njk)", "JavaScript (.js)", "CSS (Tailwind CSS 4)", "SVG and PNG images", "Markdown guides: README.md, AGENTS.md and MIDONE.md", "A kez-ui skill for AI coding tools (.claude/skills)"],
    credits: [["Nunjucks", "https://mozilla.github.io/nunjucks/", "BSD-2-Clause"], ["Alpine.js", "https://alpinejs.dev", "MIT"]],
    builtWith: ["Plain HTML pages", "Alpine.js for state", "Nunjucks parts for the shared markup", "Vite 8", "Tailwind CSS 4", "Chart.js 4 and MapLibre GL", "Midone UI components"],
    setup: { needs: "Node.js 22 or newer", commands: "npm install\nnpm run dev", opens: "http://localhost:5216" },
    structure: "src/\n  <address>/index.html  a page: the layout and the page's part\n  _components/lib/      the parts: a macro (.njk) and a script (.js) each\n  _layouts/             the page around them\n  lib/                  the sample data and the shared helpers\n  js/kez/runtime.js     snippets, lists and parts on top of Alpine\nbuild/                  the page plugin and the copies per record",
    deploy: "`npm run build` writes every page as a plain HTML file in `dist/`, a copy per record and a `404.html`. Upload it to any host that serves files, or copy the pages into your backend's templates. Every page is a real file, so no server rules are needed.",
    specs: [["Framework", "None"], ["State", "Alpine.js"], ["Templates", "Nunjucks"], ["Build", "Vite 8"], ["Styling", "Tailwind CSS 4"], ["Files", "HTML, JS, CSS"]],
    tags: ["html", "alpine.js", "javascript", "saas dashboard", "tailwind css", "any backend"],
  },
  {
    id: "kez-laravel", family: "kez", stack: "laravel", name: "Kez Laravel", title: "Kez Laravel: SaaS Dashboard Template", keyword: "Laravel SaaS dashboard template", theme: "kez",
    tagline: "Twelve SaaS apps in Laravel 13 and Blade with Alpine.js: billing, CRM, inventory, retail, real estate and seven more, no database needed to start.",
    created: "Dec 2026",
    keyFeatures: ["12 SaaS apps and 172 Laravel 13 pages", "3 looks and 9 menu layouts", "AGENTS.md and a skill for your AI tools"],
    about: [
      "Kez Laravel is a Laravel SaaS dashboard template built with Laravel 13 and Blade views, Alpine.js for what changes on a page, styled with Tailwind CSS 4 on Midone UI's components and built with Vite 8. Every page has its route, and the sample data runs in the browser, so it starts with no database.",
      "Twelve made-up companies each get their own app: Billing (customers, subscriptions, invoices, usage, a price builder), Workforce (shifts, time tracking, timesheets, leave, payroll), Energy installs (leads, quotes, system design, agreements, crews and inventory), Resource planning (bookings, forecast, skills, utilization), CRM (a pipeline board, deals, quotes, a forecast), Inventory (stock per warehouse, reorders, purchase orders, counts), Mail (folders, labels, rules), Calendar (month, week, day, agenda and a booking link), AI Chat (cited answers, prompts, knowledge, usage), Todo (your tasks, a board, projects), Retail (a register for the counter, online orders, stock per shelf, promotions) and Real estate (listings on a map, viewings, offers, clients). They share one workspace: account, team, people and sign-in pages. The sample data adds up across pages: a customer's balance comes from their unpaid invoices, and the overview's numbers from the same records.",
      "Pick light, dark or cosmic, one of nine menu layouts, one of six colours, three corner styles and right-to-left, and every page follows. Ask AI answers questions about each app's own data, and a short tour opens each app the first time.",
    ],
    files: ["PHP (.php)", "Blade views (.blade.php)", "JavaScript (.js)", "CSS (Tailwind CSS 4)", "SVG and PNG images", "JSON configuration (composer.json, package.json)", "Markdown guides: README.md, AGENTS.md and MIDONE.md", "A kez-ui skill for AI coding tools (.claude/skills)"],
    credits: [["Laravel", "https://laravel.com", "MIT"], ["Alpine.js", "https://alpinejs.dev", "MIT"]],
    builtWith: ["Laravel 13", "Blade views", "Alpine.js for state", "PHP 8.3 or newer", "Vite 8", "Tailwind CSS 4", "Midone UI components"],
    setup: { needs: "PHP 8.3 or newer, Composer and Node.js 22 or newer", commands: "composer install\nnpm install\nnpm run build\nphp artisan serve", opens: "http://localhost:8000" },
    structure: "resources/views/\n  pages/<address>/   one Blade view per page\n  kez/               the parts, @include-d\n  layouts/base       the page around them\nresources/js/\n  _components/       each part's script (Alpine.data)\n  lib/               the sample data and the shared helpers\nroutes/web.php       every page's address",
    deploy: "`npm run build` compiles the styles and scripts into `public/build/`, so the server needs only PHP 8.3 and Composer, no Node.js. Then `composer install`, your `.env` and `php artisan key:generate`, as on any Laravel app.",
    specs: [["Framework", "Laravel 13"], ["Views", "Blade"], ["State", "Alpine.js"], ["Language", "PHP 8.3+"], ["Build", "Vite 8"], ["Styling", "Tailwind CSS 4"], ["Files", "PHP, Blade, JS, CSS"]],
    tags: ["laravel", "blade", "alpine.js", "php", "saas dashboard", "tailwind css"],
  },

  {
    id: "rocketman-vue", family: "rocketman", stack: "vue", name: "Rocketman Vue", title: "Rocketman Vue: Admin Dashboard Template", keyword: "Vue admin dashboard template", theme: "rocketman",
    tagline: "The Rocketman admin dashboard in Vue 3 and TypeScript: 25 pages of a shop's back office, two themes, light and dark.",
    created: "Mar 2022",
    keyFeatures: ["25 Vue 3 pages in TypeScript and Tailwind 4", "Lucent and Waveform themes, 18 colour schemes", "AGENTS.md guides for Claude Code and Cursor"],
    about: [
      "Rocketman Vue is a Vue admin dashboard template built with Vue 3.5, Vue Router 5, TypeScript and Vite 8, styled with Tailwind CSS 4 on Midone UI's components. Every page is a single-file component with script setup, and each one loads only when it is opened.",
      "It is the back office of an online shop in 25 pages: two dashboards worked out from one sales ledger, a calendar, a chat, an email inbox, products and orders with their details, a file manager, a profile, pricing, an invoice, an FAQ, a timeline, customers, three wizards and the sign-in pages.",
      "Pick Lucent (one glass panel over the sea) or Waveform (the menu on a wave, the page a sheet that rises from the bottom), one of 18 colour schemes, light or dark, and a menu that folds to icons, and every page follows. Every control does what it says: lists filter, sort and page, forms check what was typed, wizards move between their steps.",
    ],
    files: ["Vue single-file components (.vue)", "TypeScript (.ts)", "JavaScript data (.js)", "CSS (Tailwind CSS 4)", "SVG and WebP images", "JSON configuration", "Markdown guides: README.md, AGENTS.md and MIDONE.md", "HTML documentation (documentation/index.html)"],
    credits: [],
    builtWith: ["Vue 3.5 with script setup", "Vue Router 5, each page loaded on demand", "TypeScript 6", "Vite 8", "Tailwind CSS 4", "Chart.js 4", "Midone UI components"],
    setup: { needs: "Node.js 22 or newer", commands: "npm install\nnpm run dev", opens: "http://localhost:5173" },
    structure: "src/\n  pages/<address>/     one folder per page (orders/Orders.vue, ...)\n  layouts/             the two themes, the menu, the top bar, Customize\n  components/ui/       the Midone UI components\n  components/rocket/   the card and the template's pieces\n  data/                the shop's sample data\n  menu.js              the menu: groups, entries, icons\n  router.ts            which page each address opens",
    deploy: "`npm run build` makes a static site in `dist/` that any host serves: Netlify, Vercel, Cloudflare Pages, nginx or Apache. It is a single-page app, so have the host answer every address with `index.html`. The build checks the TypeScript first, so a mistake stops it before it reaches your visitors.",
    specs: [["Framework", "Vue 3.5"], ["Router", "Vue Router 5"], ["Language", "TypeScript 6"], ["Build", "Vite 8"], ["Styling", "Tailwind CSS 4"], ["Charts", "Chart.js 4"], ["Files", "Vue, TS, CSS"]],
    tags: ["vue", "vue 3", "typescript", "admin dashboard", "tailwind css", "vite"],
  },
  {
    id: "rocketman-react", family: "rocketman", stack: "react", name: "Rocketman React", title: "Rocketman React: Admin Dashboard Template", keyword: "React admin dashboard template", theme: "rocketman",
    tagline: "The Rocketman admin dashboard in React 19 and TypeScript: 25 pages of a shop's back office, two themes, light and dark.",
    created: "Mar 2022",
    keyFeatures: ["25 React 19 pages in TypeScript and Tailwind", "Lucent and Waveform themes, 18 colour schemes", "AGENTS.md guides for Claude Code and Cursor"],
    about: [
      "Rocketman React is a React admin dashboard template built with React 19, React Router 8, TypeScript and Vite 8, styled with Tailwind CSS 4 on Midone UI's components. Pages are plain function components and hooks, and each one loads only when it is opened.",
      "It is the back office of an online shop in 25 pages: two dashboards worked out from one sales ledger, a calendar, a chat, an email inbox, products and orders with their details, a file manager, a profile, pricing, an invoice, an FAQ, a timeline, customers, three wizards and the sign-in pages.",
      "Pick Lucent (one glass panel over the sea) or Waveform (the menu on a wave, the page a sheet that rises from the bottom), one of 18 colour schemes, light or dark, and a menu that folds to icons, and every page follows. Every control does what it says: lists filter, sort and page, forms check what was typed, wizards move between their steps.",
    ],
    files: ["React components (.tsx)", "TypeScript (.ts)", "JavaScript data (.js)", "CSS (Tailwind CSS 4)", "SVG and WebP images", "JSON configuration", "Markdown guides: README.md, AGENTS.md and MIDONE.md", "HTML documentation (documentation/index.html)"],
    credits: [],
    builtWith: ["React 19, function components and hooks", "React Router 8, each page loaded on demand", "TypeScript 6", "Vite 8", "Tailwind CSS 4", "Chart.js 4", "Midone UI components"],
    setup: { needs: "Node.js 22 or newer", commands: "npm install\nnpm run dev", opens: "http://localhost:5173" },
    structure: "src/\n  pages/<address>/     one folder per page (orders/Orders.tsx, ...)\n  layouts/             the two themes, the menu, the top bar, Customize\n  components/ui/       the Midone UI components\n  components/rocket/   the card and the template's pieces\n  data/                the shop's sample data\n  menu.js              the menu: groups, entries, icons\n  router.tsx           which page each address opens",
    deploy: "`npm run build` makes a static site in `dist/` that any host serves: Netlify, Vercel, Cloudflare Pages, nginx or Apache. It is a single-page app, so have the host answer every address with `index.html`. The build checks the TypeScript first, so a mistake stops it before it reaches your visitors.",
    specs: [["Framework", "React 19"], ["Router", "React Router 8"], ["Language", "TypeScript 6"], ["Build", "Vite 8"], ["Styling", "Tailwind CSS 4"], ["Charts", "Chart.js 4"], ["Files", "TSX, TS, CSS"]],
    tags: ["react", "react 19", "typescript", "admin dashboard", "tailwind css", "vite"],
  },
  {
    id: "rocketman-html", family: "rocketman", stack: "html", name: "Rocketman HTML", title: "Rocketman HTML: Admin Dashboard Template", keyword: "HTML admin dashboard template", theme: "rocketman",
    tagline: "The Rocketman admin dashboard as plain HTML and JavaScript, ready for any backend: 25 pages, two themes, light and dark.",
    created: "Feb 2024",
    keyFeatures: ["25 plain HTML pages that fit any backend", "Lucent and Waveform themes, 18 colour schemes", "AGENTS.md guides for Claude Code and Cursor"],
    about: [
      "Rocketman HTML is an HTML admin dashboard template: 25 pages of plain HTML and JavaScript, styled with Tailwind CSS 4 on Midone UI's components. There is no framework to learn, so the pages drop into Django, Rails, Go, PHP or any other backend's templates as they are.",
      "It is the back office of an online shop in 25 pages: two dashboards worked out from one sales ledger, a calendar, a chat, an email inbox, products and orders with their details, a file manager, a profile, pricing, an invoice, an FAQ, a timeline, customers, three wizards and the sign-in pages. While you work, the pages are Nunjucks templates that share one layout and one menu; Vite 8 builds every page as a real HTML file.",
      "Pick Lucent (one glass panel over the sea) or Waveform (the menu on a wave, the page a sheet that rises from the bottom), one of 18 colour schemes, light or dark, and a menu that folds to icons, and every page follows. Every control does what it says: lists filter, sort and page, forms check what was typed, wizards move between their steps.",
    ],
    files: ["HTML pages (.html)", "Nunjucks layouts and partials (.njk)", "JavaScript (.js)", "CSS (Tailwind CSS 4)", "SVG and WebP images", "Markdown guides: README.md, AGENTS.md and MIDONE.md", "HTML documentation (documentation/index.html)"],
    credits: [["Nunjucks", "https://mozilla.github.io/nunjucks/", "BSD-2-Clause"]],
    builtWith: ["Plain HTML pages and JavaScript", "Nunjucks templates for the shared layout", "Vite 8", "Tailwind CSS 4", "Chart.js 4", "Midone UI's plain JavaScript components"],
    setup: { needs: "Node.js 22 or newer", commands: "npm install\nnpm run dev", opens: "http://localhost:5173" },
    structure: "src/\n  index.html          Overview 1\n  orders/index.html   every page in a folder named like its address\n  _layouts/           the frame: Lucent, Waveform and sign-in\n  _partials/          the card, the menu and the components as macros\n  js/pages/           each page's own script\n  data/               the shop's sample data\n  menu.js             the menu: groups, entries, icons",
    deploy: "`npm run build` writes every page as a plain HTML file in `dist/`, with its styles and scripts and a `404.html`. Upload it to any host that serves files, or copy the pages into your backend's templates. Every page is a real file, so no server rules are needed.",
    specs: [["Framework", "None"], ["Templates", "Nunjucks"], ["Build", "Vite 8"], ["Styling", "Tailwind CSS 4"], ["Charts", "Chart.js 4"], ["Files", "HTML, JS, CSS"]],
    tags: ["html", "javascript", "admin dashboard", "tailwind css", "vite", "any backend"],
  },
  {
    id: "rocketman-laravel", family: "rocketman", stack: "laravel", name: "Rocketman Laravel", title: "Rocketman Laravel: Admin Dashboard Template", keyword: "Laravel admin dashboard template", theme: "rocketman",
    tagline: "The Rocketman admin dashboard in Laravel 13 and Blade: 25 pages of a shop's back office, with no database needed to start.",
    created: "Mar 2022",
    keyFeatures: ["25 Laravel 13 Blade pages, no database needed", "Lucent and Waveform themes, 18 colour schemes", "AGENTS.md guides for Claude Code and Cursor"],
    about: [
      "Rocketman Laravel is a Laravel admin dashboard template built with Laravel 13 and Blade components, styled with Tailwind CSS 4 on Midone UI's components and built with Vite 8. Every page is a Blade view with its route, and the demo data is plain PHP classes, so it runs with no database: swap them for your Eloquent models when you are ready.",
      "It is the back office of an online shop in 25 pages: two dashboards worked out from one sales ledger, a calendar, a chat, an email inbox, products and orders with their details, a file manager, a profile, pricing, an invoice, an FAQ, a timeline, customers, three wizards and the sign-in pages.",
      "Pick Lucent (one glass panel over the sea) or Waveform (the menu on a wave, the page a sheet that rises from the bottom), one of 18 colour schemes, light or dark, and a menu that folds to icons, and every page follows. Every control does what it says: lists filter, sort and page, forms check what was typed, wizards move between their steps.",
    ],
    files: ["PHP (.php)", "Blade views (.blade.php)", "JavaScript (.js)", "CSS (Tailwind CSS 4)", "SVG and WebP images", "JSON configuration (composer.json, package.json)", "Markdown guides: README.md, AGENTS.md and MIDONE.md", "HTML documentation (documentation/index.html)"],
    credits: [["Laravel", "https://laravel.com", "MIT"], ["TailwindMerge for PHP", "https://github.com/gehrisandro/tailwind-merge-php", "MIT"]],
    builtWith: ["Laravel 13", "Blade views and Blade components", "PHP 8.3 or newer", "Vite 8", "Tailwind CSS 4", "Chart.js 4", "Midone UI components"],
    setup: { needs: "PHP 8.3 or newer, Composer and Node.js 22 or newer", commands: "composer install\ncp .env.example .env\nphp artisan key:generate\nnpm install\ncomposer run dev", opens: "http://127.0.0.1:8000" },
    structure: "app/\n  Demo/                each page's demo data: swap for your models\nconfig/rocketman.php   the theme, the menu, the quick search and the bell\nroutes/web.php         every page's address, view and data\nresources/views/\n  pages/               one Blade view per page\n  components/ui/       the Midone UI components: <x-ui.button>, ...\n  components/rocket/   the card and the template's pieces",
    deploy: "`npm run build` compiles the styles and scripts into `public/build/`, so the server needs only PHP 8.3 and Composer, no Node.js. Then `composer install`, your `.env` and `php artisan key:generate`, as on any Laravel app.",
    specs: [["Framework", "Laravel 13"], ["Views", "Blade"], ["Language", "PHP 8.3+"], ["Build", "Vite 8"], ["Styling", "Tailwind CSS 4"], ["Charts", "Chart.js 4"], ["Files", "PHP, Blade, JS, CSS"]],
    tags: ["laravel", "blade", "php", "admin dashboard", "tailwind css", "vite"],
  },
  {
    id: "tailwise-vue", family: "tailwise", stack: "vue", name: "Tailwise Vue", title: "Tailwise Vue: Admin Dashboard Template", keyword: "Vue admin dashboard template", theme: "tailwise",
    tagline: "The Tailwise admin dashboard in Vue 3 and TypeScript: 48 pages, eight dashboards, eleven themes, light and dark.",
    created: "Jan 2024",
    keyFeatures: ["48 Vue 3 pages in TypeScript and Tailwind 4", "11 themes and 18 colour schemes, light and dark", "AGENTS.md guides for Claude Code and Cursor"],
    about: [
      "Tailwise Vue is a Vue admin dashboard template built with Vue 3.5, Vue Router 5, TypeScript and Vite 8, styled with Tailwind CSS 4 on Midone UI's components. Every page is a single-file component with script setup, and each one loads only when it is opened.",
      "It is the back office of a business in 48 pages: eight dashboards (e-commerce, CRM, hospital, factory, banking, cafe, crypto and hotel), an inbox, a file manager, a point of sale, a chat and a calendar, three pages of widgets, users and departments, a profile, ten settings pages, billing and an invoice, a shop's categories, products, transactions, sellers and reviews, and the sign-in pages.",
      "Pick one of eleven themes (six with the menu down the side, five with it across the top), one of 18 colour schemes and light or dark, and every page, chart and map follows. Every control does what it says: lists filter, sort and page, forms check what was typed, dialogs open and close.",
    ],
    files: ["Vue single-file components (.vue)", "TypeScript (.ts)", "CSS (Tailwind CSS 4)", "SVG and WebP images", "JSON configuration", "Markdown guides: README.md, AGENTS.md and MIDONE.md", "HTML documentation (documentation/index.html)"],
    credits: [],
    builtWith: ["Vue 3.5 with script setup", "Vue Router 5, each page loaded on demand", "TypeScript 6", "Vite 8", "Tailwind CSS 4", "Chart.js 4 and MapLibre GL", "Midone UI components"],
    setup: { needs: "Node.js 22 or newer", commands: "npm install\nnpm run dev", opens: "http://localhost:5173" },
    structure: "src/\n  pages/           every page, grouped like the menu\n  layouts/         the side and top frames, each theme's classes\n  components/ui/   the Midone UI components\n  components/      the card and the template's pieces\n  data/            the sample data\n  menu.ts          the menu: groups, entries, icons\n  router.ts        which page each address opens",
    deploy: "`npm run build` makes a static site in `dist/` that any host serves: Netlify, Vercel, Cloudflare Pages, nginx or Apache, at a domain's root or in a folder. It is a single-page app, so have the host answer every address with `index.html`. The build checks the TypeScript first, so a mistake stops it before it reaches your visitors.",
    specs: [["Framework", "Vue 3.5"], ["Router", "Vue Router 5"], ["Language", "TypeScript 6"], ["Build", "Vite 8"], ["Styling", "Tailwind CSS 4"], ["Charts", "Chart.js 4"], ["Files", "Vue, TS, CSS"]],
    tags: ["vue", "vue 3", "typescript", "admin dashboard", "tailwind css", "vite"],
  },
  {
    id: "tailwise-react", family: "tailwise", stack: "react", name: "Tailwise React", title: "Tailwise React: Admin Dashboard Template", keyword: "React admin dashboard template", theme: "tailwise",
    tagline: "The Tailwise admin dashboard in React 19 and TypeScript: 48 pages, eight dashboards, eleven themes, light and dark.",
    created: "Oct 2023",
    keyFeatures: ["48 React 19 pages in TypeScript and Tailwind", "11 themes and 18 colour schemes, light and dark", "AGENTS.md guides for Claude Code and Cursor"],
    about: [
      "Tailwise React is a React admin dashboard template built with React 19, React Router 8, TypeScript and Vite 8, styled with Tailwind CSS 4 on Midone UI's components. Pages are plain function components and hooks, and each one loads only when it is opened.",
      "It is the back office of a business in 48 pages: eight dashboards (e-commerce, CRM, hospital, factory, banking, cafe, crypto and hotel), an inbox, a file manager, a point of sale, a chat and a calendar, three pages of widgets, users and departments, a profile, ten settings pages, billing and an invoice, a shop's categories, products, transactions, sellers and reviews, and the sign-in pages.",
      "Pick one of eleven themes (six with the menu down the side, five with it across the top), one of 18 colour schemes and light or dark, and every page, chart and map follows. Every control does what it says: lists filter, sort and page, forms check what was typed, dialogs open and close.",
    ],
    files: ["React components (.tsx)", "TypeScript (.ts)", "CSS (Tailwind CSS 4)", "SVG and WebP images", "JSON configuration", "Markdown guides: README.md, AGENTS.md and MIDONE.md", "HTML documentation (documentation/index.html)"],
    credits: [],
    builtWith: ["React 19, function components and hooks", "React Router 8, each page loaded on demand", "TypeScript 6", "Vite 8", "Tailwind CSS 4", "Chart.js 4 and MapLibre GL", "Midone UI components"],
    setup: { needs: "Node.js 22 or newer", commands: "npm install\nnpm run dev", opens: "http://localhost:5173" },
    structure: "src/\n  pages/           every page, grouped like the menu\n  layouts/         the side and top frames, each theme's classes\n  components/ui/   the Midone UI components\n  components/      the card and the template's pieces\n  data/            the sample data\n  menu.ts          the menu: groups, entries, icons\n  router.tsx       which page each address opens",
    deploy: "`npm run build` makes a static site in `dist/` that any host serves: Netlify, Vercel, Cloudflare Pages, nginx or Apache, at a domain's root or in a folder. It is a single-page app, so have the host answer every address with `index.html`. The build checks the TypeScript first, so a mistake stops it before it reaches your visitors.",
    specs: [["Framework", "React 19"], ["Router", "React Router 8"], ["Language", "TypeScript 6"], ["Build", "Vite 8"], ["Styling", "Tailwind CSS 4"], ["Charts", "Chart.js 4"], ["Files", "TSX, TS, CSS"]],
    tags: ["react", "react 19", "typescript", "admin dashboard", "tailwind css", "vite"],
  },
  {
    id: "tailwise-html", family: "tailwise", stack: "html", name: "Tailwise HTML", title: "Tailwise HTML: Admin Dashboard Template", keyword: "HTML admin dashboard template", theme: "tailwise",
    tagline: "The Tailwise admin dashboard as HTML pages with Alpine.js, ready for any backend: 48 pages, eleven themes, light and dark.",
    created: "Dec 2023",
    keyFeatures: ["48 HTML pages with Alpine.js, any backend", "11 themes and 18 colour schemes, light and dark", "AGENTS.md guides for Claude Code and Cursor"],
    about: [
      "Tailwise HTML is an HTML admin dashboard template: 48 pages built as Nunjucks templates into plain HTML files, with Alpine.js for what changes on the page, styled with Tailwind CSS 4 on Midone UI's components. There is no app framework to learn, so the pages fit Django, Rails, Go, PHP or any other backend.",
      "It is the back office of a business in 48 pages: eight dashboards (e-commerce, CRM, hospital, factory, banking, cafe, crypto and hotel), an inbox, a file manager, a point of sale, a chat and a calendar, three pages of widgets, users and departments, a profile, ten settings pages, billing and an invoice, a shop's categories, products, transactions, sellers and reviews, and the sign-in pages.",
      "Pick one of eleven themes (six with the menu down the side, five with it across the top), one of 18 colour schemes and light or dark, and every page, chart and map follows. Every control does what it says: lists filter, sort and page, forms check what was typed, dialogs open and close.",
    ],
    files: ["HTML pages (.html)", "Nunjucks templates (.njk)", "JavaScript with Alpine.js (.js)", "CSS (Tailwind CSS 4)", "SVG and WebP images", "Markdown guides: README.md and AGENTS.md", "HTML documentation (documentation/index.html)"],
    credits: [["Nunjucks", "https://mozilla.github.io/nunjucks/", "BSD-2-Clause"], ["Alpine.js", "https://alpinejs.dev", "MIT"]],
    builtWith: ["HTML pages, each a real file", "Nunjucks templates for the shared frame", "Alpine.js 3", "Vite 8", "Tailwind CSS 4", "Chart.js 4 and MapLibre GL", "Midone UI components"],
    setup: { needs: "Node.js 22 or newer", commands: "npm install\nnpm run dev", opens: "http://localhost:5173" },
    structure: "src/\n  index.html          the E-Commerce dashboard\n  crm/index.html      every page in a folder named like its address\n  _components/lib/\n    pages/            each page's markup (.njk) and state (.js)\n    layouts/          the side and top frames, each theme's classes\n    components/ui/    the Midone UI components\n    menu.js           the menu: groups, entries, icons\n  lib/data/           the sample data",
    deploy: "`npm run build` writes every page as a plain HTML file in `dist/`, with its styles and scripts and a `404.html`. Upload it to any host that serves files, at a domain's root or in a folder (`npm run build -- --base=/admin/`). Every page is a real file, so no server rules are needed.",
    specs: [["Framework", "Alpine.js 3"], ["Templates", "Nunjucks"], ["Build", "Vite 8"], ["Styling", "Tailwind CSS 4"], ["Charts", "Chart.js 4"], ["Files", "HTML, JS, CSS"]],
    tags: ["html", "alpine.js", "javascript", "admin dashboard", "tailwind css", "any backend"],
  },
  {
    id: "tailwise-laravel", family: "tailwise", stack: "laravel", name: "Tailwise Laravel", title: "Tailwise Laravel: Admin Dashboard Template", keyword: "Laravel admin dashboard template", theme: "tailwise",
    tagline: "The Tailwise admin dashboard in Laravel 13, Blade and Alpine.js: 48 pages, eleven themes, with no database needed to start.",
    created: "Oct 2023",
    keyFeatures: ["48 Laravel 13 Blade pages, no database needed", "11 themes and 18 colour schemes, light and dark", "AGENTS.md guides for Claude Code and Cursor"],
    about: [
      "Tailwise Laravel is a Laravel admin dashboard template built with Laravel 13, Blade views and Alpine.js, styled with Tailwind CSS 4 on Midone UI's components and built with Vite 8. Every page is a Blade view with its route, and it runs with no database: pass your own data to a page from its route when you are ready.",
      "It is the back office of a business in 48 pages: eight dashboards (e-commerce, CRM, hospital, factory, banking, cafe, crypto and hotel), an inbox, a file manager, a point of sale, a chat and a calendar, three pages of widgets, users and departments, a profile, ten settings pages, billing and an invoice, a shop's categories, products, transactions, sellers and reviews, and the sign-in pages.",
      "Pick one of eleven themes (six with the menu down the side, five with it across the top), one of 18 colour schemes and light or dark, and every page, chart and map follows. Every control does what it says: lists filter, sort and page, forms check what was typed, dialogs open and close.",
    ],
    files: ["PHP (.php)", "Blade views (.blade.php)", "JavaScript with Alpine.js (.js)", "CSS (Tailwind CSS 4)", "SVG and WebP images", "JSON configuration (composer.json, package.json)", "Markdown guides: README.md and AGENTS.md", "HTML documentation (documentation/index.html)"],
    credits: [["Laravel", "https://laravel.com", "MIT"], ["Alpine.js", "https://alpinejs.dev", "MIT"]],
    builtWith: ["Laravel 13", "Blade views", "Alpine.js 3", "PHP 8.3 or newer", "Vite 8", "Tailwind CSS 4", "Midone UI components"],
    setup: { needs: "PHP 8.3 or newer, Composer and Node.js 22 or newer", commands: "composer install\ncp .env.example .env\nphp artisan key:generate\nnpm install\ncomposer run dev", opens: "http://127.0.0.1:8000" },
    structure: "routes/web.php        every page's address and view\nresources/views/\n  pages/              one Blade view per page\n  parts/lib/pages/    each page's markup\n  parts/lib/layouts/  the side and top frames\nresources/js/\n  _components/lib/    each part's state, the menu, the themes\n  lib/data/           the sample data",
    deploy: "`npm run build` compiles the styles and scripts into `public/build/`, so the server needs only PHP 8.3 and Composer, no Node.js. Then `composer install`, your `.env` and `php artisan key:generate`, as on any Laravel app. It needs no database to run.",
    specs: [["Framework", "Laravel 13"], ["Views", "Blade"], ["Interactivity", "Alpine.js 3"], ["Language", "PHP 8.3+"], ["Build", "Vite 8"], ["Styling", "Tailwind CSS 4"], ["Files", "PHP, Blade, JS, CSS"]],
    tags: ["laravel", "blade", "alpine.js", "php", "admin dashboard", "tailwind css"],
  },
  {
    id: "octarine-react", family: "octarine", stack: "react", name: "Octarine React", title: "Octarine React: Web Desktop Template", keyword: "React web desktop template", theme: "octarine",
    tagline: "A desktop that runs in the browser, in React 19 and TypeScript: windows, a Dock, a file system and 33 apps that work.",
    created: "Dec 2024",
    keyFeatures: ["33 working apps in React 19 and TypeScript", "Windows, a Dock and a real file system", "Every app fits the window it is in"],
    about: [
      "Octarine React is a web desktop template built with React 19, TypeScript and Vite 8, styled with Tailwind CSS 4 on Midone UI's components. It is not an operating system: it is a web app that looks and works like a desktop, with windows that open, move, resize, zoom and stack, a Dock, a Start menu with search, a menu bar and a lock screen.",
      "Underneath is a file system modeled on a real one: folders and files you create, rename, copy and move, dragged and dropped between the desktop, the File Manager and the apps, with a trash. Every app opens in its own window and loads only when it is opened, and every app is laid out for the window it is in, wide or narrow.",
      "It comes with 33 apps that work and keep what you do on the device: ten in every pack (Mail, Notes, Music, Clock, Calendar, Calculator, File Manager, Settings, Documentation and Bug Report) and three packs for a line of work. Markets is a trading desk on a simulated live market, Sentinel a bank's fraud and security desk, Campus a student's term at university. Switch packs in Settings, or make your own: a pack is a list of apps.",
    ],
    files: ["React components (.tsx)", "TypeScript (.ts)", "CSS (Tailwind CSS 4)", "SVG, PNG and WebP images", "JSON configuration", "Markdown guides: README.md, AGENTS.md and MIDONE.md"],
    credits: [["dnd-kit", "https://dndkit.com", "MIT"], ["react-rnd", "https://github.com/bokuweb/react-rnd", "MIT"], ["Motion", "https://motion.dev", "MIT"], ["Zustand", "https://zustand.docs.pmnd.rs", "MIT"]],
    builtWith: ["React 19, function components and hooks", "TypeScript 5.9", "Vite 8, each app loaded when it opens", "Tailwind CSS 4", "Zustand 5 for the desktop's and each app's state", "dnd-kit for drag and drop, react-rnd for the windows", "Midone UI components"],
    setup: { needs: "Node.js 22 or newer", commands: "npm install\nnpm run dev", opens: "http://localhost:5173" },
    structure: "src/\n  applications/   one folder per app (Mail, Watchlist, Courses, ...)\n  components/     the desktop: windows, Dock, Start, the file system\n  components/ui/  the Midone UI components\n  stores/         the desktop's state: apps, files, settings\n  markets/        a pack's data and engine (sentinel/, campus/ too)\n  packs.ts        which apps each pack puts on the desktop",
    deploy: "`npm run build` makes a static site in `dist/` that any host serves: Netlify, Vercel, Cloudflare Pages, nginx or Apache. It is a single-page app, so have the host answer every address with `index.html`; to serve it from a folder, build with `DEMO_BASE=/folder/`. A tab left open across a new deploy reloads itself the first time it opens an app.",
    specs: [["Framework", "React 19"], ["Language", "TypeScript 5.9"], ["Build", "Vite 8"], ["Styling", "Tailwind CSS 4"], ["State", "Zustand 5"], ["Files", "TSX, TS, CSS"]],
    tags: ["react", "react 19", "typescript", "web desktop", "desktop ui", "tailwind css", "vite"],
  },
  {
    id: "bryo-vue", family: "bryo", stack: "vue", name: "Bryo Vue", title: "Bryo Vue: AI-ready Admin Dashboard Template", keyword: "Vue admin dashboard template", theme: "bryo",
    tagline: "The AI-ready admin in Vue 3, Pinia and TypeScript: 91 pages on one set of records, Ask AI, approvals, 40 menu layouts, light and dark.",
    created: "Jan 2027",
    keyFeatures: ["91 Vue 3 pages on one set of records", "Ask AI and approvals that really work", "Guides and tests for your AI coding tools"],
    about: [
      "Bryo Vue is a Vue admin dashboard template built with Vue 3.5, Vue Router, Pinia, TypeScript and Vite 8, styled with Tailwind CSS 4 on Midone UI's components. It runs a whole company, Fernway, a maker of remote-work gear with a store, a SaaS, an academy, a delivery fleet, finance and its people, and its 91 pages read the same records: an order placed in the checkout shows on the orders list, the dashboards, the customer, logistics and finance.",
      "It brings the patterns an AI-era product needs, working: Ask AI on every page answers from the records and acts only after a confirm, eight agents file their work in Approvals for a person, each dashboard opens with what stands out, lists read a sentence as filters, and forms fill themselves from an email or a receipt. It ships without a model; each feature has one place to plug yours in.",
      "Around them, the SaaS base: workspace settings, plan and usage, an audit log written from every change, API keys, webhooks, roles and View as a role. Every record has a zod schema, so pointing an area at your own REST API is a setting, and the tests that come with it open every page in light, dark, at phone width and right to left, with axe checking WCAG AA.",
    ],
    files: ["Vue single-file components (.vue)", "TypeScript (.ts)", "CSS (Tailwind CSS 4)", "SVG images", "JSON configuration", "Markdown guides: README.md, AGENTS.md, CLAUDE.md, MIDONE.md and the bryo-ui skill", "HTML documentation (documentation/index.html)"],
    credits: [],
    builtWith: ["Vue 3.5 with script setup", "Vue Router 5 and Pinia 4", "TypeScript 6, strict", "Vite 8", "Tailwind CSS 4", "zod schemas for every record", "Vitest and Playwright with axe", "Midone UI components"],
    setup: { needs: "Node.js 22 or newer", commands: "npm install\nnpm run dev", opens: "http://localhost:5240" },
    structure: "src/\n  pages/           every page, grouped like the menu\n  data/            the records, one file per area, and their schemas\n  stores/          every change a page makes\n  components/ui/   the Midone UI components\n  components/      Bryo's own pieces and Ask AI\n  layouts/         the admin frame and its 40 menu layouts\n  nav.ts           the menu\n  router.ts        which page each address opens",
    deploy: "`npm run build` checks the types, then makes a static site in `dist/` that any host serves: Netlify, Vercel, Cloudflare Pages, nginx or Apache, at a domain's root or in a folder (`--base`). It is a single-page app, so have the host answer every address with `index.html`. Set `VITE_API_URL` to read and write your own REST API instead of the sample world.",
    specs: [["Framework", "Vue 3.5"], ["State", "Pinia 4"], ["Language", "TypeScript 6"], ["Build", "Vite 8"], ["Styling", "Tailwind CSS 4"], ["Tests", "Vitest, Playwright"], ["Files", "Vue, TS, CSS"]],
    tags: ["vue", "vue 3", "pinia", "typescript", "admin dashboard", "ai", "tailwind css"],
  },
  {
    id: "bryo-react", family: "bryo", stack: "react", name: "Bryo React", title: "Bryo React: AI-ready Admin Dashboard Template", keyword: "React admin dashboard template", theme: "bryo",
    tagline: "The AI-ready admin in React 19 and TypeScript: 91 pages on one set of records, Ask AI, approvals, 40 menu layouts, light and dark.",
    created: "Jan 2027",
    keyFeatures: ["91 React 19 pages on one set of records", "Ask AI and approvals that really work", "Guides and tests for your AI coding tools"],
    about: [
      "Bryo React is a React admin dashboard template built with React 19, React Router 8, TypeScript and Vite 8, styled with Tailwind CSS 4 on Midone UI's components. It runs a whole company, Fernway, with a store, a SaaS, an academy, a delivery fleet, finance and its people, and its 91 pages read the same records, so a change on one page shows on every page that uses it.",
      "State lives in reactive records, as with MobX: components wrapped in `observer` re-render when what they read changes, and every change goes through a store. Ask AI answers from the records on every page and acts only after a confirm, agents file their work in Approvals, dashboards open with what stands out, lists read a sentence as filters, and forms fill themselves from an email or a receipt.",
      "The SaaS base is there too: workspace settings, plan and usage, an audit log, API keys, webhooks and roles. Every record has a zod schema ready for your own REST API, and the tests open every page in light, dark, at phone width and right to left, with axe checking WCAG AA.",
    ],
    files: ["React components (.tsx)", "TypeScript (.ts)", "CSS (Tailwind CSS 4)", "SVG images", "JSON configuration", "Markdown guides: README.md, AGENTS.md, CLAUDE.md, MIDONE.md and the bryo-ui skill", "HTML documentation (documentation/index.html)"],
    credits: [],
    builtWith: ["React 19", "React Router 8, each page loaded on demand", "TypeScript 6, strict", "Vite 8", "Tailwind CSS 4", "zod schemas for every record", "Vitest and Playwright with axe", "Midone UI components"],
    setup: { needs: "Node.js 22 or newer", commands: "npm install\nnpm run dev", opens: "http://localhost:5250" },
    structure: "src/\n  pages/           every page, grouped like the menu\n  data/            the records, one file per area, and their schemas\n  stores/          every change a page makes\n  components/ui/   the Midone UI components\n  components/      Bryo's own pieces and Ask AI\n  layouts/         the admin frame and its 40 menu layouts\n  nav.ts           the menu\n  router.tsx       which page each address opens",
    deploy: "`npm run build` checks the types, then makes a static site in `dist/` that any host serves: Netlify, Vercel, Cloudflare Pages, nginx or Apache, at a domain's root or in a folder (`--base`). It is a single-page app, so have the host answer every address with `index.html`. Set `VITE_API_URL` to read and write your own REST API instead of the sample world.",
    specs: [["Framework", "React 19"], ["Router", "React Router 8"], ["Language", "TypeScript 6"], ["Build", "Vite 8"], ["Styling", "Tailwind CSS 4"], ["Tests", "Vitest, Playwright"], ["Files", "TSX, TS, CSS"]],
    tags: ["react", "react 19", "typescript", "admin dashboard", "ai", "tailwind css", "vite"],
  },
  {
    id: "bryo-next", family: "bryo", stack: "next", name: "Bryo Next.js", title: "Bryo Next.js: AI-ready Admin Dashboard Template", keyword: "Next.js admin dashboard template", theme: "bryo",
    tagline: "The AI-ready admin on the Next.js 16 App Router: 91 pages on one set of records, Ask AI, approvals, 40 menu layouts, light and dark.",
    created: "Jan 2027",
    keyFeatures: ["91 Next.js 16 pages on the App Router", "Ask AI and approvals that really work", "Guides and tests for your AI coding tools"],
    about: [
      "Bryo Next.js is a Next.js admin dashboard template on the App Router, with React 19 and TypeScript, styled with Tailwind CSS 4 on Midone UI's components. Each of its 91 pages is a route of its own, and they all read the same records of one company, Fernway, so a change on one page shows on every page that uses it.",
      "Ask AI answers from the records on every page and acts only after a confirm, agents file their work in Approvals for a person, dashboards open with what stands out, lists read a sentence as filters, and forms fill themselves from an email or a receipt. It ships without a model; each feature has one place to plug yours in.",
      "The SaaS base comes with it: workspace settings, plan and usage, an audit log, API keys, webhooks and roles. Every record has a zod schema ready for your own REST API (`NEXT_PUBLIC_API_URL`), and the tests open every page in light, dark, at phone width and right to left, with axe checking WCAG AA.",
    ],
    files: ["React components (.tsx)", "App Router pages (page.tsx)", "TypeScript (.ts)", "CSS (Tailwind CSS 4)", "SVG images", "Markdown guides: README.md, AGENTS.md, CLAUDE.md, MIDONE.md and the bryo-ui skill", "HTML documentation (documentation/index.html)"],
    credits: [],
    builtWith: ["Next.js 16, the App Router", "React 19", "TypeScript 6, strict", "Tailwind CSS 4", "zod schemas for every record", "Vitest and Playwright with axe", "Midone UI components"],
    setup: { needs: "Node.js 22 or newer", commands: "npm install\nnpm run dev", opens: "http://localhost:5260" },
    structure: "src/\n  app/             a page.tsx per address, (admin) and (bare)\n  views/           every page, grouped like the menu\n  data/            the records, one file per area, and their schemas\n  stores/          every change a page makes\n  components/ui/   the Midone UI components\n  components/      Bryo's own pieces and Ask AI\n  layouts/         the admin frame and its 40 menu layouts\n  nav.ts           the menu",
    deploy: "`npm run build` builds the app to `.next/` and `npm start` serves it. Host it where Next.js runs: Vercel, with nothing to set, or Node.js on your own server behind nginx. Set `NEXT_PUBLIC_API_URL` before building to read and write your own REST API instead of the sample world.",
    specs: [["Framework", "Next.js 16"], ["Router", "App Router"], ["UI", "React 19"], ["Language", "TypeScript 6"], ["Styling", "Tailwind CSS 4"], ["Tests", "Vitest, Playwright"], ["Files", "TSX, TS, CSS"]],
    tags: ["nextjs", "next.js 16", "react", "typescript", "admin dashboard", "ai", "tailwind css"],
  },
  {
    id: "bryo-laravel", family: "bryo", stack: "laravel", name: "Bryo Laravel", title: "Bryo Laravel: AI-ready Admin Dashboard Template", keyword: "Laravel admin dashboard template", theme: "bryo",
    tagline: "The AI-ready admin on Laravel 13, Inertia and Vue: 91 pages, a REST API for the records, Ask AI, approvals, light and dark.",
    created: "Jan 2027",
    keyFeatures: ["91 Inertia pages and a REST API", "Ask AI and approvals that really work", "Guides and tests for your AI coding tools"],
    about: [
      "Bryo Laravel is a Laravel admin dashboard template on Laravel 13 and Inertia, its pages in Vue 3.5, Pinia and TypeScript, styled with Tailwind CSS 4 on Midone UI's components. Laravel keeps the records of one whole company, Fernway, in its database, about 26,000 of them after `php artisan migrate --seed`, and serves them to the 91 pages through a REST API.",
      "The API checks every record against its JSON Schema, written from the same zod schemas the pages use, so it refuses exactly what the app would. Move a collection to tables of your own by answering the same JSON from your controller, one area at a time.",
      "On top: Ask AI answers from the records on every page and acts only after a confirm, agents file their work in Approvals, dashboards open with what stands out, lists read a sentence as filters, and forms fill themselves from an email or a receipt. The SaaS base, the 40 menu layouts, light and dark, and the tests (the API's in PHPUnit, the pages' in Playwright with axe) come with it.",
    ],
    files: ["Vue single-file components (.vue)", "TypeScript (.ts)", "PHP (Laravel 13)", "JSON Schemas and seed data", "CSS (Tailwind CSS 4)", "Markdown guides: README.md, AGENTS.md, CLAUDE.md, MIDONE.md and the bryo-ui skill", "HTML documentation (documentation/index.html)"],
    credits: [],
    builtWith: ["Laravel 13", "Inertia 3 with Vue 3.5 and Pinia 4", "TypeScript 6, strict", "Vite 8", "Tailwind CSS 4", "A REST API checked by JSON Schema", "PHPUnit, Vitest and Playwright with axe", "Midone UI components"],
    setup: { needs: "PHP 8.3, Composer and Node.js 22 or newer", commands: "composer install && npm install\ncp .env.example .env && php artisan key:generate\ntouch database/database.sqlite && php artisan migrate --seed\nphp artisan serve\nnpm run dev", opens: "http://localhost:8000" },
    structure: "app/Http/Controllers/Api/   the records API\nroutes/\n  pages.php        a route per page\n  api.php          the records API\nresources/\n  js/pages/        every page, grouped like the menu\n  js/data/         the collections and their schemas\n  js/stores/       every change a page makes\n  schemas/         the JSON Schemas the API checks\ndatabase/seeders/  the sample records",
    deploy: "Build the pages with `npm run build` where you have Node.js and upload `public/build` with the code; the server needs PHP 8.3 and Composer, not Node.js. Then `composer install --no-dev`, `php artisan migrate --force` and the config and route caches. It runs on SQLite out of the box. Put your own authorization in front of the records API before it faces the internet.",
    specs: [["Framework", "Laravel 13"], ["Pages", "Inertia 3, Vue 3.5"], ["Language", "PHP 8.3, TypeScript 6"], ["Build", "Vite 8"], ["Styling", "Tailwind CSS 4"], ["Database", "SQLite out of the box"], ["Files", "PHP, Vue, TS, CSS"]],
    tags: ["laravel", "laravel 13", "inertia", "vue", "admin dashboard", "ai", "tailwind css"],
  },
];

/** The 45 pages every template has, in the groups its menu shows them in. */
export const PAGE_GROUPS: [string, string[]][] = [
  ["Dashboards", ["Analytics", "Sales", "Finance", "Projects"]],
  ["Commerce", ["Products", "Add product", "Categories", "Orders", "Order detail", "Sellers", "Seller profile", "Reviews", "Point of sale"]],
  ["Workspace", ["Inbox", "Chat", "Calendar", "File manager"]],
  ["Users", ["Cards", "Grid", "List"]],
  ["Profile", ["Overview", "Projects", "Activity"]],
  ["Account", ["Settings", "Password"]],
  ["Blog", ["Grid", "List", "Article", "Post editor"]],
  ["Pricing", ["Plans", "Comparison"]],
  ["Invoice", ["Classic", "Detailed"]],
  ["FAQ", ["Accordion", "Search", "Topics"]],
  ["Wizard", ["Steps", "Split", "Compact"]],
  ["Records", ["List", "Form"]],
  ["Sign in", ["Sign in", "Sign up"]],
  ["Other", ["Not found", "Coming soon"]],
];

/** What every template is built on, as its README's credits list them: [name, link, licence]. */
export const CREDITS: [string, string, string][] = [
  ["Midone UI", "https://midone-ui.com", "MIT"],
  ["Zag state machines", "https://zagjs.com", "MIT"],
  ["Tailwind CSS", "https://tailwindcss.com", "MIT"],
  ["Lucide icons", "https://lucide.dev", "ISC"],
  ["Chart.js", "https://www.chartjs.org", "MIT"],
  ["MapLibre GL JS", "https://maplibre.org", "BSD-3-Clause; map tiles from OpenFreeMap, data © OpenStreetMap contributors"],
  ["Notionists avatars by Zoish, drawn with DiceBear", "https://www.dicebear.com/styles/notionists", "CC0 1.0"],
];

/** What every template does, for its page's feature list. */
export const FEATURES = [
  "45 finished pages you can copy, change or delete",
  "Four themes: Rubick, Icewall, Tinker and Enigma",
  "A side menu or a top menu in every theme",
  "Light and dark mode on every page",
  "Six colours to pick from, set in one place",
  "Laid out for phones, tablets and wide screens",
  "Quick search across every page (Ctrl K)",
  "Charts and maps that follow the theme's colours",
  "Midone UI components as files you own",
  "AGENTS.md and MIDONE.md for AI coding tools",
  "A step-by-step guide, from installing to deploying",
];

/** Shared by every template's details table. */
export const COMMON_SPECS: [string, string][] = [
  ["Pages", "45"],
  ["Themes", "4, light and dark"],
  ["Menus", "Side and top"],
  ["Layout", "Responsive"],
  ["Browsers", "Chrome, Safari, Firefox, Edge"],
];
export const LAST_UPDATE = "12 Dec 2026";

/** How many stacks the templates come in (STACKS: Vue, React, Next.js, Svelte, HTML, Laravel); Next.js is Kez's only. */
export const STACK_COUNT = 6;

/** The 172 pages every Kez template has, in its apps and the workspace they share. */
export const KEZ_PAGE_GROUPS: [string, string[]][] = [
  ["Billing", ["Overview", "Customers", "Customer details", "Subscriptions", "Subscription details", "Invoices", "Invoice details", "Payments", "Credits", "Products", "Product details", "Plans", "Price builder", "Usage", "Meter events", "Revenue analytics", "Settings", "Help"]],
  ["Workforce", ["Overview", "Schedule", "Time tracking", "Timesheets", "Leave", "Payroll", "Reports", "Employees", "Employee details", "Teams and locations", "Availability", "Settings", "Help"]],
  ["Energy installs", ["Overview", "Planning", "Leads", "Lead details", "Customers", "Customer details", "Quotations", "Quote details", "System design", "Agreements", "Agreement details", "Projects", "Project details", "Work orders", "Installations", "Inventory", "Products and systems", "Service", "Invoices", "Reports", "Settings", "Help"]],
  ["Resource planning", ["Overview", "Schedule", "Requests", "People", "Person details", "Projects", "Project details", "Skills", "Forecast", "Utilization", "Settings", "Help"]],
  ["CRM", ["Overview", "Pipeline", "Deals", "Deal details", "Quotes", "Activities", "Companies", "Company details", "Contacts", "Contact details", "Forecast", "Settings", "Help"]],
  ["Inventory", ["Overview", "Reorder", "Items", "Item details", "Stock levels", "Transfers", "Stock counts", "Purchase orders", "Purchase order details", "Suppliers", "Reports", "Settings", "Help"]],
  ["Mail", ["Mailbox", "Conversation", "Label", "Conversation in a label", "Search", "Settings", "Help"]],
  ["Calendar", ["Month", "Week", "Day", "Agenda", "Booking link", "Settings", "Help"]],
  ["AI Chat", ["Chats", "New chat", "Prompt library", "Knowledge", "Models", "Usage", "Settings", "Help"]],
  ["Todo", ["My tasks", "Board", "Projects", "Project details", "Settings", "Help"]],
  ["Retail", ["Overview", "Register", "Orders", "Order details", "Customers", "Promotions", "Products", "Product details", "Reports", "Settings", "Help"]],
  ["Real estate", ["Overview", "Listings", "Listing details", "Viewings", "Offers", "Clients", "Agents", "Settings", "Help"]],
  ["Account", ["Profile", "Overview", "Appearance", "Notifications", "Security", "Security log", "Integrations", "API keys", "Billing", "Plans", "Backup", "Advanced", "Enterprise", "Company"]],
  ["Team", ["Get started", "Members", "Teams", "Team details", "Roles", "Import"]],
  ["Profiles", ["People", "Person", "Company", "Projects", "Activity"]],
  ["Sign in", ["Sign in", "Sign up", "Forgot password", "Reset password", "Two-factor"]],
  ["Other", ["Blocks", "Not found", "Server error"]],
];

/** The 25 pages every Rocketman template has, in the groups its menu shows them in. */
export const ROCKETMAN_PAGE_GROUPS: [string, string[]][] = [
  ["Dashboards", ["Overview 1", "Overview 2"]],
  ["Apps", ["Calendar", "Chat", "File manager"]],
  ["Email", ["Inbox", "Email detail", "Compose"]],
  ["E-commerce", ["Products", "Product detail", "Orders", "Order detail"]],
  ["Customers", ["Customer list", "Add customer"]],
  ["Pages", ["Profile", "Pricing", "Invoice", "FAQ", "Timeline"]],
  ["Wizards", ["Steps in a line", "Steps down the side", "Progress bar"]],
  ["Sign in", ["Login", "Register"]],
  ["Other", ["Not found"]],
];

/** The 48 pages every Tailwise template has, in the groups its menu shows them in. */
export const TAILWISE_PAGE_GROUPS: [string, string[]][] = [
  ["Dashboards", ["E-Commerce", "CRM", "Hospital", "Factory", "Banking", "Cafe", "Crypto", "Hotel"]],
  ["Apps", ["Inbox", "File manager list", "File manager grid", "Point of sale", "Chat", "Calendar"]],
  ["Widgets", ["Creative", "Dynamic", "Interactive"]],
  ["Users", ["Users", "Departments", "Add user"]],
  ["Profile", ["Overview", "Events", "Achievements", "Contacts", "Default"]],
  ["Settings", ["Profile info", "Email", "Security", "Preferences", "Two-factor", "Devices", "Notifications", "Connected services", "Social links", "Deactivation"]],
  ["Account", ["Billing", "Invoice"]],
  ["E-commerce", ["Categories", "Add product", "Product list", "Product grid", "Transactions", "Transaction detail", "Sellers", "Seller detail", "Reviews"]],
  ["Sign in", ["Login", "Register"]],
];

/** Octarine's 33 apps: ten in every pack, then each pack's own, and the pages around the desktop. */
export const OCTARINE_PAGE_GROUPS: [string, string[]][] = [
  ["In every pack", ["File Manager", "Mail", "Notes", "Music", "Clock", "Calendar", "Calculator", "Settings", "Documentation", "Bug Report"]],
  ["Markets", ["Watchlist", "Chart", "Trade", "Portfolio", "Screener", "News", "Alerts"]],
  ["Sentinel", ["Transactions", "Alert Queue", "Cases", "Threat Map", "Console", "Rules", "Access Review", "Audit Trail"]],
  ["Campus", ["Courses", "Schedule", "Assignments", "Lectures", "Grades", "Library", "Forum", "Messages"]],
  ["Around the desktop", ["Sign in", "Sign up", "Forgot password", "Reset password", "Verify email", "Lock screen"]],
];

/** Bryo's 91 pages, as its side menu groups them. */
export const BRYO_PAGE_GROUPS: [string, string[]][] = [
  ["Dashboards", ["Analytics", "CRM", "eCommerce", "Logistics", "Academy", "Finance", "AI usage"]],
  ["Apps", ["Email", "Email thread", "Chat", "Calendar", "Kanban", "Leads", "Deals", "Deal details", "Accounts"]],
  ["Store and academy", ["Products", "Product form", "Categories", "Orders", "Order details", "Customers", "Customer details", "Reviews", "Referrals", "Store settings", "Courses", "Course details", "Lesson"]],
  ["Business", ["Fleet", "Shipments", "Shipment details", "Invoices", "Invoice", "Invoice form", "Accounts", "Transactions", "Budgets", "Expenses", "Reports", "Employees", "Employee details", "Leave", "Payroll", "Org chart"]],
  ["AI workspace", ["Chat", "Agents", "Agent details", "Approvals", "Prompt library", "Knowledge"]],
  ["Workspace and users", ["Settings", "Plan and usage", "Audit log", "Developers", "Users", "User details", "Roles", "Permissions"]],
  ["Pages and wizards", ["Profile", "Account settings", "Pricing", "FAQ", "Help", "Checkout wizard", "Property wizard", "Deal wizard"]],
  ["Sign in and website", ["Login", "Register", "Register in steps", "Verify email", "Forgot password", "Reset password", "Two steps", "Landing", "Pricing", "Payment", "Checkout", "Help"]],
  ["Status and kit", ["Not found", "Server error", "Maintenance", "Coming soon", "Not authorized", "Components", "Forms", "Tables", "Charts", "Maps", "Modals", "Blocks"]],
];

/**
 * What a template's page says that depends on its family: Midone's 45 pages in four themes, or
 * Kez's twelve apps. Every template page, row and sidebar reads its family from here.
 */
export type FamilyInfo = {
  name: string;
  /** What one is ("Admin dashboard") and what several are ("Admin dashboards"). */
  kind: string;
  kinds: string;
  pages: number;
  /** When its templates last changed. */
  updated: string;
  pagesTitle: string;
  pagesNote: string;
  pageGroups: [string, string[]][];
  /** A group's name as a link (Octarine's packs, each opened in the demo). */
  groupLinks?: Record<string, string>;
  /** What one of its `pages` is, when not a page (Octarine's are apps). */
  unit?: string;
  features: string[];
  includedShort: string[];
  who: [string, string][];
  specs: [string, string][];
  /** The libraries its sidebar's "Built with" adds to the template's own stack. */
  built: string[];
  credits: [string, string, string][];
  /** Where the page opens after `npm run dev`, and the guides for AI tools it comes with. */
  opens: string;
  aiFiles: string;
  sample: string;
  demo: (t: Template) => string;
  /** The online guide, or null when the guides are only in the download (README.md, AGENTS.md). */
  docs: (t: Template) => string | null;
};
export const FAMILIES: Record<Family, FamilyInfo> = {
  midone: {
    name: "Midone",
    kind: "Admin dashboard",
    kinds: "Admin dashboards",
    pages: 45,
    updated: LAST_UPDATE,
    pagesTitle: "45 pages in every theme",
    pagesNote: "The back office of a small café chain, ready to rename and refill with your own data.",
    pageGroups: PAGE_GROUPS,
    features: FEATURES,
    includedShort: INCLUDED_SHORT,
    who: [
      ["Teams building an internal tool or back office.", "The 45 pages are there, so the work left is wiring them to your data."],
      ["Agencies delivering dashboards to clients.", "One license covers every client project, and the guide gets a new developer started."],
      ["Founders starting a SaaS or a store admin.", "Sign-in, settings, pricing, invoices and the commerce pages come ready, in light and dark."],
    ],
    specs: COMMON_SPECS,
    built: ["Midone UI", "Zag.js", "Lucide icons", "MapLibre GL"],
    credits: CREDITS,
    opens: "the Analytics dashboard",
    aiFiles: "`AGENTS.md` and `MIDONE.md`",
    sample: "The café, its people and its numbers are made up.",
    demo: (t) => `${DEMO_URL}/${t.id}/`,
    docs: (t) => `${DOCS_URL}/${t.id}/docs/`,
  },
  kez: {
    name: "Kez",
    kind: "SaaS dashboard",
    kinds: "SaaS dashboards",
    pages: 172,
    updated: "27 Dec 2026",
    pagesTitle: "172 pages across twelve apps",
    pagesNote: "Twelve made-up companies, each with its own app, sharing one workspace. Rename them and refill them with your own data.",
    pageGroups: KEZ_PAGE_GROUPS,
    features: [
      "172 finished pages you can copy, change or delete",
      "Twelve apps, from billing and CRM to retail and real estate",
      "Light, dark and cosmic looks on every page",
      "Nine menu layouts, from a side menu to an icon rail",
      "Six colours, three corner styles and right-to-left",
      "Ask AI on every page, answering from the app's own data",
      "A short tour the first time each app opens",
      "Quick search across every page (Ctrl K)",
      "A Blocks page: all 380 cards, live, by kind and app",
      "Laid out for phones, tablets and wide screens",
      "Midone UI components as files you own",
      "AGENTS.md and a kez-ui skill for AI coding tools",
    ],
    includedShort: [
      "All six stacks, 172 pages each",
      "Unlimited projects, client work too",
      "Updates in a private GitHub repo",
      "Guides for you and your AI",
    ],
    who: [
      ["Founders starting a SaaS.", "Billing, team, account and sign-in pages come ready, so the work left is your product."],
      ["Teams building an internal tool.", "Scheduling, planning, inventory and reports are there to rename and wire to your data."],
      ["Agencies delivering dashboards to clients.", "Twelve apps to start from, and one license covers every client project."],
    ],
    specs: [
      ["Pages", "172"],
      ["Apps", "12"],
      ["Looks", "Light, dark, cosmic"],
      ["Menus", "9 layouts"],
      ["Layout", "Responsive"],
      ["Browsers", "Chrome, Safari, Firefox, Edge"],
    ],
    built: ["Midone UI", "Zag.js", "Lucide icons", "Chart.js", "MapLibre GL"],
    credits: CREDITS,
    opens: "the Billing overview",
    aiFiles: "`AGENTS.md`, `MIDONE.md` and a `kez-ui` skill",
    sample: "The twelve companies, their people and their numbers are made up.",
    // One Kez build serves the demo for every stack: the six are the same screens, page for page.
    demo: () => `${DEMO_URL}/billing`,
    docs: () => null,
  },
  rocketman: {
    name: "Rocketman",
    kind: "Admin dashboard",
    kinds: "Admin dashboards",
    pages: 25,
    updated: "25 Dec 2026",
    pagesTitle: "25 pages in both themes",
    pagesNote: "The back office of an online shop, ready to rename and refill with your own data.",
    pageGroups: ROCKETMAN_PAGE_GROUPS,
    features: [
      "25 finished pages you can copy, change or delete",
      "Two themes: Lucent and Waveform",
      "18 colour schemes, set in one place",
      "Light and dark mode on every page",
      "A menu that folds to icons, and slides in on phones",
      "Lists that filter, sort and page; forms that check what was typed",
      "Dashboards worked out from one sales ledger, so totals agree",
      "Quick search across every page (Ctrl K)",
      "Laid out for phones, tablets and wide screens",
      "Midone UI components as files you own",
      "AGENTS.md and MIDONE.md for AI coding tools",
      "A step-by-step guide, from installing to deploying",
    ],
    includedShort: [
      "All four stacks, 25 pages each",
      "Unlimited projects, client work too",
      "Updates in a private GitHub repo",
      "Guides for you and your AI",
    ],
    who: [
      ["Shops and marketplaces building their back office.", "Products, orders, customers and an inbox are there, so the work left is wiring them to your data."],
      ["Agencies delivering dashboards to clients.", "One license covers every client project, and the guide gets a new developer started."],
      ["Founders who want a calm, finished look.", "Two themes and 18 schemes, light and dark, so it fits your brand without a designer."],
    ],
    specs: [
      ["Pages", "25"],
      ["Themes", "2, light and dark"],
      ["Color schemes", "18"],
      ["Layout", "Responsive"],
      ["Browsers", "Chrome, Safari, Firefox, Edge"],
    ],
    built: ["Midone UI", "Zag.js", "Lucide icons", "Chart.js"],
    credits: CREDITS.filter(([name]) => !name.startsWith("MapLibre")),
    opens: "the Overview 1 dashboard",
    aiFiles: "`AGENTS.md` and `MIDONE.md`",
    sample: "The shop, its people and its numbers are made up.",
    // Each edition's own demo; the HTML one opens in Lucent.
    demo: (t) => `${DEMO_URL}/rocketman/${t.stack === "html" ? "lucent" : t.stack}/`,
    docs: (t) => `${DOCS_URL}/${t.id}/docs/`,
  },
  tailwise: {
    name: "Tailwise",
    kind: "Admin dashboard",
    kinds: "Admin dashboards",
    pages: 48,
    updated: "25 Dec 2026",
    pagesTitle: "48 pages in every theme",
    pagesNote: "Eight businesses' dashboards and the apps and pages around them, ready to rename and refill with your own data.",
    pageGroups: TAILWISE_PAGE_GROUPS,
    features: [
      "48 finished pages you can copy, change or delete",
      "Eight dashboards: e-commerce, CRM, hospital, factory, banking, cafe, crypto and hotel",
      "Eleven themes, six with a side menu and five with a top menu",
      "18 colour schemes, set in one place",
      "Light and dark mode on every page",
      "Lists that filter, sort and page; forms that check what was typed",
      "Quick search across every page (Ctrl K)",
      "Charts and a map that follow the theme's colours",
      "Laid out for phones, tablets and wide screens",
      "Midone UI components as files you own",
      "AGENTS.md for AI coding tools",
      "A step-by-step guide, from installing to deploying",
    ],
    includedShort: [
      "All four stacks, 48 pages each",
      "Unlimited projects, client work too",
      "Updates in a private GitHub repo",
      "Guides for you and your AI",
    ],
    who: [
      ["Teams building an internal tool or back office.", "Eight dashboards and the apps around them are there, so the work left is wiring them to your data."],
      ["Agencies delivering dashboards to clients.", "Eleven themes give each client their own look, and one license covers every client project."],
      ["Founders starting a SaaS or a store admin.", "Users, settings, billing, invoices and the commerce pages come ready, in light and dark."],
    ],
    specs: [
      ["Pages", "48"],
      ["Themes", "11, light and dark"],
      ["Menus", "Side and top"],
      ["Color schemes", "18"],
      ["Layout", "Responsive"],
      ["Browsers", "Chrome, Safari, Firefox, Edge"],
    ],
    built: ["Midone UI", "Zag.js", "Lucide icons", "Chart.js", "MapLibre GL"],
    credits: CREDITS,
    opens: "the E-Commerce dashboard",
    aiFiles: "`AGENTS.md`",
    sample: "The businesses, their people and their numbers are made up.",
    demo: (t) => `${DEMO_URL}/tailwise/${t.stack}/`,
    docs: (t) => `${DOCS_URL}/${t.id}/docs/`,
  },
  octarine: {
    name: "Octarine",
    kind: "Web desktop",
    kinds: "Web desktops",
    pages: 33,
    unit: "app",
    updated: "29 Dec 2026",
    pagesTitle: "33 apps in three packs",
    pagesNote: "Ten apps come with every pack, and each pack adds the apps of one line of work. Open a pack's name to try it in the demo.",
    pageGroups: OCTARINE_PAGE_GROUPS,
    groupLinks: {
      Markets: `${DEMO_URL}/octarine/?pack=markets`,
      Sentinel: `${DEMO_URL}/octarine/?pack=sentinel`,
      Campus: `${DEMO_URL}/octarine/?pack=campus`,
    },
    features: [
      "33 apps that work and keep what you do",
      "Windows that open, move, resize, zoom and stack",
      "A Dock, a Start menu with search and a menu bar",
      "A file system: folders, files, copy, move and a trash",
      "Drag and drop between the desktop, File Manager and apps",
      "Three packs: a trading desk, a fraud desk and a campus",
      "Live wallpapers drawn with WebGL, light and dark mode",
      "An assistant that answers from the apps' own data",
      "Every app laid out for its window, wide or narrow",
      "A desktop laid out for phones too",
      "Sign-in pages and a lock screen",
      "Midone UI components as files you own",
    ],
    includedShort: [
      "33 apps in three packs",
      "Unlimited projects, client work too",
      "Updates in a private GitHub repo",
      "Guides for you and your AI",
    ],
    who: [
      ["Products that should feel like an operating system.", "A web OS, a cloud desktop or a kiosk: windows, files and the Dock are done, so the work left is your apps."],
      ["Teams putting many tools in one workspace.", "Each tool becomes an app in its own window, and a pack puts the right ones on the desktop."],
      ["Portfolios and demos that should stand out.", "A desktop people click around in, with live wallpapers, in light and dark."],
    ],
    specs: [
      ["Apps", "33"],
      ["Packs", "3"],
      ["Looks", "Light and dark"],
      ["Layout", "Desktop, tablet, phone"],
      ["Browsers", "Chrome, Safari, Firefox, Edge"],
    ],
    built: ["Midone UI", "Zag.js", "Lucide icons", "Chart.js", "MapLibre GL"],
    credits: CREDITS.filter(([name]) => !name.startsWith("Notionists")),
    opens: "the sign-in page, the demo's account filled in",
    aiFiles: "`AGENTS.md` and `MIDONE.md`",
    sample: "The markets, the bank, the university and everyone in them are made up.",
    demo: () => `${DEMO_URL}/octarine/`,
    docs: () => null,
  },
  bryo: {
    name: "Bryo",
    kind: "AI-ready admin",
    kinds: "AI-ready admins",
    pages: 91,
    updated: "1 Jan 2027",
    pagesTitle: "91 pages on one set of records",
    pagesNote: "One company's store, SaaS, academy, fleet, finance and people, and the AI workspace around them. Every page reads and changes the same records.",
    pageGroups: BRYO_PAGE_GROUPS,
    features: [
      "91 finished pages, all reading the same records",
      "Ask AI on every page: answers from the records, drafts, acts after a confirm",
      "Eight agents whose work waits in Approvals for a person",
      "Dashboards that open with what stands out in their data",
      "Lists that read a sentence as filters",
      "Forms that fill themselves from an email or a receipt",
      "Workspace settings, plan and usage, audit log, API keys and webhooks",
      "Roles and permissions, and View as a role",
      "40 menu layouts, five accents, light and dark, right to left",
      "A zod schema for every record, ready for your REST API",
      "Tests for every page, with axe checking WCAG AA",
      "AGENTS.md, CLAUDE.md and the bryo-ui skill for AI coding tools",
    ],
    includedShort: [
      "All four stacks, 91 pages each",
      "Unlimited projects, client work too",
      "Updates in a private GitHub repo",
      "Guides for you and your AI",
    ],
    who: [
      ["Teams building a product with AI in it.", "Ask AI, agents with approvals and observations on the dashboards already work; the work left is plugging in your model and your data."],
      ["Founders starting a SaaS.", "Workspace settings, plans and usage, an audit log, API keys, webhooks and roles come ready, on records shaped for a real API."],
      ["Developers who build with AI coding tools.", "The guides tell the tools how a screen is made, and the tests check every page they add in both themes, at phone width and right to left."],
    ],
    specs: [
      ["Pages", "91"],
      ["Menu layouts", "40"],
      ["Looks", "Light and dark, 5 accents"],
      ["Direction", "Left to right, right to left"],
      ["Layout", "Responsive"],
      ["Browsers", "Chrome, Safari, Firefox, Edge"],
    ],
    built: ["Midone UI", "Zag.js", "Lucide icons", "Chart.js", "MapLibre GL", "zod"],
    credits: CREDITS.filter(([name]) => !name.startsWith("Notionists")),
    opens: "the Analytics dashboard, signed in as Lena Vos",
    aiFiles: "`AGENTS.md`, `CLAUDE.md`, `MIDONE.md` and the `bryo-ui` skill",
    sample: "Fernway, its customers, its people and its numbers are made up.",
    demo: () => `${DEMO_URL}/bryo/`,
    docs: () => null,
  },
};
export const familyOf = (t: Template) => FAMILIES[t.family];

/** The templates newest first (by when each went on sale), for the lists that show what is new. */
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const since = (t: Template) => { const [m, y] = t.created.split(" "); return Number(y) * 12 + MONTHS.indexOf(m); };
export const NEWEST: Template[] = [...TEMPLATES].sort((a, b) => since(b) - since(a));

export const STACKS = [
  {
    id: "vue",
    name: "Vue",
    tech: "Vue 3.5, Vue Router, TypeScript, Vite",
    points: ["Single-file components with script setup", "Each page loads when it is opened", "Ready for any API: fetch into a ref"],
  },
  {
    id: "react",
    name: "React",
    tech: "React 19, React Router 7, TypeScript, Vite",
    points: ["Plain function components and hooks", "Each page loads when it is opened", "Works with TanStack Query and the like"],
  },
  {
    id: "next",
    name: "Next.js",
    tech: "Next.js 16 App Router, React 19, TypeScript",
    points: ["A folder per address in src/app", "Room for route handlers and server actions", "Deploys to Vercel with no settings"],
  },
  {
    id: "svelte",
    name: "Svelte",
    tech: "SvelteKit 3, Svelte 5, TypeScript, Vite",
    points: ["Svelte 5 runes, one folder per page", "Each page loads when it is opened", "Builds to static files for any host"],
  },
  {
    id: "html",
    name: "HTML",
    tech: "Plain HTML, JavaScript, Tailwind CSS",
    points: ["Pages you can drop into any backend", "Django, Rails, Go or PHP templates", "No framework to learn"],
  },
  {
    id: "laravel",
    name: "Laravel",
    tech: "Laravel 13, Blade components, Vite",
    points: ["Blade views, routes and controllers", "Swap the demo data for your models", "No database needed to start"],
  },
] as const;

/** What a template's guide for AI tools says, shortened, for the page. */
export const AGENTS_EXCERPT = `# AGENTS.md: Midone Vue

## Where things are
- Pages: src/pages/<Name>.vue. Routes: BUILT in src/router.ts.
- Menu: src/menu.ts. Components: src/components/ui/ (see MIDONE.md).

## Rules
- Use the Midone UI components for everything they cover.
- Colours only from tokens: bg-primary, text-muted-foreground,
  border-border. Never raw values, so every theme keeps working.
- Build a page like the others: a CARD with a PANEL inside.
- Check light and dark mode, and a phone's width.`;

export const PROMPT_EXAMPLE = "Add a Reports page under Commerce: this year's revenue by month as an area chart, and a table of the ten best-selling products. Follow AGENTS.md.";

export type Question = { q: string; a: string };

export const FAQ: Question[] = [
  {
    q: "What exactly do I get?",
    a: "The full source of every template in the store, in every version it comes in: Midone in seven (Vue, React, Svelte, plain HTML, Laravel, Laravel with React through Inertia, and Laravel with Alpine.js), Kez in six (React, Next.js, Vue, Svelte, HTML and Laravel). The Midone admin template has 45 pages, four themes with a side and a top menu, light and dark mode, and a guide that starts from installing Node.js. Kez has twelve SaaS apps (billing, CRM, inventory, retail, real estate and seven more) in 172 pages, light, dark and cosmic looks and nine menu layouts.",
  },
  {
    q: "Which plan do I need?",
    a: `Pro if you work on the code alone, Team if several people at your company or agency do (up to ${TEAM_SEATS}). Both are one payment, yours for good, and cover every template, the ones that come later too, in as many projects as you like: client work and products you sell (SaaS included).`,
  },
  {
    q: "Is it the same as Midone on ThemeForest?",
    a: "It is the new Midone, rebuilt from scratch in 2026 on Tailwind CSS 4 and Midone UI. Here you get all seven versions for one price, the Laravel React and Laravel Alpine ones included, products you sell included, and every Midone template made after it.",
  },
  {
    q: "Which AI tools does it work with?",
    a: "Any that reads your project: Claude Code, Cursor, Codex, GitHub Copilot and others. Each template has AGENTS.md and MIDONE.md, which tell the tool where things live and which components and colours to use, so the pages it adds look like the rest.",
  },
  {
    q: "Can I use it for client work, or in a product I sell?",
    a: "Yes, in as many projects as you like. What you may not do is sell or share the template itself, or put it in a kit or a generator for others.",
  },
  {
    q: "What happens after I pay?",
    a: "Polar, who handles the payment, emails your receipt and a link to your purchases. Connect your GitHub account there and you are invited to the private repository with every template. Updates and new templates arrive there.",
  },
  {
    q: "Can my AI agent read the templates?",
    a: `Yes. Your purchases page also has a Pro key: run npx midone-ui pro login with it, and the MCP server lets your agent list and read every template's files, and pro add brings a whole page into your project. A Pro key works on 3 of your devices, a Team key gives ${TEAM_SEATS} people a seat each; pro logout, or your Polar purchases page, frees one.`,
  },
  {
    q: "Who handles tax and receipts?",
    a: "Polar sells on our behalf, so tax is worked out at checkout and the receipt comes from them.",
  },
  {
    q: "Can I get a refund?",
    a: "You get the full source the moment you pay, so sales are usually final. If something does not work as described, write within 14 days and it will be fixed or refunded.",
  },
];
