// Dialog: a dimmed backdrop and a centered card with a round close button on its corner.
import { overlay, popup } from "./_parts.js";

export const name = "dialog";

export const classes = {
  layer: "contents",
  backdrop: overlay,
  positioner: "fixed inset-0 z-70 flex items-center justify-center p-4",
  content: `relative w-full max-w-lg px-6 pt-6 pb-7 ${popup}`,
  title: "pe-6 text-base font-medium",
  description: "mt-1.5 text-muted-foreground",
  body: "mt-5",
  close: "absolute -top-2 -end-2 flex size-8 cursor-pointer items-center justify-center rounded-full border border-border bg-popover text-muted-foreground shadow-control outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4",
};

export const combinations = () => [];

const X = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';

export const snippets = (c) => `<!-- dialog: anything with data-midone-close inside it closes it -->
<div data-midone="dialog">
  <button data-midone-part="trigger" type="button">Delete file</button>
  <div data-midone-part="layer" class="${c.layer}">
  <div data-midone-part="backdrop" class="${c.backdrop}"></div>
  <div data-midone-part="positioner" class="${c.positioner}">
    <div data-midone-part="content" class="${c.content}">
      <h2 data-midone-part="title" class="${c.title}">Delete this file?</h2>
      <p data-midone-part="description" class="${c.description}">It goes for good, with its history.</p>
      <div class="${c.body}">
        <button type="button" data-midone-close>Cancel</button>
        <button type="button" data-midone-close>Delete</button>
      </div>
      <button data-midone-part="close" class="${c.close}">${X}</button>
    </div>
  </div>
  </div>
</div>`;
