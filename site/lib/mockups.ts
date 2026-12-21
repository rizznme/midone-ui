// Mockups: device frames and other pictures for covers, banners and product pages, made as
// React components whose screens are any picture you pass. React only, copied in by hand (the
// CLI adds what comes in every stack). A new one: its files in site/mockups/, an entry here and
// its stages in site/mockups/demos.tsx.
import { readFileSync } from "node:fs";
import { join } from "node:path";

export type Prop = { name: string; type: string; default?: string; text: string };
export type Mockup = {
  name: string;
  title: string;
  description: string;
  usage: string;
  props: Prop[];
  files: { path: string; code: string }[];
};

const source = (file: string) => ({ path: file, code: readFileSync(join(process.cwd(), "site/mockups", file), "utf8").trimEnd() });

export const MOCKUPS: Mockup[] = [
  {
    name: "phone-pair",
    title: "Phone pair",
    description: "Two phones turned toward you, one behind and higher, one in front and lower, with your screens in them. Metal sides with depth, a polished rim, the camera cut-out, glare and a soft shadow, all in CSS.",
    usage: `import { PhonePair } from "./mockups/PhonePair";

<PhonePair back="/screens/home.png" front="/screens/chat.png" />

<PhonePair
  back={home}
  front={chat}
  width={260}
  finish="black"
  turn={{ x: 16, y: -24, z: 6 }}
/>`,
    props: [
      { name: "back", type: "string", text: "The screen of the phone behind: any picture, filling the screen from the top. A phone screenshot (390 × 844) fits exactly." },
      { name: "front", type: "string", text: "The screen of the phone in front." },
      { name: "width", type: "number", default: "300", text: "Each phone's width in px; everything else follows from it." },
      { name: "finish", type: '"silver" | "black" | "titanium" | "blue"', default: '"silver"', text: "The metal." },
      { name: "frontFinish", type: "Finish", text: "Another metal for the front phone." },
      { name: "turn", type: "{ x, y, z }", default: "{ x: 16, y: -24, z: 6 }", text: "How the pair is turned, in degrees: tipped back, turned to the side, leaned." },
      { name: "offset", type: "{ x, y, z }", default: "{ x: 0.95, y: 0.42, z: 0.35 }", text: "Where the front phone sits from the back one, in phone widths." },
      { name: "perspective", type: "number", default: "9", text: "How deep the view is, in phone widths: smaller is stronger." },
    ],
    files: [source("PhonePair.tsx"), source("Phone.tsx")],
  },
  {
    name: "laptop",
    title: "Laptop",
    description: "A 13-inch laptop seen from above and the side, lid open, with your screen in it. Aluminium body with a keyboard and trackpad, a notch, glare and a soft shadow, all in CSS.",
    usage: `import { Laptop } from "./mockups/Laptop";

<Laptop src="/screens/dashboard.png" />

<Laptop src={shot} width={480} finish="space" turn={{ x: 24, y: -32 }} open={112} />`,
    props: [
      { name: "src", type: "string", text: "The screen's picture, filling it from the top. A 16:10 screenshot (1440 × 900) fits exactly." },
      { name: "video", type: "string", text: "A video for the screen instead of a picture: it plays muted and loops, with src as its poster." },
      { name: "width", type: "number", default: "560", text: "The laptop's width in px; everything else follows from it." },
      { name: "finish", type: '"silver" | "space" | "midnight"', default: '"silver"', text: "The aluminium." },
      { name: "open", type: "number", default: "108", text: "How far the lid is open, in degrees from the keyboard." },
      { name: "turn", type: "{ x, y, z }", default: "{ x: 22, y: 30, z: 0 }", text: "How it is seen, in degrees: from above (x), from the side (y, negative for the other side), leaned (z)." },
      { name: "shadow", type: "boolean", default: "true", text: "The soft shadow on the ground under it." },
    ],
    files: [source("Laptop.tsx")],
  },
  {
    name: "product-cover",
    title: "Product cover",
    description: "A product's cover picture, as on a marketplace: your brand, a large title with a badge, feature pills, a footer pill, and your screens in two phones or a laptop. Light or dark, laid out on a 1600 × 1080 canvas and scaled to any width.",
    usage: `import { ProductCover } from "./mockups/ProductCover";

<ProductCover
  brand={{ name: "Apetic", logo: <img src="/logo.svg" alt="" /> }}
  title={["AI Assistant", "Mobile Apps"]}
  badge="UI Kit"
  features={["Design system included", "Figma auto layout", "Variables and styles ready"]}
  footer={{ icon: <img src="/figma.svg" alt="" width={44} />, label: "60+ screen UI kits" }}
  screens={{ back: "/screens/home.png", front: "/screens/chat.png" }}
/>`,
    props: [
      { name: "title", type: "string[]", text: "The title, one string per line." },
      { name: "device", type: '"phones" | "laptop"', default: '"phones"', text: "What shows your screens: a pair of phones, or a laptop running off the right edge." },
      { name: "screens", type: "{ back, front }", text: "The two phones' screens: any pictures, phone screenshots fit exactly." },
      { name: "screen", type: "string", text: "The laptop's screen: a 16:10 screenshot fits exactly." },
      { name: "brand", type: "{ name, logo? }", text: "The name at the top left, with a logo before it (an <img> or <svg>, shown 72 px square)." },
      { name: "badge", type: "string", text: "The pill tucked under the end of the title." },
      { name: "features", type: "string[]", text: "One pill each, with a check. Five fit with a footer and a two-line title, six without the footer." },
      { name: "footer", type: "{ icon?, label }", text: "The pill at the bottom: a dark pill with the icon on a round tile at its start, then the label." },
      { name: "tone", type: '"light" | "dark" | "violet"', default: '"light"', text: "A pale ground with dark text, a night one, or night turning violet toward the bottom, with light text." },
      { name: "list", type: '"pills" | "plain"', default: '"pills"', text: "The features as pills, or as a plain list of checks and words." },
      { name: "accent", type: "string", default: '"#3d6be0"', text: "The badge's and the checks' color." },
      { name: "finish", type: "string", default: '"silver"', text: "The phones' metal, or the laptop's (silver, space, midnight)." },
      { name: "phones", type: "{ turn, offset, width, frontFinish }", text: "The phones' angle and placement, as Phone pair takes them." },
      { name: "laptop", type: "{ turn, open, width }", text: "The laptop's angle, lid and size, as Laptop takes them." },
      { name: "titleSize", type: "number", default: "118, or 96 with a laptop", text: "The title's size in px on the 1600-wide canvas: smaller for longer lines." },
      { name: "width", type: "number", default: "1600", text: "The width it is shown at; the height follows." },
    ],
    files: [source("ProductCover.tsx"), source("PhonePair.tsx"), source("Phone.tsx"), source("Laptop.tsx")],
  },
  {
    name: "wall-banner",
    title: "Wall banner",
    description: "A banner with the words on the left and a wall of your screens on the right, turned away in 3D and fading behind the words. A few screenshots fill it: each card shows a different part of one. Dark or light, on a 1600 × 1080 canvas.",
    usage: `import { WallBanner } from "./mockups/WallBanner";

<WallBanner
  logo={<img src="/logo.svg" alt="" />}
  title="Dotty 2.0"
  subtitle={["45 Dot-Matrix Widgets", "Figma UI Kit."]}
  badge="New"
  meta={["2 styles", "5 states", "Light & dark", "Animated"]}
  screens={["/screens/a.png", "/screens/b.png", "/screens/c.png"]}
/>`,
    props: [
      { name: "title", type: "string", text: "The title, one line, large." },
      { name: "screens", type: "string[]", text: "Your screens: the cards use them in turn, each cropped to a different part. Three or more fill the wall well." },
      { name: "logo", type: "ReactNode", text: "A mark above the title, shown 84 px square." },
      { name: "subtitle", type: "[strong, quiet?]", text: "Under the title: a strong line, then a quieter one." },
      { name: "badge", type: "string", text: "A small pill before the meta line." },
      { name: "meta", type: "string[]", text: "Short facts, joined with dots." },
      { name: "tone", type: '"dark" | "light"', default: '"dark"', text: "The ground and the text." },
      { name: "accent", type: "string", default: '"#3b6ef6"', text: "The badge's color." },
      { name: "turn", type: "{ x, y, z }", default: "{ x: 22, y: -12, z: -14 }", text: "The wall's angle, in degrees." },
      { name: "width", type: "number", default: "1600", text: "The width it is shown at; the height follows." },
    ],
    files: [source("WallBanner.tsx")],
  },
  {
    name: "side-banner",
    title: "Side banner",
    description: "A banner with the words in the middle and a column of your screens down each side, darkening toward the middle: a brand chip, the title, a row of tech icons, an accent chip and a line of facts. Dark or light, on a 1600 × 1080 canvas.",
    usage: `import { SideBanner } from "./mockups/SideBanner";

<SideBanner
  brand={{ name: "Appica Store", logo: <img src="/logo.svg" alt="" /> }}
  title={["The Next.js", "eCommerce template", "that already works."]}
  icons={[<img src="/next.svg" alt="" width={36} />, <img src="/react.svg" alt="" width={36} />]}
  chip="AI-ready · AGENTS.md + Skills"
  meta={["4 storefronts", "110+ pages", "7 AI features"]}
  screens={["/screens/a.png", "/screens/b.png", "/screens/c.png", "/screens/d.png"]}
/>`,
    props: [
      { name: "title", type: "string[]", text: "The title, one string per line, centred." },
      { name: "screens", type: "string[]", text: "Your screens, down the left column and the right one in turn; eight fill both. 16:10 screenshots fit exactly." },
      { name: "brand", type: "{ name, logo? }", text: "The chip above the title, its logo shown 44 px square." },
      { name: "icons", type: "ReactNode[]", text: "A row of round white tiles, overlapping a little: the stack it is built with." },
      { name: "chip", type: "string", text: "A chip in the accent color under the icons." },
      { name: "meta", type: "string[]", text: "Short facts in a pill at the foot, joined with dots." },
      { name: "tone", type: '"dark" | "light"', default: '"dark"', text: "The ground and the text." },
      { name: "accent", type: "string", default: '"#a78bfa"', text: "The chip's color." },
      { name: "width", type: "number", default: "1600", text: "The width it is shown at; the height follows." },
    ],
    files: [source("SideBanner.tsx")],
  },
  {
    name: "pages-grid",
    title: "Pages grid",
    description: "A feature banner of many pages: rows of your screens in dark frames, each labelled with a coloured dot and two words, offset like bricks and fading at the sides and the foot, with a pill listing the pages.",
    usage: `import { PagesGrid } from "./mockups/PagesGrid";

<PagesGrid
  logo={<img src="/logo.svg" alt="" />}
  label="Nothing left to design"
  title="110+ pages, ready to ship"
  subtitle="Everything a store needs, from home to order tracking."
  pages={[{ src: "/home.png", label: ["Electronics", "Home"], color: "#60a5fa" }]}
  footer={["Home", "Catalog", "Product", "Cart", "Checkout"]}
/>`,
    props: [
      { name: "pages", type: "{ src, label: [string, string], color? }[]", text: "Your pages, used in turn across three rows of five; nine or more avoid repeats close together. 16:10 screenshots fit." },
      { name: "footer", type: "string[]", text: "The pages, listed in a pill at the foot." },
      { name: "logo", type: "ReactNode", text: "A mark on a white tile before the chip, shown 72 px square." },
      { name: "label", type: "string", text: "The chip at the top, in mono." },
      { name: "title", type: "string", text: "The title, one line." },
      { name: "subtitle", type: "string", text: "The line under the title." },
      { name: "width", type: "number", default: "1600", text: "The width it is shown at; the height follows (1600 × 1200)." },
    ],
    files: [source("PagesGrid.tsx"), source("FeatureFrame.tsx")],
  },
  {
    name: "theme-split",
    title: "Theme split",
    description: "A feature banner for light and dark: one screen in a dark frame, cut on a slant, light on the left and dark on the right, with the theme switch on the cut.",
    usage: `import { ThemeSplit } from "./mockups/ThemeSplit";

<ThemeSplit
  logo={<img src="/logo.svg" alt="" />}
  label="Light & dark mode"
  title="Every screen in light and dark"
  subtitle="One click on the toggle restyles the whole store."
  light="/product-light.png"
  dark="/product-dark.png"
/>`,
    props: [
      { name: "light", type: "string", text: "The screen in light. 16:10 fits; it is shown from the top." },
      { name: "dark", type: "string", text: "The same screen in dark." },
      { name: "cut", type: "[top, bottom]", default: "[58, 42]", text: "Where the cut crosses the top and the bottom of the screen, in % of its width." },
      { name: "logo", type: "ReactNode", text: "A mark on a white tile before the chip, shown 72 px square." },
      { name: "label", type: "string", text: "The chip at the top, in mono." },
      { name: "title", type: "string", text: "The title, one line." },
      { name: "subtitle", type: "string", text: "The line under the title." },
      { name: "width", type: "number", default: "1600", text: "The width it is shown at; the height follows (1600 × 1200)." },
    ],
    files: [source("ThemeSplit.tsx"), source("FeatureFrame.tsx")],
  },
  {
    name: "devices",
    title: "Devices",
    description: "A feature banner for responsive pages: the same page on a desktop, a tablet and a phone in dark frames, overlapping toward the right, with a pill under the desktop.",
    usage: `import { Devices } from "./mockups/Devices";

<Devices
  logo={<img src="/logo.svg" alt="" />}
  label="Fully responsive"
  title="Looks right on every screen"
  subtitle="Every page adapts from wide desktops to tablets and phones."
  desktop="/women-desktop.png"
  tablet="/women-tablet.png"
  phone="/women-phone.png"
  footer={["Desktop", "Tablet", "Phone"]}
/>`,
    props: [
      { name: "desktop", type: "string", text: "The page on a desktop: 16:10 fits." },
      { name: "tablet", type: "string", text: "The page on a tablet: about 3:4." },
      { name: "phone", type: "string", text: "The page on a phone: about 9:19.5." },
      { name: "footer", type: "string[]", text: "Short items in a pill under the desktop." },
      { name: "logo", type: "ReactNode", text: "A mark on a white tile before the chip, shown 72 px square." },
      { name: "label", type: "string", text: "The chip at the top, in mono." },
      { name: "title", type: "string", text: "The title, one line." },
      { name: "subtitle", type: "string", text: "The line under the title." },
      { name: "width", type: "number", default: "1600", text: "The width it is shown at; the height follows (1600 × 1200)." },
    ],
    files: [source("Devices.tsx"), source("FeatureFrame.tsx")],
  },
  {
    name: "dev-panels",
    title: "Dev panels",
    description: "A feature banner for developers: a code window with line numbers and colours, a terminal, a panel of what an AI agent reads, and a row of the tech it is built with.",
    usage: `import { DevPanels } from "./mockups/DevPanels";

<DevPanels
  label="For developers"
  title="Built the way you would build it"
  code={{ file: "src/lib/cart/actions.ts", tag: "Server Action", source: code }}
  terminal={{ tag: "pnpm", lines: ["$ pnpm use-demo furniture", "ok  Type-check", "ok  Lint"] }}
  agent={{ title: "Ready for your AI agent", tag: "open format", rows: [["AGENTS.md", "project rules"]], chips: ["Claude Code", "Cursor"] }}
  tech={[{ icon: <img src="/next.svg" alt="" width={32} />, label: "Next.js 16" }]}
/>`,
    props: [
      { name: "code", type: "{ file, tag?, source }", text: "The code window: its file name, a tag, and the code, coloured by a small highlighter for TypeScript and JavaScript." },
      { name: "terminal", type: "{ title?, tag?, lines }", text: "The terminal: lines starting \"$ \" are commands, \"ok \" lines are checks." },
      { name: "agent", type: "{ title, tag?, rows, caption?, chips? }", text: "The panel under the terminal: two-column rows, a caption and a few chips." },
      { name: "tech", type: "{ icon, label }[]", text: "The row at the foot: an icon on a round white tile and a name." },
      { name: "logo", type: "ReactNode", text: "A mark on a white tile before the chip, shown 72 px square." },
      { name: "label", type: "string", text: "The chip at the top, in mono." },
      { name: "title", type: "string", text: "The title, one line." },
      { name: "subtitle", type: "string", text: "The line under the title." },
      { name: "width", type: "number", default: "1600", text: "The width it is shown at; the height follows (1600 × 1200)." },
    ],
    files: [source("DevPanels.tsx"), source("FeatureFrame.tsx")],
  },
  {
    name: "stat-grid",
    title: "Stat grid",
    description: "A feature banner of numbers: eight cards in two rows, each a large number in a soft gradient, a label in mono and a line under it, with a closing line at the foot.",
    usage: `import { StatGrid } from "./mockups/StatGrid";

<StatGrid
  label="What's inside"
  title="Everything in the box"
  stats={[{ value: "110+", label: "pages", text: "Complete shopping flows" }]}
  note="Buy once, keep the store you need, and ship on your backend."
/>`,
    props: [
      { name: "stats", type: "{ value, label, text? }[]", text: "Up to eight, four to a row." },
      { name: "note", type: "string", text: "A closing line under the cards." },
      { name: "gradient", type: "string[]", default: '["#93b4ff", "#d4b4ff", "#f6c9b4"]', text: "The numbers' gradient, left to right." },
      { name: "logo", type: "ReactNode", text: "A mark on a white tile before the chip, shown 72 px square." },
      { name: "label", type: "string", text: "The chip at the top, in mono." },
      { name: "title", type: "string", text: "The title, one line." },
      { name: "subtitle", type: "string", text: "The line under the title." },
      { name: "width", type: "number", default: "1600", text: "The width it is shown at; the height follows (1600 × 1200)." },
    ],
    files: [source("StatGrid.tsx"), source("FeatureFrame.tsx")],
  },
  {
    name: "phone-trio",
    title: "Phone trio",
    description: "A mobile UI kit's banner: a ground of one color with faint rings, the brand, a number on a white tile beside a word, the title, a row of chips, and three phones at the foot with a white card of figures floating over the middle one.",
    usage: `import { PhoneTrio } from "./mockups/PhoneTrio";

<PhoneTrio
  brand={{ name: "Homevora", logo: <img src="/logo-white.svg" alt="" height={64} /> }}
  count="116"
  countLabel="screens"
  title="Smart home mobile UI kit"
  chips={[{ label: "Made in Figma", icon: <img src="/figma.svg" alt="" width={24} />, light: true }, { label: "64 components" }]}
  screens={{ left: "/rooms.png", middle: "/home.png", right: "/climate.png" }}
  card={[{ label: "Indoor", value: "21.5°" }, { label: "Humidity", value: "46%" }]}
/>`,
    props: [
      { name: "title", type: "string", text: "The line under the number, one line." },
      { name: "screens", type: "{ left, middle, right }", text: "The three phones' screens: phone screenshots (9:19.5) fit, shown from the top." },
      { name: "brand", type: "{ name, logo? }", text: "The name at the top, with a white mark before it." },
      { name: "count", type: "string", text: "The number on the white tile." },
      { name: "countLabel", type: "string", text: "The word beside the number." },
      { name: "chips", type: "{ label, icon?, light? }[]", text: "A row of chips: light ones are white, the rest see-through with a check." },
      { name: "card", type: "{ icon?, label, value }[]", text: "The white card over the middle phone: up to three figures." },
      { name: "color", type: "string", default: '"#dc6236"', text: "The ground's color; everything on it is white." },
      { name: "finish", type: "Finish", default: '"black"', text: "The phones' metal." },
      { name: "width", type: "number", default: "1600", text: "The width it is shown at; the height follows (1600 × 1200)." },
    ],
    files: [source("PhoneTrio.tsx"), source("Phone.tsx")],
  },
  {
    name: "font-specimen",
    title: "Font specimen",
    description: "A font's specimen picture: a small label, a row of glyphs with arrows between them, a word set large and tilted, and notes with hand-drawn arrows pointing at what they describe. The font is yours, loaded with @font-face.",
    usage: `import { FontSpecimen } from "./mockups/FontSpecimen";

<FontSpecimen
  font="Butterscotch"
  label="Stylistic sets"
  glyphs={["a", { char: "a", style: { fontFeatureSettings: '"ss01"' } }]}
  word="Butterscotch"
  notes={[{ text: "Double letter\\nligatures", at: [330, 420], to: [470, 540], align: "right" }]}
/>`,
    props: [
      { name: "font", type: "string", text: "The CSS font-family to show; load it yourself with @font-face." },
      { name: "word", type: "string", text: "The word set large." },
      { name: "label", type: "string", text: "The small label at the top, in spaced capitals." },
      { name: "logo", type: "ReactNode", text: "A mark above the label, shown 64 px high." },
      { name: "dots", type: "boolean", default: "false", text: "A fine grid of dots across the ground, in the ink's color." },
      { name: "glyphs", type: "(string | { char, style })[]", text: "The row of glyphs with arrows between; a style can pick a stylistic set with fontFeatureSettings." },
      { name: "notes", type: "{ text, at, to, align?, bend? }[]", text: "Notes at canvas points, each with an arrow to a point; \\n breaks a line, bend bows the arrow." },
      { name: "wordSize", type: "number", default: "300", text: "The word's size on the 1600-wide canvas." },
      { name: "wordStyle", type: "CSSProperties", text: "More style for the word, such as a weight or a tighter spacing." },
      { name: "tilt", type: "number", default: "-5", text: "How far the word is turned, in degrees." },
      { name: "ground / ink / accent", type: "string", default: '"#f4c445" / "#1c1c22" / "#b98a2c"', text: "The ground, the text and the arrows." },
      { name: "width", type: "number", default: "1600", text: "The width it is shown at; the height follows (1600 × 1100)." },
    ],
    files: [source("FontSpecimen.tsx")],
  },
  {
    name: "icon-grid",
    title: "Icon grid",
    description: "An icon set's picture: your line icons in a grid on a ground of one color, in one ink, a few of them on a faint tile. Icons are SVG markup for a 24 × 24 view box.",
    usage: `import { IconGrid } from "./mockups/IconGrid";

<IconGrid
  icons={[
    { svg: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>' },
    { svg: '<path d="M13 2 4 14h7l-1 8 9-12h-7Z"/>', tile: true },
  ]}
  columns={10}
/>`,
    props: [
      { name: "icons", type: "{ svg, tile? }[]", text: "Your icons: inner SVG markup for viewBox 0 0 24 24, drawn with a stroke; tile shows one on a faint tile." },
      { name: "columns", type: "number", default: "10", text: "Icons to a row." },
      { name: "size", type: "number", default: "54", text: "Each icon's size on the 1600-wide canvas." },
      { name: "gap", type: "number", default: "76", text: "The room between icons." },
      { name: "strokeWidth", type: "number", default: "1.8", text: "The line's weight." },
      { name: "ground / ink", type: "string", default: '"#2b63e8" / "#ffffff"', text: "The ground and the icons' color." },
      { name: "width", type: "number", default: "1600", text: "The width it is shown at; the height follows (1600 × 1100)." },
    ],
    files: [source("IconGrid.tsx")],
  },
  {
    name: "app-window",
    title: "App window",
    description: "An app's announcement picture: the name with a chip, its platforms in round tiles, a two-line title, a line and a link, and a desktop app window with your screenshot running off the right and the foot, on a dark ground lit from the lower right.",
    usage: `import { AppWindow } from "./mockups/AppWindow";

<AppWindow
  name="Clap"
  badge="New"
  platforms={[<AppleMark />, <WindowsMark />]}
  title={["Capture anything.", "Make it look incredible."]}
  subtitle="Screenshots, recordings and whole scrolling pages, framed beautifully."
  link="Learn more"
  window={{ title: "Screenshot · Oct 3 at 10:24 AM", subtitle: "2880 × 1800 px", src: "/shot.png" }}
/>`,
    props: [
      { name: "title", type: "string[]", text: "The title, one string per line." },
      { name: "window", type: "{ title?, subtitle?, src }", text: "The window's title, a line under it, and the screenshot inside, shown from its top left." },
      { name: "name", type: "string", text: "The app's name at the top." },
      { name: "badge", type: "string", text: "A chip after the name." },
      { name: "platforms", type: "ReactNode[]", text: "Icons on overlapping round tiles at the top right." },
      { name: "subtitle", type: "string", text: "The line under the title." },
      { name: "link", type: "string", text: "A link line with a chevron." },
      { name: "accent", type: "string", default: '"#3b82f6"', text: "The light, the link and the chip's color." },
      { name: "width", type: "number", default: "1600", text: "The width it is shown at; the height follows (1600 × 1600)." },
    ],
    files: [source("AppWindow.tsx")],
  },
  {
    name: "kit-cover",
    title: "Kit cover",
    description: "A UI kit's cover on charcoal: a brand pill, a large title, features with small icons, a pill at the foot, and two large phones turned and running off the right.",
    usage: `import { KitCover } from "./mockups/KitCover";

<KitCover
  brand={{ name: "Dubvia", logo: <img src="/logo.svg" alt="" /> }}
  title={["AI Video Dubbing", "App UI Kit"]}
  features={[{ icon: <LayoutIcon />, label: "Auto layout, components and variants" }]}
  footer={{ icon: <img src="/figma.svg" alt="" width={40} />, label: "70+ Screens" }}
  screens={{ back: "/player.png", front: "/home.png" }}
/>`,
    props: [
      { name: "title", type: "string[]", text: "The title, one string per line." },
      { name: "screens", type: "{ back, front }", text: "The two phones' screens: phone screenshots (9:19.5) fit." },
      { name: "brand", type: "{ name, logo? }", text: "The pill at the top: a mark on a dark round tile and a name." },
      { name: "features", type: "{ icon?, label }[]", text: "The features, each with a small icon in the text's color." },
      { name: "footer", type: "{ icon?, label }", text: "The pill at the foot: an icon on a white round tile and a label." },
      { name: "finish", type: "Finish", default: '"black"', text: "The phones' metal." },
      { name: "width", type: "number", default: "1600", text: "The width it is shown at; the height follows (1600 × 1180)." },
    ],
    files: [source("KitCover.tsx"), source("Charcoal.tsx"), source("PhonePair.tsx"), source("Phone.tsx")],
  },
  {
    name: "feature-cards",
    title: "Feature cards",
    description: "A feature overview on charcoal: a title, then up to six cards, each an icon on a white tile, a title and a line or two.",
    usage: `import { FeatureCards } from "./mockups/FeatureCards";

<FeatureCards
  title="Features in the App"
  cards={[{ icon: <UserIcon />, title: "Onboarding", text: "Splash, welcome, sign up and languages." }]}
/>`,
    props: [
      { name: "title", type: "string", text: "The title above the cards." },
      { name: "cards", type: "{ icon?, title, text }[]", text: "Up to six, three to a row." },
      { name: "width", type: "number", default: "1600", text: "The width it is shown at; the height follows (1600 × 1180)." },
    ],
    files: [source("FeatureCards.tsx"), source("Charcoal.tsx")],
  },
  {
    name: "phone-steps",
    title: "Phone steps",
    description: "A how-it-works picture on charcoal: a dotted label, a two-tone title, a line and numbered steps, beside three phones with the middle one larger and in front.",
    usage: `import { PhoneSteps } from "./mockups/PhoneSteps";

<PhoneSteps
  label="New dub"
  title={["Dub a video", "in 3 steps"]}
  subtitle="Add a video, choose the languages, then check the cost and start."
  steps={["Add a video", "Choose languages", "Review and start"]}
  screens={["/add.png", "/languages.png", "/review.png"]}
/>`,
    props: [
      { name: "title", type: "[bright, quiet?]", text: "The title: a bright first line, then a quieter one." },
      { name: "steps", type: "string[]", text: "The steps, numbered in white circles." },
      { name: "screens", type: "[left, middle, right]", text: "Three phone screenshots; the middle one is in front." },
      { name: "label", type: "string", text: "A small label with a dot before it." },
      { name: "subtitle", type: "string", text: "The line under the title." },
      { name: "finish", type: "Finish", default: '"silver"', text: "The phones' metal." },
      { name: "width", type: "number", default: "1600", text: "The width it is shown at; the height follows (1600 × 1180)." },
    ],
    files: [source("PhoneSteps.tsx"), source("Charcoal.tsx"), source("Phone.tsx")],
  },
  {
    name: "screen-row",
    title: "Screen row",
    description: "A row of screens on charcoal: screens side by side in dark bezels, fading toward the foot, with a pill over the fade.",
    usage: `import { ScreenRow } from "./mockups/ScreenRow";

<ScreenRow
  screens={["/review.png", "/usage.png", "/out.png", "/pro.png"]}
  pill={{ icon: <WandIcon />, label: "Tokens for Every AI Task" }}
/>`,
    props: [
      { name: "screens", type: "string[]", text: "Phone screenshots (9:19.5), in order; four fill the row." },
      { name: "pill", type: "{ icon?, label }", text: "The pill over the fade: an icon on a white round tile and a label." },
      { name: "width", type: "number", default: "1600", text: "The width it is shown at; the height follows (1600 × 1180)." },
    ],
    files: [source("ScreenRow.tsx"), source("Charcoal.tsx")],
  },
  {
    name: "screen-collage",
    title: "Screen collage",
    description: "A collage on charcoal: many screens, light and dark, in columns turned on a slant and running off every edge, darkening toward the foot, with a pill over it.",
    usage: `import { ScreenCollage } from "./mockups/ScreenCollage";

<ScreenCollage
  screens={["/a.png", "/b.png", "/c.png", "/d.png", "/e.png", "/f.png", "/g.png", "/h.png"]}
  pill={{ icon: <SunIcon />, label: "Light & Dark Mode" }}
/>`,
    props: [
      { name: "screens", type: "string[]", text: "Phone screenshots, used in turn down five columns; eight or more avoid repeats close together." },
      { name: "pill", type: "{ icon?, label }", text: "The pill at the foot." },
      { name: "angle", type: "number", default: "-32", text: "How far the collage is turned, in degrees." },
      { name: "width", type: "number", default: "1600", text: "The width it is shown at; the height follows (1600 × 1180)." },
    ],
    files: [source("ScreenCollage.tsx"), source("Charcoal.tsx")],
  },
];

export const mockup = (name: string) => MOCKUPS.find((m) => m.name === name)!;
