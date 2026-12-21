// A feature banner of many pages (FeatureFrame): rows of your screens, each in a dark frame with
// a label under it (a colored dot, then two words), the rows offset like bricks and fading at
// the sides and toward the foot, where a pill lists the pages.
//
//   <PagesGrid title="110+ pages, ready to ship" label="Nothing left to design"
//     pages={[{ src: "/home.png", label: ["Electronics", "Home"], color: "#60a5fa" }, ...]}
//     footer={["Home", "Catalog", "Product", "Cart", "Checkout"]} />
import { FeatureFrame, MONO, INK, type FeatureFrameProps } from "./FeatureFrame";

export type Page = { src: string; label: [string, string]; color?: string };
export type PagesGridProps = Omit<FeatureFrameProps, "children"> & {
  /** The pages, used in turn across three rows of five. Nine or more avoid repeats close together. */
  pages: Page[];
};

const CARD_W = 360;
const CARD_H = Math.round((CARD_W * 10) / 16);
const GAP = 36;

export function PagesGrid({ pages, ...frame }: PagesGridProps) {
  let n = 0;
  // Three rows, each a little more to the side, the last half out of the picture.
  const rows = [-150, -330, -150];
  return (
    <FeatureFrame {...frame}>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 410,
          bottom: 0,
          maskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent), linear-gradient(180deg, #000 62%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent), linear-gradient(180deg, #000 62%, transparent 100%)",
          maskComposite: "intersect",
          WebkitMaskComposite: "source-in",
        }}
      >
        {rows.map((left, r) => (
          <div key={r} style={{ position: "absolute", left, top: r * (CARD_H + 84), display: "flex", gap: GAP }}>
            {Array.from({ length: 5 }, (_, i) => {
              const page = pages[n++ % pages.length];
              return (
                <div key={i} style={{ width: CARD_W, flex: "none" }}>
                  <div style={{ height: CARD_H, padding: 7, boxSizing: "border-box", borderRadius: 22, background: INK.panel }}>
                    <img src={page.src} alt="" draggable={false} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", borderRadius: 15 }} />
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 16, paddingLeft: 10, fontFamily: MONO, fontSize: 25, color: "#c9ccd4", whiteSpace: "nowrap" }}>
                    <span style={{ width: 12, height: 12, borderRadius: 999, background: page.color ?? "#60a5fa" }} />
                    {page.label[0]} <span style={{ color: INK.faint }}>·</span> {page.label[1]}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </FeatureFrame>
  );
}
