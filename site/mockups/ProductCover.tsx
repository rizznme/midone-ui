// A product's cover picture, as on a marketplace page: the brand at the top left, a large title
// with a pill badge tucked under its end, a column of feature pills, a footer pill, and a pair of
// phones with your screens on the right (PhonePair). Laid out on a 1600 x 1080 canvas and
// scaled to `width`, so it looks the same at any size; screenshot it for the picture.
//
//   <ProductCover
//     brand={{ name: "Apetic", logo: <img src="/logo.svg" alt="" /> }}
//     title={["AI Assistant", "Mobile Apps"]}
//     badge="UI Kit"
//     features={["Design system included", "Figma auto layout"]}
//     footer={{ icon: <FigmaMark />, label: "60+ screen UI kits" }}
//     screens={{ back: "/home.png", front: "/chat.png" }}
//   />
import type { CSSProperties, ReactNode } from "react";
import { PhonePair, type PhonePairProps } from "./PhonePair";
import type { Finish } from "./Phone";

const W = 1600;
const H = 1080;

export type ProductCoverProps = {
  /** The name at the top left, with a logo before it (an <img> or an <svg>, 72 px square). */
  brand?: { name: string; logo?: ReactNode };
  /** The title, one string per line. */
  title: string[];
  /** The title's size in px on the 1600-wide canvas: smaller for longer lines. */
  titleSize?: number;
  /** The pill tucked under the end of the title. */
  badge?: string;
  /** One pill each, with a check. Five fit with a footer and a two-line title, six without the footer. */
  features?: string[];
  /** The pill at the bottom: a round tile with an icon, then a dark label. */
  footer?: { icon?: ReactNode; label: string };
  /** The phones' two screens. */
  screens: { back: string; front: string };
  finish?: Finish;
  /** The phones' angle and placement, as PhonePair takes them. */
  phones?: Pick<PhonePairProps, "turn" | "offset" | "width" | "frontFinish">;
  /** The badge's and the checks' color. */
  accent?: string;
  /** A pale ground with dark text, or a night one with light text. */
  tone?: "light" | "dark";
  /** The width it is shown at, in px; the height follows (1600 x 1080). */
  width?: number;
  className?: string;
  style?: CSSProperties;
};

const TONES = {
  light: {
    ground:
      "radial-gradient(55% 60% at 8% 0%, #f6dfe7 0%, transparent 70%), radial-gradient(45% 55% at 92% 0%, #d8dbff 0%, transparent 72%), radial-gradient(60% 50% at 70% 100%, #e9ecf3 0%, transparent 70%), linear-gradient(180deg, #f5f6f9, #eceef3)",
    dots: "rgb(80 90 140 / 0.16)",
    ink: "#0b0d12",
    soft: "#2b3140",
    pill: "rgb(255 255 255 / 0.72)",
    pillEdge: "rgb(255 255 255 / 0.9)",
    pillShadow: "0 10px 30px -12px rgb(30 40 80 / 0.25)",
  },
  dark: {
    ground:
      "radial-gradient(55% 60% at 8% 0%, #2a2140 0%, transparent 70%), radial-gradient(45% 55% at 92% 0%, #1c2a55 0%, transparent 72%), linear-gradient(180deg, #11141d, #0a0c12)",
    dots: "rgb(180 190 255 / 0.12)",
    ink: "#f3f5fa",
    soft: "#d5d9e4",
    pill: "rgb(255 255 255 / 0.07)",
    pillEdge: "rgb(255 255 255 / 0.12)",
    pillShadow: "0 10px 30px -12px rgb(0 0 0 / 0.6)",
  },
};

function Check({ color }: { color: string }) {
  return (
    <span style={{ display: "grid", placeItems: "center", width: 32, height: 32, flex: "none", borderRadius: 999, background: color, boxShadow: `0 4px 10px -2px ${color}` }}>
      <svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="#fff" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M3.5 8.5l3 3 6-7" />
      </svg>
    </span>
  );
}

