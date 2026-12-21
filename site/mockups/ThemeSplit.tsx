// A feature banner for light and dark (FeatureFrame): one screen in a dark frame, cut on a slant,
// the light version on the left and the dark one on the right, and the theme switch sitting on
// the cut.
//
//   <ThemeSplit title="Every screen in light and dark" label="Light & dark mode"
//     light="/product-light.png" dark="/product-dark.png" />
import { FeatureFrame, INK, type FeatureFrameProps } from "./FeatureFrame";

export type ThemeSplitProps = Omit<FeatureFrameProps, "children"> & {
  /** The same screen, light and dark. 16:10 screenshots fit; they are shown from the top. */
  light: string;
  dark: string;
  /** Where the cut crosses the top and the bottom of the screen, in % of its width. */
  cut?: [number, number];
};

const sun = (
  <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
);
const moon = (
  <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </svg>
);

export function ThemeSplit({ light, dark, cut = [58, 42], ...frame }: ThemeSplitProps) {
  const img = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" } as const;
  const mid = (cut[0] + cut[1]) / 2;
  return (
    <FeatureFrame {...frame}>
      <div style={{ position: "absolute", left: 130, right: 130, top: 440, bottom: 90, padding: 10, boxSizing: "border-box", borderRadius: 34, background: INK.panel }}>
        <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", borderRadius: 25 }}>
          <img src={light} alt="" draggable={false} style={img} />
          <img src={dark} alt="" draggable={false} style={{ ...img, clipPath: `polygon(${cut[0]}% 0, 100% 0, 100% 100%, ${cut[1]}% 100%)` }} />
        </div>
        {/* The switch, on the cut: the sun picked. */}
        <div
          style={{
            position: "absolute",
            left: `calc(${mid}% + 10px)`,
            top: "50%",
            transform: "translate(-50%, -50%)",
            display: "flex",
            gap: 8,
            padding: 8,
            borderRadius: 999,
            background: "#1f2229",
            color: "#e8eaef",
          }}
        >
          <span style={{ display: "grid", placeItems: "center", width: 76, height: 76, borderRadius: 999, background: "#3a3e48" }}>{sun}</span>
          <span style={{ display: "grid", placeItems: "center", width: 76, height: 76, borderRadius: 999 }}>{moon}</span>
        </div>
      </div>
    </FeatureFrame>
  );
}
