// A laptop for preview pictures, drawn in CSS 3D like Phone: an aluminium body with a keyboard
// and a trackpad, and a lid on a hinge, open a little past upright, whose screen is any picture
// you pass. It brings its own view (perspective and turn), so it can be dropped anywhere.
// Proportions follow a 13" laptop with a 16:10 screen and a camera notch; no maker's logo.
//
//   <Laptop src="/screens/dashboard.png" width={560} />
//   <Laptop src={shot} width={480} finish="space" turn={{ x: 24, y: 32 }} open={112} />
//
// Layers are few on purpose (see Phone): each one is a picture the browser keeps.
import type { CSSProperties } from "react";

export type LaptopFinish = "silver" | "space" | "midnight";

/** Each finish: the deck and lid (light, mid, dark), the keys, the edge, the keyboard's well, the
 *  legends, the speaker holes, and the bevel's light (bright on silver, faint on the dark ones). */
const METAL: Record<LaptopFinish, { deck: string[]; key: string; keyEdge: string; edge: string; well: string; legend: string; grille: string; bevel: string }> = {
  silver: { deck: ["#eceef1", "#dcdfe3", "#c9cdd2"], key: "#1b1c1f", keyEdge: "#2c2e32", edge: "#a9adb3", well: "#cfd2d6", legend: "#eceef2", grille: "#8d9196", bevel: "rgb(255 255 255 / 0.55)" },
  space: { deck: ["#9a9da2", "#85888d", "#6f7277"], key: "#121315", keyEdge: "#25272a", edge: "#5f6267", well: "#74777c", legend: "#e6e8ec", grille: "#4a4d52", bevel: "rgb(255 255 255 / 0.16)" },
  midnight: { deck: ["#3a4150", "#2f3542", "#252a35"], key: "#0e1015", keyEdge: "#1d2029", edge: "#1f242e", well: "#272c37", legend: "#d3d7df", grille: "#141820", bevel: "rgb(255 255 255 / 0.06)" },
};

/** A key: its width in key units, its legend (t, centred) or a modifier's word (s, in a
 *  corner), or one of the odd ones (the round sensor, the arrow cluster). */
type Key = { w: number; t?: string; s?: string; at?: "left" | "right"; kind?: "sensor" | "arrows" };
const k = (t: string, w = 1): Key => ({ w, t });
const mod = (s: string, w: number, at: "left" | "right" = "left"): Key => ({ w, s, at });
const letters = (row: string) => [...row].map((c) => k(c));

/** The keyboard, row by row, as on a 13" laptop: the function row (half height), then five. */
const ROWS: Key[][] = [
  [mod("esc", 1.5), ...Array.from({ length: 12 }, (_, i) => ({ w: 1, s: `F${i + 1}`, at: "left" as const })), { w: 1, kind: "sensor" }],
  [...letters("`1234567890-="), mod("delete", 1.5, "right")],
  [mod("tab", 1.5), ...letters("QWERTYUIOP[]\\")],
  [mod("caps lock", 1.8), ...letters("ASDFGHJKL;'"), mod("return", 1.7, "right")],
  [mod("shift", 2.35), ...letters("ZXCVBNM,./"), mod("shift", 2.15, "right")],
  [mod("fn", 1), mod("control", 1), mod("option", 1), mod("command", 1.25), { w: 5 }, mod("command", 1.25), mod("option", 1), { w: 3, kind: "arrows" }],
];

/** A color made brighter (k > 1) or darker (k < 1). */
function shade(hex: string, k: number) {
  const n = parseInt(hex.slice(1), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.min(255, Math.round(v * k)));
  return `rgb(${c.join(" ")})`;
}

/**
 * The sides of a rounded slab w x h with corners of radius r, standing `depth` down from its face:
 * four straight walls and each corner as a few narrow facets, so the side is one continuous
 * surface instead of a stack of copies (which showed as steps). Each wall is lit by where it
 * faces: brightest toward the front and the right, where the light comes from.
 */
