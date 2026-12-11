import * as zag from "@zag-js/dialog";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useEffect, useId, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "./cn";

// @midone-classes sheet (written by npm run sync from spec/sheet.js: change them there)
const classes = {
  layer: "contents",
  backdrop: "fixed inset-0 z-70 bg-overlay backdrop-blur-xs data-[state=open]:animate-in data-[state=open]:fade-in-0",
  positioner: {
    right: "fixed inset-0 z-70 flex justify-end p-3",
    left: "fixed inset-0 z-70 flex justify-start p-3",
    top: "fixed inset-0 z-70 flex flex-col justify-start p-3",
    bottom: "fixed inset-0 z-70 flex flex-col justify-end p-3",
  },
  content: "relative flex flex-col rounded-box border border-border bg-popover text-foreground px-6 pt-6 pb-7 shadow-popup outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:duration-300",
  side: {
    right: "h-full w-3/4 max-w-sm data-[state=open]:slide-in-from-right",
    left: "h-full w-3/4 max-w-sm data-[state=open]:slide-in-from-left",
    top: "w-full data-[state=open]:slide-in-from-top",
    bottom: "w-full data-[state=open]:slide-in-from-bottom",
  },
  title: "pe-6 text-lg font-medium",
  description: "mt-1.5 text-muted-foreground",
  body: "mt-5 flex-1 overflow-y-auto",
  close: "absolute -top-2 -end-2 flex size-8 cursor-pointer items-center justify-center rounded-full border border-border bg-popover text-muted-foreground shadow-control outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4",
} as const;
// @end

export type SheetProps = {
  title: string;
  description?: string;
  /** Which edge it slides in from. */
  side?: keyof typeof classes.side;
  trigger?: (props: Record<string, unknown>) => ReactNode;
  children?: ReactNode | ((close: () => void) => ReactNode);
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** It goes to the end of <body> (true), or stays where it is written. */
  portal?: boolean;
  className?: string;
};

/** <Sheet title="Filters" side="right" trigger={(props) => <Button {...props}>Filters</Button>}>...</Sheet> */
export function Sheet({ title, description, side = "right", trigger, children, open, defaultOpen, onOpenChange, portal = true, className }: SheetProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const service = useMachine(zag.machine, { id: useId(), open, defaultOpen, onOpenChange: (d) => onOpenChange?.(d.open) });
  const api = zag.connect(service, normalizeProps);
  const close = () => api.setOpen(false);
  // A blurred or transformed parent would hold the fixed backdrop inside itself, so it
  // goes to the end of <body>.
  const layer = (
    <div className={classes.layer}>
      <div {...api.getBackdropProps()} className={classes.backdrop} />
      <div {...api.getPositionerProps()} className={classes.positioner[side]}>
        <div {...api.getContentProps()} data-midone="sheet" className={cn(classes.content, classes.side[side], className)}>
          <h2 {...api.getTitleProps()} className={classes.title}>{title}</h2>
          {description && <p {...api.getDescriptionProps()} className={classes.description}>{description}</p>}
          {children && <div className={classes.body}>{typeof children === "function" ? children(close) : children}</div>}
          <button {...api.getCloseTriggerProps()} className={classes.close}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
          </button>
        </div>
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
