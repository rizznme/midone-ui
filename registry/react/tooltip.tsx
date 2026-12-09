import * as zag from "@zag-js/tooltip";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId, type ReactNode } from "react";
import { cn } from "./cn";

// @midone-classes popover (written by npm run sync from spec/popover.js: change them there)
const classes = {
  popover: {
    positioner: "z-50",
    content: "w-72 rounded-2xl border border-foreground/10 bg-background p-4 shadow-xl outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
    arrow: "[--arrow-size:10px] [--arrow-background:var(--color-background)]",
    tip: "border-s border-t border-foreground/10",
    title: "text-base font-medium",
    description: "mt-1 opacity-80",
    body: "mt-3",
  },
  tooltip: {
    positioner: "z-50",
    content: "max-w-xs rounded-xl border border-foreground/10 bg-background px-3 py-1.5 text-xs shadow-md/5 data-[state=open]:animate-in data-[state=open]:fade-in-0",
    arrow: "[--arrow-size:10px] [--arrow-background:var(--color-background)]",
    tip: "border-s border-t border-foreground/10",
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
  const service = useMachine(zag.machine, { id: useId(), openDelay, closeDelay: 100, positioning: { placement } });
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
