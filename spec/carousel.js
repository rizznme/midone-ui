// Carousel: slides you move through with arrows, swipes or the pills under them.
import { focus } from "./_parts.js";

export const name = "carousel";

const round = `flex size-9 cursor-pointer items-center justify-center rounded-full border border-border bg-card shadow-control ${focus} hover:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50 [&>svg]:size-4`;
export const classes = {
  root: "relative flex w-full flex-col gap-3",
  itemGroup: "overflow-hidden rounded-box",
  item: "relative overflow-hidden rounded-box [&>img]:size-full [&>img]:object-cover",
  control: "flex items-center justify-between gap-3",
  prev: `${round} rtl:[&>svg]:-scale-x-100`,
  next: `${round} rtl:[&>svg]:-scale-x-100`,
  indicatorGroup: "flex items-center gap-1.5",
  indicator: `h-1.5 w-4 cursor-pointer rounded-full bg-input transition-all ${focus} data-current:w-8 data-current:bg-primary`,
};

export const combinations = () => [];

export const snippets = (c) => `<!-- carousel: one data-midone-part="item" per slide. On the root: data-loop, data-slides-per-page. -->
<div data-midone="carousel" class="${c.root}">
  <div data-midone-part="item-group" class="${c.itemGroup}">
    <div data-midone-part="item" class="${c.item}"><img src="/slide-1.jpg" alt="" /></div>
    <div data-midone-part="item" class="${c.item}"><img src="/slide-2.jpg" alt="" /></div>
  </div>
  <div data-midone-part="control" class="${c.control}">
    <button data-midone-part="prev" class="${c.prev}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg></button>
    <div data-midone-part="indicator-group" class="${c.indicatorGroup}"></div>
    <button data-midone-part="next" class="${c.next}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg></button>
  </div>
</div>`;
