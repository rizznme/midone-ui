<script setup lang="ts">
import * as zag from "@zag-js/date-picker";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, useId } from "vue";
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

// Dates go in and out as "2026-12-24"; with range, "2026-12-01/2026-12-07" ("2026-12-01/"
// while its end is still to pick). locale: "en-US" (12/24/2026), "id-ID" (24/12/2026).
const props = withDefaults(
  defineProps<{ label?: string; defaultValue?: string | null; min?: string; max?: string; locale?: string; name?: string; size?: keyof typeof classes.size; disabled?: boolean; range?: boolean; class?: string }>(),
  { size: "md" },
);
const value = defineModel<string | null>();
// The quick ranges a range picker offers.
const PRESETS = [{ value: "last7Days", label: "Last 7 days" }, { value: "last30Days", label: "Last 30 days" }, { value: "thisMonth", label: "This month" }, { value: "lastMonth", label: "Last month" }, { value: "thisYear", label: "This year" }, { value: "lastYear", label: "Last year" }] as const;
const toDates = (v?: string | null) => (v ? v.split("/").filter(Boolean).map((d) => zag.parse(d)) : []);
const fromDates = (d: zag.DateValue[]) => (props.range ? (d.length ? `${d[0]}/${d[1] ?? ""}` : null) : (d[0]?.toString() ?? null));
const id = useId()!;
const dir = useDir();
const service = useMachine(zag.machine, computed(() => ({
  id, dir: dir.value,
  // Fixed, so a list opened inside a scrolling dialog or sheet isn't cut off by it.
  positioning: { strategy: "fixed" as const },
  selectionMode: props.range ? ("range" as const) : ("single" as const),
  numOfMonths: props.range ? 2 : 1,
  value: value.value === undefined ? undefined : toDates(value.value),
  defaultValue: props.defaultValue ? toDates(props.defaultValue) : undefined,
  min: props.min ? zag.parse(props.min) : undefined,
  max: props.max ? zag.parse(props.max) : undefined,
  locale: props.locale,
  disabled: props.disabled,
  onValueChange: (d: zag.ValueChangeDetails) => (value.value = fromDates(d.value)),
})));
const api = computed(() => zag.connect(service, normalizeProps));
const next = computed(() => (props.range ? api.value.getOffset({ months: 1 }) : null));
const views = computed(() => {
  const decade = api.value.getDecade();
  return [
    { view: "day" as const, title: props.range ? api.value.visibleRangeText.formatted : api.value.visibleRangeText.start },
    { view: "month" as const, title: api.value.visibleRange.start.year, rows: api.value.getMonthsGrid({ columns: 4, format: "short" }) },
    { view: "year" as const, title: `${decade.start} - ${decade.end}`, rows: api.value.getYearsGrid({ columns: 4 }) },
  ];
});
</script>

