<script lang="ts">
  import { onMount, untrack } from "svelte";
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

  type Props = {
    type: ChartType;
    labels: string[];
    series: ChartSeries[];
    colors?: ChartColor[];
    stacked?: boolean;
    prefix?: string;
    axes?: boolean;
    half?: boolean;
    suffix?: string;
    /** In pixels; 260 by default, 200 for a doughnut. */
    height?: number;
    legend?: boolean;
    /** Written in a doughnut's hole: "1,304", with centerLabel over it. */
    center?: string;
    centerLabel?: string;
    class?: string;
  };
  let { type, labels, series, colors, stacked, prefix, suffix, axes, half, height, legend = true, center, centerLabel, class: className = "" }: Props = $props();

  const options = $derived({ type, labels, series, colors, stacked, prefix, suffix, axes, half });
  const list = $derived(type === "doughnut");
  let canvas: HTMLCanvasElement;
  let chart: ReturnType<typeof createChart> | null = null;
  onMount(() => {
    chart = createChart(canvas, untrack(() => $state.snapshot(options)));
    return () => chart?.destroy();
  });
  $effect(() => {
    const next = $state.snapshot(options);
    untrack(() => chart?.update(next));
  });
</script>

<!-- <Chart type="area" labels={months} series={[{ label: "Sales", data: sales }]} prefix="$" /> -->
<div data-midone="chart" data-type={type} class={cn(classes.root, className)}>
  <div class={classes.canvas} style="height: {height ?? (list ? 200 : 260)}px">
    <canvas bind:this={canvas}></canvas>
    {#if center}
      <div class={classes.center}>
        {#if centerLabel}<span class={classes.centerLabel}>{centerLabel}</span>{/if}
        <span class={classes.centerValue}>{center}</span>
      </div>
    {/if}
  </div>
  {#if legend}
    <ul class={classes.legend[list ? "list" : "row"]}>
      {#each chartLegend(options) as item (item.label)}
        <li class={classes.legendItem}>
          <span class={cn(classes.swatch, (type === "line" || type === "area" || type === "radar" ? classes.color : classes.slice)[item.color])}></span>{item.label}{#if item.value}<span class={classes.legendValue}>{item.value}</span>{/if}
        </li>
      {/each}
    </ul>
  {/if}
</div>
