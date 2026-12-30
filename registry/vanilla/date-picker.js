// Date Picker for plain HTML, Laravel Blade and Django. Copy the markup from
// date-picker.html, then start it; the calendar inside is written for you:
//
//   import { initDatePicker } from "./date-picker.js";
//   document.querySelectorAll('[data-midone="date-picker"]').forEach((el) => initDatePicker(el));
//
// On the root: data-default-value ("2026-12-24"), data-min, data-max, data-locale ("id-ID"),
// data-disabled. The hidden data-midone-part="value" input sends the date as 2026-12-24.
import * as zag from "@zag-js/date-picker";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";

// @midone-classes date-picker (written by npm run sync from spec/date-picker.js: change them there)
const classes = {
  root: "flex w-full flex-col gap-2",
  label: "font-medium",
  control: "relative",
  input: "flex w-full min-w-0 rounded-control border border-input bg-card px-3 shadow-control transition-[box-shadow,border-color] duration-150 ease-out outline-none placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring aria-invalid:border-danger aria-invalid:ring-danger/20 disabled:cursor-not-allowed disabled:opacity-50 file:me-3 file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground pe-10",
  size: {
    sm: "h-8 text-xs",
    md: "h-9 text-sm",
    lg: "h-10 text-base",
    xl: "h-12 text-lg",
  },
  trigger: "absolute inset-y-0 end-1.5 my-auto size-7 flex cursor-pointer items-center justify-center rounded-item text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4",
  positioner: "z-50",
  content: "p-3 rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-150 data-[state=closed]:duration-100",
  view: "flex flex-col gap-2",
  viewControl: "flex items-center justify-between gap-1",
  prev: "size-8 flex cursor-pointer items-center justify-center rounded-item text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring data-disabled:cursor-not-allowed data-disabled:opacity-50 [&>svg]:size-4 rtl:[&>svg]:-scale-x-100",
  next: "size-8 flex cursor-pointer items-center justify-center rounded-item text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring data-disabled:cursor-not-allowed data-disabled:opacity-50 [&>svg]:size-4 rtl:[&>svg]:-scale-x-100",
  viewTrigger: "h-8 cursor-pointer rounded-item px-2.5 font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring hover:bg-accent",
  table: "w-full border-collapse",
  tableHeader: "h-8 w-8 text-xs font-normal text-muted-foreground",
  tableCell: "p-px text-center",
  day: "flex cursor-pointer items-center justify-center rounded-item outline-none focus-visible:ring-3 focus-visible:ring-ring hover:bg-accent data-selected:bg-primary data-selected:text-primary-foreground data-disabled:cursor-not-allowed data-disabled:opacity-50 mx-auto size-8 data-today:font-semibold data-today:not-data-selected:text-primary data-outside-range:text-muted-foreground data-in-range:not-data-selected:bg-primary/12 data-in-hover-range:not-data-selected:bg-primary/8",
  rangeField: "flex w-full min-w-0 items-center gap-2 rounded-control border border-input bg-card ps-3 pe-10 shadow-control transition-shadow focus-within:ring-3 focus-within:ring-ring data-disabled:cursor-not-allowed data-disabled:opacity-50",
  rangeInput: "w-[10.5ch] min-w-0 bg-transparent tabular-nums outline-none field-sizing-content placeholder:text-muted-foreground supports-[field-sizing:content]:w-auto",
  rangeDash: "shrink-0 text-muted-foreground",
  rangeLayout: "flex items-start gap-3",
  presets: "flex w-32 shrink-0 flex-col gap-0.5 border-e border-border pe-3",
  preset: "cursor-pointer rounded-item px-2.5 py-1.5 text-start outline-none focus-visible:ring-3 focus-visible:ring-ring hover:bg-accent",
  months: "flex items-start gap-5",
  cell: "flex cursor-pointer items-center justify-center rounded-item outline-none focus-visible:ring-3 focus-visible:ring-ring hover:bg-accent data-selected:bg-primary data-selected:text-primary-foreground data-disabled:cursor-not-allowed data-disabled:opacity-50 h-10 w-16",
};
// @end

export { classes };

const ARROWS = {
  prev: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6" /></svg>`,
  next: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6" /></svg>`,
};

