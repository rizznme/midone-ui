// Sheet: a dialog that slides in from an edge of the screen.
import { classes as dialog } from "./dialog.js";
import { holder } from "./_parts.js";
import { classes as sa } from "./scroll-area.js";

export const name = "sheet";

export const classes = {
  layer: "contents",
  backdrop: dialog.backdrop,
  positioner: {
    right: `fixed inset-0 z-70 flex justify-end p-3 ${holder} duration-300`,
    left: `fixed inset-0 z-70 flex justify-start p-3 ${holder} duration-300`,
    top: `fixed inset-0 z-70 flex flex-col justify-start p-3 ${holder} duration-300`,
    bottom: `fixed inset-0 z-70 flex flex-col justify-end p-3 ${holder} duration-300`,
  },
  content: "relative flex flex-col rounded-box border border-border bg-popover text-foreground px-6 pt-6 pb-7 shadow-popup outline-none transition-[opacity,translate,display] duration-300 ease-out transition-discrete starting:opacity-0 data-[state=closed]:opacity-0 data-[state=closed]:duration-200",
  side: {
    // Slides in from its edge, past the positioner's padding, and back out to it.
    right: "h-full w-3/4 max-w-sm starting:translate-x-[calc(100%+0.75rem)] data-[state=closed]:translate-x-[calc(100%+0.75rem)]",
    left: "h-full w-3/4 max-w-sm starting:-translate-x-[calc(100%+0.75rem)] data-[state=closed]:-translate-x-[calc(100%+0.75rem)]",
    top: "w-full starting:-translate-y-[calc(100%+0.75rem)] data-[state=closed]:-translate-y-[calc(100%+0.75rem)]",
    bottom: "w-full starting:translate-y-[calc(100%+0.75rem)] data-[state=closed]:translate-y-[calc(100%+0.75rem)]",
  },
  title: "pe-10 text-lg font-medium",
  description: dialog.description,
  // The body is a Scroll Area (with its fading edges), not the browser's scroll: it reaches into
  // the side padding so its thin bar runs down the panel's edge, clear of the content, and the
  // content keeps that padding inside (room for focus rings). A sheet with other side padding
  // sets --sheet-gutter to match.
  body: "-mx-[var(--sheet-gutter,1.5rem)] mt-5 min-h-0 flex-1",
  bodyInner: "px-[var(--sheet-gutter,1.5rem)] py-1",
  // The actions, held at the bottom of the panel: the body above them scrolls, they stay.
  footer: "mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4",
  close: dialog.close,
};

export const combinations = (c) => [...Object.values(c.side).map((s) => [c.content, s]), [sa.root, c.body]];

const X = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';

export const snippets = (c) => `<!-- sheet, from the right; for another edge use that side's positioner and side classes.
     Anything with data-midone-close inside it closes it. The footer (optional) holds the actions
     at the bottom of the panel while the body scrolls. initSheet starts the body's scroll area. -->
<div data-midone="sheet">
  <button data-midone-part="trigger" type="button">Filters</button>
  <div data-midone-part="layer" class="${c.layer}">
  <div data-midone-part="backdrop" class="${c.backdrop}"></div>
  <div data-midone-part="positioner" class="${c.positioner.right}">
    <div data-midone-part="content" class="${c.content} ${c.side.right}">
      <h2 data-midone-part="title" class="${c.title}">Filters</h2>
      <p data-midone-part="description" class="${c.description}">Narrow the orders down.</p>
      <div data-midone-part="body" data-midone="scroll-area" class="${sa.root} ${c.body}">
        <div data-midone-part="viewport" class="${sa.viewport}">
          <div data-midone-part="content" class="${sa.content}"><div class="${c.bodyInner}"></div></div>
        </div>
        <div data-midone-part="fade" class="${sa.fadeTop}"></div>
        <div data-midone-part="fade" class="${sa.fadeBottom}"></div>
        <div data-midone-part="scrollbar" data-orientation="vertical" class="${sa.scrollbar}"><div data-midone-part="thumb" class="${sa.thumb}"></div></div>
        <div data-midone-part="scrollbar" data-orientation="horizontal" class="${sa.scrollbar}"><div data-midone-part="thumb" class="${sa.thumb}"></div></div>
        <div data-midone-part="corner" class="${sa.corner}"></div>
      </div>
      <div class="${c.footer}">
        <button type="button" data-midone-close>Apply</button>
      </div>
      <button data-midone-part="close" aria-label="Close" class="${c.close}">${X}</button>
    </div>
  </div>
  </div>
</div>`;
