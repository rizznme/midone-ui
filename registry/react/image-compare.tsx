import { useLayoutEffect, useRef } from "react";
import { cn } from "./cn";
import { createImageCompare, type ImageCompareHandle } from "./image-compare-core";

// @midone-classes image-compare (written by npm run sync from spec/image-compare.js: change them there)
const classes = {
  root: "relative w-full touch-none overflow-hidden rounded-box bg-muted select-none",
  image: "block h-full w-full object-cover",
  before: "absolute inset-0 h-full w-full object-cover",
  line: "pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-card shadow-control",
  handle: "absolute top-1/2 grid size-9 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full bg-card text-foreground shadow-popup outline-none transition-[scale] duration-150 ease-out hover:scale-105 focus-visible:ring-3 focus-visible:ring-ring data-dragging:scale-110",
  tag: "pointer-events-none absolute top-3 rounded-full bg-background/75 px-2.5 py-1 text-xs font-medium text-foreground backdrop-blur transition-opacity duration-200",
} as const;
// @end

/** Only what is set, so a prop left out keeps the engine's own. */
const set = <T extends object>(o: T) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)) as Partial<T>;

export type ImageCompareProps = {
  /** The picture before: its address and what it shows. */
  before: { src: string; alt: string };
  /** The picture after. */
  after: { src: string; alt: string };
  /** Where the line is, from 0 (all after) to 100 (all before). */
  value?: number;
  /** The words in the top corners. Empty strings hide them. */
  labels?: [string, string];
  /** Called with the line's place whenever it moves. */
  onValueChange?: (value: number) => void;
  className?: string;
};

/** <ImageCompare className="aspect-[4/3]" before={{ src: before, alt: "The kitchen before" }} after={{ src: after, alt: "The kitchen after" }} /> */
export function ImageCompare({ before, after, value, labels, onValueChange, className }: ImageCompareProps) {
  const ref = useRef<HTMLDivElement>(null);
  const flow = useRef<ImageCompareHandle | null>(null);
  // The callbacks of the latest render, so the engine always calls the current ones.
  const callbacks = useRef({ onValueChange });
  useLayoutEffect(() => {
    callbacks.current = { onValueChange };
  });
  // What the engine draws, by what it says: an inline object or array is new each render.
  const key = JSON.stringify(set({ before, after, value, labels }));
  useLayoutEffect(() => {
    flow.current = createImageCompare(ref.current!, classes, { ...JSON.parse(key), onValueChange: (...args: Parameters<NonNullable<ImageCompareProps["onValueChange"]>>) => callbacks.current.onValueChange?.(...args) });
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
  // Its content is the engine's (registry/core/image-compare.ts), never React's.
  return <div data-midone="image-compare" ref={ref} className={cn(classes.root, className)} />;
}
