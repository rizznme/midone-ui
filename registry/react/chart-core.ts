// Written by npm run sync from registry/core/chart.ts: change it there.
// The chart engine every stack's Chart uses: Chart.js, drawn in the theme's colors, and
// drawn again when they change (dark mode, a color theme). The legend is HTML, written
// by each stack from chartLegend(), so it looks like the rest of the interface.
// One builder makes the settings for four chart types; Chart.js types each type's settings
// apart, so the shared parts can't be written once and typed, and stay loose here.
/* eslint-disable @typescript-eslint/no-explicit-any */
import { ArcElement, BarController, BarElement, CategoryScale, Chart, DoughnutController, Filler, LinearScale, LineController, LineElement, PointElement, RadarController, RadialLinearScale, Tooltip } from "chart.js";

Chart.register(ArcElement, BarController, BarElement, CategoryScale, DoughnutController, Filler, LinearScale, LineController, LineElement, PointElement, RadarController, RadialLinearScale, Tooltip);

export type ChartColor = "primary" | "secondary" | "success" | "danger" | "pending" | "warning";
export type ChartType = "line" | "area" | "bar" | "doughnut" | "radar";
export type ChartSeries = { label: string; data: number[]; color?: ChartColor; dashed?: boolean };
export type ChartOptions = {
  type: ChartType;
  labels: string[];
  /** Line, area and bar: one per line or bar group. Doughnut: one, its data a value per label. */
  series: ChartSeries[];
  /** Doughnut: a color per slice, instead of the usual order. */
  colors?: ChartColor[];
  /** Bars on top of each other instead of side by side. */
  stacked?: boolean;
  /** Written around values, in the axis and the tooltip: "$", " orders". */
  prefix?: string;
  suffix?: string;
  /** Line, area and bar: false leaves out the axes and the grid, for a sparkline in a card. */
  axes?: boolean;
  /** Doughnut: half a ring over the top, as a gauge. */
  half?: boolean;
};

/** The order colors are taken in when a series (or slice) names none. */
export const CHART_COLORS: ChartColor[] = ["primary", "pending", "success", "warning", "danger", "secondary"];

const nth = (i: number) => CHART_COLORS[i % CHART_COLORS.length];

/** The color of each series, or of each slice in a doughnut. */
export function chartColors(o: ChartOptions): ChartColor[] {
  if (o.type === "doughnut") return o.labels.map((_, i) => o.colors?.[i] ?? nth(i));
  return o.series.map((s, i) => s.color ?? nth(i));
}

/** What the legend lists: each series, or each slice with its share. */
export function chartLegend(o: ChartOptions): { label: string; color: ChartColor; value?: string }[] {
  const colors = chartColors(o);
  if (o.type !== "doughnut") return o.series.map((s, i) => ({ label: s.label, color: colors[i] }));
  const data = o.series[0]?.data ?? [];
  const total = data.reduce((a, b) => a + b, 0);
  return o.labels.map((label, i) => ({ label, color: colors[i], value: total ? `${Math.round(((data[i] ?? 0) / total) * 100)}%` : undefined }));
}

type Theme = ReturnType<typeof readTheme>;

/** The theme's colors as the canvas takes them, read off the page where the chart is. */
function readTheme(el: HTMLElement) {
  const probe = document.createElement("i");
  probe.style.display = "none";
  el.append(probe);
  const color = (css: string) => {
    probe.style.color = css;
    return getComputedStyle(probe).color;
  };
  const mix = (name: string, percent: number) => color(`color-mix(in oklab, var(--color-${name}) ${percent}%, transparent)`);
  const theme = {
    solid: Object.fromEntries(CHART_COLORS.map((c) => [c, color(`var(--color-${c})`)])) as Record<ChartColor, string>,
    tint: Object.fromEntries(CHART_COLORS.map((c) => [c, mix(c, 14)])) as Record<ChartColor, string>,
    // A doughnut's slices: a see-through fill inside a fine line of the same color.
    slice: Object.fromEntries(CHART_COLORS.map((c) => [c, mix(c, 40)])) as Record<ChartColor, string>,
    sliceLine: Object.fromEntries(CHART_COLORS.map((c) => [c, mix(c, 90)])) as Record<ChartColor, string>,
    foreground: color("var(--color-foreground)"),
    muted: mix("foreground", 65),
    grid: mix("foreground", 10),
    border: mix("foreground", 12),
    card: color("var(--color-card)"),
    popover: color("var(--color-popover)"),
    font: getComputedStyle(el).fontFamily,
  };
  probe.remove();
  return theme;
}

