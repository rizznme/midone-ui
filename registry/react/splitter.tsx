import * as zag from "@zag-js/splitter";
import { normalizeProps, useMachine } from "@zag-js/react";
import { Fragment, useId, type ReactNode } from "react";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes splitter (written by npm run sync from spec/splitter.js: change them there)
const classes = {
  root: "flex size-full min-h-0 min-w-0 data-[orientation=vertical]:flex-col",
  panel: "relative min-h-0 min-w-0 overflow-hidden",
  handle: "group/handle relative z-10 flex shrink-0 items-center justify-center bg-border outline-none data-[orientation=horizontal]:w-px data-[orientation=horizontal]:cursor-col-resize data-[orientation=vertical]:h-px data-[orientation=vertical]:cursor-row-resize after:absolute data-[orientation=horizontal]:after:inset-y-0 data-[orientation=horizontal]:after:-inset-x-1.5 data-[orientation=vertical]:after:inset-x-0 data-[orientation=vertical]:after:-inset-y-1.5 data-dragging:bg-primary focus-visible:bg-primary",
  grip: "flex h-5 w-3 items-center justify-center rounded-item border border-border bg-card text-muted-foreground shadow-control group-data-[orientation=vertical]/handle:rotate-90 [&>svg]:size-2.5",
} as const;
// @end

export type SplitterPanel = {
  id: string;
  content: ReactNode;
  /** Its starting size: a number is a percent, or "240px" / "16rem". The panels without one share what is left. */
  size?: number | string;
  minSize?: number | string;
  maxSize?: number | string;
  className?: string;
};

export type SplitterProps = {
  panels: SplitterPanel[];
  orientation?: "horizontal" | "vertical";
  /** A small grip on each handle, to say it can be dragged. */
  grip?: boolean;
  onResize?: (sizes: number[]) => void;
  className?: string;
};

/** Each panel's starting size: given, or an even share of what the given ones leave. */
const startSizes = (panels: { size?: number | string }[]) => {
  const given = panels.reduce((left, p) => (typeof p.size === "number" ? left - p.size : left), 100);
  const rest = panels.filter((p) => p.size === undefined).length;
  return panels.map((p) => p.size ?? Math.max(given, 0) / Math.max(rest, 1));
};

/** <Splitter grip panels={[{ id: "list", size: 30, minSize: 20, content: <List /> }, { id: "detail", content: <Detail /> }]} /> */
export function Splitter({ panels, orientation = "horizontal", grip, onResize, className }: SplitterProps) {
  const service = useMachine(zag.machine, {
    id: useId(), dir: useDir(),
    orientation,
    panels: panels.map(({ id, minSize, maxSize }) => ({ id, minSize, maxSize })),
    defaultSize: startSizes(panels),
    onResize: (d) => onResize?.(d.size),
  });
  const api = zag.connect(service, normalizeProps);
  return (
    <div {...api.getRootProps()} data-midone="splitter" className={cn(classes.root, className)}>
      {panels.map((panel, i) => (
        <Fragment key={panel.id}>
          {i > 0 && (
            <div {...api.getResizeTriggerProps({ id: `${panels[i - 1].id}:${panel.id}` })} className={classes.handle}>
              {grip && (
                <div className={classes.grip}>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="12" r="1" /><circle cx="9" cy="5" r="1" /><circle cx="9" cy="19" r="1" /><circle cx="15" cy="12" r="1" /><circle cx="15" cy="5" r="1" /><circle cx="15" cy="19" r="1" /></svg>
                </div>
              )}
            </div>
          )}
          <div {...api.getPanelProps({ id: panel.id })} className={cn(classes.panel, panel.className)}>{panel.content}</div>
        </Fragment>
      ))}
    </div>
  );
}
