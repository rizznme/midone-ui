// Each template's cover in the store: a ProductCover made for its stack, so the five read as one
// set, each in its own tone and device. Server-rendered pictures, like the mockups' stages.
import { ProductCover, type ProductCoverProps } from "./ProductCover";
import { Laptop, type LaptopFinish } from "./Laptop";
import { FEATURES, KEZ_FEATURES, KezMark, MidoneMark, StackMark } from "./demos";

const screen = (name: string) => `/mockups/${name}.webp`;

const COVERS: Record<string, (width: number) => ProductCoverProps> = {
  vue: (width) => ({
    width,
    brand: { name: "Midone Vue", logo: <MidoneMark /> },
    title: ["Admin", "Dashboard"],
    badge: "Template",
    features: FEATURES,
    footer: { icon: <StackMark stack="vue" />, label: "Vue 3 + TypeScript" },
    screens: { back: screen("rubick-light"), front: screen("rubick-light-chat") },
  }),
  react: (width) => ({
    width,
    tone: "dark",
    accent: "#4874f6",
    finish: "black",
    brand: { name: "Midone React", logo: <MidoneMark color="#4874f6" /> },
    title: ["Admin", "Dashboard"],
    badge: "Template",
    features: FEATURES,
    footer: { icon: <StackMark stack="react" />, label: "React 19 + TypeScript" },
    screens: { back: screen("enigma-dark"), front: screen("tinker-dark") },
  }),
  svelte: (width) => ({
    width,
    device: "laptop",
    tone: "dark",
    accent: "#4874f6",
    finish: "space",
    brand: { name: "Midone Svelte", logo: <MidoneMark color="#4874f6" /> },
    title: ["Admin", "Dashboard", "for Svelte"],
    features: FEATURES,
    footer: { icon: <StackMark stack="svelte" />, label: "Svelte 5 + TypeScript" },
    screen: screen("desktop-enigma-dark"),
  }),
  html: (width) => ({
    width,
    device: "laptop",
    brand: { name: "Midone HTML", logo: <MidoneMark /> },
    title: ["Admin", "Dashboard", "in HTML"],
    features: FEATURES,
    footer: { icon: <StackMark stack="vanilla" />, label: "HTML + Tailwind CSS 4" },
    screen: screen("desktop-icewall-light-sales"),
  }),
  laravel: (width) => ({
    width,
    device: "laptop",
    tone: "violet",
    list: "plain",
    finish: "space",
    brand: { name: "Midone Laravel", logo: <MidoneMark color="#7c3aed" /> },
    title: ["Admin", "Dashboard", "for Laravel"],
    features: FEATURES,
    footer: { icon: <StackMark stack="laravel" />, label: "Laravel + Blade" },
    screen: screen("desktop-tinker-dark-sales"),
  }),
  "laravel-react": (width) => ({
    width,
    device: "laptop",
    tone: "dark",
    accent: "#4874f6",
    finish: "midnight",
    brand: { name: "Midone Laravel React", logo: <MidoneMark color="#4874f6" /> },
    title: ["Admin", "Dashboard", "for Laravel"],
    features: FEATURES,
    footer: { icon: <StackMark stack="react" />, label: "Laravel + Inertia + React 19" },
    screen: screen("desktop-rubick-dark"),
  }),
  "laravel-alpine": (width) => ({
    width,
    device: "laptop",
    tone: "violet",
    list: "plain",
    finish: "silver",
    brand: { name: "Midone Laravel Alpine", logo: <MidoneMark color="#7c3aed" /> },
    title: ["Admin", "Dashboard", "for Laravel"],
    features: FEATURES,
    footer: { icon: <StackMark stack="laravel" />, label: "Laravel + Blade + Alpine.js" },
    screen: screen("desktop-icewall-light-products"),
    // A smaller laptop: the longest name of the covers needs the room above it.
    laptop: { width: 820 },
  }),
  // Kez: the same set of looks and devices, its own mark, points and screens.
  "kez-react": (width) => ({
    width,
    brand: { name: "Kez React", logo: <KezMark /> },
    title: ["SaaS", "Dashboards"],
    badge: "Template",
    features: KEZ_FEATURES,
    footer: { icon: <StackMark stack="react" />, label: "React 19 + TypeScript" },
    screens: { back: screen("kez-billing-light"), front: screen("kez-resources-light") },
  }),
  "kez-next": (width) => ({
    width,
    tone: "dark",
    accent: "#4874f6",
    finish: "black",
    brand: { name: "Kez Next.js", logo: <KezMark color="#4874f6" /> },
    title: ["SaaS", "Dashboards"],
    badge: "Template",
    features: KEZ_FEATURES,
    footer: { icon: <StackMark stack="next" color="#fff" />, label: "Next.js 16 + React 19" },
    screens: { back: screen("kez-energy-dark"), front: screen("kez-billing-light") },
  }),
  "kez-vue": (width) => ({
    width,
    tone: "dark",
    accent: "#4874f6",
    finish: "black",
    brand: { name: "Kez Vue", logo: <KezMark color="#4874f6" /> },
    title: ["SaaS", "Dashboards"],
    badge: "Template",
    features: KEZ_FEATURES,
    footer: { icon: <StackMark stack="vue" />, label: "Vue 3.5 + TypeScript" },
    screens: { back: screen("kez-billing-dark"), front: screen("kez-workforce-cosmic") },
  }),
  "kez-svelte": (width) => ({
    width,
    device: "laptop",
    tone: "dark",
    accent: "#4874f6",
    finish: "space",
    brand: { name: "Kez Svelte", logo: <KezMark color="#4874f6" /> },
    title: ["SaaS", "Dashboards", "for Svelte"],
    titleSize: 104,
    features: KEZ_FEATURES,
    footer: { icon: <StackMark stack="svelte" />, label: "SvelteKit 3 + Svelte 5" },
    screen: screen("desktop-kez-resources-cosmic"),
  }),
  "kez-html": (width) => ({
    width,
    device: "laptop",
    brand: { name: "Kez HTML", logo: <KezMark /> },
    title: ["SaaS", "Dashboards", "in HTML"],
    titleSize: 104,
    features: KEZ_FEATURES,
    footer: { icon: <StackMark stack="vanilla" />, label: "HTML + Alpine.js" },
    screen: screen("desktop-kez-energy-light"),
  }),
  "kez-laravel": (width) => ({
    width,
    device: "laptop",
    tone: "violet",
    list: "plain",
    finish: "space",
    brand: { name: "Kez Laravel", logo: <KezMark color="#7c3aed" /> },
    title: ["SaaS", "Dashboards", "for Laravel"],
    titleSize: 104,
    features: KEZ_FEATURES,
    footer: { icon: <StackMark stack="laravel" />, label: "Laravel 13 + Blade" },
    screen: screen("desktop-kez-billing-dark"),
  }),
};

