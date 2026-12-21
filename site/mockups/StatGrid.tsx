// A feature banner of numbers (FeatureFrame): eight cards in two rows, each a large number in a
// soft gradient, a label in mono and a line under it, and a closing line at the foot.
//
//   <StatGrid title="Everything in the box" label="What's inside"
//     stats={[{ value: "4", label: "storefronts", text: "Electronics, Fashion, Furniture" }, ...]}
//     note="Buy once, keep the store you need, and ship on your backend." />
import { FeatureFrame, INK, MONO, type FeatureFrameProps } from "./FeatureFrame";

export type Stat = { value: string; label: string; text?: string };
export type StatGridProps = Omit<FeatureFrameProps, "children" | "footer"> & {
  /** Up to eight, four to a row. */
  stats: Stat[];
  /** A closing line under the cards. */
  note?: string;
  /** The numbers' gradient, as CSS colors from left to right. */
  gradient?: string[];
};

export function StatGrid({ stats, note, gradient = ["#93b4ff", "#d4b4ff", "#f6c9b4"], ...frame }: StatGridProps) {
  return (
    <FeatureFrame {...frame}>
      <div style={{ position: "absolute", left: 90, right: 90, top: 420, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
        {stats.slice(0, 8).map((s) => (
          <div key={s.label} style={{ height: 320, padding: "30px 32px 0", boxSizing: "border-box", borderRadius: 30, background: "rgb(255 255 255 / 0.05)" }}>
            <div
              style={{
                fontSize: 118,
                fontWeight: 700,
                lineHeight: 1,
                letterSpacing: "-0.05em",
                background: `linear-gradient(100deg, ${gradient.join(", ")})`,
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                whiteSpace: "nowrap",
              }}
            >
              {s.value}
            </div>
            <div style={{ marginTop: 26, fontFamily: MONO, fontSize: 30, color: INK.ink }}>{s.label}</div>
            {s.text && <div style={{ marginTop: 8, fontSize: 25, lineHeight: 1.3, color: INK.soft }}>{s.text}</div>}
          </div>
        ))}
      </div>
      {note && <p style={{ position: "absolute", left: 0, right: 0, bottom: 52, margin: 0, textAlign: "center", fontSize: 32, color: INK.soft }}>{note}</p>}
    </FeatureFrame>
  );
}
