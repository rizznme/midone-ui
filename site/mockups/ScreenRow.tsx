// A row of screens on charcoal: four (or more) screens side by side in dark bezels, fading into
// the ground toward the foot, with a pill over the fade. Laid out on a 1600 x 1180 canvas.
//
//   <ScreenRow screens={["/a.png", "/b.png", "/c.png", "/d.png"]} pill={{ icon: <Wand />, label: "Tokens for Every AI Task" }} />
import type { ReactNode } from "react";
import { CharcoalCanvas, IconPill, Screen } from "./Charcoal";

export type ScreenRowProps = {
  /** Phone screenshots (9:19.5), in order; four fill the row. */
  screens: string[];
  pill?: { icon?: ReactNode; label: string };
  /** The width it is shown at, in px; the height follows (1600 x 1180). */
  width?: number;
  className?: string;
};

export function ScreenRow({ screens, pill, width = 1600, className }: ScreenRowProps) {
  const count = screens.length;
  const w = Math.min(360, (1600 - 140 - (count - 1) * 40) / count);
  return (
    <CharcoalCanvas w={1600} h={1180} width={width} className={className}>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 200,
          display: "flex",
          justifyContent: "center",
          gap: 40,
          maskImage: "linear-gradient(180deg, #000 55%, transparent 92%)",
          WebkitMaskImage: "linear-gradient(180deg, #000 55%, transparent 92%)",
        }}
      >
        {screens.map((src, i) => (
          <Screen key={i} src={src} width={w} />
        ))}
      </div>
      {pill && (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 100, display: "flex", justifyContent: "center" }}>
          <IconPill icon={pill.icon} label={pill.label} size={116} />
        </div>
      )}
    </CharcoalCanvas>
  );
}
