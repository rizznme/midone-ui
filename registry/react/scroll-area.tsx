import * as zag from "@zag-js/scroll-area";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId, type ReactNode } from "react";
import { cn } from "./cn";

// @midone-classes scroll-area (written by npm run sync from spec/scroll-area.js: change them there)
const classes = {
  root: "relative overflow-hidden",
  viewport: "size-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
  content: "",
  scrollbar: "pointer-events-none relative m-1 flex rounded-full bg-accent opacity-0 transition-opacity duration-150 data-hover:pointer-events-auto data-hover:opacity-100 data-scrolling:pointer-events-auto data-scrolling:opacity-100 data-scrolling:duration-0 data-[orientation=horizontal]:h-1.5 data-[orientation=vertical]:w-1.5 data-[orientation=horizontal]:[&:not([data-overflow-x])]:hidden data-[orientation=vertical]:[&:not([data-overflow-y])]:hidden",
  thumb: "rounded-[inherit] bg-muted-foreground/40 data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full",
  corner: "bg-transparent",
} as const;
// @end

/** <ScrollArea className="h-72">{longList}</ScrollArea> */
export function ScrollArea({ children, className }: { children: ReactNode; className?: string }) {
  const service = useMachine(zag.machine, { id: useId() });
  const api = zag.connect(service, normalizeProps);
  return (
    <div {...api.getRootProps()} data-midone="scroll-area" className={cn(classes.root, className)}>
      <div {...api.getViewportProps()} className={classes.viewport}>
        <div {...api.getContentProps()} className={classes.content}>{children}</div>
      </div>
      <div {...api.getScrollbarProps({ orientation: "vertical" })} className={classes.scrollbar}><div {...api.getThumbProps({ orientation: "vertical" })} className={classes.thumb} /></div>
      <div {...api.getScrollbarProps({ orientation: "horizontal" })} className={classes.scrollbar}><div {...api.getThumbProps({ orientation: "horizontal" })} className={classes.thumb} /></div>
      <div {...api.getCornerProps()} className={classes.corner} />
    </div>
  );
}