/** A template's cover, `width` px wide (1600 x 1080 in proportion). */
export function TemplateCover({ id, width = 1040 }: { id: string; width?: number }) {
  const cover = COVERS[id];
  if (!cover) throw new Error(`No cover for template "${id}" in mockups/covers.tsx`);
  return <ProductCover {...cover(width)} />;
}

/** Two laptops for each template, back to back, for the home page's wide banners (which lay
 *  the words out themselves): one turned toward the words with its screen showing, the other
 *  turned round behind it, its lid's back against the first one's, so you see its aluminium. */
const SLIDE_LAPTOPS: Record<string, { screen: string; finish: LaptopFinish }> = {
  vue: { screen: screen("desktop-rubick-light"), finish: "space" },
  react: { screen: screen("desktop-enigma-dark-chat"), finish: "silver" },
  svelte: { screen: screen("desktop-enigma-dark"), finish: "space" },
  html: { screen: screen("desktop-icewall-light-sales"), finish: "midnight" },
  laravel: { screen: screen("desktop-tinker-dark-sales"), finish: "space" },
  "laravel-react": { screen: screen("desktop-rubick-dark"), finish: "midnight" },
  "laravel-alpine": { screen: screen("desktop-icewall-light-products"), finish: "silver" },
};

export function TemplateDevice({ id }: { id: string }) {
  const l = SLIDE_LAPTOPS[id];
  if (!l) throw new Error(`No laptops for template "${id}" in mockups/covers.tsx`);
  // Turned toward the words beside it; the twin stands behind, its lid flat against this
  // lid's back (open 72 = 180 - 108, so the two lids lie parallel), its body running away.
  return <Laptop src={l.screen} finish={l.finish} width={1000} turn={{ x: 18, y: -55 }} twin={{ src: l.screen, open: 72, gap: 0.14 }} />;
}
