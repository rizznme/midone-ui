import * as zag from "@zag-js/popover";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId, type ReactNode } from "react";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes popover (written by npm run sync from spec/popover.js: change them there)
const classes = {
  popover: {
    positioner: "z-50",
    content: "w-72 p-4 rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-150 data-[state=closed]:duration-100",
    arrow: "[--arrow-size:10px] [--arrow-background:var(--color-popover)]",
    tip: "border-s border-t border-border",
    title: "text-base font-medium",
    description: "mt-1 text-muted-foreground",
    body: "mt-3",
  },
  tooltip: {
    positioner: "z-50",
    content: "max-w-xs rounded-control border border-border bg-popover text-foreground px-3 py-1.5 text-xs shadow-popup origin-(--transform-origin) transition-[opacity,scale,display] duration-100 ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:opacity-0",
    arrow: "[--arrow-size:10px] [--arrow-background:var(--color-popover)]",
    tip: "border-s border-t border-border",
  },
} as const;
// @end

export type PopoverProps = {
  /** The button that opens it: trigger={(props) => <Button {...props}>Share</Button>} */
  trigger: (props: Record<string, unknown>) => ReactNode;
  title?: string;
  description?: string;
  /** What it holds. Given `close`. */
  children?: ReactNode | ((close: () => void) => ReactNode);
  placement?: "top" | "bottom" | "left" | "right" | "bottom-start" | "bottom-end" | "top-start" | "top-end";
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
};

/** <Popover title="Share this store" trigger={(props) => <Button {...props}>Share</Button>}>{link}</Popover> */
export function Popover({ trigger, title, description, children, placement = "bottom", open, onOpenChange, className }: PopoverProps) {
  const service = useMachine(zag.machine, { id: useId(), dir: useDir(), open, positioning: { placement, strategy: "fixed" }, onOpenChange: (d) => onOpenChange?.(d.open) });
  const api = zag.connect(service, normalizeProps);
  const c = classes.popover;
  return (
    <>
      {trigger(api.getTriggerProps())}
      <div {...api.getPositionerProps()} className={c.positioner}>
        <div {...api.getContentProps()} data-midone="popover" className={cn(c.content, className)}>
          <div {...api.getArrowProps()} className={c.arrow}><div {...api.getArrowTipProps()} className={c.tip} /></div>
          {title && <div {...api.getTitleProps()} className={c.title}>{title}</div>}
          {description && <div {...api.getDescriptionProps()} className={c.description}>{description}</div>}
          {children && <div className={title || description ? c.body : undefined}>{typeof children === "function" ? children(() => api.setOpen(false)) : children}</div>}
        </div>
      </div>
    </>
  );
}
