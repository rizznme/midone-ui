// Hover Card: more about a link or a name, on hovering or focusing it (a person's card behind
// their name, a page's preview behind its link). Zag's hover-card machine waits a moment before
// opening and keeps it open while the pointer moves into it.
import { popup } from "./_parts.js";

export const name = "hover-card";

export const classes = {
  positioner: "z-50",
  content: `w-72 p-4 ${popup}`,
  arrow: "[--arrow-size:10px] [--arrow-background:var(--color-popover)]",
  tip: "border-s border-t border-border",
};

export const combinations = () => [];

export const snippets = (c) => `<div data-midone="hover-card">
  <a data-midone-part="trigger" href="/people/amara">Amara Nwosu</a>
  <div data-midone-part="positioner" class="${c.positioner}">
    <div data-midone-part="content" class="${c.content}">
      <div data-midone-part="arrow" class="${c.arrow}"><div data-midone-part="arrow-tip" class="${c.tip}"></div></div>
      <p class="text-sm font-medium">Amara Nwosu</p>
      <p class="mt-1 text-[13px] text-muted-foreground">Head of finance, Lagos. Approves refunds over $500.</p>
    </div>
  </div>
</div>`;