function Walls({ w, h, r, depth, color, part }: { w: number; h: number; r: number; depth: number; color: string; part: string }) {
  const parts: { x: number; y: number; len: number; angle: number; from: number; to: number }[] = [];
  // from, to: which way the wall faces at its two ends (they differ along a corner's curve).
  const add = (x0: number, y0: number, x1: number, y1: number, from: number, to = from) =>
    parts.push({ x: x0, y: y0, len: Math.hypot(x1 - x0, y1 - y0), angle: Math.atan2(y1 - y0, x1 - x0), from, to });
  const arc = (cx: number, cy: number, from: number, steps = 10) => {
    for (let i = 0; i < steps; i++) {
      const a0 = from + (i * Math.PI) / 2 / steps;
      const a1 = from + ((i + 1) * Math.PI) / 2 / steps;
      add(cx + r * Math.cos(a0), cy + r * Math.sin(a0), cx + r * Math.cos(a1), cy + r * Math.sin(a1), a0, a1);
    }
  };
  add(w - r, h, r, h, Math.PI / 2); // front
  arc(r, h - r, Math.PI / 2); // front left
  add(0, h - r, 0, r, Math.PI); // left
  arc(r, r, Math.PI); // back left
  add(r, 0, w - r, 0, -Math.PI / 2); // back
  arc(w - r, r, -Math.PI / 2); // back right
  add(w, r, w, h - r, 0); // right
  arc(w - r, h - r, 0); // front right
  const light = { x: 0.42, y: 0.91 };
  return (
    <>
      {parts.map((p, i) => {
        const lit = (a: number) => shade(color, 0.62 + 0.42 * Math.max(0, Math.cos(a) * light.x + Math.sin(a) * light.y));
        return (
          <div
            key={i}
            aria-hidden
            data-part={part}
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: p.len + 0.6,
              height: depth,
              transformOrigin: "0 0",
              transform: `translate(${p.x}px, ${p.y}px) rotateZ(${p.angle}rad) rotateX(-90deg)`,
              // Lit along its length (so a corner's facets blend into one curve), darker toward the bottom.
              background: `linear-gradient(180deg, rgb(255 255 255 / 0.08), rgb(0 0 0 / 0.16)), linear-gradient(90deg, ${lit(p.from)}, ${lit(p.to)})`,
            }}
          />
        );
      })}
    </>
  );
}

export type LaptopProps = {
  /** The screen's picture, filling it (cover) from the top. A 16:10 screenshot fits exactly. */
  src?: string;
  /** A video for the screen instead: it plays muted and loops, with `src` as its poster. */
  video?: string;
  alt?: string;
  /** The laptop's width in px; everything follows from it. */
  width?: number;
  finish?: LaptopFinish;
  /** How far the lid is open, in degrees from the deck. */
  open?: number;
  /** How it is seen, in degrees: from above (x) and from the side (y; negative turns it the other way). */
  turn?: { x?: number; y?: number; z?: number };
  /** The soft shadow on the ground under it. */
  shadow?: boolean;
  /** A second laptop back to back with this one: its lid's back against this lid's back, its
   *  body running away from you, so you see its aluminium. Its screen faces away. `open` sets
   *  its own lid angle; the two hinges move so the lids still meet at the top. `gap` moves it
   *  further back, a share of the width, so the two stand apart. */
  twin?: { src?: string; open?: number; gap?: number };
  className?: string;
  style?: CSSProperties;
};

