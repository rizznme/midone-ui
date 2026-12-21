// What each mockup's page shows: the mockup on a few stages, with the Midone demo's screens in
// it. Rendered on the server: the mockups are pictures, with nothing to click.
import type { ReactNode } from "react";
import { PhonePair } from "./PhonePair";
import { ProductCover } from "./ProductCover";
import { STACK_LOGOS } from "../lib/stack-logos";

const screen = (name: string) => `/mockups/${name}.webp`;

/** label: under the stage. dark: a night stage. plain: no stage, the mockup is the picture. */
export type Stage = { label: string; dark?: boolean; plain?: boolean; render: (scale: number) => ReactNode };

/** The Midone symbol on a tile of its blue, for a brand's logo. */
const MidoneMark = ({ color = "#1e3a8a" }: { color?: string }) => (
  <span style={{ display: "grid", placeItems: "center", width: "100%", height: "100%", background: color }}>
    <svg viewBox="26.52 36.92 202.96 182.16" width="62%" fill="#fff" aria-hidden>
      <path fillRule="evenodd" d="M26.52 151.42L94.17 83.76L161.83 151.42L94.17 219.08Z M94.17 104.58L161.83 36.92L229.48 104.58L161.83 172.24Z" />
    </svg>
  </span>
);
/** A stack's mark in its color, for a footer pill's icon. */
const StackMark = ({ stack }: { stack: string }) => (
  <svg viewBox="0 0 24 24" width="48" height="48" fill={STACK_LOGOS[stack].hex} aria-hidden>
    <path d={STACK_LOGOS[stack].path} />
  </svg>
);
const FEATURES = ["45 finished pages", "Four themes, side or top menu", "Light and dark mode", "Tailwind CSS 4", "Guides for you and your AI"];

export const STAGES: Record<string, Stage[]> = {
  "phone-pair": [
    { label: "Silver", render: (s) => <PhonePair back={screen("rubick-light")} front={screen("rubick-light-chat")} width={300 * s} /> },
    { label: "Black, on dark", dark: true, render: (s) => <PhonePair back={screen("enigma-dark")} front={screen("tinker-dark")} finish="black" width={280 * s} /> },
    { label: "Titanium, turned the other way", render: (s) => <PhonePair back={screen("icewall-light")} front={screen("rubick-light-sales")} finish="titanium" width={260 * s} turn={{ x: 10, y: 22, z: -5 }} /> },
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
  ],
};

/** One stage of a mockup, at a scale: for the .astro pages, which take a component. */
export function MockupStage({ name, index, scale = 1 }: { name: string; index: number; scale?: number }) {
  return <>{STAGES[name][index].render(scale)}</>;
}
