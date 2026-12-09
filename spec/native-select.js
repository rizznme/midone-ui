// Native Select: the browser's own <select>, dressed like Input, with a chevron.
import { classes as input } from "./input.js";

export const name = "native-select";

export const classes = {
  root: "relative flex w-full",
  select: `${input.input.base.replace("px-3 ", "")} appearance-none cursor-pointer ps-3 pe-9`,
  size: input.input.size,
  chevron: "pointer-events-none absolute inset-y-0 end-3 my-auto flex items-center text-muted-foreground [&>svg]:size-4",
};

export const combinations = (c) => Object.values(c.size).map((s) => [c.select, s]);

const CHEVRON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';

export const snippets = (c) => `<span data-midone="native-select" class="${c.root}">
  <select name="country" class="${c.select} ${c.size.md}">
    <option>Indonesia</option>
    <option>Malaysia</option>
    <option>Singapore</option>
  </select>
  <span aria-hidden="true" class="${c.chevron}">${CHEVRON}</span>
</span>`;
