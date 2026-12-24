import { useLayoutEffect, useRef } from "react";
import { cn } from "./cn";
import { createAnimatedNumber, type AnimatedNumberHandle } from "./animated-number-core";

// @midone-classes animated-number (written by npm run sync from spec/animated-number.js: change them there)
const classes = {
  root: "relative inline-block whitespace-nowrap tabular-nums",
  label: "sr-only",
  number: "inline-block",
  digit: "relative inline-block -my-[0.25em] py-[0.25em] [mask-image:linear-gradient(to_bottom,transparent,#000_0.25em,#000_calc(100%-0.25em),transparent)]",
  digitSizer: "invisible",
  reel: "absolute inset-x-0 top-0 flex flex-col",
  reelDigit: "box-content block h-[1lh] py-[0.25em] text-center",
  symbol: "inline-block whitespace-pre [clip-path:inset(-0.5em_0)]",
} as const;
// @end

export type AnimatedNumberProps = {
  value: number;
  /** A locale or list of them, as Intl.NumberFormat takes ("en-US", "id-ID"). */
  locales?: string | string[];
  /** Intl.NumberFormat's options: { style: "currency", currency: "USD" }, { style: "percent" }, ... */
  format?: Intl.NumberFormatOptions;
  className?: string;
};

/** <AnimatedNumber value={orders} />   <AnimatedNumber value={total} format={{ style: "currency", currency: "USD" }} /> */
export function AnimatedNumber({ value, locales, format, className }: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const flow = useRef<AnimatedNumberHandle | null>(null);
  useLayoutEffect(() => {
    flow.current = createAnimatedNumber(ref.current!, classes);
    return () => {
      flow.current?.destroy();
      flow.current = null;
    };
  }, []);
  const formatKey = JSON.stringify(format ?? {});
  const localesKey = JSON.stringify(locales ?? null);
  useLayoutEffect(() => {
    flow.current?.update(value, { locales, format });
    // format and locales by what they say, not by identity: an inline object is new each render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, formatKey, localesKey]);
  // Its content is the engine's (registry/core/animated-number.ts), never React's.
  return <span data-midone="animated-number" ref={ref} className={cn(classes.root, className)} />;
}
