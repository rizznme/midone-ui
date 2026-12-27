// Toggle Group: a row of buttons where one (or several) stay pressed: a view (list or grid),
// an alignment, text styles. Zag's toggle-group machine moves between them with the arrow keys.
export const name = "toggle-group";

export const classes = {
  root: "inline-flex items-center gap-0.5 rounded-control bg-muted p-0.5 data-disabled:opacity-50",
  item: "inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-item font-medium whitespace-nowrap text-muted-foreground outline-none transition-[color,background-color,box-shadow] duration-150 ease-out hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring data-[state=on]:bg-card data-[state=on]:text-foreground data-[state=on]:shadow-control disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-3.5 [&_svg]:shrink-0",
  // Two steps under the field heights, as it sits inside a padded track.
  size: { sm: "h-6 px-2 text-xs", md: "h-7 px-3 text-sm", lg: "h-8 px-3.5 text-sm" },
};

export const combinations = (c) => Object.values(c.size).map((s) => [c.item, s]);

export const snippets = (c) => `<div data-midone="toggle-group" class="${c.root}" data-value="list">
${["List", "Board", "Calendar"].map((l) => `  <button data-midone-part="item" data-value="${l.toLowerCase()}" type="button" class="${c.item} ${c.size.md}">${l}</button>`).join("\n")}
</div>

<!-- several at once -->
<div data-midone="toggle-group" class="${c.root}" data-multiple data-value="bold">
${["Bold", "Italic", "Underline"].map((l) => `  <button data-midone-part="item" data-value="${l.toLowerCase()}" type="button" class="${c.item} ${c.size.md}">${l}</button>`).join("\n")}
</div>`;
