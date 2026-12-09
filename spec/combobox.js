// Combobox: type to narrow a list, then pick. The field is Input's, the list is Select's.
import { classes as input } from "./input.js";
import { classes as select } from "./select.js";

export const name = "combobox";

export const classes = {
  root: select.root,
  label: select.label,
  control: "relative",
  input: `${input.input.base} pe-10`,
  size: input.input.size,
  trigger: "absolute inset-y-0 end-1.5 my-auto flex size-7 cursor-pointer items-center justify-center rounded-lg opacity-60 outline-none hover:bg-foreground/5 hover:opacity-100 [&>svg]:size-4 data-[state=open]:[&>svg]:rotate-180 [&>svg]:transition",
  positioner: select.positioner,
  content: select.content,
  item: select.item,
  itemText: select.itemText,
  itemIndicator: select.itemIndicator,
  empty: "px-2.5 py-1.5 opacity-60",
};

export const combinations = (c) => Object.values(c.size).map((s) => [c.input, s]);

export const snippets = (c) => `<!-- combobox: one item per option with its data-value; data-empty is shown when nothing matches.
     The hidden input (name it) carries the value in a form. -->
<div data-midone="combobox" data-placeholder="Search a city" class="${c.root}">
  <label data-midone-part="label" class="${c.label}">City</label>
  <div data-midone-part="control" class="${c.control}">
    <input data-midone-part="input" class="${c.input} ${c.size.md}" />
    <button data-midone-part="trigger" class="${c.trigger}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></button>
  </div>
  <div data-midone-part="positioner" class="${c.positioner}">
    <div data-midone-part="content" class="${c.content}">
      <div data-midone-part="item" data-value="jakarta" class="${c.item}"><span data-midone-part="item-text" class="${c.itemText}">Jakarta</span><span data-midone-part="item-indicator" class="${c.itemIndicator}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span></div>
      <div data-midone-part="item" data-value="surabaya" class="${c.item}"><span data-midone-part="item-text" class="${c.itemText}">Surabaya</span><span data-midone-part="item-indicator" class="${c.itemIndicator}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span></div>
      <div data-midone-part="empty" class="${c.empty}">No city matches.</div>
    </div>
  </div>
  <input type="hidden" data-midone-part="value" name="city" />
</div>`;
