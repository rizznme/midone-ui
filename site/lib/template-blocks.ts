// The blocks gallery's groups: the free blocks (lib/catalog.ts blockEntries, the registry's) and
// the templates' blocks (template-blocks.json, every card of the Midone template and of Kez, from
// ops/scripts/template-blocks.mjs and ops/scripts/template-blocks-catalog.mjs). A template block is Pro:
// its picture and its live frame are for everyone, its code comes with the templates.
import data from "./template-blocks.json";
import { blockEntries } from "./catalog";
import { DEMO_URL } from "./store";

export type TemplateBlock = {
  slug: string;
  source: "midone" | "kez" | "rocketman" | "tailwise" | "bryo";
  path: string;
  index: number | "page";
  title: string;
  group: string;
  place: string;
  page: string;
  wide: boolean;
  width: number;
  height: number;
};

export const templateBlocks = data.blocks as TemplateBlock[];
export const groupSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** The templates each source's blocks come from, and where its demo runs. `stacks` is what its
 *  code comes in, `pages` how many pages it has. All of them come with all access. */
export const SOURCES = {
  midone: { name: "Midone", template: "/templates/react/", demo: `${DEMO_URL}/react`, looks: ["light", "dark"], stacks: "React, Vue, Svelte, HTML and Laravel", pages: 45 },
  kez: { name: "Kez", template: "/templates/kez-react/", demo: DEMO_URL, looks: ["light", "dark", "cosmic"], stacks: "React, Next.js, Vue, Svelte, HTML and Laravel", pages: 172 },
  rocketman: { name: "Rocketman", template: "/templates/rocketman-react/", demo: `${DEMO_URL}/rocketman/lucent`, looks: ["light", "dark"], stacks: "React, Vue, HTML and Laravel", pages: 25 },
  tailwise: { name: "Tailwise", template: "/templates/tailwise-react/", demo: `${DEMO_URL}/tailwise/vue`, looks: ["light", "dark"], stacks: "Vue, React, HTML and Laravel", pages: 48 },
  bryo: { name: "Bryo", template: "/templates/bryo-vue/", demo: `${DEMO_URL}/bryo`, looks: ["light", "dark"], stacks: "Vue, React, Next.js and Laravel", pages: 91 },
} as const;

/** Where the frames load the demos from: the live demos, or, while the site runs locally, the
 *  demos passed through with this checkout's isolate.js (ops/scripts/demo-proxy.mjs). */
export const FRAME_BASE = import.meta.env.DEV ? "http://localhost:4347" : DEMO_URL;
const frameBase = (b: TemplateBlock) => (b.source === "midone" ? `${FRAME_BASE}/react` : b.source === "rocketman" ? `${FRAME_BASE}/rocketman/lucent` : b.source === "tailwise" ? `${FRAME_BASE}/tailwise/vue` : b.source === "bryo" ? `${FRAME_BASE}/bryo` : FRAME_BASE);
/** A block alone, live, in the demo (site/public/embed/isolate.js). */
export const frameUrl = (b: TemplateBlock, look = "light") => `${frameBase(b)}${b.path}?__block=${b.index}&__look=${look}`;
/** The page it is on, in the demo. */
export const pageUrl = (b: TemplateBlock) => `${SOURCES[b.source].demo}${b.path}`;
/** Its pictures (site/public/blocks), light and dark. */
export const pictureOf = (b: TemplateBlock, look: "light" | "dark") => `/blocks/${b.slug}-${look}.webp`;

export type Group = {
  name: string;
  slug: string;
  text: string;
  free: number;
  pro: number;
};

/** Every group, the free ones first (they are the registry's), then the templates', in their order. */
export function blockGroups(): Group[] {
  const free = blockEntries();
  const freeGroups = [...new Set(free.map((b) => b.group))].map((name) => ({
    name,
    slug: groupSlug(name),
    text: name === "AI chat" ? "Chat with an assistant: replies, tools, files and voice." : "Agents' runs, live, with what they did and what waits on you.",
    free: free.filter((b) => b.group === name).length,
    pro: 0,
  }));
  const proGroups = (data.groups as [string, string][]).map(([name, text]) => ({ name, slug: groupSlug(name), text, free: 0, pro: templateBlocks.filter((b) => b.group === name).length })).filter((g) => g.pro);
  return [...freeGroups, ...proGroups];
}

export const totalBlocks = () => blockEntries().length + templateBlocks.length;
