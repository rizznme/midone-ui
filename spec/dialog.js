// Dialog: a dimmed backdrop and a centered card, closed by a quiet icon button beside its title.
import { holder, overlay, popupLook, popupMotion } from "./_parts.js";
import { classes as sa } from "./scroll-area.js";

export const name = "dialog";

export const classes = {
  layer: "contents",
  backdrop: overlay,
  positioner: `fixed inset-0 z-70 flex items-center justify-center p-4 ${holder} duration-200`,
  // Rises a little as it grows in, a dialog being bigger than a popup.
  content: `relative w-full max-w-lg px-6 pt-6 pb-7 ${popupLook} ${popupMotion} duration-200 starting:translate-y-2 data-[state=closed]:translate-y-1 data-[state=closed]:duration-150`,
  title: "pe-10 text-base font-medium",
  description: "mt-1.5 text-muted-foreground",
  // The body is a Scroll Area with fading edges: a form taller than the screen scrolls inside the
  // dialog, its thin bar at the dialog's edge, so the dialog itself never runs off screen.
  body: "-mx-6 mt-5 [&>[data-part=viewport]]:max-h-[calc(100dvh-12rem)]",
  bodyInner: "px-6 py-1",
  // Inside the card, level with the title: a plain icon that only fills on hover. A round
  // button riding the card's corner read like a promo pop-up, not a form.
  close: "absolute top-5 end-5 flex size-7 cursor-pointer items-center justify-center rounded-item text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4",
};

export const combinations = (c) => [[sa.root, c.body]];

const X = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';

export const snippets = (c) => `<!-- dialog: anything with data-midone-close inside it closes it; initDialog starts the body's scroll area -->
<div data-midone="dialog">
  <button data-midone-part="trigger" type="button">Delete file</button>
  <div data-midone-part="layer" class="${c.layer}">
  <div data-midone-part="backdrop" class="${c.backdrop}"></div>
  <div data-midone-part="positioner" class="${c.positioner}">
    <div data-midone-part="content" class="${c.content}">
      <h2 data-midone-part="title" class="${c.title}">Delete this file?</h2>
      <p data-midone-part="description" class="${c.description}">It goes for good, with its history.</p>
      <div data-midone-part="body" data-midone="scroll-area" class="${sa.root} ${c.body}">
        <div data-midone-part="viewport" class="${sa.viewport}">
          <div data-midone-part="content" class="${sa.content}"><div class="${c.bodyInner}">
            <button type="button" data-midone-close>Cancel</button>
            <button type="button" data-midone-close>Delete</button>
          </div></div>
        </div>
        <div data-midone-part="fade" class="${sa.fadeTop}"></div>
        <div data-midone-part="fade" class="${sa.fadeBottom}"></div>
        <div data-midone-part="scrollbar" data-orientation="vertical" class="${sa.scrollbar}"><div data-midone-part="thumb" class="${sa.thumb}"></div></div>
        <div data-midone-part="scrollbar" data-orientation="horizontal" class="${sa.scrollbar}"><div data-midone-part="thumb" class="${sa.thumb}"></div></div>
        <div data-midone-part="corner" class="${sa.corner}"></div>
      </div>
      <button data-midone-part="close" aria-label="Close" class="${c.close}">${X}</button>
    </div>
  </div>
  </div>
</div>`;
