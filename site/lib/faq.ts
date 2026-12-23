// The home page's questions (components/home/HomeFaq.astro), by topic. The templates' answers
// are the store's own (lib/store.ts FAQ), so both pages always say the same. The home page also
// puts every one in its FAQPage data for search engines.
import { blockEntries, entries } from "./catalog";
import { FAQ } from "./store";

export type Topic = { id: string; label: string; items: { q: string; a: string }[] };
const components = entries().length;
const blocks = blockEntries().length;

export const TOPICS: Topic[] = [
  {
    id: "library",
    label: "Library",
    items: [
      { q: "What is Midone UI?", a: `The look of the Midone admin template as components for React, Vue, Svelte and plain HTML: ${components} components and ${blocks} blocks built from them, each running live on this site.` },
      { q: "Is it really free?", a: "Yes. The components, the blocks and the CLI are under the MIT license: use them in personal and commercial projects, change them, ship them. Only the full Midone templates are paid." },
      { q: "How do I add components to my project?", a: "Run npx midone-ui add with the names you want, such as button dialog select, in your project's folder. The first time it also sets up the theme (midone.css), midone.json and MIDONE.md, without asking anything. The files land in your project and are yours." },
      { q: "Which frameworks does it work with?", a: "React and Next.js, Vue and Nuxt, Svelte and SvelteKit, and plain HTML, which also covers Laravel Blade and Django templates. It needs Tailwind CSS 4; in a plain Vite project the CLI sets it up for you." },
      { q: "Can I change how a component looks?", a: "Every class is written out in the component's own file, so you change it there. To adjust one where it is used, pass class or className: those win over the built-in ones. Colors, corners and shadows come from midone.css." },
      { q: "Does it have dark mode and color themes?", a: "Yes. Dark mode is the dark class on <html>, and a color theme is data-theme on <html>: midnight, sky, cyan, indigo or graphite. Every component follows both." },
      { q: "Do I need an account?", a: "No, not for the components, the blocks or the CLI. Signing in is for joining the discussions under each template and, for ThemeForest buyers, claiming the GitHub repository." },
    ],
  },
  {
    id: "ai",
    label: "AI tools",
    items: [
      { q: "Does it work with AI coding agents?", a: "That is what it is built for. The classes sit in each file, so an agent reads and changes them like any code, and MIDONE.md tells it the rules: which components to use, where they live, and which color and corner classes to write." },
      { q: "What is the MCP server?", a: "npx midone-ui mcp runs a server your agent talks to. It can list and search the components and blocks, read each one's real source in your project's stack, give the command that adds it, and the project's rules, so it stops guessing props." },
      { q: "Which agents can use it?", a: "Claude Code, Cursor, VS Code with GitHub Copilot, Codex, Windsurf, and any other tool that runs MCP servers. The MCP page has the setup for each." },
      { q: "Does it cost anything or need an API key?", a: "No. The MCP server runs on your machine from the npm package and reads the registry inside it: no account, no key, no limits, and nothing is sent anywhere." },
    ],
  },
  { id: "templates", label: "Templates", items: FAQ },
];
