// A feature banner for responsive pages (FeatureFrame): the same page on a desktop, a tablet and a
// phone, each in a dark frame, overlapping toward the right, with a pill under the desktop.
//
//   <Devices title="Looks right on every screen" label="Fully responsive"
//     desktop="/women-desktop.png" tablet="/women-tablet.png" phone="/women-phone.png"
//     footer={["Desktop", "Tablet", "Phone"]} />
import { FeatureFrame, INK, chip, type FeatureFrameProps } from "./FeatureFrame";

export type DevicesProps = Omit<FeatureFrameProps, "children" | "footer"> & {
  /** The page at each size, shown from the top: 16:10, about 3:4 and about 9:19.5 fit. */
  desktop: string;
  tablet: string;
  phone: string;
  /** Short items in a pill under the desktop, joined with dots. */
  footer?: string[];
};

function Frame({ src, left, top, width, height, radius, bezel }: { src: string; left: number; top: number; width: number; height: number; radius: number; bezel: number }) {
  return (
    <div style={{ position: "absolute", left, top, width, height, padding: bezel, boxSizing: "border-box", borderRadius: radius, background: INK.panel, boxShadow: `0 0 0 6px ${INK.ground}` }}>
      <img src={src} alt="" draggable={false} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", borderRadius: radius - bezel }} />
    </div>
  );
}

export function Devices({ desktop, tablet, phone, footer, ...frame }: DevicesProps) {
  return (
    <FeatureFrame {...frame}>
      <Frame src={desktop} left={100} top={440} width={1080} height={620} radius={30} bezel={10} />
      <Frame src={tablet} left={1010} top={575} width={400} height={530} radius={32} bezel={12} />
      <Frame src={phone} left={1290} top={655} width={240} height={480} radius={42} bezel={10} />
      {footer && footer.length > 0 && (
        <div style={{ position: "absolute", left: 100, width: 1080, bottom: 44, display: "flex", justifyContent: "center" }}>
          <span style={chip({ padding: "18px 40px", fontSize: 36, color: INK.ink, background: "rgb(40 43 52 / 0.92)" })}>{footer.join("  •  ")}</span>
        </div>
      )}
    </FeatureFrame>
  );
}
