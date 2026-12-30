// Date Picker: a date field that opens a calendar. The title switches the calendar from
// days to months to years. The field is Input's, the card is Select's. With range, two
// dates go in one field (start – end) and the days between are tinted.
import { classes as input } from "./input.js";
import { classes as select } from "./select.js";

import { focus, iconButton, popup } from "./_parts.js";
export const name = "date-picker";

const nav = `size-8 ${iconButton} data-disabled:cursor-not-allowed data-disabled:opacity-50 [&>svg]:size-4 rtl:[&>svg]:-scale-x-100`;
const cell = `flex cursor-pointer items-center justify-center rounded-item ${focus} hover:bg-accent data-selected:bg-primary data-selected:text-primary-foreground data-disabled:cursor-not-allowed data-disabled:opacity-50`;

export const classes = {
  root: select.root,
  label: select.label,
  control: "relative",
  input: `${input.input.base} pe-10`,
  size: input.input.size,
  trigger: `absolute inset-y-0 end-1.5 my-auto size-7 ${iconButton} [&>svg]:size-4`,
  positioner: select.positioner,
  content: `p-3 ${popup}`,
  view: "flex flex-col gap-2",
  viewControl: "flex items-center justify-between gap-1",
  prev: nav,
  next: nav,
  viewTrigger: `h-8 cursor-pointer rounded-item px-2.5 font-medium ${focus} hover:bg-accent`,
  table: "w-full border-collapse",
  tableHeader: "h-8 w-8 text-xs font-normal text-muted-foreground",
  tableCell: "p-px text-center",
  // Today in the primary color unless it is the picked day, which is filled with it.
  day: `${cell} mx-auto size-8 data-today:font-semibold data-today:not-data-selected:text-primary data-outside-range:text-muted-foreground data-in-range:not-data-selected:bg-primary/12 data-in-hover-range:not-data-selected:bg-primary/8`,
  rangeField: `flex w-full min-w-0 items-center gap-2 rounded-control border border-input bg-card ps-3 pe-10 shadow-control transition-shadow focus-within:ring-3 focus-within:ring-ring data-disabled:cursor-not-allowed data-disabled:opacity-50`,
  // Each date as wide as its text (10.5ch where field-sizing isn't supported), digits of equal
  // width: with w-full each input took half the field, leaving a gap after each date.
  rangeInput: "w-[10.5ch] min-w-0 bg-transparent tabular-nums outline-none field-sizing-content placeholder:text-muted-foreground supports-[field-sizing:content]:w-auto",
  rangeDash: "shrink-0 text-muted-foreground",
  // A range opens a wider card: quick ranges down the left, two months side by side.
  rangeLayout: "flex items-start gap-3",
  presets: "flex w-32 shrink-0 flex-col gap-0.5 border-e border-border pe-3",
  preset: `cursor-pointer rounded-item px-2.5 py-1.5 text-start ${focus} hover:bg-accent`,
  // items-start: a month with five weeks keeps its rows as tall as one with six.
  months: "flex items-start gap-5",
  cell: `${cell} h-10 w-16`,
};

export const combinations = (c) => Object.values(c.size).map((s) => [c.input, s]);

export const snippets = (c) => `<!-- date-picker: the calendar is written by date-picker.js. On the root: data-default-value
     (2026-12-24), data-min, data-max, data-locale (id-ID). The hidden input (name it) sends
     the date as 2026-12-24 in a form. -->
<div data-midone="date-picker" class="${c.root}">
  <label data-midone-part="label" class="${c.label}">Delivery date</label>
  <div data-midone-part="control" class="${c.control}">
    <input data-midone-part="input" class="${c.input} ${c.size.md}" />
    <button data-midone-part="trigger" class="${c.trigger}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg></button>
  </div>
  <div data-midone-part="positioner" class="${c.positioner}">
    <div data-midone-part="content" class="${c.content}"></div>
  </div>
  <input type="hidden" data-midone-part="value" name="delivery_date" />
</div>

<!-- A range: data-range on the root, two inputs in one field. The hidden input sends
     2026-12-01/2026-12-07. -->
<div data-midone="date-picker" data-range class="${c.root}">
  <label data-midone-part="label" class="${c.label}">Period</label>
  <div data-midone-part="control" class="${c.control}">
    <div class="${c.rangeField} ${c.size.md}">
      <input data-midone-part="input" class="${c.rangeInput}" /><span class="${c.rangeDash}">–</span><input data-midone-part="input" class="${c.rangeInput}" />
    </div>
    <button data-midone-part="trigger" class="${c.trigger}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg></button>
  </div>
  <div data-midone-part="positioner" class="${c.positioner}">
    <div data-midone-part="content" class="${c.content}"></div>
  </div>
  <input type="hidden" data-midone-part="value" name="period" />
</div>`;
