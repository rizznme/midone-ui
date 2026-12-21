// A banner with the words on the left and a wall of your screens on the right, the wall turned
// away in 3D and fading into the ground behind the words, as on a UI kit's marketplace page.
// Each card shows one of your screens, cropped to a different part of it, so a few screenshots
// fill the wall. Laid out on a 1600 x 1080 canvas and scaled to `width`.
//
//   <WallBanner
//     logo={<img src="/logo.svg" alt="" />}
//     title="Dotty 2.0"
//     subtitle={["45 Dot-Matrix Widgets", "Figma UI Kit."]}
//     badge="New"
//     meta={["2 styles", "5 states", "Light & dark", "Animated"]}
//     screens={["/a.png", "/b.png", "/c.png"]}
//   />
import type { CSSProperties, ReactNode } from "react";

const W = 1600;
const H = 1080;

export type WallBannerProps = {
  /** A mark above the title (an <img> or <svg>, shown 84 px square). */
  logo?: ReactNode;
  title: string;
  /** Under the title: a strong line, then a quieter one. */
  subtitle?: [string, string?];
  /** A small pill before the meta line. */
  badge?: string;
  /** Short facts, joined with dots. */
  meta?: string[];
  /** Your screens; the wall's cards use them in turn, each cropped to a different part. */
  screens: string[];
  tone?: "dark" | "light";
  /** The badge's color. */
  accent?: string;
  /** The wall's angle, in degrees. */
  turn?: { x?: number; y?: number; z?: number };
  /** The width it is shown at, in px; the height follows (1600 x 1080). */
  width?: number;
  className?: string;
  style?: CSSProperties;
};

const TONES = {
  dark: { ground: "#0c0d11", ink: "#f6f7f9", soft: "#9ea3ae", card: "#16181e", edge: "rgb(255 255 255 / 0.08)" },
  light: { ground: "#f3f4f7", ink: "#0c0d11", soft: "#5d6370", card: "#ffffff", edge: "rgb(15 23 42 / 0.08)" },
};

/** The wall: three columns of cards of different heights, each column starting a little lower. */
const COLUMNS = [
  { offset: 180, cards: [360, 470, 330] },
  { offset: 0, cards: [330, 520, 400] },
  { offset: 120, cards: [450, 340, 430] },
];
/** Which part of a screen each card shows, in turn. */
const CROPS = ["0% 0%", "100% 0%", "40% 60%", "100% 100%", "0% 100%", "60% 20%", "20% 40%", "80% 70%", "50% 50%"];

export function WallBanner({ logo, title, subtitle, badge, meta = [], screens, tone = "dark", accent = "#3b6ef6", turn = {}, width = 1600, className, style }: WallBannerProps) {
  const t = TONES[tone];
  const { x: rx = 22, y: ry = -12, z: rz = -14 } = turn;
  const scale = width / W;
  let n = 0;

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
          background: t.ground,
          color: t.ink,
          fontFamily: 'Inter, "SF Pro Display", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
          overflow: "hidden",
        }}
      >
        {/* The wall, turned away, running off the top, right and bottom. */}
        <div style={{ position: "absolute", left: 560, top: -260, width: 1240, height: 1600, perspective: 2600 }}>
          <div style={{ display: "flex", gap: 28, height: "100%", transform: `rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`, transformOrigin: "30% 50%" }}>
            {COLUMNS.map((col, c) => (
              <div key={c} style={{ display: "flex", flexDirection: "column", gap: 28, flex: 1, paddingTop: col.offset }}>
                {col.cards.map((height, i) => {
                  const src = screens[n % screens.length];
                  const crop = CROPS[n % CROPS.length];
                  n++;
                  return (
                    <div key={i} style={{ height, flex: "none", borderRadius: 30, overflow: "hidden", background: t.card, border: `2px solid ${t.edge}` }}>
                      <img src={src} alt="" draggable={false} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: crop, transform: "scale(1.6)", transformOrigin: crop }} />
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* The wall fades into the ground behind the words, and a little at the edges. */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(90deg, ${t.ground} 0%, ${t.ground} 28%, color-mix(in oklab, ${t.ground} 70%, transparent) 46%, transparent 66%), linear-gradient(0deg, color-mix(in oklab, ${t.ground} 55%, transparent), transparent 22%)`,
          }}
        />

        {/* The words. */}
        <div style={{ position: "absolute", left: 110, top: 0, bottom: 0, width: 820, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          {logo && <span style={{ display: "grid", placeItems: "center", width: 84, height: 84, marginBottom: 40, overflow: "hidden", borderRadius: 20 }}>{logo}</span>}
          <h1 style={{ margin: 0, fontSize: 168, fontWeight: 700, lineHeight: 1, letterSpacing: "-0.045em", whiteSpace: "nowrap" }}>{title}</h1>
          {subtitle && (
            <p style={{ margin: "34px 0 0", fontSize: 60, lineHeight: 1.12, letterSpacing: "-0.025em" }}>
              <span style={{ display: "block", fontWeight: 650 }}>{subtitle[0]}</span>
              {subtitle[1] && <span style={{ display: "block", fontWeight: 500, color: t.soft }}>{subtitle[1]}</span>}
            </p>
          )}
          {(badge || meta.length > 0) && (
            <div style={{ display: "flex", alignItems: "center", gap: 22, marginTop: 56, fontSize: 30, color: t.soft, whiteSpace: "nowrap" }}>
              {badge && <span style={{ padding: "10px 24px", borderRadius: 999, background: accent, color: "#fff", fontWeight: 600 }}>{badge}</span>}
              {meta.join("  ·  ")}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
