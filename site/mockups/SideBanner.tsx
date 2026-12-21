// A banner with the words in the middle and a column of your screens down each side, running
// off the top and bottom and fading into the ground toward the middle, as on a template's marketplace page:
// a brand chip, the title, a row of tech icons, an accent chip and a line of facts at the foot.
// Laid out on a 1600 x 1080 canvas and scaled to `width`.
//
//   <SideBanner
//     brand={{ name: "Appica Store", logo: <img src="/logo.svg" alt="" /> }}
//     title={["The Next.js", "eCommerce template", "that already works."]}
//     icons={[<NextMark />, <ReactMark />, <TsMark />]}
//     chip="AI-ready · AGENTS.md + Skills"
//     meta={["4 storefronts", "110+ pages", "7 AI features"]}
//     screens={["/a.png", "/b.png", "/c.png", "/d.png"]}
//   />
import type { CSSProperties, ReactNode } from "react";

const W = 1600;
const H = 1080;
const MONO = 'ui-monospace, "SF Mono", "JetBrains Mono", Menlo, Consolas, monospace';

export type SideBannerProps = {
  /** The chip above the title: a logo (shown 44 px square) and a name. */
  brand?: { name: string; logo?: ReactNode };
  /** The title, one string per line, centred. */
  title: string[];
  /** A row of round tiles, overlapping a little: the stack it is built with. */
  icons?: ReactNode[];
  /** A chip in the accent color under the icons. */
  chip?: string;
  /** Short facts in a pill at the foot, joined with dots. */
  meta?: string[];
  /** Your screens; they go down the left column and the right one in turn. */
  screens: string[];
  /** The chip's color. */
  accent?: string;
  tone?: "dark" | "light";
  /** The width it is shown at, in px; the height follows (1600 x 1080). */
  width?: number;
  className?: string;
  style?: CSSProperties;
};

const TONES = {
  dark: { ground: "#0b0c10", ink: "#f4f5f8", soft: "#a5aab5", chip: "rgb(255 255 255 / 0.08)", tile: "#ffffff" },
  light: { ground: "#f3f4f7", ink: "#0b0c10", soft: "#5b616d", chip: "rgb(15 23 42 / 0.06)", tile: "#ffffff" },
};

export function SideBanner({ brand, title, icons = [], chip, meta = [], screens, accent = "#a78bfa", tone = "dark", width = 1600, className, style }: SideBannerProps) {
  const t = TONES[tone];
  const scale = width / W;
  // Each column: its cards, from the screens in turn, starting at a different height.
  const columns = [
    { left: -110, top: -150, shots: [0, 2, 4, 6] },
    { left: 1230, top: -40, shots: [1, 3, 5, 7] },
  ];
  // Chips: fully round, a fill and no outline.
  const pill = (extra: CSSProperties): CSSProperties => ({ display: "inline-flex", alignItems: "center", gap: 14, borderRadius: 999, background: t.chip, fontFamily: MONO, letterSpacing: "-0.01em", ...extra });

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
        {/* The two columns of screens, each fading into the ground toward the middle (a mask, so
            the screens stay clean instead of being washed over). */}
        {columns.map((col, c) => (
          <div
            key={c}
            style={{
              position: "absolute",
              left: col.left,
              top: col.top,
              width: 480,
              display: "flex",
              flexDirection: "column",
              gap: 28,
              maskImage: `linear-gradient(${c === 0 ? 90 : 270}deg, #000 35%, transparent 100%)`,
              WebkitMaskImage: `linear-gradient(${c === 0 ? 90 : 270}deg, #000 35%, transparent 100%)`,
            }}
          >
            {col.shots.map((i) => (
              <div key={i} style={{ aspectRatio: "16 / 10", borderRadius: 22, overflow: "hidden", background: t.chip }}>
                <img src={screens[i % screens.length]} alt="" draggable={false} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
              </div>
            ))}
          </div>
        ))}

        {/* The words, in the middle. */}
        <div style={{ position: "absolute", inset: "0 260px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
          {brand && (
            <span style={pill({ padding: "10px 28px 10px 10px", fontSize: 30, color: t.soft })}>
              {brand.logo && <span style={{ display: "grid", placeItems: "center", width: 44, height: 44, overflow: "hidden", borderRadius: 999 }}>{brand.logo}</span>}
              {brand.name}
            </span>
          )}
          <h1 style={{ margin: "44px 0 0", fontSize: 92, fontWeight: 650, lineHeight: 1.08, letterSpacing: "-0.035em" }}>
            {title.map((line, i) => (
              <span key={i} style={{ display: "block", whiteSpace: "nowrap" }}>{line}</span>
            ))}
          </h1>
          {icons.length > 0 && (
            <div style={{ display: "flex", marginTop: 44 }}>
              {icons.map((icon, i) => (
                <span key={i} style={{ display: "grid", placeItems: "center", width: 72, height: 72, marginLeft: i ? -14 : 0, borderRadius: 999, background: t.tile, border: `4px solid ${t.ground}` }}>
                  {icon}
                </span>
              ))}
            </div>
          )}
          {chip && (
            <span style={pill({ marginTop: 40, padding: "12px 26px", fontSize: 28, color: `color-mix(in oklab, ${accent} 75%, ${t.ink})`, background: `color-mix(in oklab, ${accent} 18%, transparent)` })}>{chip}</span>
          )}
        </div>

        {meta.length > 0 && (
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 64, display: "flex", justifyContent: "center" }}>
            <span style={pill({ padding: "16px 36px", fontSize: 28, color: t.soft, whiteSpace: "nowrap" })}>{meta.join(" · ")}</span>
          </div>
        )}
      </div>
    </div>
  );
}
