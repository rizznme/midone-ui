// What each mockup's page shows: the mockup on a few stages, with the Midone demo's screens in
// it. Rendered on the server: the mockups are pictures, with nothing to click.
import type { ReactNode } from "react";
import { PhonePair } from "./PhonePair";
import { ProductCover } from "./ProductCover";
import { Laptop } from "./Laptop";
import { WallBanner } from "./WallBanner";
import { SideBanner } from "./SideBanner";
import { PagesGrid } from "./PagesGrid";
import { ThemeSplit } from "./ThemeSplit";
import { Devices } from "./Devices";
import { DevPanels } from "./DevPanels";
import { StatGrid } from "./StatGrid";
import { PhoneTrio } from "./PhoneTrio";
import { FontSpecimen } from "./FontSpecimen";
import { IconGrid } from "./IconGrid";
import { AppWindow } from "./AppWindow";
import { DEMO_ICONS } from "./demo-icons";
import { KitCover } from "./KitCover";
import { FeatureCards } from "./FeatureCards";
import { PhoneSteps } from "./PhoneSteps";
import { ScreenRow } from "./ScreenRow";
import { ScreenCollage } from "./ScreenCollage";
import { STACK_LOGOS } from "../lib/stack-logos";

const screen = (name: string) => `/mockups/${name}.webp`;

/** label: under the stage. dark: a night stage. plain: no stage, the mockup is the picture. */
export type Stage = { label: string; dark?: boolean; plain?: boolean; render: (scale: number) => ReactNode };

