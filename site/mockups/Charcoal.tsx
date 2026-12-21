// What the charcoal banners share (KitCover, FeatureCards, PhoneSteps, ScreenRow, ScreenCollage):
// a dark graphite ground with a soft sheen from the top right, a scaled canvas, a pill with an
// icon on a round white tile, and a screen in a dark bezel. Chips have no outline.
import type { CSSProperties, ReactNode } from "react";

export const SANS = 'Inter, "SF Pro Display", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
export const C = { ground: "#26272c", ink: "#f4f5f7", soft: "#a2a5ad", faint: "#6f727b", fill: "rgb(255 255 255 / 0.08)", card: "#303137", bezel: "#121316" };

/** The scaled canvas on the charcoal ground; its children are laid out in canvas px. */
export function CharcoalCanvas({ w, h, width, className, style, children }: { w: number; h: number; width: number; className?: string; style?: CSSProperties; children: ReactNode }) {
  const scale = width / w;
  return (
    <div className={className} style={{ position: "relative", width, height: h * scale, overflow: "hidden", borderRadius: 56 * scale, ...style }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          width: w,
          height: h,
          transform: `scale(${scale})`,
          transformOrigin: "0 0",
          overflow: "hidden",
          color: C.ink,
          fontFamily: SANS,
          background: `radial-gradient(45% 55% at 82% 0%, rgb(255 255 255 / 0.12), transparent 70%), linear-gradient(150deg, #34353b 0%, ${C.ground} 45%, #1f2024 100%)`,
        }}
      >
        {children}
      </div>
    </div>
  );
}

/** A pill: an icon on a round white tile, then a label. */
export function IconPill({ icon, label, size = 100, style }: { icon?: ReactNode; label: string; size?: number; style?: CSSProperties }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: size * 0.2,
        height: size,
        padding: icon ? `0 ${size * 0.42}px 0 ${size * 0.08}px` : `0 ${size * 0.42}px`,
        borderRadius: 999,
        background: "rgb(58 59 66 / 0.94)",
        fontSize: size * 0.36,
        fontWeight: 600,
        letterSpacing: "-0.01em",
        whiteSpace: "nowrap",
        color: C.ink,
        ...style,
      }}
    >
      {icon && <span style={{ display: "grid", placeItems: "center", width: size * 0.84, height: size * 0.84, flex: "none", borderRadius: 999, background: "#fff", color: "#16171a" }}>{icon}</span>}
      {label}
    </span>
  );
}

/** A screen in a dark bezel, shown from the top: a phone without its metal. */
export function Screen({ src, width, ratio = 844 / 390, style }: { src: string; width: number; ratio?: number; style?: CSSProperties }) {
  const bezel = width * 0.03;
  return (
    <div style={{ width, height: width * ratio, padding: bezel, boxSizing: "border-box", borderRadius: width * 0.15, background: C.bezel, flex: "none", ...style }}>
      <img src={src} alt="" draggable={false} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", borderRadius: width * 0.12 }} />
    </div>
  );
}
