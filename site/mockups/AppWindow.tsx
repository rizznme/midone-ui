// An app's announcement picture: on a dark ground lit blue from the lower right, the app's name
// with a chip, its platforms in overlapping round tiles at the top right, a two-line title, a
// line under it and a link, then a desktop app window (traffic lights, a title and a line under
// it) with your screenshot, running off the right and the foot.
// Laid out on a 1600 x 1600 canvas and scaled to `width`.
//
//   <AppWindow name="Clap" badge="New" platforms={[<AppleMark />, <WindowsMark />]}
//     title={["Capture anything.", "Make it look incredible."]}
//     subtitle="Screenshots, recordings and whole scrolling pages, framed beautifully."
//     link="Learn more" window={{ title: "Screenshot · Oct 3 at 10:24 AM", subtitle: "2880 × 1800 px", src: "/shot.png" }} />
import type { CSSProperties, ReactNode } from "react";

const W = 1600;
const H = 1600;

export type AppWindowProps = {
  name?: string;
  /** A small chip after the name. */
  badge?: string;
  /** The platforms, each an icon on an overlapping round tile at the top right (white icons read best). */
  platforms?: ReactNode[];
  /** The title, one string per line. */
  title: string[];
  subtitle?: string;
  /** A link line under the words, with a chevron. */
  link?: string;
  /** The window: its title, a quiet line under it, and the screenshot inside, shown from its top left. */
  window: { title?: string; subtitle?: string; src: string };
  /** The light, the link and the badge's color. */
  accent?: string;
  /** The width it is shown at, in px; the height follows (1600 x 1600). */
  width?: number;
  className?: string;
  style?: CSSProperties;
};

export function AppWindow({ name, badge, platforms = [], title, subtitle, link, window: win, accent = "#3b82f6", width = 1600, className, style }: AppWindowProps) {
  const scale = width / W;
  return (
    <div className={className} style={{ position: "relative", width, height: H * scale, overflow: "hidden", borderRadius: 64 * scale, ...style }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          width: W,
          height: H,
          transform: `scale(${scale})`,
          transformOrigin: "0 0",
          overflow: "hidden",
          color: "#f5f6f8",
          fontFamily: 'Inter, "SF Pro Display", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
          background: `radial-gradient(70% 45% at 85% 62%, color-mix(in oklab, ${accent} 32%, transparent), transparent 70%), #1b1c20`,
        }}
      >
        <div style={{ position: "absolute", left: 160, top: 150, right: 160 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            {name && <span style={{ fontSize: 50, fontWeight: 600, color: "#a9adb7", letterSpacing: "-0.02em" }}>{name}</span>}
            {badge && <span style={{ padding: "10px 24px", borderRadius: 999, background: "#2b2d33", color: `color-mix(in oklab, ${accent} 50%, #fff)`, fontSize: 24, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase" }}>{badge}</span>}
            {platforms.length > 0 && (
              <span style={{ marginLeft: "auto", display: "flex" }}>
                {platforms.map((p, i) => (
                  <span key={i} style={{ display: "grid", placeItems: "center", width: 100, height: 100, marginLeft: i ? -14 : 0, borderRadius: 999, background: "#2b2d33", border: "6px solid #1b1c20", color: "#d6d8de" }}>
                    {p}
                  </span>
                ))}
              </span>
            )}
          </div>
          <h1 style={{ margin: "44px 0 0", fontSize: 112, fontWeight: 650, lineHeight: 1.08, letterSpacing: "-0.035em" }}>
            {title.map((line, i) => (
              <span key={i} style={{ display: "block", whiteSpace: "nowrap" }}>{line}</span>
            ))}
          </h1>
          {subtitle && <p style={{ margin: "48px 0 0", maxWidth: 1000, fontSize: 44, lineHeight: 1.35, color: "#9a9fab", letterSpacing: "-0.01em" }}>{subtitle}</p>}
          {link && (
            <p style={{ display: "flex", alignItems: "center", gap: 18, margin: "56px 0 0", fontSize: 46, color: accent }}>
              {link}
              <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="m9 6 6 6-6 6" />
              </svg>
            </p>
          )}
        </div>

        {/* The window, one surface running off the right and the foot: the bar on it, then the
            screenshot set in as a rounded card, so the two never meet at a hard edge. */}
        <div style={{ position: "absolute", left: 160, top: 1040, width: 1700, height: 800, borderRadius: 34, overflow: "hidden", background: "#1d1e23", display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 40, height: 112, flex: "none", padding: "0 36px" }}>
            <span style={{ display: "flex", gap: 14 }}>
              {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                <span key={c} style={{ width: 24, height: 24, borderRadius: 999, background: c }} />
              ))}
            </span>
            <span style={{ display: "flex", alignItems: "baseline", gap: 18, whiteSpace: "nowrap" }}>
              {win.title && <span style={{ fontSize: 30, fontWeight: 600, color: "#eceef2" }}>{win.title}</span>}
              {win.subtitle && <span style={{ fontSize: 26, color: "#7d828d" }}>{win.subtitle}</span>}
            </span>
          </div>
          <div style={{ flex: 1, minHeight: 0, margin: "0 0 0 22px", borderRadius: "22px 0 0 0", overflow: "hidden", background: "#0f1013" }}>
            <img src={win.src} alt="" draggable={false} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "left top" }} />
          </div>
        </div>
      </div>
    </div>
  );
}
