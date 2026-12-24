// Chart for plain HTML, Laravel Blade and Django. Copy the markup from chart.html, put the
// data in its data attributes, then start it:
//
//   import { initChart } from "./chart.js";
//   document.querySelectorAll('[data-midone="chart"]').forEach((el) => initChart(el));
//
// On the root: data-type (line, area, bar, doughnut), data-labels and data-series (JSON),
// data-colors (JSON, a doughnut's slices), data-stacked, data-prefix, data-suffix, data-axes="false" (a sparkline), data-half (a gauge).
import { chartLegend, createChart } from "./chart-core.js";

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
};
// @end

export { classes };

const json = (text, fallback) => (text ? JSON.parse(text) : fallback);

/** Draws the chart in `root`. Returns { update(options), destroy() }. */
export function initChart(root) {
  const d = root.dataset;
  let options = {
    type: d.type ?? "line",
    labels: json(d.labels, []),
    series: json(d.series, []),
    colors: json(d.colors, undefined),
    stacked: root.hasAttribute("data-stacked"),
    axes: d.axes === undefined ? undefined : d.axes !== "false",
    half: root.hasAttribute("data-half"),
    prefix: d.prefix,
    suffix: d.suffix,
  };
  const legend = root.querySelector('[data-midone-part="legend"]');
  const writeLegend = () => {
    if (!legend) return;
    legend.replaceChildren(
      ...chartLegend(options).map((item) => {
        const li = Object.assign(document.createElement("li"), { className: classes.legendItem });
        li.append(Object.assign(document.createElement("span"), { className: `${classes.swatch} ${(options.type === "line" || options.type === "area" || options.type === "radar" ? classes.color : classes.slice)[item.color]}` }), item.label);
        if (item.value) li.append(Object.assign(document.createElement("span"), { className: classes.legendValue, textContent: item.value }));
        return li;
      }),
    );
  };
  writeLegend();
  const chart = createChart(root.querySelector("canvas"), options);
  return {
    update(next) {
      options = { ...options, ...next };
      writeLegend();
      chart.update(options);
    },
    destroy: () => chart.destroy(),
  };
}
