// Alert: a message in the Button's colors and looks, with an optional icon and close button.
import { surface } from "./_surface.js";
import { still } from "./_still.js";

export const name = "alert";

// An alert is a wide surface, so the outline tint that suits a small button or badge reads
// loud on it in dark mode: there it is calmed to a 6% fill and a 20% edge.
const surfaces = still(surface());
for (const [v, cls] of Object.entries(surfaces.variant.outline)) {
  if (v !== "ghost") surfaces.variant.outline[v] = `${cls} dark:before:bg-${v}/6 dark:before:border-${v}/20`;
}
// On a tint or on the page (outline, text), title and description stay in the alert's one
// hue and differ by contrast: the title a deeper shade (mixed toward the text color), the
// description fainter (its own 80%) and smaller. Never grey on a colored surface. On a solid color (filled, flat)
// both are the color's own text, the description faded.
const BODY = "[&>[data-part=title]]:text-[color-mix(in_oklab,currentColor_70%,var(--color-foreground))]";
surfaces.look.outline = `${surfaces.look.outline} ${BODY}`;
surfaces.look.text = `${surfaces.look.text} ${BODY}`;

export const classes = {
  // A two-column grid so the icon sits on the title's line, sized like the text, and
  // everything below starts at the alert's own edge instead of hanging off the icon.
  base: "relative isolate grid grid-cols-[auto_minmax(0,1fr)] gap-x-2.5 gap-y-1 rounded-box px-5 py-4 has-[>[data-part=close]]:pe-14 before:absolute before:-z-1 before:rounded-[inherit]",
  ...surfaces,
  icon: "flex h-[1lh] items-center [&>svg]:size-4",
  // Full width, except right after the icon: then it shares the icon's line.
  title: "col-span-full font-medium [[data-part=icon]+&]:col-span-1",
  // On a colored surface, so quieter by fading its own color.
  description: "col-span-full text-[0.8125rem] opacity-80 [[data-part=icon]+&]:col-span-1",
  // The fix for what the alert says, under it at full strength (not faded like the text).
  actions: "col-span-full mt-2 flex flex-wrap gap-2",
  close: "absolute end-3 top-3 flex size-7 cursor-pointer items-center justify-center rounded-item opacity-70 outline-none hover:bg-current/10 hover:opacity-100 focus-visible:ring-3 focus-visible:ring-current/20 [&>svg]:size-4",
};

export const combinations = (c) => Object.keys(c.look).flatMap((look) => Object.values(c.variant[look]).map((v) => [c.base, c.look[look], v]));

const X = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';

const TRI = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>';

export const snippets = (c) => `<!-- alert; the close button removes it, take it out if it should stay -->
<div data-midone="alert" role="alert" class="${c.base} ${c.look.filled} ${c.variant.filled.primary}">
  <div data-part="title" class="${c.title}">Store is live</div>
  <div data-part="description" class="${c.description}">Buyers can order from now on.</div>
  <button data-part="close" type="button" aria-label="Close" onclick="this.closest('[data-midone=alert]').remove()" class="${c.close}">${X}</button>
</div>

<!-- alert with an icon on the title's line and the buttons that fix it (classes from button.js) -->
<div data-midone="alert" role="alert" class="${c.base} ${c.look.outline} ${c.variant.outline.danger}">
  <span data-part="icon" class="${c.icon}">${TRI}</span>
  <div data-part="title" class="${c.title}">1 invoice is overdue: $214.92</div>
  <div data-part="description" class="${c.description}">Their card was declined. Retry once they've topped up, or send a link to change card.</div>
  <div data-part="actions" class="${c.actions}">
    <button type="button" data-midone="button" class="...">Retry payment</button>
    <button type="button" data-midone="button" class="...">Send card link</button>
  </div>
</div>`;
