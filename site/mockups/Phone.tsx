// A phone for preview pictures (covers, banners, product pages), drawn in CSS so it stays sharp
// at any size and its screen is any picture you pass. Built as a real slab in 3D: the metal
// side is a stack of ten thin layers behind the face, so when the phone is turned (PhonePair, or a
// transform of your own) its edge shows with depth. Its proportions follow a 6.1" phone with a
// pill-shaped camera cut-out; there is no maker's logo on it.
//
//   <Phone src="/screens/home.png" width={300} finish="silver" />
//
// Put it inside an element with `perspective` and `transform-style: preserve-3d` (PhonePair
// does) for the edge to show; flat on the page it is the face alone.
import type { CSSProperties } from "react";

export type Finish = "silver" | "black" | "titanium" | "blue";

/** The metal of each finish: the side along its length (light to dark as it catches the light),
 *  the polished rim around the face, and the buttons. */
const METAL: Record<Finish, { side: string[]; rim: string[]; button: string }> = {
  silver: {
    side: ["#c9ccd0", "#f1f2f4", "#b3b7bc", "#e7e9eb", "#a9adb2"],
    rim: ["#ffffff", "#c3c7cc", "#eef0f2", "#a8acb1", "#f7f8f9"],
    button: "#c4c8cc",
  },
  black: {
    side: ["#3a3c40", "#6a6d72", "#2c2e31", "#55585c", "#26282b"],
    rim: ["#7a7d82", "#26282b", "#5d6065", "#1b1c1e", "#6e7176"],
    button: "#3c3f43",
  },
  titanium: {
    side: ["#b4ada3", "#e3ddd3", "#9e978d", "#d3ccc2", "#958e84"],
    rim: ["#f0ebe3", "#aaa398", "#ddd7cd", "#958f85", "#ebe5dc"],
    button: "#b0a99f",
  },
  blue: {
    side: ["#5a6577", "#97a2b3", "#4b5567", "#8590a1", "#454f60"],
    rim: ["#b3bdcb", "#5a6577", "#9aa5b5", "#4a5466", "#aab4c2"],
    button: "#66718a",
  },
};

/** How bright the side is through its thickness, back (0) to front (1): one broad band where
 *  its rounded edge catches the light, falling off toward the back and the face. */
const sideLight = (t: number) => 0.58 + 0.62 * Math.exp(-(((t - 0.56) / 0.26) ** 2));

/** A color made brighter (k > 1) or darker (k < 1), as CSS brightness() would, but written into
 *  the color: a filter on every layer of the side made browsers give up drawing them. */
function shade(hex: string, k: number) {
  const n = parseInt(hex.slice(1), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.min(255, Math.round(v * k)));
  return `rgb(${c.join(" ")})`;
}

export type PhoneProps = {
  /** The screen's picture; it fills the screen (cover), its top at the top. */
  src?: string;
  alt?: string;
  /** Width in px; everything else follows from it. */
  width?: number;
  finish?: Finish;
  /** The cut-out for the front camera at the top of the screen. */
  island?: boolean;
  /** The faint reflection across the glass. */
  glare?: boolean;
  /** The soft shadow the phone casts behind it (best when it is turned). */
  shadow?: boolean;
  className?: string;
  style?: CSSProperties;
};