function config(o: ChartOptions, t: Theme): any {
  const colors = chartColors(o);
  const format = (v: number) => `${o.prefix ?? ""}${Number(v).toLocaleString()}${o.suffix ?? ""}`;
  const tooltip = {
    backgroundColor: t.popover,
    titleColor: t.foreground,
    bodyColor: t.muted,
    borderColor: t.border,
    borderWidth: 1,
    padding: 10,
    cornerRadius: 10,
    caretSize: 0,
    usePointStyle: true,
    boxWidth: 8,
    boxHeight: 8,
    boxPadding: 4,
    titleFont: { weight: 500 },
    callbacks: {
      label: (ctx: any) => (o.type === "doughnut" ? ` ${ctx.label}: ${format(ctx.parsed)}` : ` ${ctx.dataset.label}: ${format(ctx.parsed.y)}`),
    },
  };
  const base = { responsive: true, maintainAspectRatio: false, animation: { duration: 400 }, plugins: { legend: { display: false }, tooltip } };

  if (o.type === "doughnut") {
    return {
      type: "doughnut",
      // A thin ring of light slices drawn with a fine line, an even gap between them.
      data: { labels: o.labels, datasets: [{ data: o.series[0]?.data ?? [], backgroundColor: colors.map((c) => t.slice[c]), borderColor: colors.map((c) => t.sliceLine[c]), borderWidth: 1, borderRadius: 4, spacing: 4, hoverOffset: 4 }] },
      options: { ...base, cutout: "85%", layout: { padding: 8 }, ...(o.half ? { rotation: -90, circumference: 180 } : {}) },
    };
  }
  if (o.type === "radar") {
    // Each series a light shape inside a fine line, on rings in the grid's color.
    return {
      type: "radar",
      data: {
        labels: o.labels,
        datasets: o.series.map((s, i) => ({ label: s.label, data: s.data, backgroundColor: t.tint[colors[i]], borderColor: t.solid[colors[i]], borderWidth: 1.5, borderDash: s.dashed ? [4, 4] : [], pointRadius: 0, pointHoverRadius: 4, pointHoverBackgroundColor: t.card, pointHoverBorderColor: t.solid[colors[i]] })),
      },
      options: {
        ...base,
        plugins: { ...base.plugins, tooltip: { ...tooltip, callbacks: { label: (ctx: any) => ` ${ctx.dataset.label}: ${format(ctx.parsed.r)}` } } },
        scales: { r: { beginAtZero: true, grid: { color: t.grid }, angleLines: { color: t.grid }, pointLabels: { color: t.muted, font: { size: 12 } }, ticks: { display: false, maxTicksLimit: 5 } } },
      },
    };
  }
  const datasets = o.series.map((s, i) => {
    const c = colors[i];
    // Bars are drawn like the doughnut's slices: a light fill inside a fine line. Only a
    // bar's top is round: in a stack, only the topmost block's. A block on another has no
    // bottom line, so where two meet there is one line, not two.
    const top = !o.stacked || i === o.series.length - 1;
    if (o.type === "bar") return { label: s.label, data: s.data, backgroundColor: t.slice[c], borderColor: t.sliceLine[c], borderWidth: 1, borderSkipped: o.stacked && i > 0 ? "bottom" : false, borderRadius: top ? { topLeft: 4, topRight: 4, bottomLeft: 0, bottomRight: 0 } : 0, maxBarThickness: 28, categoryPercentage: 0.6, barPercentage: 0.85 };
    return {
      label: s.label,
      data: s.data,
      borderColor: t.solid[c],
      // A dashed series is a line to compare against, so it is never filled.
      backgroundColor: o.type === "area" && !s.dashed ? t.tint[c] : t.solid[c],
      fill: o.type === "area" && !s.dashed ? "origin" : false,
      tension: 0.4,
      // A fine line, like the bars' and slices' edges: the shape reads, it doesn't shout.
      borderWidth: 1.5,
      borderDash: s.dashed ? [4, 4] : [],
      pointRadius: 0,
      pointHoverRadius: 4,
      pointHoverBorderWidth: 2,
      pointHoverBackgroundColor: t.card,
      pointHoverBorderColor: t.solid[c],
    };
  });
  const ticks = { color: t.muted, font: { size: 12 }, padding: 8 };
  return {
    type: o.type === "bar" ? "bar" : "line",
    data: { labels: o.labels, datasets },
    options: {
      ...base,
      interaction: { mode: "index", intersect: false },
      // No axes: a sparkline, the line to the card's edges.
      ...(o.axes === false ? { layout: { padding: { top: 4, bottom: 4 } } } : {}),
      scales: o.axes === false ? { x: { display: false, stacked: o.stacked }, y: { display: false, stacked: o.stacked, beginAtZero: o.type === "bar" } } : {
        // Labels stay level; when they don't fit, some are left out rather than tilted.
        x: { stacked: o.stacked, grid: { display: false }, border: { display: false }, ticks: { ...ticks, maxRotation: 0, autoSkip: true, autoSkipPadding: 24 } },
        y: { stacked: o.stacked, beginAtZero: true, grid: { color: t.grid, drawTicks: false }, border: { display: false, dash: [4, 4] }, ticks: { ...ticks, maxTicksLimit: 5, callback: (v: number) => format(v) } },
      },
    },
  };
}

/** Draws the chart on `canvas`; update() draws other data, destroy() takes it away. */
export function createChart(canvas: HTMLCanvasElement, options: ChartOptions) {
  const host = canvas.parentElement ?? canvas;
  let current = options;
  let theme = readTheme(host);
  Chart.defaults.font.family = theme.font;
  let chart = new Chart(canvas, config(current, theme));
  const draw = () => {
    const next = config(current, theme);
    if (next.type !== (chart.config as any).type) {
      chart.destroy();
      chart = new Chart(canvas, next);
      return;
    }
    chart.data = next.data;
    chart.options = next.options;
    chart.update();
  };
  // Dark mode and color themes change the tokens on <html>: draw again in the new ones.
  const watch = new MutationObserver(() => {
    const next = readTheme(host);
    if (JSON.stringify(next) === JSON.stringify(theme)) return;
    theme = next;
    draw();
  });
  watch.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme", "style"] });
  return {
    update(next: ChartOptions) {
      current = next;
      draw();
    },
    destroy() {
      watch.disconnect();
      chart.destroy();
    },
  };
}
