// Accordion: questions that open to their answers, divided by lines or as cards.
export const name = "accordion";

export const classes = {
  root: { default: "flex flex-col", boxed: "flex flex-col gap-3" },
  item: {
    default: "border-b border-foreground/10 last:border-b-transparent",
    boxed: "rounded-xl border border-foreground/10 bg-background bg-linear-to-b from-transparent to-foreground/3 px-4 shadow-md/5 dark:to-foreground/5",
  },
  trigger: "flex w-full cursor-pointer items-center gap-2 rounded-md py-4 text-start font-medium outline-none hover:underline focus-visible:ring-3 focus-visible:ring-foreground/15 data-disabled:cursor-not-allowed data-disabled:opacity-50",
  indicator: "ms-auto flex opacity-70 transition [&>svg]:size-4 data-[state=open]:rotate-180",
  content: "pb-4 opacity-80 data-[state=open]:animate-in data-[state=open]:fade-in-0",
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
