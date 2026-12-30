<script lang="ts">
  import * as zag from "@zag-js/date-picker";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import { cn } from "./cn";

  import { dir } from "./dir";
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

  /** Dates go in and out as "2026-12-24"; with range, "2026-12-01/2026-12-07" ("2026-12-01/" while its end is still to pick). locale: "en-US" (12/24/2026), "id-ID" (24/12/2026). */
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
    range?: boolean;
    onValueChange?: (value: string | null) => void;
    class?: string;
  };
  let { label, value = $bindable(), defaultValue, min, max, locale, name, size = "md", disabled, range, onValueChange, class: className = "" }: Props = $props();
  // The quick ranges a range picker offers.
  const PRESETS = [{ value: "last7Days", label: "Last 7 days" }, { value: "last30Days", label: "Last 30 days" }, { value: "thisMonth", label: "This month" }, { value: "lastMonth", label: "Last month" }, { value: "thisYear", label: "This year" }, { value: "lastYear", label: "Last year" }] as const;
  const toDates = (v?: string | null) => (v ? v.split("/").filter(Boolean).map((d) => zag.parse(d)) : []);
  const fromDates = (d: zag.DateValue[]) => (range ? (d.length ? `${d[0]}/${d[1] ?? ""}` : null) : (d[0]?.toString() ?? null));

  const id = $props.id();
  const service = useMachine(zag.machine, () => ({
    id, dir: $dir,
    // Fixed, so a list opened inside a scrolling dialog or sheet isn't cut off by it.
    positioning: { strategy: "fixed" as const },
    selectionMode: range ? ("range" as const) : ("single" as const),
    numOfMonths: range ? 2 : 1,
    value: value === undefined ? undefined : toDates(value),
    defaultValue: defaultValue ? toDates(defaultValue) : undefined,
    min: min ? zag.parse(min) : undefined,
    max: max ? zag.parse(max) : undefined,
    locale,
    disabled,
    onValueChange: (d: zag.ValueChangeDetails) => { value = fromDates(d.value); onValueChange?.(value); },
  }));
  const api = $derived(zag.connect(service, normalizeProps));
  const decade = $derived(api.getDecade());
  const next = $derived(range ? api.getOffset({ months: 1 }) : null);
  const views = $derived([
    { view: "day" as const, title: range ? api.visibleRangeText.formatted : api.visibleRangeText.start },
    { view: "month" as const, title: api.visibleRange.start.year },
    { view: "year" as const, title: `${decade.start} - ${decade.end}` },
  ]);
</script>

{#snippet dayTable(weeks: zag.DateValue[][], visibleRange?: zag.VisibleRange)}
  <table {...api.getTableProps({ view: "day" })} class={classes.table}>
    <thead {...api.getTableHeadProps({ view: "day" })}>
      <tr {...api.getTableRowProps({ view: "day" })}>
        {#each api.weekDays as day, i (i)}<th {...api.getTableHeaderProps({ view: "day" })} class={classes.tableHeader}>{day.short}</th>{/each}
      </tr>
    </thead>
    <tbody {...api.getTableBodyProps({ view: "day" })}>
      {#each weeks as week, i (i)}
        <tr {...api.getTableRowProps({ view: "day" })}>
          {#each week as value, j (j)}
            <td {...api.getDayTableCellProps({ value, visibleRange })} class={classes.tableCell}>
              <div {...api.getDayTableCellTriggerProps({ value, visibleRange })} class={classes.day}>{value.day}</div>
            </td>
          {/each}
        </tr>
      {/each}
    </tbody>
  </table>
{/snippet}


<!-- <DatePicker bind:value={date} label="Delivery date" min="2026-12-01" name="delivery_date" /> -->
<div {...api.getRootProps()} data-midone="date-picker" class={cn(classes.root, className)}>
  {#if label}<label {...api.getLabelProps()} class={classes.label}>{label}</label>{/if}
  <div {...api.getControlProps()} class={classes.control}>
    {#if range}
      <div class={cn(classes.rangeField, classes.size[size])} data-disabled={disabled ? "" : undefined}>
        <input {...api.getInputProps({ index: 0 })} class={classes.rangeInput} />
        <span class={classes.rangeDash}>–</span>
        <input {...api.getInputProps({ index: 1 })} class={classes.rangeInput} />
      </div>
    {:else}
      <input {...api.getInputProps()} class={cn(classes.input, classes.size[size])} />
    {/if}
    <button {...api.getTriggerProps()} class={classes.trigger}>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4" /><path d="M16 2v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" /></svg>
    </button>
  </div>
  <div {...api.getPositionerProps()} class={classes.positioner}>
    <div {...api.getContentProps()} class={cn(classes.content, range && classes.rangeLayout)}>
      {#if range}
        <div class={classes.presets}>
          {#each PRESETS as p (p.value)}<button {...api.getPresetTriggerProps({ value: p.value })} class={classes.preset}>{p.label}</button>{/each}
        </div>
      {/if}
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
            {#if range && next}
              <div class={classes.months}>{@render dayTable(api.weeks)}{@render dayTable(next.weeks, next.visibleRange)}</div>
            {:else}
              {@render dayTable(api.weeks)}
            {/if}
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
  {#if name}<input type="hidden" {name} value={fromDates(api.value) ?? ""} />{/if}
</div>
