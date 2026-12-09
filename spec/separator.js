// Separator: a hairline between things, across or down.
export const name = "separator";

export const classes = {
  base: "shrink-0 bg-foreground/15 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch",
};

export const combinations = () => [];

export const snippets = (c) => `<div data-midone="separator" role="separator" aria-orientation="horizontal" data-orientation="horizontal" class="${c.base}"></div>

<div data-midone="separator" role="separator" aria-orientation="vertical" data-orientation="vertical" class="${c.base}"></div>`;
