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
  input: "flex w-full min-w-0 rounded-xl border border-foreground/15 bg-background px-3 shadow-sm/5 backdrop-blur-lg transition-[color,box-shadow] outline-none placeholder:text-foreground/60 selection:bg-foreground/70 selection:text-background focus-visible:border-foreground/30 focus-visible:ring-3 focus-visible:ring-foreground/10 aria-invalid:border-danger aria-invalid:ring-danger/20 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 file:me-3 file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground pe-10",
  size: {
    sm: "h-8 text-xs",
    md: "h-9 text-sm",
    lg: "h-10 text-base",
    xl: "h-12 text-lg",
  },
  trigger: "absolute inset-y-0 end-1.5 my-auto flex size-7 cursor-pointer items-center justify-center rounded-lg opacity-60 outline-none hover:bg-foreground/5 hover:opacity-100 focus-visible:ring-3 focus-visible:ring-foreground/15 [&>svg]:size-4",
  positioner: "z-50",
  content: "rounded-2xl border border-foreground/10 bg-background p-3 shadow-xl outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
  view: "flex flex-col gap-2",
  viewControl: "flex items-center justify-between gap-1",
  prev: "flex size-8 cursor-pointer items-center justify-center rounded-lg outline-none hover:bg-foreground/5 focus-visible:ring-3 focus-visible:ring-foreground/15 data-disabled:cursor-not-allowed data-disabled:opacity-40 [&>svg]:size-4",
  next: "flex size-8 cursor-pointer items-center justify-center rounded-lg outline-none hover:bg-foreground/5 focus-visible:ring-3 focus-visible:ring-foreground/15 data-disabled:cursor-not-allowed data-disabled:opacity-40 [&>svg]:size-4",
  viewTrigger: "h-8 cursor-pointer rounded-lg px-2.5 font-medium outline-none hover:bg-foreground/5 focus-visible:ring-3 focus-visible:ring-foreground/15",
  table: "w-full border-collapse",
  tableHeader: "h-8 w-9 text-xs font-normal opacity-60",
  tableCell: "p-0.5 text-center",
  day: "flex cursor-pointer items-center justify-center rounded-lg outline-none hover:bg-foreground/5 focus-visible:ring-3 focus-visible:ring-foreground/15 data-selected:bg-primary data-selected:text-primary-foreground! data-disabled:cursor-not-allowed data-disabled:opacity-30 mx-auto size-9 data-today:font-semibold data-today:text-primary data-outside-range:opacity-40",
  cell: "flex cursor-pointer items-center justify-center rounded-lg outline-none hover:bg-foreground/5 focus-visible:ring-3 focus-visible:ring-foreground/15 data-selected:bg-primary data-selected:text-primary-foreground! data-disabled:cursor-not-allowed data-disabled:opacity-30 h-10 w-16",
};
// @end

export { classes };

const ARROWS = {
  prev: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6" /></svg>`,
  next: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6" /></svg>`,
};

let count = 0;

/** Starts the date picker in `root` (a <div data-midone="date-picker">). Returns a function that stops it. */
export function initDatePicker(root, { onValueChange } = {}) {
  const part = (name) => root.querySelector(`[data-midone-part="${name}"]`);
  const data = root.dataset;
  const hidden = part("value");
  const service = new VanillaMachine(zag.machine, {
    id: root.id || `midone-date-picker-${++count}`,
    defaultValue: data.defaultValue ? [zag.parse(data.defaultValue)] : undefined,
    min: data.min ? zag.parse(data.min) : undefined,
    max: data.max ? zag.parse(data.max) : undefined,
    locale: data.locale,
    disabled: root.hasAttribute("data-disabled"),
    onValueChange: (d) => {
      const iso = d.value[0]?.toString() ?? null;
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
  part("content").replaceChildren(...views.map((v) => v.el));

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
    spreadProps(part("input"), api.getInputProps());
    spreadProps(part("trigger"), api.getTriggerProps());
    spreadProps(part("positioner"), api.getPositionerProps());
    spreadProps(part("content"), api.getContentProps());

    if (!headRow.children.length)
      headRow.append(
        ...api.weekDays.map((d) => {
          const th = make("th", classes.tableHeader, (a) => a.getTableHeaderProps({ view: "day" }));
          th.textContent = d.short;
          return th;
        }),
      );
    const decade = api.getDecade();
    const titles = { day: api.visibleRangeText.start, month: String(api.visibleRange.start.year), year: `${decade.start} - ${decade.end}` };
    const keys = { day: api.visibleRange.start.toString(), month: api.locale, year: String(decade.start) };
    for (const v of views) {
      if (v.title.textContent !== titles[v.view]) v.title.textContent = titles[v.view];
      if (v.key === keys[v.view]) continue;
      v.key = keys[v.view];
      if (v.view === "day") writeRows(v, api.weeks, (a, value) => a.getDayTableCellProps({ value }), (a, value) => a.getDayTableCellTriggerProps({ value }), classes.day, (value) => value.day);
      if (v.view === "month") writeRows(v, api.getMonthsGrid({ columns: 4, format: "short" }), (a, m) => a.getMonthTableCellProps({ ...m, columns: 4 }), (a, m) => a.getMonthTableCellTriggerProps({ ...m, columns: 4 }), classes.cell, (m) => m.label);
      if (v.view === "year") writeRows(v, api.getYearsGrid({ columns: 4 }), (a, y) => a.getYearTableCellProps({ ...y, columns: 4 }), (a, y) => a.getYearTableCellTriggerProps({ ...y, columns: 4 }), classes.cell, (y) => y.label);
    }
    for (const [el, props] of parts) spreadProps(el, props(api));
    for (const v of views) for (const [el, props] of v.rows) spreadProps(el, props(api));
  };
  render();
  service.subscribe(render);
  service.start();
  return () => service.stop();
}
