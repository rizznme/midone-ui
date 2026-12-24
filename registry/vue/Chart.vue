<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { cn } from "./cn";
import { chartLegend, createChart, type ChartColor, type ChartSeries, type ChartType } from "./chart-core";

// @midone-classes chart (written by npm run sync from spec/chart.js: change them there)
const classes = {
  root: "flex w-full flex-col gap-4",
  canvas: "relative w-full",
  center: "pointer-events-none absolute inset-0 flex flex-col items-center justify-center",
  centerLabel: "text-xs text-muted-foreground",
  centerValue: "mt-0.5 text-2xl font-medium tracking-tight text-foreground",
  legend: {
    row: "flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs",
    list: "flex w-full flex-col gap-2.5",
  },
  legendItem: "flex items-center gap-2 text-muted-foreground",
  swatch: "size-2.5 shrink-0 rounded-full",
  color: {
    primary: "bg-primary",
    secondary: "bg-secondary",
    success: "bg-success",
    danger: "bg-danger",
    pending: "bg-pending",
    warning: "bg-warning",
  },
  slice: {
    primary: "border border-primary/90 bg-primary/40",
    secondary: "border border-secondary/90 bg-secondary/40",
    success: "border border-success/90 bg-success/40",
    danger: "border border-danger/90 bg-danger/40",
    pending: "border border-pending/90 bg-pending/40",
    warning: "border border-warning/90 bg-warning/40",
  },
  legendValue: "ms-auto font-medium text-foreground",
} as const;
// @end

const props = withDefaults(
  defineProps<{
    type: ChartType;
    labels: string[];
    series: ChartSeries[];
    colors?: ChartColor[];
    stacked?: boolean;
    prefix?: string;
    /** Line, area and bar: false leaves out the axes and the grid (a sparkline). */
    axes?: boolean;
    /** Doughnut: half a ring, as a gauge. */
    half?: boolean;
    suffix?: string;
    /** In pixels; 260 by default, 200 for a doughnut. */
    height?: number;
    legend?: boolean;
    /** Written in a doughnut's hole: "1,304", with centerLabel over it. */
    center?: string;
    centerLabel?: string;
    class?: string;
  }>(),
  { legend: true, axes: undefined, half: undefined },
);
const options = computed(() => ({ type: props.type, labels: props.labels, series: props.series, colors: props.colors, stacked: props.stacked, prefix: props.prefix, suffix: props.suffix, axes: props.axes, half: props.half }));
const canvas = ref<HTMLCanvasElement>();
let chart: ReturnType<typeof createChart> | null = null;
onMounted(() => (chart = createChart(canvas.value!, options.value)));
watch(() => JSON.stringify(options.value), () => chart?.update(options.value));
onBeforeUnmount(() => chart?.destroy());
const list = computed(() => props.type === "doughnut");
</script>

<!-- <Chart type="area" :labels="months" :series="[{ label: 'Sales', data: sales }]" prefix="$" /> -->
<template>
  <div data-midone="chart" :data-type="type" :class="cn(classes.root, props.class)">
    <div :class="classes.canvas" :style="{ height: `${height ?? (list ? 200 : 260)}px` }">
      <canvas ref="canvas" />
      <div v-if="center" :class="classes.center">
        <span v-if="centerLabel" :class="classes.centerLabel">{{ centerLabel }}</span>
        <span :class="classes.centerValue">{{ center }}</span>
      </div>
    </div>
    <ul v-if="legend" :class="classes.legend[list ? 'list' : 'row']">
      <li v-for="item in chartLegend(options)" :key="item.label" :class="classes.legendItem">
        <span :class="cn(classes.swatch, (type === 'line' || type === 'area' || type === 'radar' ? classes.color : classes.slice)[item.color])" />{{ item.label }}<span v-if="item.value" :class="classes.legendValue">{{ item.value }}</span>
      </li>
    </ul>
  </div>
</template>