/** The Midone symbol on a tile of its blue, for a brand's logo. */
export const MidoneMark = ({ color = "#1e3a8a" }: { color?: string }) => (
  <span style={{ display: "grid", placeItems: "center", width: "100%", height: "100%", background: color }}>
    <svg viewBox="26.52 36.92 202.96 182.16" width="62%" fill="#fff" aria-hidden>
      <path fillRule="evenodd" d="M26.52 151.42L94.17 83.76L161.83 151.42L94.17 219.08Z M94.17 104.58L161.83 36.92L229.48 104.58L161.83 172.24Z" />
    </svg>
  </span>
);
/** The Kez symbol (kez/brand) on a tile of its blue, for a brand's logo. */
export const KezMark = ({ color = "#1e3a8a" }: { color?: string }) => (
  <span style={{ display: "grid", placeItems: "center", width: "100%", height: "100%", background: color }}>
    <svg viewBox="36 36 184 184" width="58%" fill="#fff" aria-hidden>
      <path fillRule="evenodd" d="M99.0 39.0H149.0A12 12 0 0 1 161.0 51.0V95.0A66 66 0 0 1 95.0 161.0H51.0A12 12 0 0 1 39.0 149.0V99.0A60 60 0 0 1 99.0 39.0ZM161.0 95.0H205.0A12 12 0 0 1 217.0 107.0V157.0A60 60 0 0 1 157.0 217.0H107.0A12 12 0 0 1 95.0 205.0V161.0A66 66 0 0 1 161.0 95.0Z" />
    </svg>
  </span>
);
/** Kez's points, as FEATURES are Midone's: true of every Kez stack. */
export const KEZ_FEATURES = ["12 SaaS apps, 171 pages", "Light, dark and cosmic looks", "Nine menu layouts", "Ask AI in every app", "Guides for you and your AI"];
/** A stack's mark in its color, for a footer pill's icon; `color` for a mark with none of its own (Next.js's is black). */
export const StackMark = ({ stack, size = 42, color }: { stack: string; size?: number; color?: string }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill={color ?? STACK_LOGOS[stack].hex} aria-hidden>
    <path d={STACK_LOGOS[stack].path} />
  </svg>
);
const DESKTOPS = ["desktop-rubick-light", "desktop-enigma-dark-chat", "desktop-rubick-light-finance", "desktop-icewall-light-products", "desktop-tinker-dark-sales", "desktop-rubick-light-projects", "desktop-enigma-dark", "desktop-rubick-light-inbox", "desktop-icewall-light-sales"].map((n) => `/mockups/${n}.webp`);
/** Only the light ones, for the light grounds: dark screens on them fade to a muddy grey. */
const DESKTOPS_LIGHT = DESKTOPS.filter((src) => src.includes("-light"));
/** The pages of the demo for the grid of pages, each named by its theme and page. */
const THEME_DOT: Record<string, string> = { Rubick: "#60a5fa", Enigma: "#a78bfa", Icewall: "#38bdf8", Tinker: "#f59e0b" };
const PAGES = (
  [
    ["desktop-rubick-light", "Rubick", "Analytics"],
    ["desktop-enigma-dark-chat", "Enigma", "Chat"],
    ["desktop-rubick-light-finance", "Rubick", "Finance"],
    ["desktop-icewall-light-products", "Icewall", "Products"],
    ["desktop-tinker-dark-sales", "Tinker", "Sales"],
    ["desktop-rubick-light-projects", "Rubick", "Projects"],
    ["desktop-enigma-dark", "Enigma", "Analytics"],
    ["desktop-rubick-light-inbox", "Rubick", "Inbox"],
    ["desktop-icewall-light-sales", "Icewall", "Sales"],
  ] as const
).map(([n, theme, page]) => ({ src: `/mockups/${n}.webp`, label: [theme, page] as [string, string], color: THEME_DOT[theme] }));
/** The Midone mark on a white tile, as the feature banners show a logo. */
const MarkOnWhite = () => (
  <svg viewBox="26.52 36.92 202.96 182.16" width="62%" fill="#1e3a8a" aria-hidden>
    <path fillRule="evenodd" d="M26.52 151.42L94.17 83.76L161.83 151.42L94.17 219.08Z M94.17 104.58L161.83 36.92L229.48 104.58L161.83 172.24Z" />
  </svg>
);
const BADGE_SOURCE = `import type { HTMLAttributes } from "react";
import { cn } from "./cn";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: "primary" | "success" | "danger";
};

export function Badge({ variant, ...props }: BadgeProps) {
  return (
    <span
      className={cn(classes.base, classes[variant])}
      {...props}
    />
  );
}`;
/** Small line icons for the figures on a card. */
const lineIcon = (d: string) => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);
/** The Midone mark in white, for a ground of color. */
const MarkWhite = () => (
  <svg viewBox="26.52 36.92 202.96 182.16" height="60" fill="#fff" aria-hidden>
    <path fillRule="evenodd" d="M26.52 151.42L94.17 83.76L161.83 151.42L94.17 219.08Z M94.17 104.58L161.83 36.92L229.48 104.58L161.83 172.24Z" />
  </svg>
);
const TRIO_CARD = [
  { icon: lineIcon("M3 3v18h18M7 15l4-4 3 3 5-6"), label: "Item sales", value: "$724,091" },
  { icon: lineIcon("M6 6h15l-1.5 9h-12L6 6Zm0 0L5 3H2M9 20h.01M18 20h.01"), label: "New orders", value: "1,304" },
  { icon: lineIcon("M16 21v-2a4 4 0 0 0-8 0v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8"), label: "Visitors", value: "42,924" },
];
/** A line icon at a size, its stroke a little heavier for small tiles. */
const icon = (d: string, size = 36, weight = 2) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={weight} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);
const P = {
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
  palette: "M12 3a9 9 0 0 0 0 18c1 0 1.5-.8 1.5-1.5 0-.4-.2-.8-.4-1-.3-.3-.4-.6-.4-1 0-.8.7-1.5 1.5-1.5H16a5 5 0 0 0 5-5c0-4.4-4-8-9-8ZM7.5 10.5h.01M10.5 7h.01M15 7.5h.01",
  sparkles: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8ZM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8Z",
  chart: "M3 3v18h18M7 15l4-4 3 3 5-6",
  cart: "M6 6h15l-1.5 9h-12L6 6Zm0 0L5 3H2M9 20h.01M18 20h.01",
  inbox: "M22 12h-6l-2 3h-4l-2-3H2M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6Z",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21a8 8 0 0 1 16 0",
  layers: "m12 3 9 5-9 5-9-5ZM3 13l9 5 9-5",
  more: "M5 5h.01M12 5h.01M19 5h.01M5 12h.01M12 12h.01M19 12h.01M5 19h.01M12 19h.01M19 19h.01",
};
/** The Midone mark in white, small, for a dark round tile. */
const MarkSmall = () => (
  <svg viewBox="26.52 36.92 202.96 182.16" width="56%" fill="#fff" aria-hidden>
    <path fillRule="evenodd" d="M26.52 151.42L94.17 83.76L161.83 151.42L94.17 219.08Z M94.17 104.58L161.83 36.92L229.48 104.58L161.83 172.24Z" />
  </svg>
);
const phone = (n: string) => `/mockups/phone-${n}.webp`;
/** The five stacks' marks, for a row of icons. */
const STACK_ROW = ["vue", "react", "svelte", "vanilla", "laravel"].map((s) => <StackMark key={s} stack={s} size={36} />);
export const FEATURES = ["45 finished pages", "Four themes, side or top menu", "Light and dark mode", "Tailwind CSS 4", "Guides for you and your AI"];

