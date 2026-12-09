// Popover and Tooltip: a floating card with an arrow, opened by a click (Popover) or by
// hovering or focusing (Tooltip).
export const name = "popover";

const arrow = "[--arrow-size:10px] [--arrow-background:var(--color-background)]";
const tip = "border-s border-t border-foreground/10";
export const classes = {
  popover: {
    positioner: "z-50",
    content: "w-72 rounded-2xl border border-foreground/10 bg-background p-4 shadow-xl outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
    arrow,
    tip,
    title: "text-base font-medium",
    description: "mt-1 opacity-80",
    body: "mt-3",
  },
  tooltip: {
    positioner: "z-50",
    content: "max-w-xs rounded-xl border border-foreground/10 bg-background px-3 py-1.5 text-xs shadow-md/5 data-[state=open]:animate-in data-[state=open]:fade-in-0",
    arrow,
    tip,
  },
};

export const combinations = () => [];

export const snippets = (c) => `<!-- popover -->
<div data-midone="popover">
  <button data-midone-part="trigger" type="button">Share</button>
  <div data-midone-part="positioner" class="${c.popover.positioner}">
    <div data-midone-part="content" class="${c.popover.content}">
      <div data-midone-part="arrow" class="${c.popover.arrow}"><div data-midone-part="arrow-tip" class="${c.popover.tip}"></div></div>
      <div data-midone-part="title" class="${c.popover.title}">Share this store</div>
      <div data-midone-part="description" class="${c.popover.description}">Anyone with the link can see it.</div>
    </div>
  </div>
</div>

<!-- tooltip -->
<div data-midone="tooltip">
  <button data-midone-part="trigger" type="button">Save</button>
  <div data-midone-part="positioner" class="${c.tooltip.positioner}">
    <div data-midone-part="content" class="${c.tooltip.content}">
      <div data-midone-part="arrow" class="${c.tooltip.arrow}"><div data-midone-part="arrow-tip" class="${c.tooltip.tip}"></div></div>
      Saves without closing (Ctrl S)
    </div>
  </div>
</div>`;
