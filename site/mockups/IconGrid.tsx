// An icon set's picture: your icons in a grid on a ground of one color, drawn in one ink, with
// a few of them on a faint tile (the duotone ones, or the ones to point out). Icons are SVG
// markup for a 24 x 24 view box, drawn with a stroke, as Lucide's and most line sets are.
// Laid out on a 1600 x 1100 canvas and scaled to `width`.
//
//   <IconGrid icons={[{ svg: '<circle cx="12" cy="12" r="9"/>' }, { svg: "...", tile: true }]} />
import type { CSSProperties } from "react";

const W = 1600;
const H = 1100;

export type GridIcon = {
  /** The icon's inner SVG markup, for viewBox 0 0 24 24. */
  svg: string;
  /** Shows the icon on a faint tile. */
  tile?: boolean;
};

export type IconGridProps = {
  icons: GridIcon[];
  /** Icons to a row. */
  columns?: number;
  /** Each icon's size, and the room between them, in canvas px. */
  size?: number;
  gap?: number;
  strokeWidth?: number;
  ground?: string;
  ink?: string;
  /** The width it is shown at, in px; the height follows (1600 x 1100). */
  width?: number;
  className?: string;
  style?: CSSProperties;
};

export function IconGrid({ icons, columns = 10, size = 54, gap = 76, strokeWidth = 1.8, ground = "#2b63e8", ink = "#ffffff", width = 1600, className, style }: IconGridProps) {
  const scale = width / W;
  return (
    <div className={className} style={{ position: "relative", width, height: H * scale, overflow: "hidden", borderRadius: 56 * scale, ...style }}>
      <div style={{ position: "absolute", inset: 0, width: W, height: H, transform: `scale(${scale})`, transformOrigin: "0 0", background: ground, display: "grid", placeItems: "center" }}>
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${columns}, ${size}px)`, gap: `${gap}px ${gap + 4}px` }}>
          {icons.map((icon, i) => (
            <span key={i} style={{ position: "relative", display: "grid", placeItems: "center", width: size, height: size, color: ink }}>
              {icon.tile && <span aria-hidden style={{ position: "absolute", inset: -6, borderRadius: 10, background: ink, opacity: 0.2 }} />}
              <svg
                viewBox="0 0 24 24"
                width={size}
                height={size}
                fill="none"
                stroke="currentColor"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
                style={{ position: "relative" }}
                dangerouslySetInnerHTML={{ __html: icon.svg }}
              />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
