// A product's cover picture, as on a marketplace page: the brand at the top left, a large title
// with a pill badge tucked under its end, a column of feature pills, a footer pill, all flat
// (solid colors, no shadows), and on the right your screens in a pair of phones (PhonePair) or
// a laptop (Laptop, with device="laptop").
// Laid out on a 1600 x 1080 canvas and scaled to `width`, so it looks the same at any size;
// screenshot it for the picture.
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
import { Laptop, type LaptopFinish, type LaptopProps } from "./Laptop";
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
  /** The pill at the bottom: a dark pill with the icon on a round tile at its start, then the label. */
  footer?: { icon?: ReactNode; label: string };
  /** What shows the screens: a pair of phones, or a laptop. */
  device?: "phones" | "laptop";
  /** The phones' two screens (device "phones"). */
  screens?: { back: string; front: string };
  /** The laptop's screen (device "laptop"). */
  screen?: string;
  /** The phones' metal, or the laptop's ("silver", "space", "midnight"). */
  finish?: Finish | LaptopFinish;
  /** The phones' angle and placement, as PhonePair takes them. */
  phones?: Pick<PhonePairProps, "turn" | "offset" | "width" | "frontFinish">;
  /** The laptop's angle, lid and size, as Laptop takes them. */
  laptop?: Pick<LaptopProps, "turn" | "open" | "width">;
  /** The badge's and the checks' color. */
  accent?: string;
  /** A pale ground with dark text, a night one, or night turning violet, with light text. */
  tone?: "light" | "dark" | "violet";
  /** The features as pills, or as a plain list of checks and words. */
  list?: "pills" | "plain";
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
    pill: "#ffffff",
    pillEdge: "rgb(15 23 42 / 0.08)",
    footer: { bg: "#0b0d13", ink: "#ffffff", tile: "#ffffff", edge: "transparent" },
  },
  dark: {
    ground:
      "radial-gradient(55% 60% at 8% 0%, #2a2140 0%, transparent 70%), radial-gradient(45% 55% at 92% 0%, #1c2a55 0%, transparent 72%), linear-gradient(180deg, #11141d, #0a0c12)",
    dots: "rgb(180 190 255 / 0.12)",
    ink: "#f3f5fa",
    soft: "#d5d9e4",
    pill: "rgb(255 255 255 / 0.07)",
    pillEdge: "rgb(255 255 255 / 0.12)",
    footer: { bg: "#f3f5fa", ink: "#0b0d13", tile: "#0b0d13", edge: "transparent" },
  },
  // Night at the top, turning to violet toward the bottom, as a product shot lit from below.
  violet: {
    ground:
      "radial-gradient(70% 55% at 18% 100%, #8b4be0 0%, transparent 72%), radial-gradient(60% 45% at 88% 100%, #c590ee 0%, transparent 70%), linear-gradient(180deg, #06071a 0%, #141238 42%, #4a2588 100%)",
    dots: "rgb(200 180 255 / 0.1)",
    ink: "#f5f3fb",
    soft: "#e6e1f3",
    pill: "rgb(255 255 255 / 0.08)",
    pillEdge: "rgb(255 255 255 / 0.14)",
    footer: { bg: "rgb(255 255 255 / 0.1)", ink: "#ffffff", tile: "#0b0d13", edge: "rgb(255 255 255 / 0.16)" },
  },
};

function Check({ color, mark = "#fff" }: { color: string; mark?: string }) {
  return (
    <span style={{ display: "grid", placeItems: "center", width: 32, height: 32, flex: "none", borderRadius: 999, background: color }}>
      <svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke={mark} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M3.5 8.5l3 3 6-7" />
      </svg>
    </span>
  );
}

