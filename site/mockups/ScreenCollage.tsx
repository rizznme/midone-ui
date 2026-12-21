// A collage of screens on charcoal: many screens, light and dark, in columns turned on a slant and
// running off every edge, darkening toward the foot, with a pill over it. Laid out on a
// 1600 x 1180 canvas and scaled to `width`.
//
//   <ScreenCollage screens={["/a.png", "/b.png", ...]} pill={{ icon: <Sun />, label: "Light & Dark Mode" }} />
import type { ReactNode } from "react";
import { CharcoalCanvas, IconPill, Screen } from "./Charcoal";

export type ScreenCollageProps = {
  /** Phone screenshots (9:19.5), used in turn down five columns; eight or more avoid repeats close together. */
  screens: string[];
  pill?: { icon?: ReactNode; label: string };
  /** How far the collage is turned, in degrees. */
  angle?: number;
  /** The width it is shown at, in px; the height follows (1600 x 1180). */
  width?: number;
  className?: string;
};

const W = 380;
const GAP = 46;

export function ScreenCollage({ screens, pill, angle = -32, width = 1600, className }: ScreenCollageProps) {
  let n = 0;
  // Each column starts at a different height, like bricks.
  const columns = [-260, 120, -100, 260, 0];
  return (
    <CharcoalCanvas w={1600} h={1180} width={width} className={className}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          maskImage: "linear-gradient(180deg, #000 40%, rgb(0 0 0 / 0.35) 85%)",
          WebkitMaskImage: "linear-gradient(180deg, #000 40%, rgb(0 0 0 / 0.35) 85%)",
        }}
      >
        <div style={{ position: "absolute", left: "50%", top: "50%", display: "flex", gap: GAP, transform: `translate(-50%, -50%) rotate(${angle}deg)` }}>
          {columns.map((offset, c) => (
            <div key={c} style={{ display: "flex", flexDirection: "column", gap: GAP, marginTop: offset }}>
              {[0, 1, 2].map((i) => (
                <Screen key={i} src={screens[n++ % screens.length]} width={W} />
              ))}
            </div>
          ))}
        </div>
      </div>
      {pill && (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 90, display: "flex", justifyContent: "center" }}>
          <IconPill icon={pill.icon} label={pill.label} size={116} />
        </div>
      )}
    </CharcoalCanvas>
  );
}
