import * as zag from "@zag-js/dialog";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useEffect, useId, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "./cn";
import { ScrollArea } from "./scroll-area";

import { useDir } from "./dir";
// @midone-classes dialog (written by npm run sync from spec/dialog.js: change them there)
const classes = {
  layer: "contents",
  backdrop: "fixed inset-0 z-70 bg-overlay backdrop-blur-xs transition-[opacity,display] duration-200 ease-out transition-discrete starting:opacity-0 data-[state=closed]:opacity-0 data-[state=closed]:duration-150",
  positioner: "fixed inset-0 z-70 flex items-center justify-center p-4 transition-[display] transition-discrete duration-200",
  content: "relative w-full max-w-lg px-6 pt-6 pb-7 rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-200 starting:translate-y-2 data-[state=closed]:translate-y-1 data-[state=closed]:duration-150",
  title: "pe-10 text-base font-medium",
  description: "mt-1.5 text-muted-foreground",
  body: "-mx-6 mt-5 [&>[data-part=viewport]]:max-h-[calc(100dvh-12rem)]",
  bodyInner: "px-6 py-1",
  close: "absolute top-5 end-5 flex size-7 cursor-pointer items-center justify-center rounded-item text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4",
} as const;
// @end

export type DialogProps = {
  title: string;
  description?: string;
  /** The button that opens it: trigger={(props) => <Button {...props}>Delete</Button>} */
  trigger?: (props: Record<string, unknown>) => ReactNode;
  /** What it holds. Given `close` so a Cancel button can close it. */
  children?: ReactNode | ((close: () => void) => ReactNode);
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** It goes to the end of <body> (true), or stays where it is written. */
  portal?: boolean;
  className?: string;
};

/**
 * <Dialog title="Delete this file?" trigger={(props) => <Button {...props}>Delete</Button>}>
 *   {(close) => <Button onClick={close}>Cancel</Button>}
 * </Dialog>
 */
export function Dialog({ title, description, trigger, children, open, defaultOpen, onOpenChange, portal = true, className }: DialogProps) {
  // Its own spot at the end of <body>; see the effect after the machine.
  const [host] = useState<HTMLElement | null>(() => (typeof document === "undefined" ? null : Object.assign(document.createElement("div"), { className: "contents" })));
  useEffect(() => {
    if (!host) return;
    document.body.append(host);
    return () => host.remove();
  }, [host]);
  const service = useMachine(zag.machine, {
    id: useId(), dir: useDir(),
    open,
    defaultOpen,
    onOpenChange: (details) => onOpenChange?.(details.open),
  });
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
      <div {...api.getPositionerProps()} className={classes.positioner}>
        <div {...api.getContentProps()} data-midone="dialog" className={cn(classes.content, className)}>
          <h2 {...api.getTitleProps()} className={classes.title}>{title}</h2>
          {description && <p {...api.getDescriptionProps()} className={classes.description}>{description}</p>}
          {children && <ScrollArea fade className={classes.body}><div className={classes.bodyInner}>{typeof children === "function" ? children(close) : children}</div></ScrollArea>}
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
