// Date Picker: a date field that opens a calendar. The title switches the calendar from
// days to months to years. The field is Input's, the card is Select's.
import { classes as input } from "./input.js";
import { classes as select } from "./select.js";

export const name = "date-picker";

const nav = "flex size-8 cursor-pointer items-center justify-center rounded-lg outline-none hover:bg-foreground/5 focus-visible:ring-3 focus-visible:ring-foreground/15 data-disabled:cursor-not-allowed data-disabled:opacity-40 [&>svg]:size-4";
const cell = "flex cursor-pointer items-center justify-center rounded-lg outline-none hover:bg-foreground/5 focus-visible:ring-3 focus-visible:ring-foreground/15 data-selected:bg-primary data-selected:text-primary-foreground! data-disabled:cursor-not-allowed data-disabled:opacity-30";

export const classes = {
  root: select.root,
  label: select.label,
  control: "relative",
  input: `${input.input.base} pe-10`,
  size: input.input.size,
  trigger: "absolute inset-y-0 end-1.5 my-auto flex size-7 cursor-pointer items-center justify-center rounded-lg opacity-60 outline-none hover:bg-foreground/5 hover:opacity-100 focus-visible:ring-3 focus-visible:ring-foreground/15 [&>svg]:size-4",
  positioner: select.positioner,
  content: "rounded-2xl border border-foreground/10 bg-background p-3 shadow-xl outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
  view: "flex flex-col gap-2",
  viewControl: "flex items-center justify-between gap-1",
  prev: nav,
  next: nav,
  viewTrigger: "h-8 cursor-pointer rounded-lg px-2.5 font-medium outline-none hover:bg-foreground/5 focus-visible:ring-3 focus-visible:ring-foreground/15",
  table: "w-full border-collapse",
  tableHeader: "h-8 w-9 text-xs font-normal opacity-60",
  tableCell: "p-0.5 text-center",
  // Today in the primary color, the picked day filled with it; days of other months faded.
  day: `${cell} mx-auto size-9 data-today:font-semibold data-today:text-primary data-outside-range:opacity-40`,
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
</div>`;
