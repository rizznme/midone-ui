import * as zag from "@zag-js/hover-card";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId, type ReactNode } from "react";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes hover-card (written by npm run sync from spec/hover-card.js: change them there)
const classes = {
  positioner: "z-50",
  content: "w-72 p-4 rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-150 data-[state=closed]:duration-100",
  arrow: "[--arrow-size:10px] [--arrow-background:var(--color-popover)]",
  tip: "border-s border-t border-border",
} as const;
// @end

export type HoverCardProps = {
  /** What it tells more about: trigger={(props) => <a {...props} href="/people/amara">Amara Nwosu</a>} */
  trigger: (props: Record<string, unknown>) => ReactNode;
  children: ReactNode;
  placement?: "top" | "bottom" | "left" | "right";
  /** Milliseconds of hovering before it opens. */
  openDelay?: number;
  className?: string;
};

/** <HoverCard trigger={(props) => <a {...props} href="/people/amara">Amara</a>}><PersonSummary id="amara" /></HoverCard> */
export function HoverCard({ trigger, children, placement = "bottom", openDelay = 500, className }: HoverCardProps) {
  const service = useMachine(zag.machine, { id: useId(), dir: useDir(), openDelay, closeDelay: 200, positioning: { placement, strategy: "fixed" } });
  const api = zag.connect(service, normalizeProps);
  return (
    <>
      {trigger(api.getTriggerProps())}
      <div {...api.getPositionerProps()} className={classes.positioner}>
        <div {...api.getContentProps()} data-midone="hover-card" className={cn(classes.content, className)}>
          <div {...api.getArrowProps()} className={classes.arrow}><div {...api.getArrowTipProps()} className={classes.tip} /></div>
          {children}
        </div>
      </div>
    </>
  );
}
