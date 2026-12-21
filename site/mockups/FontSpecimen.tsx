// A font's specimen picture, as on a type foundry's page: a small label at the top, a row of
// glyphs with arrows between them (a letter's alternates, or its accents), the font's name or a
// word set large and tilted a little, and notes around it with hand-drawn arrows pointing at
// what they describe. The font is yours: load it with @font-face and pass its family.
// Laid out on a 1600 x 1100 canvas and scaled to `width`.
//
//   <FontSpecimen font="Butterscotch" label="Stylistic sets" glyphs={["a", "a", "a"]} word="Butterscotch"
//     notes={[{ text: "Double letter\nligatures", at: [330, 470], to: [560, 580] }]} />
import type { CSSProperties, ReactNode } from "react";

const W = 1600;
const H = 1100;

export type Glyph = string | { char: string; style?: CSSProperties };
export type Note = {
  /** The note; a new line where there is a "\n". */
  text: string;
  /** Where the note's text sits (its top left, or top right with align "right"), in canvas px. */
  at: [number, number];
  /** Where its arrow points, in canvas px. */
  to: [number, number];
  /** Which side of `at` the text runs to. */
  align?: "left" | "right" | "center";
  /** How much the arrow bows, and to which side (a share of its length; negative for the other). */
  bend?: number;
};

export type FontSpecimenProps = {
  /** The CSS font-family to show, loaded by you. */
  font: string;
  /** The small label at the top, set in capitals and spaced out. */
  label?: string;
  /** A mark above the label (an <img> or <svg>), shown 64 px high. */
  logo?: ReactNode;
  /** A fine grid of dots across the ground, in the ink's color. */
  dots?: boolean;
  /** The row of glyphs, with arrows between: a char, or a char with its own style (font-feature-settings: "ss01" for a stylistic set). */
  glyphs?: Glyph[];
  /** The word set large. */
  word: string;
  /** Notes with arrows pointing at parts of the word. */
  notes?: Note[];
  /** The word's size in canvas px, and how far it is turned. */
  wordSize?: number;
  /** More style for the word: a weight, a tighter spacing. */
  wordStyle?: CSSProperties;
  tilt?: number;
  ground?: string;
  ink?: string;
  /** The arrows' color. */
  accent?: string;
  /** The width it is shown at, in px; the height follows (1600 x 1100). */
  width?: number;
  className?: string;
  style?: CSSProperties;
};

/** A hand-drawn arrow: a bowed line from `from` to `to`, and a head at `to`. */
function Arrow({ from, to, bend = 0.25, color }: { from: [number, number]; to: [number, number]; bend?: number; color: string }) {
  const [x1, y1] = from;
  const [x2, y2] = to;
  const len = Math.hypot(x2 - x1, y2 - y1);
  // The control point: the middle, pushed out to one side.
  const cx = (x1 + x2) / 2 - ((y2 - y1) / len) * len * bend;
  const cy = (y1 + y2) / 2 + ((x2 - x1) / len) * len * bend;
  const angle = Math.atan2(y2 - cy, x2 - cx);
  const head = 20;
  const wing = (a: number) => `${x2 - head * Math.cos(angle + a)} ${y2 - head * Math.sin(angle + a)}`;
  return (
    <g stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`} />
      <path d={`M ${wing(0.5)} L ${x2} ${y2} L ${wing(-0.5)}`} />
    </g>
  );
}

export function FontSpecimen({
  font,
  label,
  logo,
  dots = false,
  glyphs = [],
  word,
  notes = [],
  wordSize = 300,
  wordStyle,
  tilt = -5,
  ground = "#f4c445",
  ink = "#1c1c22",
  accent = "#b98a2c",
  width = 1600,
  className,
  style,
}: FontSpecimenProps) {
  const scale = width / W;
  // Where a note's arrow starts: just off its text, toward where it points.
  const start = (n: Note): [number, number] => {
    const lines = n.text.split("\n").length;
    const textH = lines * 34;
    const below = n.to[1] > n.at[1] + textH;
    const x = n.align === "right" ? n.at[0] - 40 : n.align === "center" ? n.at[0] : n.at[0] + 40;
    return [x, below ? n.at[1] + textH + 18 : n.at[1] - 18];
  };

  return (
    <div className={className} style={{ position: "relative", width, height: H * scale, overflow: "hidden", borderRadius: 56 * scale, ...style }}>
      <div style={{ position: "absolute", inset: 0, width: W, height: H, transform: `scale(${scale})`, transformOrigin: "0 0", overflow: "hidden", background: ground, color: ink, fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif' }}>
        {dots && (
          <div
            aria-hidden
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `radial-gradient(color-mix(in oklab, ${ink} 22%, transparent) 1.4px, transparent 1.7px)`,
              backgroundSize: "18px 18px",
              maskImage: "radial-gradient(75% 70% at 50% 45%, #000, transparent)",
              WebkitMaskImage: "radial-gradient(75% 70% at 50% 45%, #000, transparent)",
            }}
          />
        )}
        {logo && <div style={{ position: "absolute", left: 0, right: 0, top: 64, display: "flex", justifyContent: "center", height: 64 }}>{logo}</div>}
        {label && <p style={{ position: "absolute", left: 0, right: 0, top: logo ? 158 : 96, margin: 0, textAlign: "center", fontSize: 22, fontWeight: 600, letterSpacing: "0.32em", textTransform: "uppercase" }}>{label}</p>}

        {glyphs.length > 0 && (
          <div style={{ position: "absolute", left: 0, right: 0, top: logo ? 206 : 150, display: "flex", justifyContent: "center", alignItems: "center", gap: 46 }}>
            {glyphs.map((g, i) => {
              const { char, style: own } = typeof g === "string" ? { char: g, style: undefined } : g;
              return (
                <span key={i} style={{ display: "contents" }}>
                  {i > 0 && <span style={{ fontSize: 34, color: accent }}>→</span>}
                  <span style={{ fontFamily: font, fontSize: 150, lineHeight: 1.1, ...own }}>{char}</span>
                </span>
              );
            })}
          </div>
        )}

        <div style={{ position: "absolute", left: 0, right: 0, top: 640, display: "flex", justifyContent: "center", transform: `translateY(-50%) rotate(${tilt}deg)` }}>
          <span style={{ fontFamily: font, fontSize: wordSize, lineHeight: 1, whiteSpace: "nowrap", ...wordStyle }}>{word}</span>
        </div>

        <svg aria-hidden width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
          {notes.map((n, i) => (
            <Arrow key={i} from={start(n)} to={n.to} bend={n.bend} color={accent} />
          ))}
        </svg>
        {notes.map((n, i) => (
          <p
            key={i}
            style={{
              position: "absolute",
              top: n.at[1],
              ...(n.align === "right" ? { right: W - n.at[0], textAlign: "right" } : n.align === "center" ? { left: n.at[0], transform: "translateX(-50%)", textAlign: "center" } : { left: n.at[0] }),
              margin: 0,
              fontSize: 26,
              fontWeight: 600,
              lineHeight: 1.3,
              whiteSpace: "pre-line",
            }}
          >
            {n.text}
          </p>
        ))}
      </div>
    </div>
  );
}
