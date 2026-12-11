import * as zag from "@zag-js/scroll-area";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId, type ReactNode, type CSSProperties, type Ref, type UIEvent } from "react";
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
/** <ScrollArea className="h-72" onScroll={...} viewportRef={ref}>...</ScrollArea>; viewportRef is the element that scrolls. */
export function ScrollArea({ children, className, style, onScroll, viewportRef }: { children: ReactNode; className?: string; style?: CSSProperties; onScroll?: (event: UIEvent<HTMLDivElement>) => void; viewportRef?: Ref<HTMLDivElement> }) {
  const service = useMachine(zag.machine, { id: useId() });
  const api = zag.connect(service, normalizeProps);
  const rootProps = api.getRootProps();
  return (
    // The root's own style carries the thumb's size (--thumb-height...); a style passed in adds to it.
    <div {...rootProps} data-midone="scroll-area" className={cn(classes.root, className)} style={{ ...(rootProps.style as CSSProperties | undefined), ...style }}>
      <div {...api.getViewportProps()} ref={viewportRef} className={classes.viewport} onScroll={onScroll}>
        <div {...api.getContentProps()} className={classes.content}>{children}</div>
      </div>
      <div {...api.getScrollbarProps({ orientation: "vertical" })} className={classes.scrollbar}><div {...api.getThumbProps({ orientation: "vertical" })} className={classes.thumb} /></div>
      <div {...api.getScrollbarProps({ orientation: "horizontal" })} className={classes.scrollbar}><div {...api.getThumbProps({ orientation: "horizontal" })} className={classes.thumb} /></div>
      <div {...api.getCornerProps()} className={classes.corner} />
    </div>
  );
}
