// A mobile UI kit's banner: a ground of one color with rings spreading faintly from behind the phones,
// the brand at the top, a number on a white tile beside a word, the title, a row of chips, and
// three phones at the foot (the middle one upright and in front, the two beside it leaning out),
// with a white card of figures floating over the middle phone. Laid out on a 1600 x 1200 canvas
// and scaled to `width`.
//
//   <PhoneTrio
//     brand={{ name: "Homevora", logo: <HouseMark /> }}
//     count="116" countLabel="screens" title="Smart home mobile UI kit"
//     chips={[{ label: "Made in Figma", icon: <FigmaMark />, light: true }, { label: "64 components" }]}
//     screens={{ left: "/rooms.png", middle: "/home.png", right: "/climate.png" }}
//     card={[{ icon: <Thermo />, label: "Indoor", value: "21.5°" }]}
//   />
import type { CSSProperties, ReactNode } from "react";
import { Phone, type Finish } from "./Phone";

const W = 1600;
const H = 1200;

export type PhoneTrioProps = {
  /** The name at the top, with a mark before it (white, shown 72 px high). */
  brand?: { name: string; logo?: ReactNode };
  /** The number on the white tile, and the word beside it. */
  count?: string;
  countLabel?: string;
  /** The line under them. */
  title: string;
  /** A row of chips: `light` ones are white, the rest see-through with a check. An icon shows 30 px square. */
  chips?: { label: string; icon?: ReactNode; light?: boolean }[];
  /** The three phones' screens: 9:19.5 screenshots fit, shown from the top. */
  screens: { left: string; middle: string; right: string };
  /** The white card over the middle phone: up to three figures, each with a small icon. */
  card?: { icon?: ReactNode; label: string; value: string }[];
  /** The ground's color; everything on it is white. */
  color?: string;
  finish?: Finish;
  /** The width it is shown at, in px; the height follows (1600 x 1200). */
  width?: number;
  className?: string;
  style?: CSSProperties;
};

const check = (
  <svg viewBox="0 0 16 16" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M3 8.5l3 3 7-7.5" />
  </svg>
);

export function PhoneTrio({ brand, count, countLabel, title, chips = [], screens, card, color = "#dc6236", finish = "black", width = 1600, className, style }: PhoneTrioProps) {
  const scale = width / W;
  // The rings: circles around a point behind the middle phone, fainter as they spread.
  const rings = [260, 420, 580, 740, 900, 1060, 1220];

  return (
    <div className={className} style={{ position: "relative", width, height: H * scale, overflow: "hidden", borderRadius: 56 * scale, ...style }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          width: W,
          height: H,
          transform: `scale(${scale})`,
          transformOrigin: "0 0",
          overflow: "hidden",
          color: "#fff",
          fontFamily: '"Plus Jakarta Sans", Inter, "SF Pro Display", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
          background: `radial-gradient(60% 45% at 50% 30%, color-mix(in oklab, ${color} 82%, #fff), transparent 75%), linear-gradient(180deg, ${color}, color-mix(in oklab, ${color} 88%, #000))`,
        }}
      >
        <svg aria-hidden width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }} fill="none">
          {rings.map((r, i) => (
            <circle key={r} cx={W / 2} cy={1080} r={r} stroke="#fff" strokeOpacity={0.2 - i * 0.022} strokeWidth="2" />
          ))}
        </svg>

        {/* The words, centred at the top. */}
        <div style={{ position: "absolute", left: 0, right: 0, top: 76, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
          {brand && (
            <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 52, fontWeight: 600, letterSpacing: "-0.02em" }}>
              {brand.logo && <span style={{ display: "grid", placeItems: "center", height: 72 }}>{brand.logo}</span>}
              {brand.name}
            </div>
          )}
          {(count || countLabel) && (
            <div style={{ display: "flex", alignItems: "center", gap: 34, marginTop: 34, fontSize: 116, fontWeight: 700, lineHeight: 1, letterSpacing: "-0.04em" }}>
              {count && <span style={{ padding: "14px 36px 20px", borderRadius: 30, background: "#fff", color: "#16171a", transform: "rotate(-3deg)" }}>{count}</span>}
              {countLabel}
            </div>
          )}
          <h1 style={{ margin: "24px 0 0", fontSize: 116, fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.045em", whiteSpace: "nowrap" }}>{title}</h1>
          {chips.length > 0 && (
            <div style={{ display: "flex", gap: 14, marginTop: 40 }}>
              {chips.map((c) => (
                <span
                  key={c.label}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    height: 64,
                    padding: "0 26px",
                    borderRadius: 999,
                    fontSize: 28,
                    fontWeight: 500,
                    whiteSpace: "nowrap",
                    background: c.light ? "#fff" : "rgb(255 255 255 / 0.16)",
                    color: c.light ? "#16171a" : "#fff",
                  }}
                >
                  {c.icon ? (
                    <span style={{ display: "grid", placeItems: "center", width: 30, height: 30, flex: "none", overflow: "hidden", borderRadius: 8 }}>{c.icon}</span>
                  ) : c.light ? null : (
                    <span style={{ color: "color-mix(in oklab, #fff 55%, #ffd27a)" }}>{check}</span>
                  )}
                  {c.label}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* The phones, running off the foot: the two beside lean out, the middle one stands in front. */}
        <div style={{ position: "absolute", left: 90, top: 740, transform: "rotate(-8deg)", transformOrigin: "50% 0" }}>
          <Phone src={screens.left} width={430} finish={finish} shadow={false} />
        </div>
        <div style={{ position: "absolute", right: 90, top: 740, transform: "rotate(8deg)", transformOrigin: "50% 0" }}>
          <Phone src={screens.right} width={430} finish={finish} shadow={false} />
        </div>
        <div style={{ position: "absolute", left: (W - 470) / 2, top: 620 }}>
          <Phone src={screens.middle} width={470} finish={finish} shadow={false} />
        </div>

        {/* The card of figures over the middle phone. */}
        {card && card.length > 0 && (
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 800,
              transform: "translateX(-50%)",
              display: "flex",
              padding: "30px 18px",
              borderRadius: 52,
              background: "#fff",
              color: "#16171a",
              // A soft shadow in a deep shade of the ground lifts it off the white screen under it.
              boxShadow: `0 36px 70px -24px color-mix(in oklab, ${color} 55%, #000), 0 10px 24px -10px rgb(0 0 0 / 0.18)`,
            }}
          >
            {card.slice(0, 3).map((item, i) => (
              <div key={item.label} style={{ padding: "0 40px", borderLeft: i ? "2px solid #ececef" : undefined, minWidth: 140 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 28, color: "#6b6f78", whiteSpace: "nowrap" }}>
                  {item.icon && <span style={{ display: "grid", placeItems: "center", color }}>{item.icon}</span>}
                  {item.label}
                </div>
                <div style={{ marginTop: 10, fontSize: 46, fontWeight: 600, letterSpacing: "-0.02em", whiteSpace: "nowrap" }}>{item.value}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
