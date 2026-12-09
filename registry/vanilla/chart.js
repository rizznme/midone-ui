// Chart for plain HTML, Laravel Blade and Django. Copy the markup from chart.html, put the
// data in its data attributes, then start it:
//
//   import { initChart } from "./chart.js";
//   document.querySelectorAll('[data-midone="chart"]').forEach((el) => initChart(el));
//
// On the root: data-type (line, area, bar, doughnut), data-labels and data-series (JSON),
// data-colors (JSON, a doughnut's slices), data-stacked, data-prefix, data-suffix.
import { chartLegend, createChart } from "./chart-core.js";

// @midone-classes chart (written by npm run sync from spec/chart.js: change them there)
const classes = {
  root: "flex w-full flex-col gap-4",
  canvas: "relative w-full",
  center: "pointer-events-none absolute inset-0 flex flex-col items-center justify-center",
  centerValue: "text-xl font-semibold text-foreground",
  centerLabel: "text-xs text-muted-foreground",
  legend: {
    row: "flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs",
    list: "flex w-full flex-col gap-2.5",
  },
  legendItem: "flex items-center gap-2 text-muted-foreground",
  swatch: "size-2 shrink-0 rounded-full",
  color: {
    primary: "bg-primary",
    secondary: "bg-secondary",
    success: "bg-success",
    danger: "bg-danger",
    pending: "bg-pending",
    warning: "bg-warning",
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
    prefix: d.prefix,
    suffix: d.suffix,
  };
  const legend = root.querySelector('[data-midone-part="legend"]');
  const writeLegend = () => {
    if (!legend) return;
    legend.replaceChildren(
      ...chartLegend(options).map((item) => {
        const li = Object.assign(document.createElement("li"), { className: classes.legendItem });
        li.append(Object.assign(document.createElement("span"), { className: `${classes.swatch} ${classes.color[item.color]}` }), item.label);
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
