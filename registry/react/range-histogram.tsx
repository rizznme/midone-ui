import { useLayoutEffect, useRef } from "react";
import { cn } from "./cn";
import { createRangeHistogram, type RangeHistogramHandle } from "./range-histogram-core";

// @midone-classes range-histogram (written by npm run sync from spec/range-histogram.js: change them there)
const classes = {
  root: "flex w-full flex-col gap-3 select-none",
  head: "flex items-center justify-between text-xs",
  label: "font-medium",
  value: "text-muted-foreground tabular-nums",
  bars: "flex h-16 items-end gap-px",
  bar: "min-h-px flex-1 origin-bottom rounded-t-[2px] bg-muted transition-colors duration-200 data-in:bg-primary",
  control: "relative -mt-1 flex h-6 touch-none items-center",
  track: "relative h-1 w-full rounded-full bg-muted",
  range: "absolute inset-y-0 rounded-full bg-primary",
  thumb: "absolute top-1/2 size-4 -translate-x-1/2 rtl:translate-x-1/2 -translate-y-1/2 cursor-grab rounded-full border-2 border-primary bg-card shadow-control outline-none transition-[scale] duration-150 ease-out hover:scale-110 focus-visible:ring-3 focus-visible:ring-ring data-dragging:scale-125 data-dragging:cursor-grabbing",
} as const;
// @end

/** Only what is set, so a prop left out keeps the engine's own. */
const set = <T extends object>(o: T) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)) as Partial<T>;

export type RangeHistogramProps = {
  /** Visible label; it also names the two thumbs for screen readers. */
  label: string;
  /** How many values fall in each equal slice from min to max: one bar each. */
  bars: number[];
  /** The range. Leave it out to let it keep its own. */
  value?: [number, number];
  /** Lowest value. */
  min?: number;
  /** Highest value. */
  max?: number;
  /** How much one step changes a thumb. */
  step?: number;
  /** Before each number in the readout: "$". */
  prefix?: string;
  /** Called with the new range whenever it changes. */
  onValueChange?: (value: [number, number]) => void;
  className?: string;
};

/** <RangeHistogram label="Nightly rate" bars={counts} min={0} max={300} step={5} prefix="$" value={range} onValueChange={setRange} /> */
export function RangeHistogram({ label, bars, value, min = 0, max = 100, step = 1, prefix, onValueChange, className }: RangeHistogramProps) {
  const ref = useRef<HTMLDivElement>(null);
  const flow = useRef<RangeHistogramHandle | null>(null);
  // The callbacks of the latest render, so the engine always calls the current ones.
  const callbacks = useRef({ onValueChange });
  useLayoutEffect(() => {
    callbacks.current = { onValueChange };
  });
  // What the engine draws, by what it says: an inline object or array is new each render.
  const key = JSON.stringify(set({ label, bars, value, min, max, step, prefix }));
  useLayoutEffect(() => {
    flow.current = createRangeHistogram(ref.current!, classes, { ...JSON.parse(key), onValueChange: (...args: Parameters<NonNullable<RangeHistogramProps["onValueChange"]>>) => callbacks.current.onValueChange?.(...args) });
    return () => {
      flow.current?.destroy();
      flow.current = null;
    };
    // Made once; what changes after goes through update below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useLayoutEffect(() => {
    flow.current?.update(JSON.parse(key));
  }, [key]);
  // Its content is the engine's (registry/core/range-histogram.ts), never React's.
  return <div data-midone="range-histogram" ref={ref} className={cn(classes.root, className)} />;
}
