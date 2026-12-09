import { buttonClass } from "../../registry/vanilla/button.js";
import { inputClass, textareaClass } from "../../registry/vanilla/input.js";
import { initSwitch } from "../../registry/vanilla/switch.js";
import switchHtml from "../../registry/vanilla/switch.html?raw";
import { classes as cb, initCheckbox, initRadioGroup } from "../../registry/vanilla/checkbox.js";
import { classes as tb, initTabs } from "../../registry/vanilla/tabs.js";
import { classes as dl, initDialog } from "../../registry/vanilla/dialog.js";
import { classes as mn, initMenu } from "../../registry/vanilla/menu.js";
import { classes as sl, initSelect } from "../../registry/vanilla/select.js";
import { BUTTON_LOOKS, BUTTON_SIZES, BUTTON_VARIANTS, INPUT_SIZES, PLANS, SIZES_T, TABS, MENU, label } from "../components";

const button = (cls: string, text: string) => `<button type="button" data-midone="button" class="${cls}">${text}</button>`;
const demos: Record<string, () => string> = {
  button: () => `<div class="flex flex-col gap-3">${BUTTON_LOOKS.map(
    (look) => `<div class="flex flex-wrap gap-2">${BUTTON_VARIANTS.map((v) => button(buttonClass({ look, variant: v }), label(v))).join("")}</div>`,
  ).join("")}<div class="flex flex-wrap items-center gap-2">${BUTTON_SIZES.map((s) => button(buttonClass({ size: s }), `Size ${s}`)).join("")}</div></div>`,
  input: () => `<div class="flex flex-col gap-3 max-w-md">${INPUT_SIZES.map((s) => `<input type="text" data-midone="input" placeholder="Size ${s}" class="${inputClass({ size: s })}">`).join("")}
    <input type="text" data-midone="input" placeholder="Invalid" aria-invalid="true" class="${inputClass()}">
    <input type="text" data-midone="input" placeholder="Disabled" disabled class="${inputClass()}">
    <textarea data-midone="textarea" placeholder="Notes, small" class="${textareaClass({ size: "sm" })}"></textarea>
    <textarea data-midone="textarea" placeholder="Notes" class="${textareaClass()}"></textarea></div>`,
  // The markup people copy, with the labels and states of this demo.
  switch: () => {
    const [sm, md] = switchHtml.split("\n\n").map((s) => s.replace(/<!--[^]*?-->\n?/, ""));
    const one = (html: string, label: string, attrs = "") => html.replace(/Autopilot \((sm|md)\)/, label).replace(' name="autopilot" />', ` ${attrs} />`);
    return `<div class="flex flex-col gap-3">${one(md, "Autopilot")}${one(md, "Shields", "checked")}${one(sm, "Small")}${one(md, "Locked", "disabled")}</div>`;
  },
  checkbox: () => {
    const check = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;
    const box = (text: string, attrs = "") => `<label data-midone="checkbox" class="${cb.checkbox.root}"><input data-midone-part="input" ${attrs}><span data-midone-part="control" class="${cb.checkbox.control}"><span data-midone-part="indicator" class="${cb.checkbox.indicator}">${check}</span></span><span data-midone-part="label" class="${cb.checkbox.label}">${text}</span></label>`;
    const group = (title: string, items: { value: string; label: string; disabled?: boolean }[], name: string, checked: string | null, attrs = "") =>
      `<div data-midone="radio-group" ${attrs} class="${cb.radio.root}"><span data-midone-part="label" class="${cb.radio.label}">${title}</span>${items.map((i) =>
        `<label data-midone-part="item" class="${cb.radio.item}"><input data-midone-part="input" name="${name}" value="${i.value}" ${i.value === checked ? "checked" : ""} ${i.disabled ? "disabled" : ""}><span data-midone-part="control" class="${cb.radio.control}"></span><span data-midone-part="text" class="${cb.radio.text}">${i.label}</span></label>`).join("")}</div>`;
    return `<div class="flex flex-col gap-6"><div class="flex flex-col gap-3">${box("Accept the terms")}${box("Remember me", "checked")}${box("Select all", "data-indeterminate")}${box("Locked", "disabled")}</div>${group("Plan", PLANS, "plan", "monthly")}${group("Size", SIZES_T, "size", null, 'data-orientation="horizontal"')}</div>`;
  },
  tabs: () => `<div data-midone="tabs" class="${tb.root}"><div data-midone-part="list" class="${tb.list}">${TABS.map(
    (t) => `<button data-midone-part="trigger" data-value="${t.value}" ${t.disabled ? "disabled" : ""} class="${tb.trigger}">${t.label}</button>`).join("")}<div data-midone-part="indicator" class="${tb.indicator}"></div></div>${TABS.map(
    (t) => `<div data-midone-part="content" class="${tb.content}"><p class="p-2">${t.text}</p></div>`).join("")}</div>`,
  dialog: () => {
    const x = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;
    return `<div data-midone="dialog"><button data-midone-part="trigger" data-midone="button" class="${buttonClass({ variant: "danger" })}">Delete file</button>
      <div data-midone-part="backdrop" class="${dl.backdrop}"></div>
      <div data-midone-part="positioner" class="${dl.positioner}"><div data-midone-part="content" class="${dl.content}">
        <h2 data-midone-part="title" class="${dl.title}">Delete this file?</h2>
        <p data-midone-part="description" class="${dl.description}">It goes for good, with its history.</p>
        <div class="${dl.body}"><div class="flex justify-end gap-2">
          <button type="button" data-midone="button" data-midone-close class="${buttonClass({ look: "outline", variant: "ghost" })}">Cancel</button>
          <button type="button" data-midone="button" data-midone-close class="${buttonClass({ variant: "danger" })}">Delete</button>
        </div></div>
        <button data-midone-part="close" class="${dl.close}">${x}</button>
      </div></div></div>`;
  },
  menu: () => `<div data-midone="menu"><button data-midone-part="trigger" data-midone="button" class="${buttonClass({ look: "outline", variant: "ghost" })}">Actions</button>
    <div data-midone-part="positioner" class="${mn.positioner}"><div data-midone-part="content" class="${mn.content}">${MENU.map((i) =>
      "type" in i ? `<hr data-midone-part="separator" class="${mn.separator}">`
        : `<div data-midone-part="item" data-value="${i.value}" ${i.disabled ? "data-disabled" : ""} class="${mn.item}">${i.label}${i.shortcut ? `<span class="${mn.shortcut}">${i.shortcut}</span>` : ""}</div>`).join("")}</div></div></div>`,
  select: () => {
    const chevron = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`;
    const check = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;
    const one = (title: string, items: { value: string; label: string; disabled?: boolean }[], size: "md" | "lg", attrs: string, name = "") =>
      `<div data-midone="select" ${attrs} class="${sl.root}"><label data-midone-part="label" class="${sl.label}">${title}</label>
        <div data-midone-part="control" class="${sl.control}"><button data-midone-part="trigger" class="${sl.trigger} ${sl.size[size]}"><span data-midone-part="value-text" class="${sl.valueText}"></span><span data-midone-part="indicator" class="${sl.indicator}">${chevron}</span></button></div>
        <div data-midone-part="positioner" class="${sl.positioner}"><div data-midone-part="content" class="${sl.content}">${items.map((i) =>
          `<div data-midone-part="item" data-value="${i.value}" ${i.disabled ? "data-disabled" : ""} class="${sl.item}"><span data-midone-part="item-text" class="${sl.itemText}">${i.label}</span><span data-midone-part="item-indicator" class="${sl.itemIndicator}">${check}</span></div>`).join("")}</div></div>
        <select data-midone-part="hidden-select" ${name ? `name="${name}"` : ""}></select></div>`;
    return `<div class="flex flex-col gap-4 max-w-md">${one("Plan", PLANS, "md", 'data-placeholder="Pick a plan"', "plan")}${one("Size", SIZES_T, "lg", 'data-default-value="m"')}</div>`;
  },
};
const init: Record<string, (root: HTMLElement) => void> = {
  select: (root) => root.querySelectorAll<HTMLElement>('[data-midone="select"]').forEach((el) => initSelect(el)),
  menu: (root) => root.querySelectorAll<HTMLElement>('[data-midone="menu"]').forEach((el) => initMenu(el)),
  dialog: (root) => root.querySelectorAll<HTMLElement>('[data-midone="dialog"]').forEach((el) => initDialog(el)),
  tabs: (root) => root.querySelectorAll<HTMLElement>('[data-midone="tabs"]').forEach((el) => initTabs(el)),
  checkbox: (root) => {
    root.querySelectorAll<HTMLElement>('[data-midone="checkbox"]').forEach((el) => initCheckbox(el));
    root.querySelectorAll<HTMLElement>('[data-midone="radio-group"]').forEach((el) => initRadioGroup(el));
  },
  switch: (root) => root.querySelectorAll<HTMLElement>('[data-midone="switch"]').forEach((el) => initSwitch(el)),
};
export function mountVanilla() {
  for (const [name, demo] of Object.entries(demos)) {
    const root = document.getElementById(`${name}-vanilla`)!;
    root.innerHTML = demo();
    init[name]?.(root);
  }
}