export function ProductCover({
  brand,
  title,
  titleSize = 118,
  badge,
  features = [],
  footer,
  screens,
  finish = "silver",
  phones = {},
  accent = "#3d6be0",
  tone = "light",
  width = 1600,
  className,
  style,
}: ProductCoverProps) {
  const t = TONES[tone];
  const scale = width / W;
  const pad = 80;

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
        }}
      >
        {/* A fine grid of dots at the top right, fading out, as printed on the ground. */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `radial-gradient(${t.dots} 1.4px, transparent 1.6px)`,
            backgroundSize: "16px 16px",
            maskImage: "radial-gradient(40% 45% at 88% 6%, #000 0%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(40% 45% at 88% 6%, #000 0%, transparent 100%)",
          }}
        />

        {/* The phones, on the right, a little past the bottom edge as in a photo. */}
        <div style={{ position: "absolute", right: 30, top: "50%", transform: "translateY(-50%)" }}>
          <PhonePair back={screens.back} front={screens.front} finish={finish} width={330} turn={{ x: 14, y: -24, z: 5 }} offset={{ x: 0.72, y: 0.36, z: 0.4 }} {...phones} />
        </div>

        {/* The words, on the left. */}
        <div style={{ position: "absolute", left: pad, top: pad, bottom: pad, display: "flex", flexDirection: "column", width: 820 }}>
          {brand && (
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              {brand.logo && <span style={{ display: "grid", placeItems: "center", width: 72, height: 72, flex: "none", overflow: "hidden", borderRadius: 18 }}>{brand.logo}</span>}
              <span style={{ fontSize: 48, fontWeight: 600, letterSpacing: "-0.02em" }}>{brand.name}</span>
            </div>
          )}

          <h1 style={{ position: "relative", alignSelf: "flex-start", margin: `${brand ? 44 : 0}px 0 0`, fontSize: titleSize, fontWeight: 700, lineHeight: 1, letterSpacing: "-0.035em" }}>
            {title.map((line, i) => (
              <span key={i} style={{ display: "block", whiteSpace: "nowrap" }}>{line}</span>
            ))}
            {badge && (
              <span
                style={{
                  position: "absolute",
                  right: -titleSize * 0.35,
                  bottom: -titleSize * 0.66,
                  padding: "16px 40px",
                  borderRadius: 999,
                  background: `linear-gradient(180deg, color-mix(in oklab, ${accent} 80%, #fff), ${accent})`,
                  color: "#fff",
                  fontSize: 50,
                  fontWeight: 700,
                  letterSpacing: "-0.01em",
                  lineHeight: 1,
                  whiteSpace: "nowrap",
                  transform: "rotate(-3deg)",
                  boxShadow: `0 16px 30px -10px color-mix(in oklab, ${accent} 70%, transparent), inset 0 2px 0 rgb(255 255 255 / 0.35)`,
                  border: "4px solid rgb(255 255 255 / 0.9)",
                }}
              >
                {badge}
              </span>
            )}
          </h1>

          {features.length > 0 && (
            <ul style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 12, margin: `${badge ? 104 : 56}px 0 24px`, padding: 0, listStyle: "none" }}>
              {features.map((f) => (
                <li
                  key={f}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    padding: "9px 28px 9px 14px",
                    borderRadius: 999,
                    background: t.pill,
                    border: `2px solid ${t.pillEdge}`,
                    boxShadow: t.pillShadow,
                    fontSize: 30,
                    fontWeight: 500,
                    color: t.soft,
                    letterSpacing: "-0.01em",
                  }}
                >
                  <Check color={accent} />
                  {f}
                </li>
              ))}
            </ul>
          )}

          {footer && (
            <div style={{ display: "flex", alignItems: "center", marginTop: "auto" }}>
              {footer.icon && (
                <span style={{ position: "relative", zIndex: 1, display: "grid", placeItems: "center", width: 96, height: 96, flex: "none", borderRadius: 999, background: "#fff", boxShadow: "0 14px 30px -12px rgb(20 30 60 / 0.4)" }}>
                  {footer.icon}
                </span>
              )}
              <span
                style={{
                  marginLeft: footer.icon ? -14 : 0,
                  padding: footer.icon ? "0 40px 0 46px" : "0 40px",
                  height: 88,
                  display: "flex",
                  alignItems: "center",
                  borderRadius: 999,
                  background: "linear-gradient(180deg, #2a2f3c, #0b0d13)",
                  color: "#fff",
                  fontSize: 36,
                  fontWeight: 600,
                  letterSpacing: "-0.01em",
                  boxShadow: "0 16px 34px -14px rgb(10 14 25 / 0.6), inset 0 1px 0 rgb(255 255 255 / 0.12)",
                }}
              >
                {footer.label}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
