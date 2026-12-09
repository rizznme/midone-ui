// Select: a field like Input that opens a card of options like Menu.
export const name = "select";

export const classes = {
  root: "flex w-full flex-col gap-2",
  label: "font-medium",
  control: "relative",
  trigger: "flex w-full cursor-pointer items-center gap-2 rounded-xl border border-foreground/15 bg-background px-3 text-start shadow-sm/5 backdrop-blur-lg outline-none transition-[color,box-shadow] focus-visible:border-foreground/30 focus-visible:ring-3 focus-visible:ring-foreground/10 data-placeholder-shown:text-foreground/60 data-disabled:cursor-not-allowed data-disabled:opacity-50",
  size: { sm: "h-8 text-xs", md: "h-9 text-sm", lg: "h-10 text-base", xl: "h-12 text-lg" },
  valueText: "flex-1 truncate",
  indicator: "flex shrink-0 opacity-60 transition data-[state=open]:rotate-180 [&>svg]:size-4",
  positioner: "z-50",
  content: "max-h-72 min-w-(--reference-width) overflow-y-auto rounded-2xl border border-foreground/10 bg-background p-1.5 shadow-xl outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
  item: "flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-1.5 outline-none select-none data-highlighted:bg-foreground/5 data-disabled:cursor-not-allowed data-disabled:opacity-50",
  itemText: "flex-1",
  itemIndicator: "flex opacity-70 [&>svg]:size-3.5",
};

export const combinations = (c) => Object.values(c.size).map((s) => [c.trigger, s]);

const CHEVRON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
const CHECK = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';

export const snippets = (c) => `<!-- select: one data-midone-part="item" per option, with its data-value; data-disabled turns one off.
     The hidden <select> carries the value in a form; give it the name. -->
<div data-midone="select" data-placeholder="Pick a plan" class="${c.root}">
  <label data-midone-part="label" class="${c.label}">Plan</label>
  <div data-midone-part="control" class="${c.control}">
    <button data-midone-part="trigger" class="${c.trigger} ${c.size.md}">
      <span data-midone-part="value-text" class="${c.valueText}"></span>
      <span data-midone-part="indicator" class="${c.indicator}">${CHEVRON}</span>
    </button>
  </div>
  <div data-midone-part="positioner" class="${c.positioner}">
    <div data-midone-part="content" class="${c.content}">
      <div data-midone-part="item" data-value="monthly" class="${c.item}"><span data-midone-part="item-text" class="${c.itemText}">Monthly</span><span data-midone-part="item-indicator" class="${c.itemIndicator}">${CHECK}</span></div>
      <div data-midone-part="item" data-value="yearly" class="${c.item}"><span data-midone-part="item-text" class="${c.itemText}">Yearly</span><span data-midone-part="item-indicator" class="${c.itemIndicator}">${CHECK}</span></div>
    </div>
  </div>
  <select data-midone-part="hidden-select" name="plan"></select>
</div>`;
