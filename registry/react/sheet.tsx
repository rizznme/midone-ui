import * as zag from "@zag-js/dialog";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useEffect, useId, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "./cn";
import { ScrollArea } from "./scroll-area";

import { useDir } from "./dir";
// @midone-classes sheet (written by npm run sync from spec/sheet.js: change them there)
const classes = {
  layer: "contents",
  backdrop: "fixed inset-0 z-70 bg-overlay backdrop-blur-xs transition-[opacity,display] duration-200 ease-out transition-discrete starting:opacity-0 data-[state=closed]:opacity-0 data-[state=closed]:duration-150",
  positioner: {
    right: "fixed inset-0 z-70 flex justify-end p-3 transition-[display] transition-discrete duration-300",
    left: "fixed inset-0 z-70 flex justify-start p-3 transition-[display] transition-discrete duration-300",
    top: "fixed inset-0 z-70 flex flex-col justify-start p-3 transition-[display] transition-discrete duration-300",
    bottom: "fixed inset-0 z-70 flex flex-col justify-end p-3 transition-[display] transition-discrete duration-300",
  },
  content: "relative flex flex-col rounded-box border border-border bg-popover text-foreground px-6 pt-6 pb-7 shadow-popup outline-none transition-[opacity,translate,display] duration-300 ease-out transition-discrete starting:opacity-0 data-[state=closed]:opacity-0 data-[state=closed]:duration-200",
  side: {
    right: "h-full w-3/4 max-w-sm starting:translate-x-[calc(100%+0.75rem)] data-[state=closed]:translate-x-[calc(100%+0.75rem)]",
    left: "h-full w-3/4 max-w-sm starting:-translate-x-[calc(100%+0.75rem)] data-[state=closed]:-translate-x-[calc(100%+0.75rem)]",
    top: "w-full starting:-translate-y-[calc(100%+0.75rem)] data-[state=closed]:-translate-y-[calc(100%+0.75rem)]",
    bottom: "w-full starting:translate-y-[calc(100%+0.75rem)] data-[state=closed]:translate-y-[calc(100%+0.75rem)]",
  },
  title: "pe-10 text-lg font-medium",
  description: "mt-1.5 text-muted-foreground",
  body: "-mx-[var(--sheet-gutter,1.5rem)] mt-5 min-h-0 flex-1",
  bodyInner: "px-[var(--sheet-gutter,1.5rem)] py-1",
  footer: "mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4",
  close: "absolute top-5 end-5 flex size-7 cursor-pointer items-center justify-center rounded-item text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4",
} as const;
// @end

export type SheetProps = {
  title: string;
  description?: string;
  /** Which edge it slides in from. */
  side?: keyof typeof classes.side;
  trigger?: (props: Record<string, unknown>) => ReactNode;
  children?: ReactNode | ((close: () => void) => ReactNode);
  /** The actions, held at the bottom of the panel while the body scrolls. */
  footer?: ReactNode | ((close: () => void) => ReactNode);
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** It goes to the end of <body> (true), or stays where it is written. */
  portal?: boolean;
  className?: string;
};

/** <Sheet title="Filters" side="right" trigger={(props) => <Button {...props}>Filters</Button>} footer={(close) => <Button onClick={close}>Apply</Button>}>...</Sheet> */
export function Sheet({ title, description, side = "right", trigger, children, footer, open, defaultOpen, onOpenChange, portal = true, className }: SheetProps) {
  // Its own spot at the end of <body>; see the effect after the machine.
  const [host] = useState<HTMLElement | null>(() => (typeof document === "undefined" ? null : Object.assign(document.createElement("div"), { className: "contents" })));
  useEffect(() => {
    if (!host) return;
    document.body.append(host);
    return () => host.remove();
  }, [host]);
  const service = useMachine(zag.machine, { id: useId(), dir: useDir(), open, defaultOpen, onOpenChange: (d) => onOpenChange?.(d.open) });
  const api = zag.connect(service, normalizeProps);
  const close = () => api.setOpen(false);
  // Overlays share one z-index, so the one opened last must come last: a dialog opened
  // from a sheet goes over it, whichever was mounted first.
  useEffect(() => {
    if (api.open && host) document.body.append(host);
  }, [api.open, host]);
  // A blurred or transformed parent would hold the fixed backdrop inside itself, so it
  // goes to the end of <body>.
  const layer = (
    <div className={classes.layer}>
      <div {...api.getBackdropProps()} className={classes.backdrop} />
      <div {...api.getPositionerProps()} className={classes.positioner[side]}>
        <div {...api.getContentProps()} data-midone="sheet" className={cn(classes.content, classes.side[side], className)}>
          <h2 {...api.getTitleProps()} className={classes.title}>{title}</h2>
          {description && <p {...api.getDescriptionProps()} className={classes.description}>{description}</p>}
          {children && <ScrollArea fade className={classes.body}><div className={classes.bodyInner}>{typeof children === "function" ? children(close) : children}</div></ScrollArea>}
          {footer && <div className={classes.footer}>{typeof footer === "function" ? footer(close) : footer}</div>}
          <button {...api.getCloseTriggerProps()} aria-label="Close" className={classes.close}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
  return (
    <>
      {trigger?.(api.getTriggerProps())}
      {portal ? (host ? createPortal(layer, host) : null) : layer}
    </>
  );
}