export const STAGES: Record<string, Stage[]> = {
  "phone-pair": [
    { label: "Silver", render: (s) => <PhonePair back={screen("rubick-light")} front={screen("rubick-light-chat")} width={300 * s} /> },
    { label: "Black, on dark", dark: true, render: (s) => <PhonePair back={screen("enigma-dark")} front={screen("tinker-dark")} finish="black" width={280 * s} /> },
    { label: "Titanium, turned the other way", render: (s) => <PhonePair back={screen("icewall-light")} front={screen("rubick-light-sales")} finish="titanium" width={260 * s} turn={{ x: 10, y: 22, z: -5 }} /> },
  ],
  laptop: [
    { label: "Silver", render: (s) => <Laptop src={screen("desktop-rubick-light")} width={620 * s} /> },
    { label: "Midnight, on dark", dark: true, render: (s) => <Laptop src={screen("desktop-enigma-dark")} width={620 * s} finish="midnight" /> },
    { label: "Space grey, turned the other way", render: (s) => <Laptop src={screen("desktop-icewall-light-sales")} width={600 * s} finish="space" turn={{ x: 20, y: -28 }} /> },
  ],
  "wall-banner": [
    {
      label: "Dark",
      plain: true,
      render: (s) => (
        <WallBanner
          width={1040 * s}
          logo={<MidoneMark color="#3b6ef6" />}
          title="Midone"
          subtitle={["45 Admin Dashboard Pages", "in five stacks."]}
          badge="New"
          meta={["4 themes", "Side or top menu", "Light & dark"]}
          screens={DESKTOPS}
        />
      ),
    },
    {
      label: "Light, turned less",
      plain: true,
      render: (s) => (
        <WallBanner
          width={1040 * s}
          tone="light"
          logo={<MidoneMark />}
          title="Midone"
          subtitle={["45 Admin Dashboard Pages", "in five stacks."]}
          badge="New"
          accent="#1e3a8a"
          meta={["4 themes", "Side or top menu", "Light & dark"]}
          screens={DESKTOPS_LIGHT}
          turn={{ x: 14, y: -8, z: -8 }}
        />
      ),
    },
  ],
  "side-banner": [
    {
      label: "Dark",
      plain: true,
      render: (s) => (
        <SideBanner
          width={1040 * s}
          brand={{ name: "Midone Templates", logo: <MidoneMark color="#3b6ef6" /> }}
          title={["The admin dashboard", "template, in every", "stack you use."]}
          icons={STACK_ROW}
          chip="AI-ready · guides for your AI"
          meta={["5 stacks", "45 pages", "4 themes", "Light & dark"]}
          screens={DESKTOPS}
        />
      ),
    },
    {
      label: "Light",
      plain: true,
      render: (s) => (
        <SideBanner
          width={1040 * s}
          tone="light"
          accent="#1e3a8a"
          brand={{ name: "Midone Templates", logo: <MidoneMark /> }}
          title={["The admin dashboard", "template, in every", "stack you use."]}
          icons={STACK_ROW}
          chip="AI-ready · guides for your AI"
          meta={["5 stacks", "45 pages", "4 themes", "Light & dark"]}
          screens={DESKTOPS_LIGHT}
        />
      ),
    },
  ],
  "pages-grid": [
    {
      label: "Dark",
      plain: true,
      render: (s) => (
        <PagesGrid
          width={1040 * s}
          logo={<MarkOnWhite />}
          label="Nothing left to design"
          title="45 pages, ready to ship"
          subtitle="Dashboards, commerce, workspace and sign-in, in every stack."
          pages={PAGES}
          footer={["Dashboards", "Products", "Orders", "Sellers", "Reviews", "Inbox", "Chat"]}
        />
      ),
    },
  ],
  "theme-split": [
    {
      label: "Dark",
      plain: true,
      render: (s) => (
        <ThemeSplit
          width={1040 * s}
          logo={<MarkOnWhite />}
          label="Light & dark mode"
          title="Every screen in light and dark"
          subtitle="All 45 pages ship in both, in four themes and six colours."
          light={screen("desktop-rubick-light")}
          dark={screen("desktop-rubick-dark")}
        />
      ),
    },
  ],
  devices: [
    {
      label: "Dark",
      plain: true,
      render: (s) => (
        <Devices
          width={1040 * s}
          logo={<MarkOnWhite />}
          label="Fully responsive"
          title="Looks right on every screen"
          subtitle="Every page adapts from wide desktops to tablets and phones."
          desktop={screen("desktop-rubick-light")}
          tablet={screen("tablet-rubick-light")}
          phone={screen("rubick-light")}
          footer={["Desktop", "Tablet", "Phone"]}
        />
      ),
    },
  ],
  "dev-panels": [
    {
      label: "Dark",
      plain: true,
      render: (s) => (
        <DevPanels
          width={1040 * s}
          logo={<MarkOnWhite />}
          label="For developers"
          title="Built the way you would build it"
          subtitle="Tailwind CSS 4 utilities, every class written out, in files you own."
          code={{ file: "components/ui/badge.tsx", tag: "React", source: BADGE_SOURCE }}
          terminal={{ tag: "npx", lines: ["$ npx midone-ui add badge dialog", "ok  React + Vite found", "ok  badge.tsx, dialog.tsx", "ok  MIDONE.md written"] }}
          agent={{
            title: "Ready for your AI agent",
            tag: "md",
            rows: [["MIDONE.md", "how to use them"], ["midone.json", "your setup"], ["midone.css", "colors and corners"]],
            caption: "Read by",
            chips: ["Claude Code", "Cursor", "Codex", "Copilot"],
          }}
          tech={[
            { icon: <StackMark stack="vue" size={32} />, label: "Vue" },
            { icon: <StackMark stack="react" size={32} />, label: "React" },
            { icon: <StackMark stack="svelte" size={32} />, label: "Svelte" },
            { icon: <StackMark stack="vanilla" size={32} />, label: "HTML" },
            { icon: <StackMark stack="laravel" size={32} />, label: "Laravel" },
          ]}
        />
      ),
    },
  ],
  "stat-grid": [
    {
      label: "Dark",
      plain: true,
      render: (s) => (
        <StatGrid
          width={1040 * s}
          logo={<MarkOnWhite />}
          label="What's inside"
          title="Everything in the box"
          subtitle="The pages, the themes and the guides, in every stack."
          stats={[
            { value: "45", label: "pages", text: "Finished, from dashboards to sign-in" },
            { value: "5", label: "stacks", text: "Vue, React, Svelte, HTML and Laravel" },
            { value: "4", label: "themes", text: "Rubick, Enigma, Icewall and Tinker" },
            { value: "6", label: "colours", text: "Every page and chart follows" },
            { value: "2", label: "menus", text: "A side or a top menu" },
            { value: "2", label: "modes", text: "Light and dark, on every page" },
            { value: "∞", label: "projects", text: "Client and commercial work too" },
            { value: "AI", label: "guides", text: "For you and your AI coding tools" },
          ]}
          note="Pay once, and get every Midone template that comes after."
        />
      ),
    },
  ],
  "phone-trio": [
    {
      label: "Orange",
      plain: true,
      render: (s) => (
        <PhoneTrio
          width={1040 * s}
          brand={{ name: "Midone", logo: <MarkWhite /> }}
          count="45"
          countLabel="pages"
          title="Admin dashboard template"
          chips={[{ label: "Five stacks", icon: <MidoneMark />, light: true }, { label: "4 themes" }, { label: "6 colours" }, { label: "Light & dark" }, { label: "Side or top menu" }]}
          screens={{ left: screen("rubick-light-chat"), middle: screen("rubick-light"), right: screen("rubick-light-sales") }}
          card={TRIO_CARD}
        />
      ),
    },
    {
      label: "Midone blue",
      plain: true,
      render: (s) => (
        <PhoneTrio
          width={1040 * s}
          color="#1e3a8a"
          brand={{ name: "Midone", logo: <MarkWhite /> }}
          count="45"
          countLabel="pages"
          title="Admin dashboard template"
          chips={[{ label: "Five stacks", icon: <MidoneMark />, light: true }, { label: "4 themes" }, { label: "6 colours" }, { label: "Light & dark" }, { label: "Side or top menu" }]}
          screens={{ left: screen("icewall-light"), middle: screen("enigma-light"), right: screen("rubick-light-sales") }}
          card={TRIO_CARD}
        />
      ),
    },
  ],
  "font-specimen": [
    {
      label: "Midone",
      plain: true,
      render: (s) => (
        <FontSpecimen
          width={1040 * s}
          font='system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
          logo={<MarkWhite />}
          dots
          label="One font, every weight"
          glyphs={[300, 400, 500, 600, 700].map((w) => ({ char: "Aa", style: { fontWeight: w, fontSize: 110 } }))}
          word="Midone"
          wordSize={330}
          wordStyle={{ fontWeight: 650, letterSpacing: "-0.045em" }}
          tilt={0}
          ground="#1e3a8a"
          ink="#ffffff"
          accent="#7dd3fc"
          notes={[
            { text: "The system's own font,\nnothing to load", at: [330, 470], to: [440, 590], align: "right", bend: -0.25 },
            { text: "Semibold headings,\nset a little tight", at: [1310, 450], to: [1200, 570], bend: 0.25 },
            { text: "The same look on Mac,\nWindows and Android", at: [800, 890], to: [800, 770], align: "center", bend: 0.15 },
          ]}
        />
      ),
    },
    {
      label: "Paper, serif",
      plain: true,
      render: (s) => (
        <FontSpecimen
          width={1040 * s}
          font='ui-serif, Georgia, "Times New Roman", serif'
          label="Figures and marks"
          glyphs={["1", "2", "3", "&", "?"]}
          word="Almanac"
          wordSize={320}
          tilt={0}
          ground="#f1ece1"
          ink="#1f3b2d"
          accent="#c2662d"
          notes={[
            { text: "Any font you load,\nset with one prop", at: [300, 470], to: [420, 590], align: "right", bend: -0.25 },
            { text: "Upright or turned,\nas you like", at: [1320, 460], to: [1200, 580], bend: 0.25 },
            { text: "Notes point\nwhere you say", at: [800, 890], to: [800, 770], align: "center", bend: 0.15 },
          ]}
        />
      ),
    },
    {
      label: "Dark",
      plain: true,
      render: (s) => (
        <FontSpecimen
          width={1040 * s}
          font='"Kaushan Script", cursive'
          label="Accented letters"
          glyphs={["e", "é", "è", "ê", "ë"]}
          word="Espresso"
          ground="#17181c"
          ink="#f3efe6"
          accent="#e8a54b"
          notes={[
            { text: "Brush-drawn\ncapitals", at: [380, 420], to: [520, 540], align: "right", bend: -0.25 },
            { text: "Free to use\n(SIL OFL)", at: [1220, 820], to: [1140, 700], bend: 0.3 },
          ]}
        />
      ),
    },
  ],
  "icon-grid": [
    { label: "Blue", plain: true, render: (s) => <IconGrid width={1040 * s} icons={DEMO_ICONS} /> },
    { label: "Dark", plain: true, render: (s) => <IconGrid width={1040 * s} icons={DEMO_ICONS} ground="#141519" ink="#e8eaef" /> },
  ],
  "app-window": [
    {
      label: "Dark",
      plain: true,
      render: (s) => (
        <AppWindow
          width={1040 * s}
          name="Midone"
          badge="New"
          platforms={[<StackMark key="vue" stack="vue" size={46} />, <StackMark key="react" stack="react" size={46} />, <StackMark key="svelte" stack="svelte" size={46} />]}
          title={["Every page you need.", "In the stack you use."]}
          subtitle="Dashboards, commerce and workspace pages, in Vue, React, Svelte, HTML and Laravel."
          link="See the live demo"
          window={{ title: "Midone Enigma · Analytics", subtitle: "1440 × 900 px", src: screen("desktop-enigma-dark") }}
        />
      ),
    },
  ],
  "kit-cover": [
    {
      label: "Charcoal",
      plain: true,
      render: (s) => (
        <KitCover
          width={1040 * s}
          brand={{ name: "Midone", logo: <MarkSmall /> }}
          title={["Admin Dashboard", "Template"]}
          features={[
            { icon: icon(P.grid, 38), label: "45 finished pages in five stacks" },
            { icon: icon(P.sun, 38), label: "Light and dark mode on every page" },
            { icon: icon(P.palette, 38), label: "Four themes and six colours" },
            { icon: icon(P.sparkles, 38), label: "Guides for you and your AI" },
          ]}
          footer={{ icon: icon(P.layers, 44), label: "45 Pages" }}
          screens={{ back: phone("enigma-dark-sales"), front: phone("enigma-dark") }}
        />
      ),
    },
  ],
  "feature-cards": [
    {
      label: "Charcoal",
      plain: true,
      render: (s) => (
        <FeatureCards
          width={1040 * s}
          title="Pages in the Template"
          cards={[
            { icon: icon(P.chart, 44, 2.4), title: "Dashboards", text: "Analytics, sales, finance and projects, with charts that follow the theme." },
            { icon: icon(P.cart, 44, 2.4), title: "Commerce", text: "Products, orders, sellers, reviews and a point of sale." },
            { icon: icon(P.inbox, 44, 2.4), title: "Workspace", text: "Inbox, chat, calendar, a file manager and a post editor." },
            { icon: icon(P.user, 44, 2.4), title: "Account", text: "Sign in, profile, users, pricing and invoices." },
            { icon: icon(P.palette, 44, 2.4), title: "Themes", text: "Rubick, Enigma, Icewall and Tinker, light and dark, in six colours." },
            { icon: icon(P.more, 44, 3), title: "And More", text: "A wizard, a side or a top menu, and guides for your AI." },
          ]}
        />
      ),
    },
  ],
  "phone-steps": [
    {
      label: "Charcoal",
      plain: true,
      render: (s) => (
        <PhoneSteps
          width={1040 * s}
          label="Get started"
          title={["Your dashboard", "in 3 steps"]}
          subtitle="Pick your stack and a theme, then swap the demo data for your API."
          steps={["Pick your stack", "Pick a theme", "Swap in your data"]}
          screens={[phone("enigma-dark-inbox"), phone("enigma-dark"), phone("enigma-dark-finance")]}
        />
      ),
    },
  ],
  "screen-row": [
    {
      label: "Charcoal",
      plain: true,
      render: (s) => (
        <ScreenRow
          width={1040 * s}
          screens={[phone("enigma-dark"), phone("enigma-dark-sales"), phone("enigma-dark-finance"), phone("enigma-dark-products")]}
          pill={{ icon: icon(P.chart, 46), label: "Four Dashboards, Ready to Use" }}
        />
      ),
    },
  ],
  "screen-collage": [
    {
      label: "Charcoal",
      plain: true,
      render: (s) => (
        <ScreenCollage
          width={1040 * s}
          screens={[
            phone("rubick-light-inbox"), phone("enigma-dark-chat"), phone("rubick-light-products"), phone("enigma-dark-sales"),
            phone("icewall-light-projects"), phone("enigma-dark-inbox"), phone("rubick-light-finance"), phone("enigma-dark-products"),
          ]}
          pill={{ icon: icon(P.sun, 46), label: "Light & Dark Mode" }}
        />
      ),
    },
  ],
  "product-cover": [
    {
      label: "Light",
      plain: true,
      render: (s) => (
        <ProductCover
          width={1040 * s}
          brand={{ name: "Midone Vue", logo: <MidoneMark /> }}
          title={["Admin", "Dashboard"]}
          badge="Template"
          features={FEATURES}
          footer={{ icon: <StackMark stack="vue" />, label: "Vue 3 + TypeScript" }}
          screens={{ back: screen("rubick-light"), front: screen("rubick-light-chat") }}
        />
      ),
    },
    {
      label: "Dark, black phones",
      plain: true,
      render: (s) => (
        <ProductCover
          width={1040 * s}
          tone="dark"
          accent="#4874f6"
          finish="black"
          brand={{ name: "Midone React", logo: <MidoneMark color="#4874f6" /> }}
          title={["Admin", "Dashboard"]}
          badge="Template"
          features={FEATURES}
          footer={{ icon: <StackMark stack="react" />, label: "React 19 + TypeScript" }}
          screens={{ back: screen("enigma-dark"), front: screen("tinker-dark") }}
        />
      ),
    },
    {
      label: "Laptop, dark",
      plain: true,
      render: (s) => (
        <ProductCover
          width={1040 * s}
          device="laptop"
          tone="dark"
          accent="#4874f6"
          finish="space"
          brand={{ name: "Midone React", logo: <MidoneMark color="#4874f6" /> }}
          title={["Admin", "Dashboard", "for React"]}
          features={FEATURES}
          footer={{ icon: <StackMark stack="react" />, label: "React 19 + TypeScript" }}
          screen={screen("desktop-enigma-dark")}
        />
      ),
    },
    {
      label: "Laptop, violet, plain list",
      plain: true,
      render: (s) => (
        <ProductCover
          width={1040 * s}
          device="laptop"
          tone="violet"
          list="plain"
          finish="space"
          brand={{ name: "Midone React", logo: <MidoneMark color="#7c3aed" /> }}
          title={["Admin", "Dashboard", "Template", "for React"]}
          features={FEATURES}
          footer={{ icon: <StackMark stack="react" />, label: "React 19 Kit" }}
          screen={screen("desktop-rubick-light")}
        />
      ),
    },
    {
      label: "Laptop, light",
      plain: true,
      render: (s) => (
        <ProductCover
          width={1040 * s}
          device="laptop"
          brand={{ name: "Midone Vue", logo: <MidoneMark /> }}
          title={["Admin", "Dashboard", "for Vue"]}
          features={FEATURES}
          footer={{ icon: <StackMark stack="vue" />, label: "Vue 3 + TypeScript" }}
          screen={screen("desktop-rubick-light")}
        />
      ),
    },
  ],
};

/** One stage of a mockup, at a scale: for the .astro pages, which take a component. */
export function MockupStage({ name, index, scale = 1 }: { name: string; index: number; scale?: number }) {
  return <>{STAGES[name][index].render(scale)}</>;
}
