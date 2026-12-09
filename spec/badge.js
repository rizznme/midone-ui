// Badge: a small label in the Button's colors and looks.
import { surface } from "./_surface.js";
import { still } from "./_still.js";

export const name = "badge";

export const classes = {
  base: "relative isolate inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-lg px-2 py-0.5 text-xs font-medium [&_svg]:size-3.5 [&_svg]:shrink-0 before:absolute before:-z-1 before:rounded-[inherit] after:absolute after:-z-1",
  ...still(surface("after:rounded-[calc(0.5rem-2px)]")),
};

export const combinations = (c) => Object.keys(c.look).flatMap((look) => Object.values(c.variant[look]).map((v) => [c.base, c.look[look], v]));

export const snippets = (c) =>
  Object.keys(c.look)
    .map((look) => `<!-- ${look} -->\n` + Object.entries(c.variant[look]).map(([v, cls]) => `<span data-midone="badge" class="${c.base} ${c.look[look]} ${cls}">${v}</span>`).join("\n"))
    .join("\n\n");
