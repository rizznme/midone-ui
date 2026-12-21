// Two phones turned toward you, one behind and a little higher, one in front and lower, as on a
// product cover. Pass the two screens; everything else has a default that looks right and can
// be changed.
//
//   <PhonePair back="/screens/home.png" front="/screens/chat.png" />
//   <PhonePair back={a} front={b} width={260} finish="black" turn={{ x: 14, y: -26, z: 4 }} />
import type { CSSProperties } from "react";
import { Phone, type Finish } from "./Phone";

export type PhonePairProps = {
  /** The screen of the phone behind. */
  back: string;
  /** The screen of the phone in front. */
  front: string;
  /** Each phone's width in px. */
  width?: number;
  finish?: Finish;
  /** A different finish for the front phone. */
  frontFinish?: Finish;
  /** How the pair is turned, in degrees: tipped back (x), turned to the side (y), leaned (z). */
  turn?: { x?: number; y?: number; z?: number };
  /** How far the front phone sits from the back one, as shares of a phone's width (x, y) and depth (z). */
  offset?: { x?: number; y?: number; z?: number };
  /** How deep the view is: smaller is a stronger perspective. In phone widths. */
  perspective?: number;
  className?: string;
  style?: CSSProperties;
};

export function PhonePair({
  back,
  front,
  width = 300,
  finish = "silver",
  frontFinish,
  turn = {},
  offset = {},
  perspective = 9,
  className,
  style,
}: PhonePairProps) {
  const { x: rx = 16, y: ry = -24, z: rz = 6 } = turn;
  const { x: ox = 0.95, y: oy = 0.42, z: oz = 0.35 } = offset;
  const h = (width * 147.5) / 71.5;
  // The box the pair needs on the page: both phones, side by side and one lower.
  const boxW = width * (1 + ox) + width * 0.2;
  const boxH = h * (1 + oy) + width * 0.1;

  return (
    <div className={className} style={{ position: "relative", width: boxW, height: boxH, perspective: width * perspective, ...style }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transformStyle: "preserve-3d",
          transform: `rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`,
        }}
      >
        <Phone src={back} width={width} finish={finish} style={{ position: "absolute", left: width * 0.1, top: 0 }} />
        <Phone
          src={front}
          width={width}
          finish={frontFinish ?? finish}
          style={{ position: "absolute", left: width * (0.1 + ox), top: h * oy, transform: `translateZ(${width * oz}px)` }}
        />
      </div>
    </div>
  );
}
