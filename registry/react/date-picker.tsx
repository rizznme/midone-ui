import * as zag from "@zag-js/date-picker";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId } from "react";
import { cn } from "./cn";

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
} as const;
// @end

/** Dates go in and out as "2026-12-24". */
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
  onValueChange?: (value: string | null) => void;
  className?: string;
};

/** <DatePicker label="Delivery date" value={date} onValueChange={setDate} min="2026-12-01" name="delivery_date" /> */
export function DatePicker({ label, value, defaultValue, min, max, locale, name, size = "md", disabled, onValueChange, className }: DatePickerProps) {
  const service = useMachine(zag.machine, {
    id: useId(),
    value: value === undefined ? undefined : value ? [zag.parse(value)] : [],
    defaultValue: defaultValue ? [zag.parse(defaultValue)] : undefined,
    min: min ? zag.parse(min) : undefined,
    max: max ? zag.parse(max) : undefined,
    locale,
    disabled,
    onValueChange: (d) => onValueChange?.(d.value[0]?.toString() ?? null),
  });
  const api = zag.connect(service, normalizeProps);
  const decade = api.getDecade();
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
  return (
    <div {...api.getRootProps()} data-midone="date-picker" className={cn(classes.root, className)}>
      {label && <label {...api.getLabelProps()} className={classes.label}>{label}</label>}
      <div {...api.getControlProps()} className={classes.control}>
        <input {...api.getInputProps()} className={cn(classes.input, classes.size[size])} />
        <button {...api.getTriggerProps()} className={classes.trigger}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2v4" /><path d="M16 2v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" /></svg>
        </button>
      </div>
      <div {...api.getPositionerProps()} className={classes.positioner}>
        <div {...api.getContentProps()} className={classes.content}>
          <div {...api.getViewProps({ view: "day" })} className={classes.view}>
            {header("day", api.visibleRangeText.start)}
            <table {...api.getTableProps({ view: "day" })} className={classes.table}>
              <thead {...api.getTableHeadProps({ view: "day" })}>
                <tr {...api.getTableRowProps({ view: "day" })}>
                  {api.weekDays.map((day, i) => <th key={i} {...api.getTableHeaderProps({ view: "day" })} className={classes.tableHeader}>{day.short}</th>)}
                </tr>
              </thead>
              <tbody {...api.getTableBodyProps({ view: "day" })}>
                {api.weeks.map((week, i) => (
                  <tr key={i} {...api.getTableRowProps({ view: "day" })}>
                    {week.map((value, j) => (
                      <td key={j} {...api.getDayTableCellProps({ value })} className={classes.tableCell}>
                        <div {...api.getDayTableCellTriggerProps({ value })} className={classes.day}>{value.day}</div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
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
        </div>
      </div>
      {name && <input type="hidden" name={name} value={api.value[0]?.toString() ?? ""} />}
    </div>
  );
}
