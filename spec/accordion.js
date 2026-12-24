// Accordion: questions that open to their answers, divided by lines or as cards.
import { card, focus } from "./_parts.js";

export const name = "accordion";

export const classes = {
  root: { default: "flex flex-col", boxed: "flex flex-col gap-3" },
  item: {
    default: "border-b border-border last:border-b-transparent",
    boxed: `${card} px-4`,
  },
  trigger: `flex w-full cursor-pointer items-center gap-2 rounded-item py-4 text-start font-medium ${focus} hover:underline data-disabled:cursor-not-allowed data-disabled:opacity-50`,
  indicator: "ms-auto flex text-muted-foreground transition-[rotate] duration-200 ease-out [&>svg]:size-4 data-[state=open]:rotate-180",
  // Opens to its height and closes back (where the browser can ease to and from auto height;
  // elsewhere it fades).
  content: "overflow-hidden pb-4 text-muted-foreground [interpolate-size:allow-keywords] transition-[height,opacity,padding-bottom,display] duration-250 ease-out transition-discrete starting:h-0 starting:pb-0 starting:opacity-0 data-[state=closed]:h-0 data-[state=closed]:pb-0 data-[state=closed]:opacity-0 data-[state=closed]:duration-200",
};

export const combinations = () => [];

const CHEVRON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';

export const snippets = (c) => `<!-- accordion: one item per question, its value in data-value. On the root: data-multiple
     (several open at once), data-default-value="shipping" (open at first). Boxed: use the boxed classes. -->
<div data-midone="accordion" class="${c.root.default}">
  <div data-midone-part="item" data-value="shipping" class="${c.item.default}">
    <button data-midone-part="trigger" class="${c.trigger}">How long does shipping take?<span data-midone-part="indicator" class="${c.indicator}">${CHEVRON}</span></button>
    <div data-midone-part="content" class="${c.content}">Two to four days in Java, a week elsewhere.</div>
  </div>
  <div data-midone-part="item" data-value="returns" class="${c.item.default}">
    <button data-midone-part="trigger" class="${c.trigger}">Can I return an order?<span data-midone-part="indicator" class="${c.indicator}">${CHEVRON}</span></button>
    <div data-midone-part="content" class="${c.content}">Within 14 days, unworn and with its tags.</div>
  </div>
</div>`;
