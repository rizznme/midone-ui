// Alert: a message in the Button's colors and looks, with an optional icon and close button.
import { surface } from "./_surface.js";
import { still } from "./_still.js";

export const name = "alert";

export const classes = {
  base: "relative isolate flex flex-col gap-1 rounded-box px-5 py-4 has-[>[data-part=icon]]:ps-14 has-[>[data-part=close]]:pe-14 before:absolute before:-z-1 before:rounded-[inherit]",
  ...still(surface()),
  icon: "absolute start-5 top-4 flex [&>svg]:size-5",
  title: "font-medium",
  // On a colored surface, so quieter by fading its own color.
  description: "opacity-80",
  close: "absolute end-3 top-3 flex size-7 cursor-pointer items-center justify-center rounded-item opacity-70 outline-none hover:bg-current/10 hover:opacity-100 focus-visible:ring-3 focus-visible:ring-current/20 [&>svg]:size-4",
};

export const combinations = (c) => Object.keys(c.look).flatMap((look) => Object.values(c.variant[look]).map((v) => [c.base, c.look[look], v]));

const X = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';

export const snippets = (c) => `<!-- alert; the close button removes it, take it out if it should stay -->
<div data-midone="alert" role="alert" class="${c.base} ${c.look.filled} ${c.variant.filled.primary}">
  <div data-part="title" class="${c.title}">Store is live</div>
  <div data-part="description" class="${c.description}">Buyers can order from now on.</div>
  <button data-part="close" type="button" aria-label="Close" onclick="this.closest('[data-midone=alert]').remove()" class="${c.close}">${X}</button>
</div>`;