export function ProductCover({
  brand,
  title,
  titleSize,
  badge,
  features = [],
  footer,
  device = "phones",
  screens,
  screen,
  finish = "silver",
  phones = {},
  laptop = {},
  accent = "#3d6be0",
  tone = "light",
  list = "pills",
  width = 1600,
  className,
  style,
}: ProductCoverProps) {
  const t = TONES[tone];
  const scale = width / W;
  const pad = 72;
  const isLaptop = device === "laptop";
  const plain = list === "plain";
  // The laptop takes more of the width, so the words have a little less, in a smaller title.
  const size = titleSize ?? (isLaptop ? 96 : 118);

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

        {/* The device, on the right: the phones, or the laptop running off the right edge. */}
        {isLaptop ? (
          <div style={{ position: "absolute", right: -150, top: "50%", transform: "translateY(-50%)" }}>
            <Laptop src={screen} finish={finish as LaptopFinish} width={900} turn={{ x: 20, y: 30 }} {...laptop} />
          </div>
        ) : (
          <div style={{ position: "absolute", right: 30, top: "50%", transform: "translateY(-50%)" }}>
            {screens && <PhonePair back={screens.back} front={screens.front} finish={finish as Finish} width={330} turn={{ x: 14, y: -24, z: 5 }} offset={{ x: 0.72, y: 0.36, z: 0.4 }} {...phones} />}
          </div>
        )}

        {/* The words, on the left. */}
        <div style={{ position: "absolute", left: pad, top: pad, bottom: pad, display: "flex", flexDirection: "column", width: isLaptop ? 680 : 820 }}>
          {brand && (
            <div style={{ display: "flex", flex: "none", alignItems: "center", gap: 20 }}>
              {brand.logo && <span style={{ display: "grid", placeItems: "center", width: 72, height: 72, flex: "none", overflow: "hidden", borderRadius: 18 }}>{brand.logo}</span>}
              <span style={{ fontSize: 48, fontWeight: 600, letterSpacing: "-0.02em" }}>{brand.name}</span>
            </div>
          )}

          <h1 style={{ position: "relative", flex: "none", alignSelf: "flex-start", margin: `${brand ? 44 : 0}px 0 0`, fontSize: size, fontWeight: 700, lineHeight: 1, letterSpacing: "-0.035em" }}>
            {title.map((line, i) => (
              <span key={i} style={{ display: "block", whiteSpace: "nowrap" }}>{line}</span>
            ))}
            {badge && (
              <span
                style={{
                  position: "absolute",
                  right: -size * 0.35,
                  bottom: -size * 0.66,
                  padding: "16px 40px",
                  borderRadius: 999,
                  background: accent,
                  color: "#fff",
                  fontSize: 50,
                  fontWeight: 700,
                  letterSpacing: "-0.01em",
                  lineHeight: 1,
                  whiteSpace: "nowrap",
                  transform: "rotate(-3deg)",
                  border: "4px solid #fff",
                }}
              >
                {badge}
              </span>
            )}
          </h1>

          {features.length > 0 && (
            <ul style={{ display: "flex", flex: "none", flexDirection: "column", alignItems: "flex-start", gap: plain ? 14 : 10, margin: `${badge ? 96 : plain ? 40 : 48}px 0 24px`, padding: 0, listStyle: "none" }}>
              {features.map((f) => (
                <li
                  key={f}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: plain ? 20 : 16,
                    fontSize: 30,
                    fontWeight: 500,
                    color: t.soft,
                    letterSpacing: "-0.01em",
                    ...(plain ? {} : { padding: "8px 28px 8px 12px", borderRadius: 999, background: t.pill, border: `2px solid ${t.pillEdge}` }),
                  }}
                >
                  {/* Plain: the check in the text's own color, its mark cut out in the ground's. */}
                  {plain ? <Check color={t.ink} mark={tone === "light" ? "#fff" : "#141238"} /> : <Check color={accent} />}
                  {f}
                </li>
              ))}
            </ul>
          )}

          {footer && (
            // One pill: the icon on a round tile inside its left end, then the label.
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 22,
                flex: "none",
                alignSelf: "flex-start",
                marginTop: "auto",
                boxSizing: "border-box",
                height: 88,
                padding: footer.icon ? "0 40px 0 9px" : "0 40px",
                borderRadius: 999,
                background: t.footer.bg,
                border: `2px solid ${t.footer.edge}`,
                color: t.footer.ink,
                fontSize: 34,
                fontWeight: 600,
                letterSpacing: "-0.01em",
              }}
            >
              {footer.icon && (
                <span style={{ display: "grid", placeItems: "center", width: 70, height: 70, flex: "none", borderRadius: 999, background: t.footer.tile }}>
                  {footer.icon}
                </span>
              )}
              {footer.label}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
