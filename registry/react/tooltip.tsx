import * as zag from "@zag-js/tooltip";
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

export type TooltipProps = {
  /** What it explains: trigger={(props) => <Button {...props}>Save</Button>} */
  trigger: (props: Record<string, unknown>) => ReactNode;
  content: ReactNode;
  placement?: "top" | "bottom" | "left" | "right";
  /** Milliseconds of hovering before it shows. */
  openDelay?: number;
  className?: string;
};

/** <Tooltip content="Saves without closing" trigger={(props) => <Button {...props}>Save</Button>} /> */
export function Tooltip({ trigger, content, placement = "top", openDelay = 300, className }: TooltipProps) {
  const service = useMachine(zag.machine, { id: useId(), dir: useDir(), openDelay, closeDelay: 100, positioning: { placement, strategy: "fixed" } });
  const api = zag.connect(service, normalizeProps);
  const c = classes.tooltip;
  return (
    <>
      {trigger(api.getTriggerProps())}
      <div {...api.getPositionerProps()} className={c.positioner}>
        <div {...api.getContentProps()} data-midone="tooltip" className={cn(c.content, className)}>
          <div {...api.getArrowProps()} className={c.arrow}><div {...api.getArrowTipProps()} className={c.tip} /></div>
          {content}
        </div>
      </div>
    </>
  );
}
