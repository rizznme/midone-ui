// Checkbox and Radio Group: a small box (or circle) that shows its state.
export const name = "checkbox";

const box = "relative flex shrink-0 items-center justify-center border border-input bg-card shadow-control transition-[color,background-color,border-color,box-shadow,scale] duration-150 ease-out active:scale-90 data-focus-visible:ring-3 data-focus-visible:ring-ring";

export const classes = {
  checkbox: {
    root: "inline-flex items-center gap-3 cursor-pointer data-disabled:cursor-not-allowed data-disabled:opacity-50",
    control: `${box} size-4 rounded-[calc(var(--radius-item)-2px)] data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground`,
    // The tick pops in.
    indicator: "flex size-3 [&>svg]:size-3 [&>svg]:stroke-3 transition-[scale,opacity] duration-200 ease-spring starting:scale-50 starting:opacity-0",
    label: "select-none",
  },
  radio: {
    root: "flex flex-col gap-2.5 data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:flex-wrap data-[orientation=horizontal]:gap-x-5 [&>[data-part=label]]:basis-full",
    label: "mb-0.5 font-medium",
    // The dot sits on the first line, so an option with a description reads as one block.
    item: "inline-flex items-start gap-3 cursor-pointer data-disabled:cursor-not-allowed data-disabled:opacity-50",
    control: `${box} mt-0.5 size-4 rounded-full before:size-2 before:scale-0 before:rounded-full before:bg-primary before:opacity-0 before:transition-[opacity,scale] before:duration-200 before:ease-spring data-[state=checked]:border-primary data-[state=checked]:before:scale-100 data-[state=checked]:before:opacity-100`,
    text: "select-none",
    // An option's line of explanation under its name.
    description: "mt-0.5 block text-xs text-muted-foreground",
  },
};

export const combinations = (c) => [[c.checkbox.control], [c.radio.control]];

// The check and the dash, as plain SVG so every stack draws the same.
export const icons = {
  check: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  minus: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/></svg>',
};

export const snippets = (c) => `<!-- checkbox -->
<label data-midone="checkbox" class="${c.checkbox.root}">
  <input data-midone-part="input" name="terms" value="yes" />
  <span data-midone-part="control" class="${c.checkbox.control}">
    <span data-midone-part="indicator" class="${c.checkbox.indicator}">${icons.check}</span>
  </span>
  <span data-midone-part="label" class="${c.checkbox.label}">Accept the terms</span>
</label>

<!-- radio group: one item per option, set up on its input like any radio button -->
<div data-midone="radio-group" class="${c.radio.root}">
  <span data-midone-part="label" class="${c.radio.label}">Plan</span>
  <label data-midone-part="item" class="${c.radio.item}">
    <input data-midone-part="input" name="plan" value="monthly" checked />
    <span data-midone-part="control" class="${c.radio.control}"></span>
    <span data-midone-part="text" class="${c.radio.text}">Monthly</span>
  </label>
  <label data-midone-part="item" class="${c.radio.item}">
    <input data-midone-part="input" name="plan" value="yearly" />
    <span data-midone-part="control" class="${c.radio.control}"></span>
    <span data-midone-part="text" class="${c.radio.text}">Yearly<span data-midone-part="description" class="${c.radio.description}">Two months free</span></span>
  </label>
</div>`;
