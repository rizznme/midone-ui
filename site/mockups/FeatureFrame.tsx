// The frame the feature banners share (PagesGrid, ThemeSplit, Devices, DevPanels, StatGrid): a
// night ground lit from the top, with a fine field of dots under the light; at the top a logo
// tile and a chip, a large title and a line under it; the banner's own picture below; and a
// pill at the foot. Laid out on a 1600 x 1200 canvas and scaled to `width`, so it looks the
// same at any size. Chips are fully round and have no outline.
import type { CSSProperties, ReactNode } from "react";

export const FRAME = { width: 1600, height: 1200 };
export const MONO = 'ui-monospace, "SF Mono", "JetBrains Mono", Menlo, Consolas, monospace';
export const SANS = 'Inter, "SF Pro Display", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
/** The colors of the ground and what is on it. */
export const INK = { ground: "#0b0c10", ink: "#f4f5f8", soft: "#a3a8b3", faint: "#6b7180", fill: "rgb(255 255 255 / 0.07)", panel: "#14161c" };

/** A fully round chip with a quiet fill, in mono. */
export const chip = (extra: CSSProperties = {}): CSSProperties => ({
  display: "inline-flex",
  alignItems: "center",
  gap: 14,
  borderRadius: 999,
  background: INK.fill,
  fontFamily: MONO,
  letterSpacing: "-0.01em",
  whiteSpace: "nowrap",
  ...extra,
});

export type FeatureFrameProps = {
  /** The tile before the chip: an <img> or <svg>, shown on a white 72 px tile. */
  logo?: ReactNode;
  /** The chip at the top, in mono. */
  label?: string;
  title: string;
  /** The line under the title. */
  subtitle?: string;
  /** Short items in a pill at the foot, joined with dots. */
  footer?: string[];
  /** The width it is shown at, in px; the height follows (1600 x 1200). */
  width?: number;
  className?: string;
  style?: CSSProperties;
  /** The banner's own picture, laid out on the canvas below the words (top 430 px onward). */
  children?: ReactNode;
};

export function FeatureFrame({ logo, label, title, subtitle, footer, width = 1600, className, style, children }: FeatureFrameProps) {
  const scale = width / FRAME.width;
  return (
    <div className={className} style={{ position: "relative", width, height: FRAME.height * scale, overflow: "hidden", borderRadius: 56 * scale, ...style }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          width: FRAME.width,
          height: FRAME.height,
          transform: `scale(${scale})`,
          transformOrigin: "0 0",
          overflow: "hidden",
          color: INK.ink,
          fontFamily: SANS,
          background: `radial-gradient(55% 42% at 50% 0%, rgb(255 255 255 / 0.11), transparent 75%), radial-gradient(30% 30% at 15% 5%, rgb(255 255 255 / 0.05), transparent 80%), ${INK.ground}`,
        }}
      >
        {/* The dots, under the light only. */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "radial-gradient(rgb(255 255 255 / 0.09) 1.3px, transparent 1.6px)",
            backgroundSize: "14px 14px",
            maskImage: "radial-gradient(45% 38% at 50% 12%, #000, transparent)",
            WebkitMaskImage: "radial-gradient(45% 38% at 50% 12%, #000, transparent)",
          }}
        />

        <div style={{ position: "absolute", left: 0, right: 0, top: 84, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "0 80px" }}>
          {(logo || label) && (
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              {logo && <span style={{ display: "grid", placeItems: "center", width: 72, height: 72, overflow: "hidden", borderRadius: 20, background: "#fff" }}>{logo}</span>}
              {label && <span style={chip({ height: 72, padding: "0 32px", fontSize: 32, color: "#d9dce3" })}>{label}</span>}
            </div>
          )}
          <h1 style={{ margin: "34px 0 0", fontSize: 100, fontWeight: 650, lineHeight: 1.05, letterSpacing: "-0.035em", whiteSpace: "nowrap" }}>{title}</h1>
          {subtitle && <p style={{ margin: "26px 0 0", fontSize: 38, lineHeight: 1.3, color: INK.soft, letterSpacing: "-0.01em" }}>{subtitle}</p>}
        </div>

        {children}

        {footer && footer.length > 0 && (
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 64, display: "flex", justifyContent: "center", zIndex: 5 }}>
            <span style={chip({ padding: "18px 40px", fontSize: 36, color: INK.ink, background: "rgb(40 43 52 / 0.92)" })}>{footer.join("  •  ")}</span>
          </div>
        )}
      </div>
    </div>
  );
}