export function Laptop({ src, video, alt = "", width = 560, finish = "silver", open = 108, turn = {}, shadow = true, twin, className, style }: LaptopProps) {
  const m = METAL[finish];
  const { x: rx = 22, y: ry = 30, z: rz = 0 } = turn;
  const W = width;
  // The lid: a 16:10 screen with a thin border, a little more at the top for the notch.
  const side = W * 0.021;
  const screenW = W - side * 2;
  const screenH = (screenW * 10) / 16;
  const top = W * 0.026;
  const bottom = W * 0.028;
  const H = screenH + top + bottom;
  const D = W * 0.69; // the deck, front to back
  const baseT = W * 0.012; // the body's thickness, slim
  const lidT = W * 0.011;
  const radius = W * 0.03;
  const lean = open - 90; // how far the lid leans back from upright
  // The twin's lid can stand at its own angle (a little more closed reads less posed).
  const twinLean = (twin?.open ?? open) - 90;

  // The box it needs on the page, roomy enough for the turn.
  const boxW = W * 1.18;
  const boxH = (H + D * 0.62) * 1.1;
  const sweep = (c: string[], angle: number) => `linear-gradient(${angle}deg, ${c[0]}, ${c[1]} 55%, ${c[2]})`;
  const slab = (z: number, extra: CSSProperties): CSSProperties => ({ position: "absolute", inset: 0, transform: `translateZ(${z}px)`, ...extra });
  // A key: dark, softly rounded, a hair lighter at its top, its legend in light grey.
  const keyStyle: CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minWidth: 0,
    overflow: "hidden",
    whiteSpace: "nowrap",
    borderRadius: W * 0.0042,
    background: `linear-gradient(180deg, ${m.keyEdge}, ${m.key} 35%)`,
    boxShadow: `0 ${Math.max(0.5, W * 0.0012)}px 0 rgb(0 0 0 / 0.35)`,
    fontSize: W * 0.0118,
    fontWeight: 500,
  };

  // The laptop itself: the lid with its screen, and the body. Drawn once, or twice for a twin.
  const unit = (screenSrc?: string, screenVideo?: string, leanBy = lean) => (
    <>
          {/* The lid, hinged at its bottom edge, leaning back. Its back, an edge, then the screen. */}
          <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: "50% 100%", transform: `rotateX(${leanBy}deg)` }}>
            <div aria-hidden style={slab(-lidT, { borderRadius: radius, background: sweep(m.deck, 160) })} />
            <div style={slab(0, { borderRadius: radius, background: "#060607", padding: `${top}px ${side}px ${bottom}px`, boxSizing: "border-box", boxShadow: `inset 0 0 0 ${Math.max(1.5, W * 0.0035)}px ${m.deck[1]}, inset 0 0 0 ${Math.max(2, W * 0.0045)}px #000` })}>
              <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", borderRadius: radius * 0.35, background: "#0b0d12" }}>
                {screenVideo ? (
                  <video src={screenVideo} poster={screenSrc} autoPlay muted loop playsInline aria-label={alt || undefined} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
                ) : (
                  screenSrc && <img src={screenSrc} alt={alt} draggable={false} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
                )}
                <div aria-hidden style={{ position: "absolute", inset: 0, background: "linear-gradient(120deg, rgb(255 255 255 / 0.12), rgb(255 255 255 / 0.03) 35%, transparent 50%)" }} />
              </div>
              {/* The notch with the camera. */}
              <div aria-hidden style={{ position: "absolute", top: 0, left: "50%", width: W * 0.11, height: top + W * 0.012, transform: "translateX(-50%)", borderRadius: `0 0 ${W * 0.012}px ${W * 0.012}px`, background: "#060607" }}>
                <span style={{ position: "absolute", left: "50%", top: "45%", width: W * 0.009, height: W * 0.009, transform: "translate(-50%, -50%)", borderRadius: 999, background: "radial-gradient(circle at 35% 35%, #26324f, #05070c 70%)" }} />
              </div>
            </div>
          </div>

          {/* The body, lying flat from the hinge toward you: its underside, its edge, then the deck. */}
          <div style={{ position: "absolute", left: 0, top: H, width: W, height: D, transformStyle: "preserve-3d", transformOrigin: "50% 0", transform: "rotateX(90deg)" }}>
            {shadow && (
              <div aria-hidden style={slab(-baseT - 1, { inset: "4%", borderRadius: radius, background: "rgb(12 14 30 / 0.5)", filter: `blur(${W * 0.035}px)` })} />
            )}
            {/* The underside, then the sides as one surface. */}
            <div aria-hidden style={slab(-baseT, { borderRadius: radius, background: m.deck[2] })} />
            <Walls part="body-side" w={W} h={D} r={radius} depth={baseT} color={m.deck[1]} />
            <div style={slab(0, { borderRadius: radius, background: sweep(m.deck, 165), boxShadow: `inset 0 0 0 ${Math.max(1, W * 0.0018)}px ${m.bevel}, inset 0 0 ${W * 0.012}px rgb(0 0 0 / 0.08)` })}>
              {/* The hinge: a dark gap along the back of the deck, under the lid. */}
              <div aria-hidden style={{ position: "absolute", left: "9%", right: "9%", top: 0, height: "2.2%", borderRadius: `0 0 ${W * 0.006}px ${W * 0.006}px`, background: `linear-gradient(180deg, #050506, ${m.edge})` }} />

              {/* The speakers, a field of fine holes either side of the keyboard. */}
              {(["left", "right"] as const).map((sideOf) => (
                <div
                  key={sideOf}
                  aria-hidden
                  style={{
                    position: "absolute",
                    [sideOf]: "3.2%",
                    top: "7%",
                    width: "4.6%",
                    height: "42%",
                    backgroundImage: `radial-gradient(${m.grille} ${W * 0.0012}px, transparent ${W * 0.0017}px)`,
                    backgroundSize: `${W * 0.0058}px ${W * 0.0058}px`,
                  }}
                />
              ))}

              {/* The keyboard, its keys in a well a shade darker than the deck. */}
              <div
                style={{
                  position: "absolute",
                  left: "9.5%",
                  right: "9.5%",
                  top: "6%",
                  height: "44%",
                  padding: W * 0.005,
                  boxSizing: "border-box",
                  borderRadius: W * 0.008,
                  background: m.well,
                  display: "flex",
                  flexDirection: "column",
                  gap: W * 0.0042,
                  fontFamily: 'system-ui, -apple-system, "SF Pro Text", "Helvetica Neue", sans-serif',
                  color: m.legend,
                  lineHeight: 1,
                }}
              >
                {ROWS.map((row, r) => (
                  <div key={r} style={{ display: "flex", gap: W * 0.0042, flex: r === 0 ? 0.55 : 1, minHeight: 0 }}>
                    {row.map((key, i) =>
                      key.kind === "arrows" ? (
                        <div key={i} style={{ flex: key.w, display: "flex", alignItems: "flex-end", gap: W * 0.0042 }}>
                          <span style={{ ...keyStyle, flex: 1, height: "50%" }}>←</span>
                          <span style={{ flex: 1, height: "100%", display: "flex", flexDirection: "column", gap: W * 0.0028 }}>
                            <span style={{ ...keyStyle, flex: 1 }}>↑</span>
                            <span style={{ ...keyStyle, flex: 1 }}>↓</span>
                          </span>
                          <span style={{ ...keyStyle, flex: 1, height: "50%" }}>→</span>
                        </div>
                      ) : (
                        <span
                          key={i}
                          style={{
                            ...keyStyle,
                            flex: key.w,
                            justifyContent: key.s ? (key.at === "right" ? "flex-end" : "flex-start") : "center",
                            alignItems: key.s ? (r === 0 ? "center" : "flex-end") : "center",
                            padding: key.s ? `${W * 0.0028}px ${W * 0.004}px` : 0,
                            fontSize: key.t ? W * 0.0118 : W * (r === 0 ? 0.0062 : 0.0072),
                          }}
                        >
                          {key.kind === "sensor" ? <span style={{ width: "62%", aspectRatio: "1", borderRadius: 999, boxShadow: `inset 0 0 0 ${Math.max(0.6, W * 0.0011)}px ${m.legend}`, opacity: 0.55 }} /> : (key.t ?? key.s)}
                        </span>
                      ),
                    )}
                  </div>
                ))}
              </div>

              {/* The trackpad: glass, a hair lighter than the deck, with a fine edge. */}
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "54.5%",
                  width: "41%",
                  height: "37%",
                  transform: "translateX(-50%)",
                  borderRadius: W * 0.011,
                  background: `linear-gradient(170deg, ${m.deck[0]}, ${m.deck[1]})`,
                  boxShadow: `inset 0 0 0 ${Math.max(1, W * 0.0014)}px ${m.edge}, inset 0 ${W * 0.002}px ${W * 0.004}px rgb(255 255 255 / 0.25)`,
                }}
              />

              {/* The notch in the front edge, to lift the lid with a thumb. */}
              <div aria-hidden style={{ position: "absolute", left: "50%", bottom: 0, width: "11%", height: "1.6%", transform: "translateX(-50%)", borderRadius: `${W * 0.01}px ${W * 0.01}px 0 0`, background: `linear-gradient(180deg, ${m.deck[2]}, ${m.edge})` }} />
            </div>
          </div>
    </>
  );

  return (
    <div className={className} style={{ position: "relative", width: boxW, height: boxH, perspective: W * 4.2, ...style }}>
      <div
        style={{
          position: "absolute",
          left: (boxW - W) / 2,
          top: boxH * 0.14,
          width: W,
          height: H,
          transformStyle: "preserve-3d",
          transformOrigin: `50% 100% ${D / 2}px`,
          transform: `rotateX(${-rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`,
        }}
      >
        {unit(src, video)}
        {/* A twin: a second laptop turned round and set behind, its hinge as far back as the
            two leaning lids need to meet at their top edges, back to back, like a tent; its body
            runs away from you. */}
        {twin && (
          <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: "50% 100% 0", transform: `translateZ(${-(H * Math.sin((lean * Math.PI) / 180) + H * Math.sin((twinLean * Math.PI) / 180) + 2 * lidT + 2 + (twin.gap ?? 0) * W)}px) rotateY(180deg)` }}>
            {unit(twin.src, undefined, twinLean)}
          </div>
        )}
      </div>
    </div>
  );
}
