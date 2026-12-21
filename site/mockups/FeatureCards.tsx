// A feature overview on charcoal: a title, then cards in a grid, each an icon on a white tile, a
// title and a line or two. Laid out on a 1600 x 1180 canvas and scaled to `width`.
//
//   <FeatureCards title="Features in the App" cards={[{ icon: <Icon />, title: "Onboarding", text: "Splash, welcome..." }]} />
import type { ReactNode } from "react";
import { CharcoalCanvas, C } from "./Charcoal";

export type FeatureCardsProps = {
  title: string;
  /** Up to six, three to a row. */
  cards: { icon?: ReactNode; title: string; text: string }[];
  /** The width it is shown at, in px; the height follows (1600 x 1180). */
  width?: number;
  className?: string;
};

export function FeatureCards({ title, cards, width = 1600, className }: FeatureCardsProps) {
  return (
    <CharcoalCanvas w={1600} h={1180} width={width} className={className}>
      <h1 style={{ position: "absolute", left: 0, right: 0, top: 96, margin: 0, textAlign: "center", fontSize: 88, fontWeight: 700, letterSpacing: "-0.045em" }}>{title}</h1>
      <div style={{ position: "absolute", left: 90, right: 90, top: 250, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
        {cards.slice(0, 6).map((c) => (
          <div key={c.title} style={{ height: 420, padding: "46px 46px 0", overflow: "hidden", boxSizing: "border-box", borderRadius: 34, background: C.card }}>
            {c.icon && <span style={{ display: "grid", placeItems: "center", width: 82, height: 82, borderRadius: 20, background: "linear-gradient(180deg, #ffffff, #e6e7ea)", color: "#141518" }}>{c.icon}</span>}
            <div style={{ marginTop: 46, fontSize: 44, fontWeight: 600, letterSpacing: "-0.02em" }}>{c.title}</div>
            <div style={{ marginTop: 16, fontSize: 28, lineHeight: 1.35, color: C.soft }}>{c.text}</div>
          </div>
        ))}
      </div>
    </CharcoalCanvas>
  );
}
