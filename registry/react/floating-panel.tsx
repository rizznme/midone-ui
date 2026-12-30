import * as zag from "@zag-js/floating-panel";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useSyncExternalStore, useEffect, useId, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes floating-panel (written by npm run sync from spec/floating-panel.js: change them there)
const classes = {
  positioner: "z-60",
  content: "relative flex flex-col overflow-hidden rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-150 data-[state=closed]:duration-100 bg-linear-to-b from-accent to-accent data-maximized:rounded-none data-minimized:box-content",
  drag: "shrink-0",
  header: "flex items-center gap-2.5 py-2.5 ps-4 pe-2",
  heading: "grid min-w-0 flex-1 leading-tight",
  title: "truncate text-sm font-medium",
  description: "truncate text-xs text-muted-foreground",
  control: "flex shrink-0 items-center gap-0.5",
  stage: "flex size-7 cursor-pointer items-center justify-center rounded-item text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4",
  close: "flex size-7 cursor-pointer items-center justify-center rounded-item text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4",
  body: "mx-1.5 mb-1.5 flex min-h-0 flex-1 flex-col overflow-auto rounded-[calc(var(--radius-box)-0.375rem)] border border-border bg-card",
  resize: "z-10 data-[axis=n]:h-2 data-[axis=s]:h-2 data-[axis=e]:w-2 data-[axis=w]:w-2 data-[axis=ne]:z-20 data-[axis=ne]:size-4 data-[axis=nw]:z-20 data-[axis=nw]:size-4 data-[axis=se]:z-20 data-[axis=se]:size-4 data-[axis=sw]:z-20 data-[axis=sw]:size-4",
} as const;
// @end

const noop = () => () => {};

type Size = { width: number; height: number };
type Point = { x: number; y: number };
const AXES = ["n", "e", "s", "w", "ne", "se", "sw", "nw"] as const;
const GAP = 12; // between the trigger and the panel, and the panel and the screen's edge

/**
 * Where it opens: beside its trigger, above it when there's room (a button in a corner),
 * its end edge lined up with the trigger's; always on screen.
 */
export function besideTrigger(size: Size) {
  return ({ triggerRect }: { triggerRect: DOMRect | null }): Point => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (!triggerRect) return { x: vw - size.width - GAP, y: vh - size.height - GAP };
    const above = triggerRect.top - size.height - GAP;
    const y = above >= GAP ? above : Math.min(triggerRect.bottom + GAP, vh - size.height - GAP);
    const x = Math.min(Math.max(triggerRect.right - size.width, GAP), vw - size.width - GAP);
    return { x, y: Math.max(y, GAP) };
  };
}

export type FloatingPanelProps = {
  title: ReactNode;
  /** A line under the title (what it is about right now). */
  description?: ReactNode;
  /** Shown before the title. */
  icon?: ReactNode;
  /** More buttons in the header, before minimize, maximize and close. */
  actions?: ReactNode;
  /** The button that opens and closes it: trigger={(props) => <Button {...props}>Notes</Button>} */
  trigger?: (props: Record<string, unknown>) => ReactNode;
  children?: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Its first size; the person resizes it from there. */
  defaultSize?: Size;
  minSize?: Size;
  /** A fixed size and no moving or resizing (a phone, where it should simply fill the screen). */
  size?: Size;
  position?: Point;
  /** Where it first opens, instead of beside its trigger (a place saved from last time). */
  defaultPosition?: Point;
  /** After the person moves or resizes it: its place and size now, to save and give back as defaultPosition and defaultSize. */
  onRectChange?: (rect: Point & Size) => void;
  draggable?: boolean;
  resizable?: boolean;
  /** It goes to the end of <body> (true), so a transformed parent can't move it. */
  portal?: boolean;
  className?: string;
  bodyClassName?: string;
};

/**
 * <FloatingPanel title="Notes" trigger={(props) => <Button {...props}>Notes</Button>}>
 *   ...
 * </FloatingPanel>
 */
export function FloatingPanel({
  title,
  description,
  icon,
  actions,
  trigger,
  children,
  open,
  defaultOpen,
  onOpenChange,
  defaultSize = { width: 384, height: 480 },
  minSize = { width: 280, height: 200 },
  size,
  position,
  defaultPosition,
  onRectChange,
  draggable = true,
  resizable = true,
  portal = true,
  className,
  bodyClassName,
}: FloatingPanelProps) {
  // False while rendering on a server, true in the browser: portals need document.body.
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const service = useMachine(zag.machine, {
    id: useId(), dir: useDir(),
    open,
    defaultOpen,
    onOpenChange: (details) => onOpenChange?.(details.open),
    defaultSize,
    minSize,
    size,
    position,
    defaultPosition,
    draggable,
    resizable,
    persistRect: true,
    // A given place wins; otherwise it opens beside its trigger.
    getAnchorPosition: defaultPosition ? undefined : besideTrigger(size ?? defaultSize),
    onPositionChangeEnd: ({ position: at }) => onRectChange?.({ ...at, ...api.size }),
    onSizeChangeEnd: ({ size: now }) => onRectChange?.({ ...api.position, ...now }),
    translations: { minimize: "Minimize", maximize: "Maximize", restore: "Restore" },
  });
  const api = zag.connect(service, normalizeProps);
  // While it is moved or resized, nothing on the page gets selected under the pointer.
  const busy = api.dragging || api.resizing;
  useEffect(() => {
    if (!busy) return;
    const root = document.documentElement;
    root.style.userSelect = "none";
    return () => void (root.style.userSelect = "");
  }, [busy]);
  const layer = (
    <div {...api.getPositionerProps()} className={classes.positioner}>
      <div {...api.getContentProps()} data-midone="floating-panel" className={cn(classes.content, className)}>
        <div {...api.getDragTriggerProps()} className={classes.drag}>
          <div {...api.getHeaderProps()} className={classes.header}>
            {icon}
            <div className={classes.heading}>
              <h2 {...api.getTitleProps()} className={classes.title}>{title}</h2>
              {description && <p className={classes.description}>{description}</p>}
            </div>
            <div {...api.getControlProps()} className={classes.control}>
              {actions}
              {resizable && (
                <>
                  <button {...api.getStageTriggerProps({ stage: "minimized" })} className={classes.stage}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /></svg>
                  </button>
                  <button {...api.getStageTriggerProps({ stage: "maximized" })} className={classes.stage}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6" /><path d="M9 21H3v-6" /><path d="M21 3l-7 7" /><path d="M3 21l7-7" /></svg>
                  </button>
                  <button {...api.getStageTriggerProps({ stage: "default" })} className={classes.stage}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 14h6v6" /><path d="M20 10h-6V4" /><path d="M14 10l7-7" /><path d="M3 21l7-7" /></svg>
                  </button>
                </>
              )}
              <button {...api.getCloseTriggerProps()} aria-label="Close" className={classes.close}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
              </button>
            </div>
          </div>
        </div>
        <div {...api.getBodyProps()} className={cn(classes.body, bodyClassName)}>{children}</div>
        {resizable && AXES.map((axis) => <div key={axis} {...api.getResizeTriggerProps({ axis })} className={classes.resize} />)}
      </div>
    </div>
  );
  return (
    <>
      {trigger?.(api.getTriggerProps())}
      {portal ? (mounted ? createPortal(layer, document.body) : null) : layer}
    </>
  );
}
