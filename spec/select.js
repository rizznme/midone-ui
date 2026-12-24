// Select: a field like Input that opens a card of options like Menu.
import { fieldSize, focus, item, popup } from "./_parts.js";

export const name = "select";

export const classes = {
  root: "flex w-full flex-col gap-2",
  label: "font-medium",
  control: "relative",
  trigger: `flex w-full cursor-pointer items-center gap-2 rounded-control border border-input bg-card px-3 text-start shadow-control transition-shadow ${focus} data-placeholder-shown:text-muted-foreground data-disabled:cursor-not-allowed data-disabled:opacity-50`,
  size: fieldSize,
  valueText: "flex-1 truncate",
  indicator: "flex shrink-0 text-muted-foreground transition-[rotate] duration-200 ease-out data-[state=open]:rotate-180 [&>svg]:size-4",
  positioner: "z-50",
  content: `max-h-72 min-w-(--reference-width) overflow-y-auto p-1.5 ${popup}`,
  item,
  itemText: "flex-1",
  itemIndicator: "flex text-primary [&>svg]:size-3.5",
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
