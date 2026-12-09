<script lang="ts">
  import * as zag from "@zag-js/date-picker";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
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

  /** Dates go in and out as "2026-12-24". locale: "en-US" (12/24/2026), "id-ID" (24/12/2026). */
  type Props = {
    label?: string;
    value?: string | null;
    defaultValue?: string | null;
    min?: string;
    max?: string;
    locale?: string;
    name?: string;
    size?: keyof typeof classes.size;
    disabled?: boolean;
    onValueChange?: (value: string | null) => void;
    class?: string;
  };
  let { label, value = $bindable(), defaultValue, min, max, locale, name, size = "md", disabled, onValueChange, class: className = "" }: Props = $props();

  const id = $props.id();
  const service = useMachine(zag.machine, () => ({
    id,
    value: value === undefined ? undefined : value ? [zag.parse(value)] : [],
    defaultValue: defaultValue ? [zag.parse(defaultValue)] : undefined,
    min: min ? zag.parse(min) : undefined,
    max: max ? zag.parse(max) : undefined,
    locale,
    disabled,
    onValueChange: (d: zag.ValueChangeDetails) => { value = d.value[0]?.toString() ?? null; onValueChange?.(value); },
  }));
  const api = $derived(zag.connect(service, normalizeProps));
  const decade = $derived(api.getDecade());
  const views = $derived([
    { view: "day" as const, title: api.visibleRangeText.start },
    { view: "month" as const, title: api.visibleRange.start.year },
    { view: "year" as const, title: `${decade.start} - ${decade.end}` },
  ]);
</script>

<!-- <DatePicker bind:value={date} label="Delivery date" min="2026-12-01" name="delivery_date" /> -->
<div {...api.getRootProps()} data-midone="date-picker" class={cn(classes.root, className)}>
  {#if label}<label {...api.getLabelProps()} class={classes.label}>{label}</label>{/if}
  <div {...api.getControlProps()} class={classes.control}>
    <input {...api.getInputProps()} class={cn(classes.input, classes.size[size])} />
    <button {...api.getTriggerProps()} class={classes.trigger}>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4" /><path d="M16 2v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" /></svg>
    </button>
  </div>
  <div {...api.getPositionerProps()} class={classes.positioner}>
    <div {...api.getContentProps()} class={classes.content}>
      {#each views as v (v.view)}
        <div {...api.getViewProps({ view: v.view })} class={classes.view}>
          <div {...api.getViewControlProps({ view: v.view })} class={classes.viewControl}>
            <button {...api.getPrevTriggerProps({ view: v.view })} class={classes.prev}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6" /></svg>
            </button>
            <button {...api.getViewTriggerProps({ view: v.view })} class={classes.viewTrigger}>{v.title}</button>
            <button {...api.getNextTriggerProps({ view: v.view })} class={classes.next}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6" /></svg>
            </button>
          </div>
          {#if v.view === "day"}
            <table {...api.getTableProps({ view: "day" })} class={classes.table}>
              <thead {...api.getTableHeadProps({ view: "day" })}>
                <tr {...api.getTableRowProps({ view: "day" })}>
                  {#each api.weekDays as day, i (i)}<th {...api.getTableHeaderProps({ view: "day" })} class={classes.tableHeader}>{day.short}</th>{/each}
                </tr>
              </thead>
              <tbody {...api.getTableBodyProps({ view: "day" })}>
                {#each api.weeks as week, i (i)}
                  <tr {...api.getTableRowProps({ view: "day" })}>
                    {#each week as value, j (j)}
                      <td {...api.getDayTableCellProps({ value })} class={classes.tableCell}>
                        <div {...api.getDayTableCellTriggerProps({ value })} class={classes.day}>{value.day}</div>
                      </td>
                    {/each}
                  </tr>
                {/each}
              </tbody>
            </table>
          {:else if v.view === "month"}
            <table {...api.getTableProps({ view: "month", columns: 4 })} class={classes.table}>
              <tbody {...api.getTableBodyProps({ view: "month" })}>
                {#each api.getMonthsGrid({ columns: 4, format: "short" }) as months, i (i)}
                  <tr {...api.getTableRowProps({ view: "month" })}>
                    {#each months as month, j (j)}
                      <td {...api.getMonthTableCellProps({ ...month, columns: 4 })} class={classes.tableCell}>
                        <div {...api.getMonthTableCellTriggerProps({ ...month, columns: 4 })} class={classes.cell}>{month.label}</div>
                      </td>
                    {/each}
                  </tr>
                {/each}
              </tbody>
            </table>
          {:else}
            <table {...api.getTableProps({ view: "year", columns: 4 })} class={classes.table}>
              <tbody {...api.getTableBodyProps({ view: "year" })}>
                {#each api.getYearsGrid({ columns: 4 }) as years, i (i)}
                  <tr {...api.getTableRowProps({ view: "year" })}>
                    {#each years as year, j (j)}
                      <td {...api.getYearTableCellProps({ ...year, columns: 4 })} class={classes.tableCell}>
                        <div {...api.getYearTableCellTriggerProps({ ...year, columns: 4 })} class={classes.cell}>{year.label}</div>
                      </td>
                    {/each}
                  </tr>
                {/each}
              </tbody>
            </table>
          {/if}
        </div>
      {/each}
    </div>
  </div>
  {#if name}<input type="hidden" {name} value={api.value[0]?.toString() ?? ""} />{/if}
</div>