// The quick ranges a range picker offers.
const PRESETS = [{ value: "last7Days", label: "Last 7 days" }, { value: "last30Days", label: "Last 30 days" }, { value: "thisMonth", label: "This month" }, { value: "lastMonth", label: "Last month" }, { value: "thisYear", label: "This year" }, { value: "lastYear", label: "Last year" }];

let count = 0;

/** Starts the date picker in `root` (a <div data-midone="date-picker">). Returns a function that stops it. */
export function initDatePicker(root, { onValueChange } = {}) {
  const part = (name) => root.querySelector(`[data-midone-part="${name}"]`);
  const data = root.dataset;
  const hidden = part("value");
  // data-range: two inputs in one field; dates go out as 2026-12-01/2026-12-07.
  const range = root.hasAttribute("data-range");
  const inputs = [...root.querySelectorAll('[data-midone-part="input"]')];
  const toDates = (v) => (v ? v.split("/").filter(Boolean).map((d) => zag.parse(d)) : []);
  const fromDates = (d) => (range ? (d.length ? `${d[0]}/${d[1] ?? ""}` : null) : (d[0]?.toString() ?? null));
  const service = new VanillaMachine(zag.machine, {
    id: root.id || `midone-date-picker-${++count}`,
    dir: document.documentElement.getAttribute("dir") === "rtl" ? "rtl" : "ltr",
    // Fixed, so a list opened inside a scrolling dialog or sheet isn't cut off by it.
    positioning: { strategy: "fixed" },
    selectionMode: range ? "range" : "single",
    numOfMonths: range ? 2 : 1,
    defaultValue: data.defaultValue ? toDates(data.defaultValue) : undefined,
    min: data.min ? zag.parse(data.min) : undefined,
    max: data.max ? zag.parse(data.max) : undefined,
    locale: data.locale,
    disabled: root.hasAttribute("data-disabled"),
    onValueChange: (d) => {
      const iso = fromDates(d.value);
      if (hidden) hidden.value = iso ?? "";
      onValueChange?.(iso);
    },
  });
  if (hidden) hidden.value = data.defaultValue ?? "";

  // Every element of the calendar with the props it takes, spread again on each render.
  // The rows are written again only when the month or decade on show changes, so buttons
  // keep their clicks and focus.
  let parts = [];
  const make = (tag, className, props, into) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    parts.push([el, props]);
    into?.append(el);
    return el;
  };
  const views = ["day", "month", "year"].map((view) => {
    const el = make("div", classes.view, (api) => api.getViewProps({ view }));
    const bar = make("div", classes.viewControl, (api) => api.getViewControlProps({ view }), el);
    make("button", classes.prev, (api) => api.getPrevTriggerProps({ view }), bar).innerHTML = ARROWS.prev;
    const title = make("button", classes.viewTrigger, (api) => api.getViewTriggerProps({ view }), bar);
    make("button", classes.next, (api) => api.getNextTriggerProps({ view }), bar).innerHTML = ARROWS.next;
    const columns = view === "day" ? undefined : 4;
    const table = make("table", classes.table, (api) => api.getTableProps({ view, columns }), el);
    const body = make("tbody", "", (api) => api.getTableBodyProps({ view }));
    return { view, el, title, table, body, key: "", rows: [] };
  });
  const [day] = views;
  const head = make("thead", "", (api) => api.getTableHeadProps({ view: "day" }));
  day.table.append(head, day.body);
  views[1].table.append(views[1].body);
  views[2].table.append(views[2].body);
  const headRow = make("tr", "", (api) => api.getTableRowProps({ view: "day" }), head);
  const weekdays = (row, api) =>
    row.append(
      ...api.weekDays.map((d) => {
        const th = make("th", classes.tableHeader, (a) => a.getTableHeaderProps({ view: "day" }));
        th.textContent = d.short;
        return th;
      }),
    );

  // A range: the next month beside this one, and the quick ranges down the left.
  let second = null;
  const content = part("content");
  if (range) {
    const months = document.createElement("div");
    months.className = classes.months;
    day.el.append(months);
    const table = make("table", classes.table, (api) => api.getTableProps({ view: "day" }), months);
    months.prepend(day.table);
    const head2 = make("thead", "", (api) => api.getTableHeadProps({ view: "day" }), table);
    const body = make("tbody", "", (api) => api.getTableBodyProps({ view: "day" }), table);
    second = { view: "day", body, headRow: make("tr", "", (api) => api.getTableRowProps({ view: "day" }), head2), key: "", rows: [] };
    const presets = document.createElement("div");
    presets.className = classes.presets;
    for (const p of PRESETS) make("button", classes.preset, (api) => api.getPresetTriggerProps({ value: p.value }), presets).textContent = p.label;
    content.classList.add(...classes.rangeLayout.split(" "));
    content.replaceChildren(presets, ...views.map((v) => v.el));
  } else content.replaceChildren(...views.map((v) => v.el));

  const writeRows = (v, grid, cellProps, triggerProps, className, text) => {
    v.rows = [];
    v.body.replaceChildren(
      ...grid.map((cells) => {
        const tr = document.createElement("tr");
        v.rows.push([tr, (api) => api.getTableRowProps({ view: v.view })]);
        tr.append(
          ...cells.map((cell) => {
            const td = document.createElement("td");
            td.className = classes.tableCell;
            const trigger = document.createElement("div");
            trigger.className = className;
            trigger.textContent = text(cell);
            td.append(trigger);
            v.rows.push([td, (api) => cellProps(api, cell)], [trigger, (api) => triggerProps(api, cell)]);
            return td;
          }),
        );
        return tr;
      }),
    );
  };

  const render = () => {
    const api = zag.connect(service.service, normalizeProps);
    spreadProps(root, api.getRootProps());
    if (part("label")) spreadProps(part("label"), api.getLabelProps());
    spreadProps(part("control"), api.getControlProps());
    inputs.forEach((el, index) => spreadProps(el, api.getInputProps({ index })));
    if (range) inputs[0].parentElement.toggleAttribute("data-disabled", api.disabled);
    spreadProps(part("trigger"), api.getTriggerProps());
    spreadProps(part("positioner"), api.getPositionerProps());
    spreadProps(part("content"), api.getContentProps());

    if (!headRow.children.length) weekdays(headRow, api);
    if (second && !second.headRow.children.length) weekdays(second.headRow, api);
    const decade = api.getDecade();
    const titles = { day: range ? api.visibleRangeText.formatted : api.visibleRangeText.start, month: String(api.visibleRange.start.year), year: `${decade.start} - ${decade.end}` };
    const keys = { day: api.visibleRange.start.toString(), month: api.locale, year: String(decade.start) };
    for (const v of views) {
      if (v.title.textContent !== titles[v.view]) v.title.textContent = titles[v.view];
      if (v.key === keys[v.view]) continue;
      v.key = keys[v.view];
      if (v.view === "day") writeRows(v, api.weeks, (a, value) => a.getDayTableCellProps({ value }), (a, value) => a.getDayTableCellTriggerProps({ value }), classes.day, (value) => value.day);
      if (v.view === "month") writeRows(v, api.getMonthsGrid({ columns: 4, format: "short" }), (a, m) => a.getMonthTableCellProps({ ...m, columns: 4 }), (a, m) => a.getMonthTableCellTriggerProps({ ...m, columns: 4 }), classes.cell, (m) => m.label);
      if (v.view === "year") writeRows(v, api.getYearsGrid({ columns: 4 }), (a, y) => a.getYearTableCellProps({ ...y, columns: 4 }), (a, y) => a.getYearTableCellTriggerProps({ ...y, columns: 4 }), classes.cell, (y) => y.label);
    }
    if (second) {
      const next = api.getOffset({ months: 1 });
      if (second.key !== next.visibleRange.start.toString()) {
        second.key = next.visibleRange.start.toString();
        const visibleRange = next.visibleRange;
        writeRows(second, next.weeks, (a, value) => a.getDayTableCellProps({ value, visibleRange }), (a, value) => a.getDayTableCellTriggerProps({ value, visibleRange }), classes.day, (value) => value.day);
      }
    }
    for (const [el, props] of parts) spreadProps(el, props(api));
    if (second) for (const [el, props] of second.rows) spreadProps(el, props(api));
    for (const v of views) for (const [el, props] of v.rows) spreadProps(el, props(api));
  };
  render();
  service.subscribe(render);
  service.start();
  return () => service.stop();
}
