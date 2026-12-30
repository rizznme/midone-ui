import { useLayoutEffect, useRef } from "react";
import { cn } from "./cn";
import { createElasticSlider, type ElasticSliderHandle } from "./elastic-slider-core";

// @midone-classes elastic-slider (written by npm run sync from spec/elastic-slider.js: change them there)
const classes = {
  root: "flex w-full flex-col gap-3 select-none data-disabled:pointer-events-none data-disabled:opacity-50",
  head: "flex items-center justify-between text-xs",
  label: "font-medium",
  value: "text-muted-foreground tabular-nums transition-opacity duration-150 data-hidden:opacity-0",
  control: "relative flex h-6 touch-none items-center",
  track: "relative h-1.5 w-full rounded-full bg-muted",
  range: "absolute inset-y-0 start-0 rounded-full bg-primary",
  thumb: "absolute top-1/2 size-4 -translate-x-1/2 rtl:translate-x-1/2 -translate-y-1/2 cursor-grab rounded-full border-2 border-primary bg-card shadow-control outline-none transition-[scale,box-shadow] duration-150 ease-out hover:scale-110 focus-visible:ring-3 focus-visible:ring-ring data-dragging:scale-125 data-dragging:cursor-grabbing",
  tag: "pointer-events-none absolute bottom-full left-1/2 mb-2.5 -translate-x-1/2 origin-bottom rounded-item bg-foreground px-2 py-0.5 text-xs font-medium whitespace-nowrap text-background tabular-nums opacity-0 transition-opacity duration-150 data-shown:opacity-100",
} as const;
// @end

/** Only what is set, so a prop left out keeps the engine's own. */
const set = <T extends object>(o: T) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)) as Partial<T>;

export type ElasticSliderProps = {
  /** Visible label; it also names the slider for screen readers. */
  label: string;
  /** The value. Leave it out to let the slider keep its own. */
  value?: number;
  /** Lowest value. */
  min?: number;
  /** Highest value. */
  max?: number;
  /** How much one step changes the value. */
  step?: number;
  /** After the number in the readout and the tag: "%", " px". */
  suffix?: string;
  /** Submits the value with a form under this name. */
  name?: string;
  /** Can't be used, and looks it. */
  disabled?: boolean;
  /** Called with the new value whenever it changes. */
  onValueChange?: (value: number) => void;
  className?: string;
};

/** <ElasticSlider label="Volume" value={volume} onValueChange={setVolume} suffix="%" /> */
export function ElasticSlider({ label, value, min = 0, max = 100, step = 1, suffix, name, disabled, onValueChange, className }: ElasticSliderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const flow = useRef<ElasticSliderHandle | null>(null);
  // The callbacks of the latest render, so the engine always calls the current ones.
  const callbacks = useRef({ onValueChange });
  useLayoutEffect(() => {
    callbacks.current = { onValueChange };
  });
  // What the engine draws, by what it says: an inline object or array is new each render.
  const key = JSON.stringify(set({ label, value, min, max, step, suffix, name, disabled }));
  useLayoutEffect(() => {
    flow.current = createElasticSlider(ref.current!, classes, { ...JSON.parse(key), onValueChange: (...args: Parameters<NonNullable<ElasticSliderProps["onValueChange"]>>) => callbacks.current.onValueChange?.(...args) });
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
  // Its content is the engine's (registry/core/elastic-slider.ts), never React's.
  return <div data-midone="elastic-slider" ref={ref} className={cn(classes.root, className)} />;
}
