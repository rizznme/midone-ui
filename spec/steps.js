// Steps: where a person is in a task done in steps (set up, check out, import). Each step is its
// number and name, joined by a line that fills in as they go. Zag's steps machine keeps the step;
// the page's own buttons move it (and a done step can be clicked to go back).
export const name = "steps";

export const classes = {
  root: "w-full",
  list: "flex items-center gap-3",
  item: "group/step flex flex-1 items-center gap-3 last:flex-none",
  trigger: "flex shrink-0 cursor-pointer items-center gap-2.5 rounded-item text-start outline-none focus-visible:ring-3 focus-visible:ring-ring disabled:cursor-default",
  indicator: "grid size-6 shrink-0 place-items-center rounded-full border border-input bg-card text-xs font-medium tabular-nums text-muted-foreground transition-[background-color,border-color,color] duration-200 ease-out data-current:border-primary data-current:text-primary data-complete:border-primary data-complete:bg-primary data-complete:text-primary-foreground [&_svg]:size-3",
  title: "text-sm font-medium text-muted-foreground transition-colors duration-200 group-data-current/step:text-foreground group-data-complete/step:text-foreground",
  description: "block text-xs font-normal text-muted-foreground",
  separator: "h-px min-w-4 flex-1 bg-border transition-colors duration-300 data-complete:bg-primary",
};

export const combinations = () => [];

export const snippets = (c) => `<div data-midone="steps" class="${c.root}" data-step="1">
  <ol data-midone-part="list" class="${c.list}">
${["Your business", "Payments", "Go live"].map((t, i, all) => `    <li data-midone-part="item" class="${c.item}">
      <button data-midone-part="trigger" type="button" class="${c.trigger}"><span data-midone-part="indicator" class="${c.indicator}">${i + 1}</span><span class="${c.title}">${t}</span></button>${i < all.length - 1 ? `\n      <span data-midone-part="separator" class="${c.separator}"></span>` : ""}
    </li>`).join("\n")}
  </ol>
</div>`;
