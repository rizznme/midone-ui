import * as zag from "@zag-js/scroll-area";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useEffect, useId, useRef, useState, type ReactNode, type CSSProperties, type MutableRefObject, type Ref, type UIEvent } from "react";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes scroll-area (written by npm run sync from spec/scroll-area.js: change them there)
const classes = {
  root: "relative overflow-hidden",
  viewport: "peer size-full outline-none [scrollbar-width:none] focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset [&::-webkit-scrollbar]:hidden",
  content: "",
  scrollbar: "pointer-events-none relative z-20 m-1 flex rounded-full bg-accent opacity-0 transition-opacity duration-150 data-hover:pointer-events-auto data-hover:opacity-100 data-scrolling:pointer-events-auto data-scrolling:opacity-100 data-scrolling:duration-0 data-[orientation=horizontal]:h-1.5 data-[orientation=vertical]:w-1.5 data-[orientation=horizontal]:[&:not([data-overflow-x])]:hidden data-[orientation=vertical]:[&:not([data-overflow-y])]:hidden",
  thumb: "rounded-[inherit] bg-muted-foreground/40 data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full",
  corner: "bg-transparent",
  fadeTop: "pointer-events-none absolute inset-x-0 top-0 z-10 h-10 bg-linear-to-b from-[var(--scroll-fade,var(--color-popover))] to-transparent opacity-0 transition-opacity duration-150 peer-[[data-overflow-y]:not([data-at-top])]:opacity-100",
  fadeBottom: "pointer-events-none absolute inset-x-0 bottom-0 z-10 h-10 bg-linear-to-t from-[var(--scroll-fade,var(--color-popover))] to-transparent opacity-0 transition-opacity duration-150 peer-[[data-overflow-y]:not([data-at-bottom])]:opacity-100",
} as const;
// @end

const FOCUSABLE = "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1']), [contenteditable='true']";

/** <ScrollArea className="h-72">{longList}</ScrollArea> */
/** <ScrollArea className="h-72" onScroll={...} viewportRef={ref}>...</ScrollArea>; viewportRef is the element that scrolls. */
/** <ScrollArea fade ...>: the top and bottom edges fade wherever the content runs on past them. */
export function ScrollArea({ children, className, style, onScroll, viewportRef, fade }: { children: ReactNode; className?: string; style?: CSSProperties; onScroll?: (event: UIEvent<HTMLDivElement>) => void; viewportRef?: Ref<HTMLDivElement>; fade?: boolean }) {
  const service = useMachine(zag.machine, { id: useId(), dir: useDir() });
  const api = zag.connect(service, normalizeProps);
  const rootProps = api.getRootProps();
  // Zag moves the thumb from the viewport's own scroll handler: a handler passed in runs after it, never in its place.
  const viewportProps = api.getViewportProps();
  // Keyboard scrolling: with nothing focusable inside (a long text), the viewport itself takes focus,
  // so arrows and Page Down reach it. With a link or a field inside it stays out of the tab order:
  // focus inside scrolls it already, and a dialog's first focus lands on its first field.
  const own = useRef<HTMLDivElement | null>(null);
  const [keyboard, setKeyboard] = useState(false);
  useEffect(() => {
    const el = own.current;
    if (!el) return;
    const check = () => setKeyboard(!el.querySelector(FOCUSABLE));
    check();
    const watch = new MutationObserver(check);
    watch.observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ["disabled", "tabindex", "href", "contenteditable"] });
    return () => watch.disconnect();
  }, []);
  const setRef = (node: HTMLDivElement | null) => {
    own.current = node;
    if (typeof viewportRef === "function") viewportRef(node);
    else if (viewportRef) (viewportRef as MutableRefObject<HTMLDivElement | null>).current = node;
  };
  return (
    // The root's own style carries the thumb's size (--thumb-height...); a style passed in adds to it.
    <div {...rootProps} data-midone="scroll-area" className={cn(classes.root, className)} style={{ ...(rootProps.style as CSSProperties | undefined), ...style }}>
      <div {...viewportProps} tabIndex={keyboard ? 0 : undefined} ref={setRef} className={classes.viewport} onScroll={(event) => { viewportProps.onScroll?.(event); onScroll?.(event); }}>
        <div {...api.getContentProps()} className={classes.content}>{children}</div>
      </div>
      {fade && <div data-midone-part="fade" className={classes.fadeTop} />}
      {fade && <div data-midone-part="fade" className={classes.fadeBottom} />}
      <div {...api.getScrollbarProps({ orientation: "vertical" })} className={classes.scrollbar}><div {...api.getThumbProps({ orientation: "vertical" })} className={classes.thumb} /></div>
      <div {...api.getScrollbarProps({ orientation: "horizontal" })} className={classes.scrollbar}><div {...api.getThumbProps({ orientation: "horizontal" })} className={classes.thumb} /></div>
      <div {...api.getCornerProps()} className={classes.corner} />
    </div>
  );
}
