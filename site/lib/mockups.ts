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
    name: "product-cover",
    title: "Product cover",
    description: "A product's cover picture, as on a marketplace: your brand, a large title with a badge, feature pills, a footer pill and two phones with your screens. Light or dark, laid out on a 1600 × 1080 canvas and scaled to any width.",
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
      { name: "screens", type: "{ back, front }", text: "The two phones' screens: any pictures, phone screenshots fit exactly." },
      { name: "brand", type: "{ name, logo? }", text: "The name at the top left, with a logo before it (an <img> or <svg>, shown 72 px square)." },
      { name: "badge", type: "string", text: "The pill tucked under the end of the title." },
      { name: "features", type: "string[]", text: "One pill each, with a check. Five fit with a footer and a two-line title, six without the footer." },
      { name: "footer", type: "{ icon?, label }", text: "The pill at the bottom: a round white tile with an icon, then a dark label." },
      { name: "tone", type: '"light" | "dark"', default: '"light"', text: "A pale ground with dark text, or a night one with light text." },
      { name: "accent", type: "string", default: '"#3d6be0"', text: "The badge's and the checks' color." },
      { name: "finish", type: "Finish", default: '"silver"', text: "The phones' metal." },
      { name: "phones", type: "{ turn, offset, width, frontFinish }", text: "The phones' angle and placement, as Phone pair takes them." },
      { name: "titleSize", type: "number", default: "118", text: "The title's size in px on the 1600-wide canvas: smaller for longer lines." },
      { name: "width", type: "number", default: "1600", text: "The width it is shown at; the height follows." },
    ],
    files: [source("ProductCover.tsx"), source("PhonePair.tsx"), source("Phone.tsx")],
  },
];

export const mockup = (name: string) => MOCKUPS.find((m) => m.name === name)!;
