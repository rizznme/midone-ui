// Chart: line, area, bar and doughnut, in the theme's colors, with an HTML legend.
export const name = "chart";

export const classes = {
  root: "flex w-full flex-col gap-4",
  // Holds the canvas; its height is set where the chart is used.
  canvas: "relative w-full",
  center: "pointer-events-none absolute inset-0 flex flex-col items-center justify-center",
  // In a doughnut's hole: what it counts, small, over the number.
  centerLabel: "text-xs text-muted-foreground",
  centerValue: "mt-0.5 text-2xl font-semibold tracking-tight text-foreground",
  legend: {
    row: "flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs",
    list: "flex w-full flex-col gap-2.5",
  },
  legendItem: "flex items-center gap-2 text-muted-foreground",
  swatch: "size-2.5 shrink-0 rounded-full",
  color: { primary: "bg-primary", secondary: "bg-secondary", success: "bg-success", danger: "bg-danger", pending: "bg-pending", warning: "bg-warning" },
  // A doughnut's and a bar chart's swatches are drawn like their blocks: a light fill
  // inside a fine line. Lines keep solid dots.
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

export const combinations = (c) => [...Object.values(c.color), ...Object.values(c.slice)].map((color) => [c.swatch, color]);

export const snippets = (c) => `<!-- chart: the data goes in data-labels and data-series (JSON); chart.js draws it and
     writes the legend. data-type: line, area, bar or doughnut. Also data-stacked,
     data-prefix ("$"), data-suffix, and for a doughnut data-colors ('["success","danger"]'). -->
<div data-midone="chart" data-type="area" data-prefix="$"
     data-labels='["Jan","Feb","Mar","Apr","May","Jun"]'
     data-series='[{"label":"This year","data":[320,410,380,520,610,580]},{"label":"Last year","data":[280,300,350,390,420,480],"color":"secondary","dashed":true}]'
     class="${c.root}">
  <div data-midone-part="canvas" class="${c.canvas}" style="height: 260px"><canvas></canvas></div>
  <ul data-midone-part="legend" class="${c.legend.row}"></ul>
</div>

<!-- doughnut, with a value in the middle -->
<div data-midone="chart" data-type="doughnut" data-labels='["Paid","Waiting","Refunded"]' data-series='[{"label":"Orders","data":[62,28,10]}]' class="${c.root}">
  <div data-midone-part="canvas" class="${c.canvas}" style="height: 200px">
    <canvas></canvas>
    <div class="${c.center}"><span class="${c.centerLabel}">Orders</span><span class="${c.centerValue}">1,304</span></div>
  </div>
  <ul data-midone-part="legend" class="${c.legend.list}"></ul>
</div>`;
