// What changed, newest first, for the changelog page (pages/changelog.astro): the releases people
// would notice, told from the git history in a few lines each. The small fixes stay in git.

export type Release = { date: string; title: string; items: string[] };

export const CHANGELOG: Release[] = [
  {
    date: "2027-01-01",
    title: "Bryo, the AI-ready admin",
    items: [
      "New in the store and in every plan: Bryo, an admin template that runs a whole company on one set of records, in four editions (Vue, React, Next.js and Laravel with Inertia), 91 pages each.",
      "Ask AI answers from the records on every page and acts only after a confirm; eight agents file their work in Approvals for a person; each dashboard opens with what stands out; lists read a sentence as filters; forms fill themselves from an email or a receipt.",
      "The SaaS base comes with it: workspace settings, plan and usage, an audit log, API keys, webhooks and roles, with 40 menu layouts, light and dark, and tests for every page.",
      "Its cards are in the blocks gallery as Pro blocks, each live in light and dark.",
    ],
  },
  {
    date: "2026-12-31",
    title: "Named close buttons, and React components that take what a form needs",
    items: [
      "Dialog and Sheet's close button is named Close for screen readers, in React, Vue, Svelte and HTML; npm test now runs axe on them open too.",
      "Progress and Progress Circle take an aria-label in React and Svelte (Vue passed it on already), for a bar with no visible label.",
      "Checkbox, Alert and Number Input take an id, so a Field's htmlFor reaches the input itself; Alert also takes a tabIndex, to move focus to an error.",
      "Progress takes an aria-label when there is no visible label, and Menu takes an icon as the component (icon: Star) as well as the element.",
      "Chart and Map no longer hand React a value from their effects, and Rating's hidden input stops React's read-only warning.",
      "CLI 0.8.2: npx midone-ui add dialog sheet progress checkbox alert number-input menu chart map rating --overwrite brings the updated files.",
    ],
  },
  {
    date: "2026-12-30",
    title: "Regional prices in more countries",
    items: [
      "Pro and Team now have regional prices, about half: Pro $75 and Team $225, for buyers in India, Vietnam, the Philippines, Pakistan, Bangladesh, Sri Lanka, Nepal, Brazil, Colombia, Peru, Argentina, Egypt, Nigeria, Kenya, Morocco, Ukraine and Indonesia.",
      "The pricing puts Pro first and says who Team is for: several people at one company. Working alone, Pro has every template.",
    ],
  },
  {
    date: "2026-12-30",
    title: "Right to left, all the way through",
    items: [
      "With <html dir=\"rtl\">, every component now runs right to left: tabs, menus, selects, sliders, steps, carousels and the rest take the page's direction, and change with it.",
      "Sliders, the range histogram, the calendar and the activity heatmap count from the right, and the arrow keys follow what the eye sees; the menubar's arrows too.",
      "Chevrons in breadcrumbs, carousels, pagination, the date picker, the calendar and submenus point the right way, and Hold to Confirm fills from the start.",
      "CLI 0.8.1: npx midone-ui add --all --overwrite brings the updated files, with the new dir.ts, into your project.",
    ],
  },
  {
    date: "2026-12-29",
    title: "Context Menu, Menubar, Splitter and Skeleton",
    items: [
      "New: Context Menu (right click or long press), Menubar (File, Edit, View along the top, arrow keys between them), Splitter (panels you resize, in percent or px, with an optional grip) and Skeleton, in React, Vue, Svelte and HTML.",
      "Menu grows submenus, radio items and labels, opens from code and takes a placement; Toast takes a picture and an action button, and a second toaster can sit elsewhere on the screen.",
      "Map draws routes, curved lines from one place to another; Calendar can leave its header to a toolbar (header={false}).",
      "CLI 0.8.0: npx midone-ui add context-menu (or any of them) brings them into your project.",
    ],
  },
  {
    date: "2026-12-29",
    title: "Octarine in the store",
    items: [
      "Octarine joins the store, in every plan: a web desktop in React 19 with windows, a Dock, a file system and 33 apps that work, in three packs (Markets, Sentinel and Campus).",
      "Live demo at demo.midone-ui.com/octarine, each pack one click away.",
    ],
  },
  {
    date: "2026-12-28",
    title: "React components pass the React Compiler lint",
    items: [
      "A React project linting with eslint-plugin-react-hooks 7 no longer gets errors from the components themselves; they behave as before.",
      "Input and Textarea take a ref, as React 19 passes it as a prop.",
      "CLI 0.7.1: npx midone-ui add --all --overwrite brings the updated files into your project.",
    ],
  },
  {
    date: "2026-12-27",
    title: "Two plans, one payment each",
    items: [
      "Pro is $149 once for one developer, Team $449 once for up to 15 people at one company. Both are for good: every template, the ones that come later too, and their updates.",
      "The yearly plans are gone, and a Team key now has 15 seats.",
    ],
  },
  {
    date: "2026-12-27",
    title: "Eight form and progress components",
    items: [
      "New: Pin Input (a code a box), Rating (stars, half stars, read only), Tags Input, Number Input (minus and plus, formatted), File Upload (drop or pick, each file checked), Toggle Group, Steps and Hover Card, in React, Vue, Svelte and HTML.",
      "Each with its keys, screen reader names, guidance on when to use it and how it behaves on a phone; 53 components in all.",
      "CLI 0.7.0: npx midone-ui add pin-input (or any of the eight) brings them into your project.",
    ],
  },
  {
    date: "2026-12-27",
    title: "Kez 1.1.0: twelve apps, and Next.js",
    items: [
      "Eight new Kez apps: CRM, Inventory, Mail, Calendar, AI Chat, Todo, Retail and Real estate, 172 pages in all, each with its tour, Ask AI and help.",
      "Kez Next.js joins the store: the same screens on the Next.js 16 App Router, so Kez now comes in six stacks.",
      "137 new Kez cards as Pro blocks.",
    ],
  },
  {
    date: "2026-12-25",
    title: "Tailwise in the store",
    items: [
      "Tailwise joins the store as four items (Vue, React, HTML, Laravel), in every plan: 48 pages with eight dashboards, eleven themes, 18 colour schemes, light and dark.",
      "Each has its live demo and its guide, and its 151 cards are Pro blocks that come with all access.",
    ],
  },
  {
    date: "2026-12-25",
    title: "Rocketman in the store",
    items: [
      "Rocketman joins the store as four items (Vue, React, HTML, Laravel), in every plan: 25 pages of a shop's back office, Lucent and Waveform themes, 18 colour schemes, light and dark.",
      "Each has its live demo and its guide, and its 50 cards are Pro blocks that come with all access.",
    ],
  },
  {
    date: "2026-12-24",
    title: "Team seats",
    items: [
      "A Team plan covers up to 10 people, each with a seat for the CLI and AI agents; a Pro key works on 3 of your devices.",
      "CLI 0.6.0: pro login takes a seat or a device, named after the machine, and pro logout gives it back; the buyer can also free one on their Polar purchases page.",
    ],
  },
  {
    date: "2026-12-24",
    title: "pro add, a shadcn registry, guides",
    items: [
      "CLI 0.5.0: npx midone-ui pro add <path> brings a Pro page and everything it imports into your project, and names the npm packages to install; get_pro_add_command lets your AI agent do it.",
      "A shadcn registry: every React component and free block at midone-ui.com/r/<name>.json, for npx shadcn add.",
      "Guides, a roadmap, llms.txt, New tags, and a component's demo at a phone's width or full screen.",
    ],
  },
  {
    date: "2026-12-24",
    title: "Five motion components, and Pro for your AI agent",
    items: [
      "New: Elastic Slider (stretches past its ends and springs back), Range Histogram (a range over how the values spread), Image Compare (before and after), Activity Heatmap (a square a day) and Hold to Confirm (fills while held), in React, Vue, Svelte and HTML.",
      "CLI 0.4.0: npx midone-ui pro login with the key on your Polar purchase lets the MCP server list and read every Pro template's files.",
      "Docs: when to use each component, its props read from the source, its keys, and the whole page as Markdown.",
    ],
  },
  {
    date: "2026-12-24",
    title: "Motion, Kez in the store, every template block live",
    items: [
      "Motion across the components: a press on Button, a spring on Switch, and a new Animated Number that rolls to its value.",
      "Kez joins the store as five items (React, Vue, Svelte, HTML, Laravel), in every plan.",
      "Blocks: every card of the Midone and Kez templates as a Pro block, running live.",
      "Table: a column's heading can differ from its label. Command: a label can sit in the pill.",
      "The site is dark unless you pick light, and the home page has the reviews and a section on building with agents.",
    ],
  },
  {
    date: "2026-12-23",
    title: "CLI 0.3.0 with an MCP server, new prices",
    items: [
      "npx midone-ui mcp: your coding agent lists and searches the components and blocks, reads their source in your stack and gets the command that adds them.",
      "Plans: yearly, lifetime and team, with a regional price for Indonesia.",
      "Sign in with Google or a code by email; the claim page for ThemeForest buyers remade.",
    ],
  },
  {
    date: "2026-12-21",
    title: "Light mode and a new site",
    items: [
      "A light look for the whole site, beside the dark one.",
      "Mockups: device frames and covers for your screens.",
      "Scroll Area only fades where there is more to scroll to.",
    ],
  },
  {
    date: "2026-12-19",
    title: "GitHub access for ThemeForest buyers",
    items: [
      "Bought Midone on ThemeForest? Sign in with Envato or a purchase code, connect GitHub, and you are invited to that item's repository.",
    ],
  },
  {
    date: "2026-12-17",
    title: "Timeline, Floating Panel and a calmer look",
    items: [
      "New: Timeline, for what happened, newest first, and Floating Panel, a small window you move and resize.",
      "Sheet has a footer for actions; the overlay opened last goes on top.",
      "Alert, Progress, Tabs, Chart and Map refined: thinner lines, softer tracks, labels that never tilt.",
    ],
  },
  {
    date: "2026-12-14",
    title: "20 AI chat blocks",
    items: [
      "Connect apps, voice assistant, prompt box, call recap, cited answers, thinking steps, a streaming table and more, in every stack.",
      "Blocks became a kind of item of their own, starting with Agents at work.",
    ],
  },
  {
    date: "2026-12-12",
    title: "The store opens",
    items: [
      "Midone templates on this site with a Polar checkout, a license, and a discussion under each template.",
      "Midone Svelte joins the Vue, React, HTML and Laravel versions.",
    ],
  },
  {
    date: "2026-12-10",
    title: "Illustration, Command and richer Menus",
    items: [
      "Illustration: sixteen dishes and drinks drawn in the Midone style.",
      "Command palette with filter chips and pictures; Menu items with icons and a header; Radio Group descriptions.",
    ],
  },
  {
    date: "2026-12-09",
    title: "Midone UI, rewritten",
    items: [
      "One source for React, Vue, Svelte and plain HTML: the components live in every stack, with their docs.",
      "npx midone-ui add, for every stack, writing MIDONE.md so your agent knows the rules.",
      "Chart, Map, File Icon, Date Picker, Combobox, Carousel and the rest of the first set.",
    ],
  },
];
