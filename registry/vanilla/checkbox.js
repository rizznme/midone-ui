// Checkbox and Radio Group for plain HTML, Laravel Blade and Django. Copy the markup
// from checkbox.html, then start them once:
//
//   import { initCheckbox, initRadioGroup } from "./checkbox.js";
//   document.querySelectorAll('[data-midone="checkbox"]').forEach((el) => initCheckbox(el));
//   document.querySelectorAll('[data-midone="radio-group"]').forEach((el) => initRadioGroup(el));
//
// Set them up as plain form fields, on each <input>: name, value, checked, disabled
// (and data-indeterminate for a checkbox that starts half checked). A radio group
// takes data-orientation="horizontal" on its root.
import * as checkbox from "@zag-js/checkbox";
import * as radio from "@zag-js/radio-group";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";

// @midone-classes checkbox (written by npm run sync from spec/checkbox.js: change them there)
const classes = {
  checkbox: {
    root: "inline-flex items-center gap-3 cursor-pointer data-disabled:cursor-not-allowed data-disabled:opacity-50",
    control: "relative flex shrink-0 items-center justify-center border border-input bg-card shadow-control transition-[color,background-color,border-color,box-shadow,scale] duration-150 ease-out active:scale-90 data-focus-visible:ring-3 data-focus-visible:ring-ring size-4 rounded-[calc(var(--radius-item)-2px)] data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground",
    indicator: "flex size-3 [&>svg]:size-3 [&>svg]:stroke-3 transition-[scale,opacity] duration-200 ease-spring starting:scale-50 starting:opacity-0",
    label: "select-none",
  },
  radio: {
    root: "flex flex-col gap-2.5 data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:flex-wrap data-[orientation=horizontal]:gap-x-5 [&>[data-part=label]]:basis-full",
    label: "mb-0.5 font-medium",
    item: "inline-flex items-start gap-3 cursor-pointer data-disabled:cursor-not-allowed data-disabled:opacity-50",
    control: "relative flex shrink-0 items-center justify-center border border-input bg-card shadow-control transition-[color,background-color,border-color,box-shadow,scale] duration-150 ease-out active:scale-90 data-focus-visible:ring-3 data-focus-visible:ring-ring mt-0.5 size-4 rounded-full before:size-2 before:scale-0 before:rounded-full before:bg-primary before:opacity-0 before:transition-[opacity,scale] before:duration-200 before:ease-spring data-[state=checked]:border-primary data-[state=checked]:before:scale-100 data-[state=checked]:before:opacity-100",
    text: "select-none",
    description: "mt-0.5 block text-xs text-muted-foreground",
  },
};
// @end

export { classes };

const CHECK = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
const MINUS = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/></svg>';
let count = 0;
const flag = (el, name) => el.hasAttribute(name);

/** Starts the checkbox in `root` (a <label data-midone="checkbox">). Returns a function that stops it;
 *  its setChecked(true | false | "indeterminate") ticks it from code (a "select all", say). */
export function initCheckbox(root, { onCheckedChange } = {}) {
  const part = (name) => root.querySelector(`[data-midone-part="${name}"]`);
  const input = part("input");
  const service = new VanillaMachine(checkbox.machine, {
    id: root.id || `midone-checkbox-${++count}`,
    dir: document.documentElement.getAttribute("dir") === "rtl" ? "rtl" : "ltr",
    defaultChecked: flag(input, "data-indeterminate") ? "indeterminate" : flag(input, "checked"),
    disabled: flag(input, "disabled"),
    name: input.getAttribute("name") ?? undefined,
    value: input.getAttribute("value") ?? undefined,
    onCheckedChange: (details) => onCheckedChange?.(details.checked),
  });
  // Which icon is in the indicator now. Swapped only when that changes: replacing it on
  // every render would remove the element under the pointer mid-click, and the click is lost.
  let icon;
  const render = () => {
    const api = checkbox.connect(service.service, normalizeProps);
    spreadProps(root, api.getRootProps());
    spreadProps(part("input"), api.getHiddenInputProps());
    spreadProps(part("control"), api.getControlProps());
    const indicator = part("indicator");
    spreadProps(indicator, api.getIndicatorProps());
    const want = api.indeterminate ? MINUS : CHECK;
    if (icon !== want) indicator.innerHTML = icon = want;
    if (part("label")) spreadProps(part("label"), api.getLabelProps());
  };
  // Parts first, then the machine: it measures and finds them by the ids render() gives them.
  render();
  service.subscribe(render);
  service.start();
  const stop = () => service.stop();
  // Straight to the machine, the form's input set by hand: api.setChecked() sends a change
  // through the input, which comes back as a click and undoes "indeterminate".
  stop.setChecked = (value) => {
    if (checkbox.connect(service.service, normalizeProps).checkedState === value) return;
    service.send({ type: "CHECKED.SET", checked: value, isTrusted: true });
    input.checked = value === true;
  };
  return stop;
}

/** Starts the radio group in `root` (a <div data-midone="radio-group">). Returns a function that stops it;
 *  its setValue(value) picks that item from code. */
export function initRadioGroup(root, { onValueChange } = {}) {
  const items = [...root.querySelectorAll('[data-midone-part="item"]')].map((el) => {
    const input = el.querySelector('[data-midone-part="input"]');
    return { el, input, value: input.getAttribute("value"), disabled: flag(input, "disabled") };
  });
  const service = new VanillaMachine(radio.machine, {
    id: root.id || `midone-radio-${++count}`,
    dir: document.documentElement.getAttribute("dir") === "rtl" ? "rtl" : "ltr",
    defaultValue: items.find((i) => flag(i.input, "checked"))?.value ?? null,
    name: items[0]?.input.getAttribute("name") ?? undefined,
    orientation: root.dataset.orientation || "vertical",
    onValueChange: (details) => onValueChange?.(details.value),
  });
  const render = () => {
    const api = radio.connect(service.service, normalizeProps);
    spreadProps(root, api.getRootProps());
    const label = root.querySelector(':scope > [data-midone-part="label"]');
    if (label) spreadProps(label, api.getLabelProps());
    for (const { el, value, disabled } of items) {
      const item = disabled ? { value, disabled } : { value };
      const part = (name) => el.querySelector(`[data-midone-part="${name}"]`);
      spreadProps(el, api.getItemProps(item));
      spreadProps(part("input"), api.getItemHiddenInputProps(item));
      spreadProps(part("control"), api.getItemControlProps(item));
      spreadProps(part("text"), api.getItemTextProps(item));
    }
  };
  // Parts first, then the machine: it measures and finds them by the ids render() gives them.
  render();
  service.subscribe(render);
  service.start();
  const stop = () => service.stop();
  stop.setValue = (value) => radio.connect(service.service, normalizeProps).setValue(value);
  return stop;
}
