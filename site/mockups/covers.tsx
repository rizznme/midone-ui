// Each template's cover in the store: a ProductCover made for its stack, so the five read as one
// set, each in its own tone and device. Server-rendered pictures, like the mockups' stages.
import { ProductCover, type ProductCoverProps } from "./ProductCover";
import { Laptop, type LaptopFinish } from "./Laptop";
import { FEATURES, KEZ_FEATURES, KezMark, MidoneMark, StackMark } from "./demos";

const screen = (name: string) => `/mockups/${name}.webp`;

// Bryo's mark: two leaves from one point, white on a round tile of its olive (or `color`).
const BryoMark = ({ color = "#526e2a" }: { color?: string }) => (
  <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden>
    <circle cx="12" cy="12" r="12" fill={color} />
    <g fill="#fff" transform="translate(2.4 1.2) scale(.8)">
      <path d="M11.2 18.6C7.6 17.9 5 14.6 5.2 10.4c.05-1.1.3-2.2.7-3.2 3.4.6 5.9 3.4 6.1 6.9.07 1.6-.23 3.1-.8 4.5Z" />
      <path d="M12.8 18.6c-.6-1.4-.9-2.9-.8-4.5.2-3.5 2.7-6.3 6.1-6.9.4 1 .65 2.1.7 3.2.2 4.2-2.4 7.5-6 8.2Z" opacity=".72" />
    </g>
  </svg>
);
// Rocketman's, Tailwise's and Octarine's marks, white on the store's navy round, as Midone's and Kez's are.
const TileMark = ({ src, size = "58%" }: { src: string; size?: string }) => (
  <span style={{ display: "inline-grid", placeItems: "center", width: "100%", height: "100%", borderRadius: "9999px", background: "#1e3a8a" }}>
    <img src={`/mockups/logos/${src}.svg`} alt="" style={{ width: size, height: size, objectFit: "contain" }} />
  </span>
);
const BRYO_FEATURES = ["91 pages on one set of records", "Ask AI, approvals and insights", "40 menu layouts, light and dark", "Audit log, API keys, webhooks", "Guides for you and your AI"];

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
  "rocketman-html": (width) => ({
    width,
    device: "laptop",
    list: "plain",
    finish: "silver",
    brand: { name: "Rocketman HTML", logo: <TileMark src="rocketman" /> },
    title: ["Admin", "Dashboard", "in HTML"],
    titleSize: 92,
    features: ["25 pages, ready to use", "Lucent and Waveform themes", "18 colour schemes", "Light and dark mode", "Guides for you and your AI"],
    footer: { icon: <StackMark stack="vanilla" />, label: "HTML + Nunjucks" },
    screen: screen("desktop-rocketman-lucent-light"),
  }),
  "tailwise-vue": (width) => ({
    width,
    device: "laptop",
    tone: "dark",
    list: "plain",
    finish: "space",
    brand: { name: "Tailwise Vue", logo: <TileMark src="tailwise" size="64%" /> },
    title: ["Admin", "Dashboard", "in Vue"],
    titleSize: 92,
    features: ["48 pages, 8 dashboards", "11 themes, side or top menu", "18 colour schemes", "Light and dark mode", "Guides for you and your AI"],
    footer: { icon: <StackMark stack="vue" />, label: "Vue 3.5 + TypeScript" },
    screen: screen("desktop-tailwise-echo-light"),
  }),
  "octarine-react": (width) => ({
    width,
    device: "laptop",
    tone: "violet",
    list: "plain",
    finish: "midnight",
    brand: { name: "Octarine React", logo: <TileMark src="octarine" /> },
    title: ["Web", "Desktop", "in React"],
    titleSize: 104,
    features: ["33 apps that work", "Windows, a Dock and Start", "A real file system", "Three packs of apps", "Light and dark mode"],
    footer: { icon: <StackMark stack="react" />, label: "React 19 + TypeScript" },
    screen: screen("desktop-octarine-markets-dark"),
  }),
  "bryo-vue": (width) => ({
    width,
    accent: "#526e2a",
    brand: { name: "Bryo Vue", logo: <BryoMark /> },
    title: ["AI-ready", "Admin"],
    badge: "Template",
    features: BRYO_FEATURES,
    footer: { icon: <StackMark stack="vue" />, label: "Vue 3.5 + Pinia" },
    screens: { back: screen("bryo-analytics-light"), front: screen("bryo-invoice-light") },
  }),
  "bryo-react": (width) => ({
    width,
    tone: "dark",
    accent: "#95b964",
    finish: "black",
    brand: { name: "Bryo React", logo: <BryoMark color="#95b964" /> },
    title: ["AI-ready", "Admin"],
    badge: "Template",
    features: BRYO_FEATURES,
    footer: { icon: <StackMark stack="react" />, label: "React 19 + TypeScript" },
    screens: { back: screen("bryo-crm-dark"), front: screen("bryo-approvals-dark") },
  }),
  "bryo-next": (width) => ({
    width,
    device: "laptop",
    tone: "dark",
    accent: "#95b964",
    finish: "midnight",
    list: "plain",
    brand: { name: "Bryo Next.js", logo: <BryoMark color="#95b964" /> },
    title: ["AI-ready", "Admin", "on Next.js"],
    titleSize: 104,
    features: BRYO_FEATURES,
    footer: { icon: <StackMark stack="next" color="#fff" />, label: "Next.js 16 + React 19" },
    screen: screen("desktop-bryo-analytics-dark"),
  }),
  "bryo-laravel": (width) => ({
    width,
    device: "laptop",
    accent: "#526e2a",
    finish: "silver",
    list: "plain",
    brand: { name: "Bryo Laravel", logo: <BryoMark /> },
    title: ["AI-ready", "Admin", "for Laravel"],
    titleSize: 104,
    features: BRYO_FEATURES,
    footer: { icon: <StackMark stack="laravel" />, label: "Laravel 13 + Inertia" },
    screen: screen("desktop-bryo-approvals-light"),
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
