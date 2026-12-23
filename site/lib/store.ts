// Midone Templates, the one thing sold: what it costs, where to pay, what comes with it, and
// what people ask before paying. The store page and its parts read from here, so they always
// say the same.

/** Where buyers find their purchases and connect GitHub (the thanks page passes their session on). */
export const PORTAL_URL = "https://polar.sh/left4code-studio/portal";

/**
 * The plans, set by the owner on 23-12-2026. Every plan covers every template; Pro is for one
 * developer, Team for everyone at one company. Yearly brings new templates and updates while it
 * runs; lifetime, for good. Each is a Polar product of its own (org left4code-studio, "Midone
 * Templates, <name>"). A visitor in Indonesia (REGION) gets the regional price and checkout of a plan
 * that has one, with the list price struck through: the pages render both, and lib/client.ts swaps
 * [data-list] for [data-regional] and an href for its data-regional-href.
 */
export type Plan = { name: string; list: string; regional?: string; unit: string; short: string; checkout: string; regionalCheckout?: string };
export const PLANS = {
  yearly: { name: "Pro yearly", list: "$149", regional: "$75", unit: "per year", short: "/yr", checkout: "https://buy.polar.sh/polar_cl_tk9v6PzGEOvz8k9Mz6rbcMYlG1yoNZpefvNoq1AdJKz", regionalCheckout: "https://buy.polar.sh/polar_cl_Hd2orQSxgSsOBR59P7QP2jUhG1BXcIT8o3vJm0Dcfvg" },
  lifetime: { name: "Pro lifetime", list: "$249", regional: "$125", unit: "once", short: " once", checkout: "https://buy.polar.sh/polar_cl_GTiP6MPbHNbWBhgVSKlJEN7Kq7dAQEKT8y5Co1oAaAv", regionalCheckout: "https://buy.polar.sh/polar_cl_bM5DSEwOLpFYzUsZcR6GJaeNxv35voybRh5ug28Fq8p" },
  teamYearly: { name: "Team yearly", list: "$449", unit: "per year", short: "/yr", checkout: "https://buy.polar.sh/polar_cl_p01mTCytqOR68VMfE36bscOEjBvDXrFihFS5u0N8ful" },
  teamLifetime: { name: "Team lifetime", list: "$799", unit: "once", short: " once", checkout: "https://buy.polar.sh/polar_cl_GoO5LF2NOJuJ5tmcTE6xfisHu7HqH6Pd6HRXj44X7lD" },
} satisfies Record<string, Plan>;
/** Team's two prices in one line. */
export const TEAM = `${PLANS.teamLifetime.list} once or ${PLANS.teamYearly.list}/yr`;
/** Where the regional prices apply, told apart by the browser's time zone (no request needed). */
export const REGION = { name: "Indonesia", zones: ["Asia/Jakarta", "Asia/Pontianak", "Asia/Makassar", "Asia/Jayapura"] } as const;

/** Said beside the prices: Polar adds tax on top (exclusive), so a buyer in the EU pays about a fifth more. */
export const TAX_NOTE = "plus local tax where it applies";
export const SUPPORT_EMAIL = "leftforcode@gmail.com";
export const DEMO_URL = "https://demo.midone-ui.com";
export const DOCS_URL = "https://midone-ui.com/templates";

/** INCLUDED, short enough for one line each in a template page's price card. */
export const INCLUDED_SHORT = [
  "All five stacks, 45 pages each",
  "Unlimited projects, client work too",
  "Updates in a private GitHub repo",
  "Guides for you and your AI",
];

export const INCLUDED = [
  "Vue, React, Svelte, HTML and Laravel versions of all 45 pages",
  "Every Midone template that comes later: for good with lifetime, while it runs with yearly",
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

type Template = {
  id: string;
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
    id: "vue", name: "Midone Vue", title: "Midone Vue: Admin Dashboard Template", keyword: "Vue admin dashboard template", theme: "rubick",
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
    id: "react", name: "Midone React", title: "Midone React: Admin Dashboard Template", keyword: "React admin dashboard template", theme: "enigma",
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
    id: "svelte", name: "Midone Svelte", title: "Midone Svelte: Admin Dashboard Template", keyword: "Svelte admin dashboard template", theme: "enigma",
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
    id: "html", name: "Midone HTML", title: "Midone HTML: Admin Dashboard Template", keyword: "HTML admin dashboard template", theme: "icewall",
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
    id: "laravel", name: "Midone Laravel", title: "Midone Laravel: Admin Dashboard Template", keyword: "Laravel admin dashboard template", theme: "tinker",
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
    a: "The full source of the Midone admin template in five versions: Vue, React, Svelte, plain HTML and Laravel. Each has all 45 pages, the four themes with a side and a top menu, light and dark mode, and a guide that starts from installing Node.js.",
  },
  {
    q: "Which plan do I need?",
    a: "Pro if you work on the code alone, Team if several people at your company or agency do. Every plan covers every template and as many projects as you like, client work and products you sell (SaaS included). Yearly brings new templates and updates while it runs; lifetime is one payment, with every template that comes later.",
  },
  {
    q: "What happens when a yearly plan ends?",
    a: "Everything you downloaded stays yours to use, in old projects and new ones. What stops is access to the private repository, so you no longer get updates or the templates that come out after it.",
  },
  {
    q: "Is it the same as Midone on ThemeForest?",
    a: "It is the new Midone, rebuilt from scratch in 2026 on Tailwind CSS 4 and Midone UI. Here you get all five versions for one price, products you sell included, and every Midone template made after it.",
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
    q: "Who handles tax and receipts?",
    a: "Polar sells on our behalf, so tax is worked out at checkout and the receipt comes from them.",
  },
  {
    q: "Can I get a refund?",
    a: "You get the full source the moment you pay, so sales are usually final. If something does not work as described, write within 14 days and it will be fixed or refunded.",
  },
];
