<script setup lang="ts">
import * as zag from "@zag-js/date-picker";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, useId } from "vue";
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

// Dates go in and out as "2026-12-24". locale: "en-US" (12/24/2026), "id-ID" (24/12/2026).
const props = withDefaults(
  defineProps<{ label?: string; defaultValue?: string | null; min?: string; max?: string; locale?: string; name?: string; size?: keyof typeof classes.size; disabled?: boolean; class?: string }>(),
  { size: "md" },
);
const value = defineModel<string | null>({ default: undefined });
const id = useId()!;
const service = useMachine(zag.machine, () => ({
  id,
  value: value.value === undefined ? undefined : value.value ? [zag.parse(value.value)] : [],
  defaultValue: props.defaultValue ? [zag.parse(props.defaultValue)] : undefined,
  min: props.min ? zag.parse(props.min) : undefined,
  max: props.max ? zag.parse(props.max) : undefined,
  locale: props.locale,
  disabled: props.disabled,
  onValueChange: (d: zag.ValueChangeDetails) => (value.value = d.value[0]?.toString() ?? null),
}));
const api = computed(() => zag.connect(service, normalizeProps));
const views = computed(() => {
  const decade = api.value.getDecade();
  return [
    { view: "day" as const, title: api.value.visibleRangeText.start },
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
      <input v-bind="api.getInputProps()" :class="cn(classes.input, classes.size[props.size])" />
      <button v-bind="api.getTriggerProps()" :class="classes.trigger">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4" /><path d="M16 2v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" /></svg>
      </button>
    </div>
    <div v-bind="api.getPositionerProps()" :class="classes.positioner">
      <div v-bind="api.getContentProps()" :class="classes.content">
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
          <table v-if="v.view === 'day'" v-bind="api.getTableProps({ view: 'day' })" :class="classes.table">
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
    <input v-if="name" type="hidden" :name="name" :value="api.value[0]?.toString() ?? ''" />
  </div>
</template>
