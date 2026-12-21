// A UI kit's cover on charcoal: a brand pill, a large title, a list of features each with a small
// icon, a pill at the foot, and two large phones on the right, turned and running off the edges
// (PhonePair). Laid out on a 1600 x 1180 canvas and scaled to `width`.
//
//   <KitCover brand={{ name: "Dubvia", logo: <Mark /> }} title={["AI Video Dubbing", "App UI Kit"]}
//     features={[{ icon: <Icon />, label: "Auto layout, components and variants" }]}
//     footer={{ icon: <FigmaMark />, label: "70+ Screens" }} screens={{ back: "/a.png", front: "/b.png" }} />
import type { ReactNode } from "react";
import { CharcoalCanvas, IconPill, C } from "./Charcoal";
import { PhonePair } from "./PhonePair";
import type { Finish } from "./Phone";

export type KitCoverProps = {
  /** The pill at the top: a mark on a dark round tile and a name. */
  brand?: { name: string; logo?: ReactNode };
  /** The title, one string per line. */
  title: string[];
  /** The features, each with a small icon (drawn in the text's color). */
  features?: { icon?: ReactNode; label: string }[];
  /** The pill at the foot. */
  footer?: { icon?: ReactNode; label: string };
  /** The two phones' screens. */
  screens: { back: string; front: string };
  finish?: Finish;
  /** The width it is shown at, in px; the height follows (1600 x 1180). */
  width?: number;
  className?: string;
};

export function KitCover({ brand, title, features = [], footer, screens, finish = "black", width = 1600, className }: KitCoverProps) {
  return (
    <CharcoalCanvas w={1600} h={1180} width={width} className={className}>
      <div style={{ position: "absolute", right: -230, top: -120 }}>
        <PhonePair back={screens.back} front={screens.front} finish={finish} width={460} turn={{ x: 12, y: -20, z: -14 }} offset={{ x: 0.72, y: 0.42, z: 0.4 }} />
      </div>

      <div style={{ position: "absolute", left: 120, top: 110, bottom: 100, width: 820, display: "flex", flexDirection: "column" }}>
        {brand && (
          <span style={{ display: "inline-flex", alignItems: "center", gap: 22, alignSelf: "flex-start", height: 104, padding: "0 46px 0 10px", borderRadius: 999, background: C.fill, fontSize: 40, fontWeight: 600 }}>
            {brand.logo && <span style={{ display: "grid", placeItems: "center", width: 84, height: 84, borderRadius: 999, background: "#18191c", overflow: "hidden" }}>{brand.logo}</span>}
            {brand.name}
          </span>
        )}
        <h1 style={{ margin: "100px 0 0", fontSize: 104, fontWeight: 700, lineHeight: 1.02, letterSpacing: "-0.045em" }}>
          {title.map((line, i) => (
            <span key={i} style={{ display: "block", whiteSpace: "nowrap" }}>{line}</span>
          ))}
        </h1>
        {features.length > 0 && (
          <ul style={{ display: "flex", flexDirection: "column", gap: 32, margin: "70px 0 0", padding: 0, listStyle: "none" }}>
            {features.map((f) => (
              <li key={f.label} style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 38, color: "#e8e9ec", whiteSpace: "nowrap" }}>
                {f.icon && <span style={{ display: "grid", placeItems: "center", width: 40, flex: "none", color: C.ink }}>{f.icon}</span>}
                {f.label}
              </li>
            ))}
          </ul>
        )}
        {footer && <IconPill icon={footer.icon} label={footer.label} size={104} style={{ marginTop: "auto", alignSelf: "flex-start" }} />}
      </div>
    </CharcoalCanvas>
  );
}
