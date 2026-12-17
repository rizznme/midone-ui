// Sheet: a dialog that slides in from an edge of the screen.
import { classes as dialog } from "./dialog.js";

export const name = "sheet";

export const classes = {
  layer: "contents",
  backdrop: dialog.backdrop,
  positioner: {
    right: "fixed inset-0 z-70 flex justify-end p-3",
    left: "fixed inset-0 z-70 flex justify-start p-3",
    top: "fixed inset-0 z-70 flex flex-col justify-start p-3",
    bottom: "fixed inset-0 z-70 flex flex-col justify-end p-3",
  },
  content: "relative flex flex-col rounded-box border border-border bg-popover text-foreground px-6 pt-6 pb-7 shadow-popup outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:duration-300",
  side: {
    right: "h-full w-3/4 max-w-sm data-[state=open]:slide-in-from-right",
    left: "h-full w-3/4 max-w-sm data-[state=open]:slide-in-from-left",
    top: "w-full data-[state=open]:slide-in-from-top",
    bottom: "w-full data-[state=open]:slide-in-from-bottom",
  },
  title: "pe-10 text-lg font-medium",
  description: dialog.description,
  body: "mt-5 flex-1 overflow-y-auto",
  // The actions, held at the bottom of the panel: the body above them scrolls, they stay.
  footer: "mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4",
  close: dialog.close,
};

export const combinations = (c) => Object.values(c.side).map((s) => [c.content, s]);

const X = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';

export const snippets = (c) => `<!-- sheet, from the right; for another edge use that side's positioner and side classes.
     Anything with data-midone-close inside it closes it. The footer (optional) holds the actions
     at the bottom of the panel while the body scrolls. -->
<div data-midone="sheet">
  <button data-midone-part="trigger" type="button">Filters</button>
  <div data-midone-part="layer" class="${c.layer}">
  <div data-midone-part="backdrop" class="${c.backdrop}"></div>
  <div data-midone-part="positioner" class="${c.positioner.right}">
    <div data-midone-part="content" class="${c.content} ${c.side.right}">
      <h2 data-midone-part="title" class="${c.title}">Filters</h2>
      <p data-midone-part="description" class="${c.description}">Narrow the orders down.</p>
      <div class="${c.body}"></div>
      <div class="${c.footer}">
        <button type="button" data-midone-close>Apply</button>
      </div>
      <button data-midone-part="close" class="${c.close}">${X}</button>
    </div>
  </div>
  </div>
</div>`;