<!-- <DatePicker v-model="date" label="Delivery date" min="2026-12-01" name="delivery_date" /> -->
<template>
  <div v-bind="api.getRootProps()" data-midone="date-picker" :class="cn(classes.root, props.class)">
    <label v-if="label" v-bind="api.getLabelProps()" :class="classes.label">{{ label }}</label>
    <div v-bind="api.getControlProps()" :class="classes.control">
      <div v-if="range" :class="cn(classes.rangeField, classes.size[props.size])" :data-disabled="disabled ? '' : undefined">
        <input v-bind="api.getInputProps({ index: 0 })" :class="classes.rangeInput" />
        <span :class="classes.rangeDash">–</span>
        <input v-bind="api.getInputProps({ index: 1 })" :class="classes.rangeInput" />
      </div>
      <input v-else v-bind="api.getInputProps()" :class="cn(classes.input, classes.size[props.size])" />
      <button v-bind="api.getTriggerProps()" :class="classes.trigger">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4" /><path d="M16 2v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" /></svg>
      </button>
    </div>
    <div v-bind="api.getPositionerProps()" :class="classes.positioner">
      <div v-bind="api.getContentProps()" :class="cn(classes.content, range && classes.rangeLayout)">
        <div v-if="range" :class="classes.presets">
          <button v-for="p in PRESETS" :key="p.value" v-bind="api.getPresetTriggerProps({ value: p.value })" :class="classes.preset">{{ p.label }}</button>
        </div>
        <div v-for="v in views" :key="v.view" v-bind="api.getViewProps({ view: v.view })" :class="classes.view">
          <div v-bind="api.getViewControlProps({ view: v.view })" :class="classes.viewControl">
            <button v-bind="api.getPrevTriggerProps({ view: v.view })" :class="classes.prev">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6" /></svg>
            </button>
            <button v-bind="api.getViewTriggerProps({ view: v.view })" :class="classes.viewTrigger">{{ v.title }}</button>
            <button v-bind="api.getNextTriggerProps({ view: v.view })" :class="classes.next">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6" /></svg>
            </button>
          </div>
          <div v-if="v.view === 'day' && range" :class="classes.months">
            <table v-bind="api.getTableProps({ view: 'day' })" :class="classes.table">
              <thead v-bind="api.getTableHeadProps({ view: 'day' })">
                <tr v-bind="api.getTableRowProps({ view: 'day' })">
                  <th v-for="(day, i) in api.weekDays" :key="i" v-bind="api.getTableHeaderProps({ view: 'day' })" :class="classes.tableHeader">{{ day.short }}</th>
                </tr>
              </thead>
              <tbody v-bind="api.getTableBodyProps({ view: 'day' })">
                <tr v-for="(week, i) in api.weeks" :key="i" v-bind="api.getTableRowProps({ view: 'day' })">
                  <td v-for="(value, j) in week" :key="j" v-bind="api.getDayTableCellProps({ value })" :class="classes.tableCell">
                    <div v-bind="api.getDayTableCellTriggerProps({ value })" :class="classes.day">{{ value.day }}</div>
                  </td>
                </tr>
              </tbody>
            </table>
            <table v-bind="api.getTableProps({ view: 'day' })" :class="classes.table">
              <thead v-bind="api.getTableHeadProps({ view: 'day' })">
                <tr v-bind="api.getTableRowProps({ view: 'day' })">
                  <th v-for="(day, i) in api.weekDays" :key="i" v-bind="api.getTableHeaderProps({ view: 'day' })" :class="classes.tableHeader">{{ day.short }}</th>
                </tr>
              </thead>
              <tbody v-bind="api.getTableBodyProps({ view: 'day' })">
                <tr v-for="(week, i) in next!.weeks" :key="i" v-bind="api.getTableRowProps({ view: 'day' })">
                  <td v-for="(value, j) in week" :key="j" v-bind="api.getDayTableCellProps({ value, visibleRange: next!.visibleRange })" :class="classes.tableCell">
                    <div v-bind="api.getDayTableCellTriggerProps({ value, visibleRange: next!.visibleRange })" :class="classes.day">{{ value.day }}</div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <table v-else-if="v.view === 'day'" v-bind="api.getTableProps({ view: 'day' })" :class="classes.table">
            <thead v-bind="api.getTableHeadProps({ view: 'day' })">
              <tr v-bind="api.getTableRowProps({ view: 'day' })">
                <th v-for="(day, i) in api.weekDays" :key="i" v-bind="api.getTableHeaderProps({ view: 'day' })" :class="classes.tableHeader">{{ day.short }}</th>
              </tr>
            </thead>
            <tbody v-bind="api.getTableBodyProps({ view: 'day' })">
              <tr v-for="(week, i) in api.weeks" :key="i" v-bind="api.getTableRowProps({ view: 'day' })">
                <td v-for="(value, j) in week" :key="j" v-bind="api.getDayTableCellProps({ value })" :class="classes.tableCell">
                  <div v-bind="api.getDayTableCellTriggerProps({ value })" :class="classes.day">{{ value.day }}</div>
                </td>
              </tr>
            </tbody>
          </table>
          <table v-else-if="v.view === 'month'" v-bind="api.getTableProps({ view: 'month', columns: 4 })" :class="classes.table">
            <tbody v-bind="api.getTableBodyProps({ view: 'month' })">
              <tr v-for="(months, i) in v.rows" :key="i" v-bind="api.getTableRowProps({ view: 'month' })">
                <td v-for="(month, j) in months" :key="j" v-bind="api.getMonthTableCellProps({ ...month, columns: 4 })" :class="classes.tableCell">
                  <div v-bind="api.getMonthTableCellTriggerProps({ ...month, columns: 4 })" :class="classes.cell">{{ month.label }}</div>
                </td>
              </tr>
            </tbody>
          </table>
          <table v-else v-bind="api.getTableProps({ view: 'year', columns: 4 })" :class="classes.table">
            <tbody v-bind="api.getTableBodyProps({ view: 'year' })">
              <tr v-for="(years, i) in v.rows" :key="i" v-bind="api.getTableRowProps({ view: 'year' })">
                <td v-for="(year, j) in years" :key="j" v-bind="api.getYearTableCellProps({ ...year, columns: 4 })" :class="classes.tableCell">
                  <div v-bind="api.getYearTableCellTriggerProps({ ...year, columns: 4 })" :class="classes.cell">{{ year.label }}</div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <input v-if="name" type="hidden" :name="name" :value="fromDates(api.value) ?? ''" />
  </div>
</template>
