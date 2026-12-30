import * as zag from "@zag-js/date-picker";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId } from "react";
import { cn } from "./cn";

import { useDir } from "./dir";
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
} as const;
// @end

/** The quick ranges a range picker offers. */
const PRESETS = [{ value: "last7Days", label: "Last 7 days" }, { value: "last30Days", label: "Last 30 days" }, { value: "thisMonth", label: "This month" }, { value: "lastMonth", label: "Last month" }, { value: "thisYear", label: "This year" }, { value: "lastYear", label: "Last year" }] as const;

/** Dates go in and out as "2026-12-24"; a range as "2026-12-01/2026-12-07" ("2026-12-01/" while its end is still to pick). */
export type DatePickerProps = {
  label?: string;
  value?: string | null;
  defaultValue?: string | null;
  min?: string;
  max?: string;
  /** How the field writes dates: "en-US" (12/24/2026), "id-ID" (24/12/2026). */
  locale?: string;
  /** The form field name; the date is sent as 2026-12-24. */
  name?: string;
  size?: keyof typeof classes.size;
  disabled?: boolean;
  /** Pick a start and an end date. */
  range?: boolean;
  onValueChange?: (value: string | null) => void;
  className?: string;
};

/** <DatePicker label="Delivery date" value={date} onValueChange={setDate} min="2026-12-01" name="delivery_date" /> */
export function DatePicker({ label, value, defaultValue, min, max, locale, name, size = "md", disabled, range, onValueChange, className }: DatePickerProps) {
  const toDates = (v?: string | null) => (v ? v.split("/").filter(Boolean).map((d) => zag.parse(d)) : []);
  const fromDates = (d: zag.DateValue[]) => (range ? (d.length ? `${d[0]}/${d[1] ?? ""}` : null) : (d[0]?.toString() ?? null));
  const service = useMachine(zag.machine, {
    id: useId(), dir: useDir(),
    // Fixed, so a list opened inside a scrolling dialog or sheet isn't cut off by it.
    positioning: { strategy: "fixed" },
    selectionMode: range ? "range" : "single",
    numOfMonths: range ? 2 : 1,
    value: value === undefined ? undefined : toDates(value),
    defaultValue: defaultValue ? toDates(defaultValue) : undefined,
    min: min ? zag.parse(min) : undefined,
    max: max ? zag.parse(max) : undefined,
    locale,
    disabled,
    onValueChange: (d) => onValueChange?.(fromDates(d.value)),
  });
  const api = zag.connect(service, normalizeProps);
  const decade = api.getDecade();
  const next = range ? api.getOffset({ months: 1 }) : null;
  const dayTable = (weeks: zag.DateValue[][], visibleRange?: zag.VisibleRange) => (
    <table {...api.getTableProps({ view: "day" })} className={classes.table}>
      <thead {...api.getTableHeadProps({ view: "day" })}>
        <tr {...api.getTableRowProps({ view: "day" })}>
          {api.weekDays.map((day, i) => <th key={i} {...api.getTableHeaderProps({ view: "day" })} className={classes.tableHeader}>{day.short}</th>)}
        </tr>
      </thead>
      <tbody {...api.getTableBodyProps({ view: "day" })}>
        {weeks.map((week, i) => (
          <tr key={i} {...api.getTableRowProps({ view: "day" })}>
            {week.map((value, j) => (
              <td key={j} {...api.getDayTableCellProps({ value, visibleRange })} className={classes.tableCell}>
                <div {...api.getDayTableCellTriggerProps({ value, visibleRange })} className={classes.day}>{value.day}</div>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
  const header = (view: zag.DateView, title: string | number) => (
    <div {...api.getViewControlProps({ view })} className={classes.viewControl}>
      <button {...api.getPrevTriggerProps({ view })} className={classes.prev}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
      </button>
      <button {...api.getViewTriggerProps({ view })} className={classes.viewTrigger}>{title}</button>
      <button {...api.getNextTriggerProps({ view })} className={classes.next}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
      </button>
    </div>
  );
  const calendars = (
    <>
    <div {...api.getViewProps({ view: "day" })} className={classes.view}>
      {header("day", range ? api.visibleRangeText.formatted : api.visibleRangeText.start)}
      {range ? (
        <div className={classes.months}>
          {dayTable(api.weeks)}
          {dayTable(next!.weeks, next!.visibleRange)}
        </div>
      ) : (
        dayTable(api.weeks)
      )}
    </div>
    <div {...api.getViewProps({ view: "month" })} className={classes.view}>
      {header("month", api.visibleRange.start.year)}
      <table {...api.getTableProps({ view: "month", columns: 4 })} className={classes.table}>
        <tbody {...api.getTableBodyProps({ view: "month" })}>
          {api.getMonthsGrid({ columns: 4, format: "short" }).map((months, i) => (
            <tr key={i} {...api.getTableRowProps({ view: "month" })}>
              {months.map((month, j) => (
                <td key={j} {...api.getMonthTableCellProps({ ...month, columns: 4 })} className={classes.tableCell}>
                  <div {...api.getMonthTableCellTriggerProps({ ...month, columns: 4 })} className={classes.cell}>{month.label}</div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <div {...api.getViewProps({ view: "year" })} className={classes.view}>
      {header("year", `${decade.start} - ${decade.end}`)}
      <table {...api.getTableProps({ view: "year", columns: 4 })} className={classes.table}>
        <tbody {...api.getTableBodyProps({ view: "year" })}>
          {api.getYearsGrid({ columns: 4 }).map((years, i) => (
            <tr key={i} {...api.getTableRowProps({ view: "year" })}>
              {years.map((year, j) => (
                <td key={j} {...api.getYearTableCellProps({ ...year, columns: 4 })} className={classes.tableCell}>
                  <div {...api.getYearTableCellTriggerProps({ ...year, columns: 4 })} className={classes.cell}>{year.label}</div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  );
  return (
    <div {...api.getRootProps()} data-midone="date-picker" className={cn(classes.root, className)}>
      {label && <label {...api.getLabelProps()} className={classes.label}>{label}</label>}
      <div {...api.getControlProps()} className={classes.control}>
        {range ? (
          <div className={cn(classes.rangeField, classes.size[size])} data-disabled={disabled ? "" : undefined}>
            <input {...api.getInputProps({ index: 0 })} className={classes.rangeInput} />
            <span className={classes.rangeDash}>–</span>
            <input {...api.getInputProps({ index: 1 })} className={classes.rangeInput} />
          </div>
        ) : (
          <input {...api.getInputProps()} className={cn(classes.input, classes.size[size])} />
        )}
        <button {...api.getTriggerProps()} className={classes.trigger}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2v4" /><path d="M16 2v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" /></svg>
        </button>
      </div>
      <div {...api.getPositionerProps()} className={classes.positioner}>
        <div {...api.getContentProps()} className={cn(classes.content, range && classes.rangeLayout)}>
          {range && (
            <div className={classes.presets}>
              {PRESETS.map((p) => <button key={p.value} {...api.getPresetTriggerProps({ value: p.value })} className={classes.preset}>{p.label}</button>)}
            </div>
          )}
          {calendars}
        </div>
      </div>
      {name && <input type="hidden" name={name} value={fromDates(api.value) ?? ""} />}
    </div>
  );
}
