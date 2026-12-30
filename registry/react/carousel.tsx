import * as zag from "@zag-js/carousel";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId, type ReactNode } from "react";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes carousel (written by npm run sync from spec/carousel.js: change them there)
const classes = {
  root: "relative flex w-full flex-col gap-3",
  itemGroup: "overflow-hidden rounded-box",
  item: "relative overflow-hidden rounded-box [&>img]:size-full [&>img]:object-cover",
  control: "flex items-center justify-between gap-3",
  prev: "flex size-9 cursor-pointer items-center justify-center rounded-full border border-border bg-card shadow-control outline-none focus-visible:ring-3 focus-visible:ring-ring hover:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50 [&>svg]:size-4 rtl:[&>svg]:-scale-x-100",
  next: "flex size-9 cursor-pointer items-center justify-center rounded-full border border-border bg-card shadow-control outline-none focus-visible:ring-3 focus-visible:ring-ring hover:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50 [&>svg]:size-4 rtl:[&>svg]:-scale-x-100",
  indicatorGroup: "flex items-center gap-1.5",
  indicator: "h-1.5 w-4 cursor-pointer rounded-full bg-input transition-all outline-none focus-visible:ring-3 focus-visible:ring-ring data-current:w-8 data-current:bg-primary",
} as const;
// @end

export type CarouselProps = {
  slides: ReactNode[];
  slidesPerPage?: number;
  /** Space between slides, as CSS: "16px". */
  spacing?: string;
  loop?: boolean;
  autoplay?: boolean;
  onPageChange?: (page: number) => void;
  className?: string;
};

/** <Carousel slides={photos.map((p) => <img src={p.src} alt={p.alt} />)} loop /> */
export function Carousel({ slides, slidesPerPage = 1, spacing = "16px", loop, autoplay, onPageChange, className }: CarouselProps) {
  const service = useMachine(zag.machine, { id: useId(), dir: useDir(), slideCount: slides.length, slidesPerPage, spacing, loop, autoplay, onPageChange: (d) => onPageChange?.(d.page) });
  const api = zag.connect(service, normalizeProps);
  return (
    <div {...api.getRootProps()} data-midone="carousel" className={cn(classes.root, className)}>
      <div {...api.getItemGroupProps()} className={classes.itemGroup}>
        {slides.map((slide, index) => <div key={index} {...api.getItemProps({ index })} className={classes.item}>{slide}</div>)}
      </div>
      <div {...api.getControlProps()} className={classes.control}>
        <button {...api.getPrevTriggerProps()} className={classes.prev}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
        </button>
        <div {...api.getIndicatorGroupProps()} className={classes.indicatorGroup}>
          {api.pageSnapPoints.map((_, index) => <button key={index} {...api.getIndicatorProps({ index })} className={classes.indicator} />)}
        </div>
        <button {...api.getNextTriggerProps()} className={classes.next}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
        </button>
      </div>
    </div>
  );
}
