// A how-it-works picture on charcoal: on the left a dotted label, a title (its second part
// quieter), a line and numbered steps; on the right three phones, the middle one larger and in
// front. Laid out on a 1600 x 1180 canvas and scaled to `width`.
//
//   <PhoneSteps label="New dub" title={["Dub a video", "in 3 steps"]} subtitle="Add a video, choose the languages..."
//     steps={["Add a video", "Choose languages", "Review and start"]} screens={["/a.png", "/b.png", "/c.png"]} />
import { CharcoalCanvas, C } from "./Charcoal";
import { Phone, type Finish } from "./Phone";

export type PhoneStepsProps = {
  /** A small label with a dot before it. */
  label?: string;
  /** The title: a bright first line, then a quieter one. */
  title: [string, string?];
  subtitle?: string;
  steps: string[];
  /** Three screens: left, middle (in front), right. */
  screens: [string, string, string];
  finish?: Finish;
  /** The width it is shown at, in px; the height follows (1600 x 1180). */
  width?: number;
  className?: string;
};

export function PhoneSteps({ label, title, subtitle, steps, screens, finish = "silver", width = 1600, className }: PhoneStepsProps) {
  return (
    <CharcoalCanvas w={1600} h={1180} width={width} className={className}>
      <div style={{ position: "absolute", left: 120, top: 0, bottom: 0, width: 600, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        {label && (
          <span style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 30, fontWeight: 500, letterSpacing: "0.04em", textTransform: "uppercase" }}>
            <span style={{ width: 16, height: 16, borderRadius: 999, background: C.ink }} />
            {label}
          </span>
        )}
        <h1 style={{ margin: "56px 0 0", fontSize: 88, fontWeight: 700, lineHeight: 1.04, letterSpacing: "-0.05em" }}>
          <span style={{ display: "block", whiteSpace: "nowrap" }}>{title[0]}</span>
          {title[1] && <span style={{ display: "block", whiteSpace: "nowrap", color: "#c9cbd0" }}>{title[1]}</span>}
        </h1>
        {subtitle && <p style={{ margin: "40px 0 0", fontSize: 32, lineHeight: 1.4, color: C.soft }}>{subtitle}</p>}
        <ol style={{ display: "flex", flexDirection: "column", gap: 26, margin: "60px 0 0", padding: 0, listStyle: "none" }}>
          {steps.map((s, i) => (
            <li key={s} style={{ display: "flex", alignItems: "center", gap: 28, fontSize: 38, fontWeight: 600, whiteSpace: "nowrap" }}>
              <span style={{ display: "grid", placeItems: "center", width: 70, height: 70, flex: "none", borderRadius: 999, background: "#fff", color: "#16171a", fontSize: 32 }}>{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
      </div>

      <div style={{ position: "absolute", left: 820, top: 230 }}>
        <Phone src={screens[0]} width={330} finish={finish} shadow={false} />
      </div>
      <div style={{ position: "absolute", left: 1290, top: 230 }}>
        <Phone src={screens[2]} width={330} finish={finish} shadow={false} />
      </div>
      <div style={{ position: "absolute", left: 1030, top: 160, boxShadow: "0 0 0 10px #26272c", borderRadius: 66 }}>
        <Phone src={screens[1]} width={380} finish={finish} shadow={false} />
      </div>
    </CharcoalCanvas>
  );
}