export function Phone({ src, alt = "", width = 300, finish = "silver", island = true, glare = true, shadow = true, className, style }: PhoneProps) {
  const metal = METAL[finish];
  // A 6.1" phone is 71.5 x 147.5 mm and 8.25 mm deep. Everything is a share of its width.
  const w = width;
  const h = Math.round((w * 147.5) / 71.5);
  const depth = w * 0.115;
  const radius = w * 0.17; // the body's corners
  const rim = Math.max(1.5, w * 0.013); // the metal band seen around the face
  const bezel = w * 0.03; // the black border around the screen
  const screenRadius = radius - rim - bezel * 0.6;
  // Few layers: each is its own picture for the browser to hold, and a page of phones with dozens
  // each ran out of room and left faces undrawn. Ten read as one smooth side at these angles.
  const layers = 10;
  const sweep = (stops: string[], angle: number) => `linear-gradient(${angle}deg, ${stops.map((c, i) => `${c} ${Math.round((i / (stops.length - 1)) * 100)}%`).join(", ")})`;

  return (
    <div className={className} style={{ position: "relative", width: w, height: h, transformStyle: "preserve-3d", ...style }}>
      {/* The shadow it casts on what is behind it: its outline, blurred, pushed back. */}
      {shadow && (
        <div
          aria-hidden
          data-part="shadow"
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: radius,
            background: "rgb(15 23 42 / 0.32)",
            filter: `blur(${w * 0.07}px)`,
            transform: `translate3d(${w * 0.02}px, ${w * 0.12}px, ${-depth - w * 0.3}px)`,
          }}
        />
      )}

      {/* The metal side: thin layers from the back to just behind the face; the side buttons
          sit on the middle ones. */}
      {Array.from({ length: layers }, (_, i) => {
        const z = -depth + (i * depth) / layers;
        const middle = i > layers * 0.25 && i < layers * 0.75;
        return (
          <div
            key={i}
            aria-hidden
            data-part="side"
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: radius,
              background: sweep(metal.side.map((c) => shade(c, sideLight(i / (layers - 1)))), 172),
              transform: `translateZ(${z}px)`,
            }}
          >
            {middle && (
              <>
                {/* Left: the action button, then volume up and down. Right: the side button. */}
                {[
                  { side: "left", top: 0.17, len: 0.055 },
                  { side: "left", top: 0.255, len: 0.1 },
                  { side: "left", top: 0.375, len: 0.1 },
                  { side: "right", top: 0.27, len: 0.15 },
                ].map((b, j) => (
                  <span
                    key={j}
                    style={{
                      position: "absolute",
                      [b.side]: -w * 0.009,
                      top: h * b.top,
                      width: w * 0.014,
                      height: h * b.len,
                      borderRadius: w * 0.01,
                      background: metal.button,
                    }}
                  />
                ))}
              </>
            )}
          </div>
        );
      })}

      {/* The face: the metal rim, the black border, the screen. */}
      <div
        data-part="face"
        style={{
          boxSizing: "border-box",
          position: "absolute",
          inset: 0,
          borderRadius: radius,
          padding: rim,
          background: sweep(metal.rim, 135),
          boxShadow: `inset 0 0 0 ${Math.max(0.5, w * 0.002)}px rgb(255 255 255 / 0.35)`,
          transform: "translateZ(0.5px)",
        }}
      >
        <div style={{ boxSizing: "border-box", width: "100%", height: "100%", borderRadius: radius - rim, padding: bezel, background: "#050506", boxShadow: "inset 0 0 0 1px rgb(255 255 255 / 0.06)" }}>
          <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: screenRadius, overflow: "hidden", background: "#0b0d12" }}>
            {src && <img src={src} alt={alt} draggable={false} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />}
            {island && (
              <div
                aria-hidden
                style={{
                  position: "absolute",
                  top: "1.35%",
                  left: "50%",
                  width: "31%",
                  height: "4.1%",
                  transform: "translateX(-50%)",
                  borderRadius: 999,
                  background: "#000",
                  boxShadow: "inset 0 0 0 1px rgb(255 255 255 / 0.04)",
                }}
              >
                {/* The camera, a dark lens with a faint blue glint. */}
                <span style={{ position: "absolute", right: "13%", top: "50%", width: "15%", aspectRatio: "1", transform: "translateY(-50%)", borderRadius: 999, background: "radial-gradient(circle at 35% 35%, #1d2a4a 0%, #0a0f1d 45%, #000 70%)" }} />
              </div>
            )}
            {glare && (
              <div
                aria-hidden
                style={{
                  position: "absolute",
                  inset: 0,
                  pointerEvents: "none",
                  background: "linear-gradient(115deg, rgb(255 255 255 / 0.16) 0%, rgb(255 255 255 / 0.05) 28%, transparent 42%, transparent 100%)",
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
