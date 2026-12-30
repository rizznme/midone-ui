import { useLayoutEffect, useRef } from "react";
import { cn } from "./cn";
import { createHoldToConfirm, type HoldToConfirmHandle } from "./hold-to-confirm-core";

// @midone-classes hold-to-confirm (written by npm run sync from spec/hold-to-confirm.js: change them there)
const classes = {
  root: "relative inline-flex h-10 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-control border border-danger/40 bg-card px-4 text-sm font-medium text-danger shadow-control outline-none select-none transition-[scale] duration-150 ease-out focus-visible:ring-3 focus-visible:ring-ring active:scale-[0.97] data-done:border-success/40 data-done:text-success data-disabled:pointer-events-none data-disabled:opacity-50",
  fill: "pointer-events-none absolute inset-0 origin-left rtl:origin-right bg-danger/15 data-done:bg-success/15",
  label: "relative flex items-center gap-2",
  icon: "size-4 shrink-0",
} as const;
// @end

/** Only what is set, so a prop left out keeps the engine's own. */
const set = <T extends object>(o: T) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)) as Partial<T>;

export type HoldToConfirmProps = {
  /** What it does: "Hold to delete". */
  label: string;
  /** What it says once confirmed. */
  doneLabel?: string;
  /** How long to hold, in milliseconds. */
  duration?: number;
  /** How long it stays confirmed before it can be used again, in milliseconds; 0 keeps it done. */
  resetAfter?: number;
  /** Can't be used, and looks it. */
  disabled?: boolean;
  /** Called once it has been held until full. */
  onConfirm?: () => void;
  className?: string;
};

/** <HoldToConfirm label="Hold to delete" doneLabel="Deleted" onConfirm={deleteProject} /> */
export function HoldToConfirm({ label, doneLabel, duration = 1200, resetAfter = 2500, disabled, onConfirm, className }: HoldToConfirmProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const flow = useRef<HoldToConfirmHandle | null>(null);
  // The callbacks of the latest render, so the engine always calls the current ones.
  const callbacks = useRef({ onConfirm });
  useLayoutEffect(() => {
    callbacks.current = { onConfirm };
  });
  // What the engine draws, by what it says: an inline object or array is new each render.
  const key = JSON.stringify(set({ label, doneLabel, duration, resetAfter, disabled }));
  useLayoutEffect(() => {
    flow.current = createHoldToConfirm(ref.current!, classes, { ...JSON.parse(key), onConfirm: (...args: Parameters<NonNullable<HoldToConfirmProps["onConfirm"]>>) => callbacks.current.onConfirm?.(...args) });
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
  // Its content is the engine's (registry/core/hold-to-confirm.ts), never React's.
  return <button type="button" data-midone="hold-to-confirm" ref={ref} className={cn(classes.root, className)} />;
}
