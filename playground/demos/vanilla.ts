import { buttonClass } from "../../registry/vanilla/button.js";
import { inputClass, textareaClass } from "../../registry/vanilla/input.js";
import { initSwitch } from "../../registry/vanilla/switch.js";
import switchHtml from "../../registry/vanilla/switch.html?raw";
import { classes as cb, initCheckbox, initRadioGroup } from "../../registry/vanilla/checkbox.js";
import { classes as tb, initTabs } from "../../registry/vanilla/tabs.js";
import { classes as dl, initDialog } from "../../registry/vanilla/dialog.js";
import { classes as mn, initMenu } from "../../registry/vanilla/menu.js";
import { classes as ctx, initContextMenu } from "../../registry/vanilla/context-menu.js";
import { classes as mb, initMenubar } from "../../registry/vanilla/menubar.js";
import { classes as spl, initSplitter } from "../../registry/vanilla/splitter.js";
import { classes as sk } from "../../registry/vanilla/skeleton.js";
import { classes as sl, initSelect } from "../../registry/vanilla/select.js";
import { classes as bd } from "../../registry/vanilla/badge.js";
import { classes as tl } from "../../registry/vanilla/timeline.js";
import { classes as fp, initFloatingPanel } from "../../registry/vanilla/floating-panel.js";
import { classes as al } from "../../registry/vanilla/alert.js";
import { classes as bx } from "../../registry/vanilla/box.js";
import { classes as sp } from "../../registry/vanilla/separator.js";
import { classes as bc, initBreadcrumb } from "../../registry/vanilla/breadcrumb.js";
import { classes as av, initAvatar } from "../../registry/vanilla/avatar.js";
import { classes as fd } from "../../registry/vanilla/field.js";
import { classes as ns } from "../../registry/vanilla/native-select.js";
import { classes as pg } from "../../registry/vanilla/progress.js";
import { classes as tbl } from "../../registry/vanilla/table.js";
import { classes as ac, initAccordion } from "../../registry/vanilla/accordion.js";
import { classes as po, initPopover, initTooltip } from "../../registry/vanilla/popover.js";
import { classes as sh, initSheet } from "../../registry/vanilla/sheet.js";
import { classes as sd, initSlider } from "../../registry/vanilla/slider.js";
import { initPagination } from "../../registry/vanilla/pagination.js";
import { classes as sa, initScrollArea } from "../../registry/vanilla/scroll-area.js";
import { initToaster, toaster } from "../../registry/vanilla/toast.js";
import { classes as cbx, initCombobox } from "../../registry/vanilla/combobox.js";
import { classes as car, initCarousel } from "../../registry/vanilla/carousel.js";
import { classes as dp, initDatePicker } from "../../registry/vanilla/date-picker.js";
import { classes as fi, initFileIcon } from "../../registry/vanilla/file-icon.js";
import { classes as an, initAnimatedNumber } from "../../registry/vanilla/animated-number.js";
import { classes as es, initElasticSlider } from "../../registry/vanilla/elastic-slider.js";
import { classes as rh, initRangeHistogram } from "../../registry/vanilla/range-histogram.js";
import { classes as ic, initImageCompare } from "../../registry/vanilla/image-compare.js";
import { classes as ah, initActivityHeatmap } from "../../registry/vanilla/activity-heatmap.js";
import { classes as hc, initHoldToConfirm } from "../../registry/vanilla/hold-to-confirm.js";
import { classes as cal, initCalendar } from "../../registry/vanilla/calendar.js";
import { classes as il, initIllustration } from "../../registry/vanilla/illustration.js";
import { classes as cm, initCommand } from "../../registry/vanilla/command.js";
import { classes as pin, initPinInput } from "../../registry/vanilla/pin-input.js";
import { classes as rt, initRating } from "../../registry/vanilla/rating.js";
import { classes as tg, initTagsInput } from "../../registry/vanilla/tags-input.js";
import { classes as ni, initNumberInput } from "../../registry/vanilla/number-input.js";
import { classes as fu, initFileUpload } from "../../registry/vanilla/file-upload.js";
import { classes as tgl, initToggleGroup } from "../../registry/vanilla/toggle-group.js";
import { classes as st, initSteps } from "../../registry/vanilla/steps.js";
import { classes as hvc, initHoverCard } from "../../registry/vanilla/hover-card.js";
import { MENU_PICKED, CONTEXT_MENU, MENUBAR, MENUBAR_CHECKED, MENUBAR_PICKED, SPLIT, SPLIT_CLASS, SPLIT_PANEL_CLASS, BUTTON_LOOKS, BUTTON_SIZES, BUTTON_VARIANTS, INPUT_SIZES, PLANS, SIZES_T, TABS, MENU, CRUMBS, LONG_CRUMBS, COMMANDS, PHOTO, COLUMNS, ORDERS, FAQ, ROWS, CITIES, SLIDES, SLIDE_CLASS, MONTHS, SALES, BY_CHANNEL, SHARE, STORES, FILES, DISHES, label, TIMELINE, COUNT_START, TOTALS, USD, COUNT_CLASS, TOTAL_CLASS, VOLUME, RATE_BARS, RATE_RANGE, COMPARE_BEFORE, COMPARE_AFTER, COMPARE_CLASS, HEATMAP_DAYS, HEATMAP_END, SKILLS, SKILL_SERIES, GAUGE, CALENDAR_EVENTS, CALENDAR_TODAY, VIEWS, STYLES, SETUP, LABELS, RECEIPTS } from "../components";

/** A sheet's or a dialog's body: a Scroll Area with fading edges, holding the content. */
const scrollBody = (body: string, inner: string, html: string) => `<div data-midone-part="body" data-midone="scroll-area" class="${sa.root} ${body}"><div data-midone-part="viewport" class="${sa.viewport}"><div data-midone-part="content" class="${sa.content}"><div class="${inner}">${html}</div></div></div><div data-midone-part="fade" class="${sa.fadeTop}"></div><div data-midone-part="fade" class="${sa.fadeBottom}"></div><div data-midone-part="scrollbar" data-orientation="vertical" class="${sa.scrollbar}"><div data-midone-part="thumb" class="${sa.thumb}"></div></div><div data-midone-part="scrollbar" data-orientation="horizontal" class="${sa.scrollbar}"><div data-midone-part="thumb" class="${sa.thumb}"></div></div><div data-midone-part="corner" class="${sa.corner}"></div></div>`;

const button = (cls: string, text: string) => `<button type="button" data-midone="button" class="${cls}">${text}</button>`;
// Chart.js and MapLibre are two thirds of the demos' weight, and only the Chart and Map pages
// show them, so those two load when their demo is first shown.
const chartModule = () => import("../../registry/vanilla/chart.js");
const mapModule = () => import("../../registry/vanilla/map.js");

// The markup of the form and progress components' demos, as the other stacks draw it.
const STAR_SVG = (cls: string) => `<svg viewBox="0 0 24 24" aria-hidden="true" class="${cls}"><path d="M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.54L12 17.5l-5.87 3.08 1.12-6.54L2.5 9.41l6.56-.95z"/></svg>`;
const X_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>`;
const pinHtml = (label: string, n: number, size: "sm" | "md", name: string, attrs = "") =>
  `<div data-midone="pin-input" class="${pin.root}" ${attrs}><label data-midone-part="label" class="${pin.label}">${label}</label><div data-midone-part="control" class="${pin.control}">${Array.from({ length: n }, (_, i) => `<input data-midone-part="input" data-index="${i}" class="${pin.input} ${pin.size[size]}">`).join("")}</div><input data-midone-part="hidden-input" name="${name}"></div>`;
const ratingHtml = (label: string | null, value: number, size: "sm" | "md", name: string, attrs = "") =>
  `<div data-midone="rating" class="${rt.root}" data-value="${value}" ${attrs}>${label ? `<label data-midone-part="label" class="${rt.label}">${label}</label>` : ""}<div data-midone-part="control" class="${rt.control}">${Array.from({ length: 5 }, () => `<span data-midone-part="item" class="${rt.item} ${rt.size[size]}">${STAR_SVG(rt.star)}${STAR_SVG(rt.lit)}</span>`).join("")}</div><input data-midone-part="hidden-input" name="${name}"></div>`;
const toggleHtml = (label: string, items: { value: string; label: string }[], value: string, attrs = "") =>
  `<div data-midone="toggle-group" aria-label="${label}" class="${tgl.root}" data-value="${value}" ${attrs}>${items.map((i) => `<button data-midone-part="item" data-value="${i.value}" type="button" class="${tgl.item} ${tgl.size.md}">${i.label}</button>`).join("")}</div>`;


// A menu's list as markup, submenus too: the same items React, Vue and Svelte take as data.
type DemoMenuItem = { type?: string; value?: string; label?: string; shortcut?: string; disabled?: boolean; name?: string; items?: DemoMenuItem[] };
const CHECK = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;
const CHEVRON = `<svg class="${mn.chevron}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`;
const menuList = (items: readonly DemoMenuItem[], checked: string[] = [], picked: Record<string, string> = {}): string =>
  `<div data-midone-part="positioner" class="${mn.positioner}"><div data-midone-part="content" class="${mn.content}">${items.map((i) =>
    i.type === "separator" ? `<hr data-midone-part="separator" class="${mn.separator}">`
      : i.type === "label" ? `<div data-midone-part="label" class="${mn.label}">${i.label}</div>`
      : i.type === "checkbox" ? `<div data-midone-part="item" data-type="checkbox" data-value="${i.value}" ${checked.includes(i.value!) ? "data-checked" : ""} class="${mn.item}"><span class="${mn.check}"><span data-midone-part="indicator">${CHECK}</span></span>${i.label}</div>`
      : i.type === "radio" ? `<div data-midone-part="item" data-type="radio" data-name="${i.name}" data-value="${i.value}" ${picked[i.name!] === i.value ? "data-checked" : ""} class="${mn.item}"><span class="${mn.radio}"><span data-midone-part="indicator" class="${mn.dot}"></span></span>${i.label}</div>`
      : i.type === "submenu" ? `<div data-midone-part="item" data-type="submenu" data-value="${i.value}" class="${mn.subtrigger}">${i.label}${CHEVRON}</div>${menuList(i.items!, checked, picked)}`
      : `<div data-midone-part="item" data-value="${i.value}" ${i.disabled ? "data-disabled" : ""} class="${mn.item}">${i.label}${i.shortcut ? `<span class="${mn.shortcut}">${i.shortcut}</span>` : ""}</div>`).join("")}</div></div>`;

const demos: Record<string, () => string | Promise<string>> = {
  "context-menu": () => `<div data-midone="context-menu"><div data-midone-part="trigger" class="${ctx.trigger} flex h-32 items-center justify-center rounded-box border border-dashed border-border text-muted-foreground">Right click here</div>${menuList(CONTEXT_MENU)}</div>`,
  menubar: () => `<div data-midone="menubar" class="${mb.root}">${MENUBAR.map((m) => `<div data-midone-part="menu" class="contents"><button data-midone-part="trigger" type="button" class="${mb.trigger}">${m.label}</button>${menuList(m.items, MENUBAR_CHECKED, MENUBAR_PICKED)}</div>`).join("")}</div>`,
  splitter: () => `<div data-midone="splitter" class="${spl.root} ${SPLIT_CLASS}">${SPLIT.map((p, i) => `${i ? `<div data-midone-part="resize-trigger" class="${spl.handle}"><div class="${spl.grip}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/></svg></div></div>` : ""}<div data-midone-part="panel" data-id="${p.id}" ${"size" in p ? `data-size="${p.size}"` : ""} ${"minSize" in p ? `data-min-size="${p.minSize}"` : ""} class="${spl.panel} ${SPLIT_PANEL_CLASS}">${p.text}</div>`).join("")}</div>`,
  skeleton: () => `<div class="flex items-center gap-3" role="status" aria-busy="true" aria-label="Loading"><div data-midone="skeleton" aria-hidden="true" class="${sk.base} ${sk.shape.circle} size-10"></div><div class="flex flex-col gap-2"><div data-midone="skeleton" aria-hidden="true" class="${sk.base} ${sk.shape.box} h-4 w-48"></div><div data-midone="skeleton" aria-hidden="true" class="${sk.base} ${sk.shape.box} h-4 w-32"></div></div></div>`,
  "pin-input": () => `<div class="flex flex-col gap-5">${pinHtml("Sign-in code", 6, "md", "code")}${pinHtml("PIN", 4, "sm", "pin", 'data-mask data-value="12"')}</div>`,
  rating: () => `<div class="flex flex-col gap-5">${ratingHtml("How was it?", 4, "md", "rating")}${ratingHtml(null, 3.5, "sm", "average", 'aria-label="Average score" data-allow-half data-read-only')}</div>`,
  "tags-input": () => `<div data-midone="tags-input" class="${tg.root} max-w-sm" data-value='${JSON.stringify(LABELS)}'><label data-midone-part="label" class="${tg.label}">Labels</label><div data-midone-part="control" class="${tg.control}"><template data-midone-part="item-template"><span data-midone-part="item" class="${tg.item}"><span data-midone-part="item-preview" class="${tg.tag}"><span data-midone-part="item-text" class="${tg.text}"></span><button data-midone-part="item-delete-trigger" type="button" class="${tg.remove}">${X_SVG}</button></span><input data-midone-part="item-input" class="${tg.edit}"></span></template><input data-midone-part="input" placeholder="Add a label" class="${tg.input}"></div><input data-midone-part="hidden-input" name="labels"></div>`,
  "number-input": () => `<div data-midone="number-input" class="${ni.root} max-w-40" data-min="1" data-max="20"><label data-midone-part="label" class="${ni.label}">Seats</label><div data-midone-part="control" class="${ni.control} ${ni.size.md}"><button data-midone-part="decrement-trigger" type="button" class="${ni.decrement} ${ni.stepSize.md}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg></button><input data-midone-part="input" name="seats" value="5" class="${ni.input}"><button data-midone-part="increment-trigger" type="button" class="${ni.increment} ${ni.stepSize.md}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button></div></div>`,
  "file-upload": () => `<div data-midone="file-upload" class="${fu.root} max-w-md" data-max-files="5" data-accept="${RECEIPTS.join(",")}"><label data-midone-part="label" class="${fu.label}">Receipts</label><div data-midone-part="dropzone" class="${fu.dropzone}"><span class="${fu.icon}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3m0 0L7 8m5-5 5 5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/></svg></span><span class="${fu.title}">Drop files here or <button data-midone-part="trigger" type="button" class="${fu.pick}">pick them</button></span><span class="${fu.hint}">Pictures or PDFs, up to 5</span></div><ul data-midone-part="item-group" class="${fu.items}" hidden><template data-midone-part="item-template"><li data-midone-part="item" class="${fu.item}"><span data-midone-part="item-name" class="${fu.name}"></span><span data-midone-part="item-size-text" class="${fu.size}"></span><button data-midone-part="item-delete-trigger" type="button" class="${fu.remove}">${X_SVG}</button></li></template></ul><input data-midone-part="hidden-input" name="receipts"></div>`,
  "toggle-group": () => `<div class="flex flex-col items-start gap-4">${toggleHtml("View", VIEWS, "list")}${toggleHtml("Text style", STYLES, "bold", "data-multiple")}</div>`,
  steps: () => `<div data-midone="steps" class="${st.root} max-w-xl" data-step="1"><ol data-midone-part="list" class="${st.list}">${SETUP.map((s, i) => `<li data-midone-part="item" class="${st.item}"><button data-midone-part="trigger" type="button" class="${st.trigger}"><span data-midone-part="indicator" class="${st.indicator}">${i + 1}</span><span class="${st.title}">${s.title}</span></button>${i < SETUP.length - 1 ? `<span data-midone-part="separator" class="${st.separator}"></span>` : ""}</li>`).join("")}</ol></div>`,
  "hover-card": () => `<div data-midone="hover-card"><a data-midone-part="trigger" href="#amara" class="text-sm font-medium underline underline-offset-4">Amara Nwosu</a><div data-midone-part="positioner" class="${hvc.positioner}"><div data-midone-part="content" class="${hvc.content}"><div data-midone-part="arrow" class="${hvc.arrow}"><div data-midone-part="arrow-tip" class="${hvc.tip}"></div></div><p class="text-sm font-medium">Amara Nwosu</p><p class="mt-1 text-[13px] text-muted-foreground">Head of finance, Lagos. Approves refunds over $500.</p></div></div></div>`,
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
    const group = (title: string, items: { value: string; label: string; description?: string; disabled?: boolean }[], name: string, checked: string | null, attrs = "") =>
      `<div data-midone="radio-group" ${attrs} class="${cb.radio.root}"><span data-midone-part="label" class="${cb.radio.label}">${title}</span>${items.map((i) =>
        `<label data-midone-part="item" class="${cb.radio.item}"><input data-midone-part="input" name="${name}" value="${i.value}" ${i.value === checked ? "checked" : ""} ${i.disabled ? "disabled" : ""}><span data-midone-part="control" class="${cb.radio.control}"></span><span data-midone-part="text" class="${cb.radio.text}">${i.label}${i.description ? `<span data-midone-part="description" class="${cb.radio.description}">${i.description}</span>` : ""}</span></label>`).join("")}</div>`;
    return `<div class="flex flex-col gap-6"><div class="flex flex-col gap-3">${box("Accept the terms")}${box("Remember me", "checked")}${box("Select all", "data-indeterminate")}${box("Locked", "disabled")}</div>${group("Plan", PLANS, "plan", "monthly")}${group("Size", SIZES_T, "size", null, 'data-orientation="horizontal"')}</div>`;
  },
  tabs: () => `<div data-midone="tabs" class="${tb.root}"><div data-midone-part="list" class="${tb.list}">${TABS.map(
    (t) => `<button data-midone-part="trigger" data-value="${t.value}" ${t.disabled ? "disabled" : ""} class="${tb.trigger}">${t.label}</button>`).join("")}<div data-midone-part="indicator" class="${tb.indicator}"></div></div>${TABS.map(
    (t) => `<div data-midone-part="content" class="${tb.content}"><p class="p-2">${t.text}</p></div>`).join("")}</div>`,
  dialog: () => {
    const x = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;
    return `<div data-midone="dialog"><button data-midone-part="trigger" data-midone="button" class="${buttonClass({ variant: "danger" })}">Delete file</button>
      <div data-midone-part="layer" class="${dl.layer}"><div data-midone-part="backdrop" class="${dl.backdrop}"></div>
      <div data-midone-part="positioner" class="${dl.positioner}"><div data-midone-part="content" class="${dl.content}">
        <h2 data-midone-part="title" class="${dl.title}">Delete this file?</h2>
        <p data-midone-part="description" class="${dl.description}">It goes for good, with its history.</p>
        ${scrollBody(dl.body, dl.bodyInner, `<div class="flex justify-end gap-2">
          <button type="button" data-midone="button" data-midone-close class="${buttonClass({ look: "outline", variant: "ghost" })}">Cancel</button>
          <button type="button" data-midone="button" data-midone-close class="${buttonClass({ variant: "danger" })}">Delete</button>
        </div>`)}
        <button data-midone-part="close" class="${dl.close}">${x}</button>
      </div></div></div></div>`;
  },
  menu: () => `<div data-midone="menu"><button data-midone-part="trigger" data-midone="button" class="${buttonClass({ look: "outline", variant: "ghost" })}">Actions</button>${menuList(MENU, [], MENU_PICKED)}</div>`,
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
  badge: () => `<div class="flex flex-col gap-2">${BUTTON_LOOKS.map((look) => `<div class="flex flex-wrap gap-2">${BUTTON_VARIANTS.map((v) => `<span data-midone="badge" class="${bd.base} ${bd.look[look]} ${bd.variant[look][v]}">${label(v)}</span>`).join("")}</div>`).join("")}</div>`,
  alert: () => {
    const x = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;
    const tri = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>`;
    const overdue = `<div role="alert" data-midone="alert" class="${al.base} ${al.look.outline} ${al.variant.outline.danger}"><span data-part="icon" class="${al.icon}">${tri}</span><div data-part="title" class="${al.title}">1 invoice is overdue: $214.92</div><div data-part="description" class="${al.description}">Their card was declined. Retry once they've topped up, or send a link to change card.</div><div data-part="actions" class="${al.actions}"><button type="button" data-midone="button" class="${buttonClass({ size: "sm", variant: "danger" })}">Retry payment</button><button type="button" data-midone="button" class="${buttonClass({ size: "sm", look: "outline", variant: "secondary" })}">Send card link</button></div></div>`;
    const one = (variant: keyof typeof al.variant.filled, look: keyof typeof al.look, title: string, text: string, closable = false) =>
      `<div role="alert" data-midone="alert" class="${al.base} ${al.look[look]} ${al.variant[look][variant]}">${title ? `<div data-part="title" class="${al.title}">${title}</div>` : ""}<div data-part="description" class="${al.description}">${text}</div>${closable ? `<button type="button" data-part="close" aria-label="Close" onclick="this.closest('[data-midone=alert]').remove()" class="${al.close}">${x}</button>` : ""}</div>`;
    return `<div class="flex flex-col gap-3 max-w-lg">${one("primary", "filled", "Store is live", "Buyers can order from now on.", true)}${one("pending", "outline", "8 orders waiting", "Confirm them to start packing.")}${one("danger", "flat", "", "Payments are off until the bank account is checked.")}${overdue}</div>`;
  },
  "floating-panel": () => {
    const icon = (d: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
    const stage = (s: string, d: string) => `<button data-midone-part="stage" data-stage="${s}" class="${fp.stage}">${icon(d)}</button>`;
    return `<div data-midone="floating-panel" data-width="320" data-height="240"><button data-midone-part="trigger" data-midone="button" class="${buttonClass({ look: "outline", variant: "secondary" })}">Open notes</button><div data-midone-part="positioner" class="${fp.positioner}"><div data-midone-part="content" class="${fp.content}"><div data-midone-part="drag" class="${fp.drag}"><div data-midone-part="header" class="${fp.header}"><div class="${fp.heading}"><h2 data-midone-part="title" class="${fp.title}">Notes</h2><p class="${fp.description}">Kept beside your work</p></div><div data-midone-part="control" class="${fp.control}">${stage("minimized", '<path d="M5 12h14"/>')}${stage("maximized", '<path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/>')}${stage("default", '<path d="M4 14h6v6"/><path d="M20 10h-6V4"/><path d="M14 10l7-7"/><path d="M3 21l7-7"/>')}<button data-midone-part="close" class="${fp.close}">${icon('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>')}</button></div></div></div><div data-midone-part="body" class="${fp.body}"><p class="p-4 text-sm text-muted-foreground">Drag the header to move it, an edge to resize it.</p></div>${["n", "e", "s", "w", "ne", "se", "sw", "nw"].map((a) => `<div data-midone-part="resize" data-axis="${a}" class="${fp.resize}"></div>`).join("")}</div></div></div>`;
  },
  timeline: () => {
    const list = (extra: boolean) => `<ol data-midone="timeline" class="${tl.list}">${TIMELINE.map((it, i) => `<li class="${tl.item}"><span class="${tl.marker}" aria-hidden="true"><span class="${tl.dot} ${tl.variant[("variant" in it && it.variant) || "primary"]}"></span><span class="${tl.line}"></span></span><div class="${tl.body}"><div class="${tl.title}">${it.title}</div><div class="${tl.description}">${it.description}</div>${extra ? `<div class="${tl.extra}">${i === 1 ? `<span class="rounded-item border border-border px-2 py-1 text-xs">receipt-0412.pdf</span>` : ""}</div>` : ""}<div class="${tl.time}">${it.time}</div></div></li>`).join("")}</ol>`;
    return `<div class="flex max-w-sm flex-col gap-8">${list(false)}${list(true)}</div>`;
  },
  box: () => {
    const box = (raised: keyof typeof bx.raised, text: string) => `<div data-midone="box" class="${[bx.base, bx.raised[raised]].filter(Boolean).join(" ")}">${text}</div>`;
    const sep = (o: string) => `<div data-midone="separator" role="separator" aria-orientation="${o}" data-orientation="${o}" class="${sp.base}"></div>`;
    return `<div class="flex flex-col gap-6 max-w-lg">${box("none", "Sales this month")}${box("single", "Orders today")}${box("double", "Customers")}<div class="flex h-10 items-center gap-4"><span>Left</span>${sep("vertical")}<span>Right</span></div>${sep("horizontal")}</div>`;
  },
  breadcrumb: () => {
    const ch = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`;
    const dots = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>`;
    const step = (c: { label: string; href?: string }, last: boolean) => `<li class="${bc.item}">${last ? `<span aria-current="page" class="${bc.current}">${c.label}</span>` : `<a href="${c.href}" class="${bc.link}">${c.label}</a>`}</li>`;
    const more = (hidden: { label: string; href?: string }[]) => `<li class="${bc.item}"><button data-midone-part="trigger" type="button" aria-label="Show the hidden steps" class="${bc.more}">${dots}</button><div data-midone-part="positioner" class="${bc.positioner}"><div data-midone-part="content" class="${bc.content}">${hidden.map((h) => `<a data-midone-part="item" data-value="${h.href}" href="${h.href}" class="${bc.menuItem}">${h.label}</a>`).join("")}</div></div></li>`;
    const sep = `<li role="presentation" aria-hidden="true" class="${bc.separator}">${ch}</li>`;
    const trail = (parts: string[]) => `<nav data-midone="breadcrumb" aria-label="Breadcrumb"><ol class="${bc.list}">${parts.join(sep)}</ol></nav>`;
    const long = LONG_CRUMBS;
    return `<div class="flex flex-col gap-4">${trail(CRUMBS.map((c, i) => step(c, i === CRUMBS.length - 1)))}${trail([step(long[0], false), more(long.slice(1, 3)), step(long[3], false), step(long[4], true)])}</div>`;
  },
  avatar: () => {
    const one = (size: keyof typeof av.size, fallback: string, src = "", bordered = true) =>
      `<div data-midone="avatar" class="${[av.root, av.size[size], bordered ? av.bordered : ""].filter(Boolean).join(" ")}">${src ? `<img data-midone-part="image" src="${src}" alt="Rina Putri" class="${av.image}">` : ""}<span data-midone-part="fallback" class="${av.fallback}">${fallback}</span></div>`;
    return `<div class="flex items-end gap-4">${one("sm", "RP", PHOTO)}${one("md", "RP", PHOTO)}${one("lg", "ML")}${one("md", "SL", "", false)}</div>`;
  },
  field: () => {
    const chevron = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`;
    return `<div class="flex flex-col gap-5 max-w-md">
      <div data-midone="field" class="${fd.root}"><label data-part="label" for="f-email-vanilla" class="${fd.label}">Email</label><input type="text" data-midone="input" id="f-email-vanilla" placeholder="you@store.com" class="${inputClass()}"><p data-part="description" class="${fd.description}">Receipts go here.</p></div>
      <div data-midone="field" data-invalid="" class="${fd.root}"><label data-part="label" for="f-phone-vanilla" class="${fd.label}">Phone</label><input type="text" data-midone="input" id="f-phone-vanilla" aria-invalid="true" class="${inputClass()}"><p data-part="error" class="${fd.error}">Enter a phone number with its country code.</p></div>
      <div data-midone="field" class="${fd.root}"><label data-part="label" for="f-country-vanilla" class="${fd.label}">Country</label><span data-midone="native-select" class="${ns.root}"><select id="f-country-vanilla" class="${ns.select} ${ns.size.md}"><option>Indonesia</option><option selected>Malaysia</option><option>Singapore</option></select><span aria-hidden="true" class="${ns.chevron}">${chevron}</span></span></div>
      <label data-midone="label" for="f-email-vanilla" class="${fd.label}">A label on its own</label></div>`;
  },
  progress: () => {
    const bar = (value: number, max: number, text: string) => { const p = Math.round((value / max) * 100); return `<div data-midone="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="${value}" aria-label="${text}" class="${pg.root}"><div class="${pg.head}"><span class="${pg.label}">${text}</span><span class="${pg.value}">${p}%</span></div><div class="${pg.track}"><div class="${pg.range}" style="width: ${p}%"></div></div></div>`; };
    const ring = (p: number, size: keyof typeof pg.circle.size, text: string) => `<div data-midone="progress-circle" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}" aria-label="${text}" class="${pg.circle.root} ${pg.circle.size[size]}"><svg viewBox="0 0 36 36" class="${pg.circle.svg}"><circle cx="18" cy="18" r="15.915" fill="none" stroke-width="3" class="${pg.circle.track}"></circle><circle cx="18" cy="18" r="15.915" fill="none" stroke-width="3" stroke-dasharray="100" stroke-dashoffset="${100 - p}" class="${pg.circle.range}"></circle></svg><span class="${pg.circle.value}">${p}%</span></div>`;
    return `<div class="flex flex-col gap-5 max-w-md">${bar(64, 100, "Upload")}${bar(30, 40, "Storage")}<div class="flex items-center gap-4">${ring(64, "sm", "Profile complete")}${ring(25, "md", "Storage used")}${ring(90, "lg", "Goal")}</div></div>`;
  },
  table: () => {
    const table = (variant: "default" | "boxed", raised: keyof typeof tbl.raised) => {
      const align = (a?: string) => ` ${tbl.align[(a ?? "start") as keyof typeof tbl.align]}`;
      const cell = (a?: string) => `${tbl.cell[variant]}${variant === "boxed" && tbl.raised[raised] ? " " + tbl.raised[raised] : ""}${align(a)}`;
      return `<div data-midone="table" class="${tbl.wrap}"><table class="${tbl.table[variant]}${variant === "boxed" ? " " + tbl.spacing[raised] : ""}"><thead><tr${tbl.headRow[variant] ? ` class="${tbl.headRow[variant]}"` : ""}>${COLUMNS.map((c) => `<th class="${tbl.head}${align(c.align)}">${c.label}</th>`).join("")}</tr></thead><tbody>${ORDERS.map((o) => `<tr${tbl.row[variant] ? ` class="${tbl.row[variant]}"` : ""}>${COLUMNS.map((c) => `<td class="${cell(c.align)}">${(o as Record<string, string>)[c.key]}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    };
    return `<div class="flex flex-col gap-6">${table("default", "none")}${table("boxed", "single")}</div>`;
  },
  accordion: () => {
    const ch = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`;
    const one = (variant: "default" | "boxed", attrs: string) => `<div data-midone="accordion" ${attrs} class="${ac.root[variant]}">${FAQ.map((f) =>
      `<div data-midone-part="item" data-value="${f.value}" ${f.disabled ? "data-disabled" : ""} class="${ac.item[variant]}"><button data-midone-part="trigger" class="${ac.trigger}">${f.title}<span data-midone-part="indicator" class="${ac.indicator}">${ch}</span></button><div data-midone-part="content" class="${ac.content}">${f.text}</div></div>`).join("")}</div>`;
    return `<div class="flex flex-col gap-6 max-w-lg">${one("default", 'data-default-value="shipping"')}${one("boxed", "data-multiple")}</div>`;
  },
  popover: () => {
    const p = po.popover, t = po.tooltip;
    return `<div class="flex gap-3">
      <div data-midone="popover"><button data-midone-part="trigger" data-midone="button" class="${buttonClass({ look: "outline", variant: "ghost" })}">Share</button>
        <div data-midone-part="positioner" class="${p.positioner}"><div data-midone-part="content" class="${p.content}"><div data-midone-part="arrow" class="${p.arrow}"><div data-midone-part="arrow-tip" class="${p.tip}"></div></div>
          <div data-midone-part="title" class="${p.title}">Share this store</div><div data-midone-part="description" class="${p.description}">Anyone with the link can see it.</div>
          <div class="${p.body}"><button type="button" data-midone="button" data-midone-close class="${buttonClass({ size: "sm" })}">Copy link</button></div></div></div></div>
      <div data-midone="tooltip"><button type="button" data-midone-part="trigger" data-midone="button" class="${buttonClass()}">Save</button>
        <div data-midone-part="positioner" class="${t.positioner}"><div data-midone-part="content" class="${t.content}"><div data-midone-part="arrow" class="${t.arrow}"><div data-midone-part="arrow-tip" class="${t.tip}"></div></div>Saves without closing</div></div></div></div>`;
  },
  sheet: () => {
    const x = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;
    return `<div data-midone="sheet"><button data-midone-part="trigger" data-midone="button" class="${buttonClass({ look: "outline", variant: "ghost" })}">Filters</button>
      <div data-midone-part="layer" class="${sh.layer}"><div data-midone-part="backdrop" class="${sh.backdrop}"></div>
      <div data-midone-part="positioner" class="${sh.positioner.right}"><div data-midone-part="content" class="${sh.content} ${sh.side.right}">
        <h2 data-midone-part="title" class="${sh.title}">Filters</h2><p data-midone-part="description" class="${sh.description}">Narrow the orders down.</p>
        ${scrollBody(sh.body, sh.bodyInner, `<button type="button" data-midone="button" data-midone-close class="${buttonClass()}">Show 12 orders</button>`)}
        <button data-midone-part="close" class="${sh.close}">${x}</button></div></div></div></div>`;
  },
  slider: () => {
    const one = (text: string, value: string, attrs = "", name = "") => {
      const thumbs = value.split(" ").map(() => `<div data-midone-part="thumb" class="${sd.thumb}"><input data-midone-part="input" ${name ? `name="${name}"` : ""}></div>`).join("");
      return `<div data-midone="slider" data-default-value="${value}" ${attrs} class="${sd.root}"><div class="${sd.head}"><label data-midone-part="label" class="${sd.label}">${text}</label><output data-midone-part="value-text" class="${sd.valueText}"></output></div><div data-midone-part="control" class="${sd.control}"><div data-midone-part="track" class="${sd.track}"><div data-midone-part="range" class="${sd.range}"></div></div>${thumbs}</div></div>`;
    };
    return `<div class="flex flex-col gap-6 max-w-md">${one("Volume", "40", "", "volume")}${one("Price", "20 80")}${one("Locked", "60", "data-disabled")}</div>`;
  },
  pagination: () => `<nav data-midone="pagination" data-count="120" data-page-size="10"></nav>`,
  "scroll-area": () => `<div data-midone="scroll-area" class="${sa.root} h-40 max-w-md rounded-box border border-border"><div data-midone-part="viewport" class="${sa.viewport}"><div data-midone-part="content" class="${sa.content}"><div class="flex flex-col">${ROWS.map((r) => `<div class="px-4 py-2 border-b border-border">${r}</div>`).join("")}</div></div></div>
    <div data-midone-part="scrollbar" data-orientation="vertical" class="${sa.scrollbar}"><div data-midone-part="thumb" class="${sa.thumb}"></div></div>
    <div data-midone-part="scrollbar" data-orientation="horizontal" class="${sa.scrollbar}"><div data-midone-part="thumb" class="${sa.thumb}"></div></div>
    <div data-midone-part="corner" class="${sa.corner}"></div></div>`,
  toast: () => `<div><button type="button" data-midone="button" id="vanilla-notify" class="${buttonClass()}">Notify</button><button type="button" data-midone="button" id="vanilla-message" class="${buttonClass({ look: "outline", variant: "ghost" })}">Message</button><div data-midone="toaster"></div></div>`,
  combobox: () => {
    const chevron = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`;
    const check = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;
    const one = (title: string, size: "md" | "lg", attrs: string, name = "") =>
      `<div data-midone="combobox" ${attrs} class="${cbx.root}"><label data-midone-part="label" class="${cbx.label}">${title}</label>
        <div data-midone-part="control" class="${cbx.control}"><input data-midone-part="input" class="${cbx.input} ${cbx.size[size]}"><button data-midone-part="trigger" class="${cbx.trigger}">${chevron}</button></div>
        <div data-midone-part="positioner" class="${cbx.positioner}"><div data-midone-part="content" class="${cbx.content}">${CITIES.map((i) =>
          `<div data-midone-part="item" data-value="${i.value}" ${i.disabled ? "data-disabled" : ""} class="${cbx.item}"><span data-midone-part="item-text" class="${cbx.itemText}">${i.label}</span><span data-midone-part="item-indicator" class="${cbx.itemIndicator}">${check}</span></div>`).join("")}<div data-midone-part="empty" class="${cbx.empty}">Nothing matches.</div></div></div>
        ${name ? `<input type="hidden" data-midone-part="value" name="${name}">` : ""}</div>`;
    return `<div class="flex flex-col gap-4 max-w-md">${one("City", "md", 'data-placeholder="Search a city"', "city")}${one("Warehouse", "lg", 'data-default-value="bandung"')}</div>`;
  },
  carousel: () => {
    const left = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`;
    const right = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`;
    const one = (attrs: string) =>
      `<div data-midone="carousel" ${attrs} class="${car.root}"><div data-midone-part="item-group" class="${car.itemGroup}">${SLIDES.map((t) => `<div data-midone-part="item" class="${car.item}"><div class="${SLIDE_CLASS}">${t}</div></div>`).join("")}</div>
        <div data-midone-part="control" class="${car.control}"><button data-midone-part="prev" class="${car.prev}">${left}</button><div data-midone-part="indicator-group" class="${car.indicatorGroup}"></div><button data-midone-part="next" class="${car.next}">${right}</button></div></div>`;
    return `<div class="flex flex-col gap-6 max-w-lg">${one("data-loop")}${one('data-slides-per-page="2"')}</div>`;
  },
  "date-picker": () => {
    const cal = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>`;
    const one = (title: string, size: "md" | "lg", attrs: string, name = "") =>
      `<div data-midone="date-picker" ${attrs} class="${dp.root}"><label data-midone-part="label" class="${dp.label}">${title}</label>
        <div data-midone-part="control" class="${dp.control}"><input data-midone-part="input" class="${dp.input} ${dp.size[size]}"><button data-midone-part="trigger" class="${dp.trigger}">${cal}</button></div>
        <div data-midone-part="positioner" class="${dp.positioner}"><div data-midone-part="content" class="${dp.content}"></div></div>
        ${name ? `<input type="hidden" data-midone-part="value" name="${name}">` : ""}</div>`;
    const period = `<div data-midone="date-picker" data-range data-default-value="2026-12-08/2026-12-14" class="${dp.root}"><label data-midone-part="label" class="${dp.label}">Period</label>
        <div data-midone-part="control" class="${dp.control}"><div class="${dp.rangeField} ${dp.size.md}"><input data-midone-part="input" class="${dp.rangeInput}"><span class="${dp.rangeDash}">–</span><input data-midone-part="input" class="${dp.rangeInput}"></div><button data-midone-part="trigger" class="${dp.trigger}">${cal}</button></div>
        <div data-midone-part="positioner" class="${dp.positioner}"><div data-midone-part="content" class="${dp.content}"></div></div>
        <input type="hidden" data-midone-part="value" name="period"></div>`;
    return `<div class="flex flex-col gap-4 max-w-md">${one("Delivery date", "md", "", "delivery_date")}${one("Sale ends", "lg", 'data-default-value="2026-12-24" data-min="2026-12-10" data-locale="id-ID"')}${period}</div>`;
  },
  chart: async () => {
    const { classes: ch } = await chartModule();
    const attr = (v: unknown) => JSON.stringify(v).replace(/'/g, "&#39;");
    const one = (type: string, labels: string[], series: unknown, height: number, extra = "", inner = "", cls = "") =>
      `<div data-midone="chart" data-type="${type}" data-labels='${attr(labels)}' data-series='${attr(series)}' ${extra} class="${ch.root}${cls ? " " + cls : ""}"><div data-midone-part="canvas" class="${ch.canvas}" style="height: ${height}px"><canvas></canvas>${inner}</div><ul data-midone-part="legend" class="${type === "doughnut" ? ch.legend.list : ch.legend.row}"></ul></div>`;
    return `<div class="grid gap-10">${one("area", MONTHS, SALES, 260, 'data-prefix="$"')}${one("bar", MONTHS, BY_CHANNEL, 220, "data-stacked")}${one("doughnut", SHARE.labels, SHARE.series, 200, `data-colors='${attr(SHARE.colors)}'`, `<div class="${ch.center}"><span class="${ch.centerLabel}">orders</span><span class="${ch.centerValue}">1,304</span></div>`, "max-w-xs")}${one("area", MONTHS, SALES.slice(0, 1), 80, 'data-axes="false"').replace(/<ul data-midone-part="legend"[^>]*><\/ul>/, "")}${one("doughnut", GAUGE.labels, GAUGE.series, 140, `data-half data-colors='${attr(GAUGE.colors)}'`, "", "max-w-xs")}${one("radar", SKILLS, SKILL_SERIES, 240)}</div>`;
  },
  map: async () => {
    const { classes: mp } = await mapModule();
    const icon = (d: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
    return `<div data-midone="map" data-markers='${JSON.stringify(STORES)}' class="${mp.root}"><div data-midone-part="canvas" class="${mp.canvas}"></div><div data-midone-part="controls" class="${mp.controls}"><button type="button" data-midone-part="zoom-in" aria-label="Zoom in" class="${mp.control}">${icon('<path d="M5 12h14"/><path d="M12 5v14"/>')}</button><button type="button" data-midone-part="zoom-out" aria-label="Zoom out" class="${mp.control}">${icon('<path d="M5 12h14"/>')}</button><button type="button" data-midone-part="fit" aria-label="Show all" class="${mp.control}">${icon('<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="3"/>')}</button></div></div>`;
  },
  command: () => {
    const search = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg>`;
    const groups = [...new Set(COMMANDS.map((c) => c.group))];
    const item = (c: (typeof COMMANDS)[number]) =>
      `<div data-midone-part="item" data-value="${c.value}"${"keywords" in c ? ` data-keywords="${c.keywords!.join(" ")}"` : ""}${"disabled" in c ? " data-disabled" : ""} class="${cm.item}">` +
      ("image" in c ? `<span class="${cm.media}"><img src="${c.image}" alt="" /></span>` : "") +
      `<span class="${cm.text}"><span data-midone-part="label" class="${cm.label}">${c.label}</span>${"description" in c ? `<span data-midone-part="description" class="${cm.description}">${c.description}</span>` : ""}</span>` +
      ("hint" in c ? `<span data-midone-part="hint" class="${cm.hint}">${c.hint}</span>` : "") +
      `</div>`;
    const list = groups.map((g) => `<div data-midone-part="group" class="${cm.group}"><div class="${cm.groupHead}"><span data-midone-part="group-label" class="${cm.groupLabel}">${g}</span><button data-midone-part="see-all" type="button" tabindex="-1" class="${cm.seeAll}">See all</button></div>${COMMANDS.filter((c) => c.group === g).map(item).join("")}</div>`).join("");
    const filters = `<div data-midone-part="filters" role="group" aria-label="Search in" class="${cm.filters}">${groups.map((g) => `<button data-midone-part="filter" data-value="${g}" type="button" aria-pressed="false" class="${cm.filter}">${g}</button>`).join("")}</div>`;
    return `<div data-midone="command"><button data-midone-part="trigger" type="button" aria-keyshortcuts="Meta+K Control+K" class="${cm.trigger}">${search}<span class="sr-only">Search</span><span aria-hidden="true">⌘K</span></button><div data-midone-part="layer" class="${cm.layer}"><div data-midone-part="backdrop" class="${cm.backdrop}"></div><div data-midone-part="positioner" class="${cm.positioner}"><div data-midone-part="content" class="${cm.content}"><h2 data-midone-part="title" class="${cm.title}">Search</h2><div class="${cm.search}">${search}<input data-midone-part="input" type="text" placeholder="Search..." class="${cm.input}" /><button data-midone-part="close" type="button" aria-label="Close" class="${cm.close}">esc</button></div>${filters}<div data-midone-part="list" class="${cm.list}">${list}<div data-midone-part="empty" class="${cm.empty}">Nothing found.</div></div></div></div></div></div>`;
  },
  illustration: () => {
    const tile = (name: string, size = "md") => `<div data-midone="illustration" data-name="${name}" class="${il.root} ${il.size[size as "md"]}"></div>`;
    return `<div class="flex flex-col gap-6"><div class="flex flex-wrap gap-3">${DISHES.map((d) => tile(d)).join("")}</div><div class="flex items-end gap-4">${["sm", "md", "lg", "xl"].map((s) => tile("burger", s)).join("")}</div></div>`;
  },
  "elastic-slider": () => `<div data-midone="elastic-slider" data-label="Volume" data-value="${VOLUME}" data-suffix="%" class="${es.root}"></div>`,
  "range-histogram": () =>
    `<div data-midone="range-histogram" data-label="Nightly rate" data-min="0" data-max="300" data-step="5" data-prefix="$" data-value='${JSON.stringify(RATE_RANGE)}' data-bars='${JSON.stringify(RATE_BARS)}' class="${rh.root}"></div>`,
  "image-compare": () =>
    `<div data-midone="image-compare" data-before="${COMPARE_BEFORE.src}" data-before-alt="${COMPARE_BEFORE.alt}" data-after="${COMPARE_AFTER.src}" data-after-alt="${COMPARE_AFTER.alt}" class="${ic.root} ${COMPARE_CLASS}"></div>`,
  "activity-heatmap": () =>
    `<div data-midone="activity-heatmap" data-label="Orders" data-unit="orders" data-end="${HEATMAP_END}" data-days='${JSON.stringify(HEATMAP_DAYS)}' class="${ah.root}"></div>`,
  calendar: () => `<div data-midone="calendar" data-label="Events" data-today="${CALENDAR_TODAY}" data-events='${JSON.stringify(CALENDAR_EVENTS)}' class="${cal.root}"></div>`,
  "hold-to-confirm": () => `<button type="button" data-midone="hold-to-confirm" data-label="Hold to delete" data-done-label="Deleted" class="${hc.root}"></button>`,
  "animated-number": () =>
    `<div class="flex flex-col gap-6"><div class="flex items-center gap-3">${button(buttonClass({ look: "outline", size: "sm" }), "−").replace("<button", '<button data-step="-1" aria-label="One less"')}<span data-midone="animated-number" data-value="${COUNT_START}" data-count class="${an.root} ${COUNT_CLASS}"></span>${button(buttonClass({ look: "outline", size: "sm" }), "+").replace("<button", '<button data-step="1" aria-label="One more"')}</div>` +
    `<div class="flex items-center gap-3"><span data-midone="animated-number" data-value="${TOTALS[0]}" data-format='${JSON.stringify(USD)}' data-total class="${an.root} ${TOTAL_CLASS}"></span>${button(buttonClass({ look: "flat", size: "sm" }), "Next total").replace("<button", "<button data-next")}</div></div>`,
  "file-icon": () => {
    const file = (name: string, size = "md") => `<div data-midone="file-icon" data-name="${name}" data-size="${size}" class="${fi.root} ${fi.size[size as "md"]}"><div data-midone-part="sheet" class="${fi.sheet}"><svg viewBox="0 0 40 50" class="${fi.page}"><path class="${fi.pageBody}" stroke-width="1.5" d="M6 1h20l13 13v30a5 5 0 0 1-5 5H6a5 5 0 0 1-5-5V6a5 5 0 0 1 5-5Z"/><path class="${fi.pageFold}" stroke-width="1.5" stroke-linejoin="round" d="M26 1v8a5 5 0 0 0 5 5h8"/></svg></div><span data-midone-part="tag"></span></div>`;
    const folder = (size = "md") => `<div data-midone="file-icon" class="${fi.root} ${fi.size[size as "md"]}"><svg viewBox="0 0 40 32" class="${fi.folder}"><path class="${fi.folderBack}" stroke-width="1.5" d="M0 5a3 3 0 0 1 3-3h10l4 4h20a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3Z"/><path class="${fi.folderFront}" stroke-width="1.5" d="M0 11a3 3 0 0 1 3-3h34a3 3 0 0 1 3 3v17a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3Z"/></svg></div>`;
    const picture = `<div data-midone="file-icon" class="${fi.root} ${fi.size.md}"><div data-midone-part="sheet" class="${fi.sheet}"><img src="${PHOTO}" alt="avatar.svg" class="${fi.image}"></div></div>`;
    return `<div class="flex flex-col gap-6"><div class="flex flex-wrap items-end gap-5">${FILES.map((f) => file(f)).join("")}${picture}${folder()}</div><div class="flex items-end gap-5">${file("a.pdf", "sm")}${file("a.pdf")}${file("a.pdf", "lg")}${folder("lg")}</div></div>`;
  },
};
const init: Record<string, (root: HTMLElement) => void | Promise<void>> = {
  "pin-input": (root) => root.querySelectorAll<HTMLElement>('[data-midone="pin-input"]').forEach((el) => initPinInput(el)),
  rating: (root) => root.querySelectorAll<HTMLElement>('[data-midone="rating"]').forEach((el) => initRating(el)),
  "tags-input": (root) => root.querySelectorAll<HTMLElement>('[data-midone="tags-input"]').forEach((el) => initTagsInput(el)),
  "number-input": (root) => root.querySelectorAll<HTMLElement>('[data-midone="number-input"]').forEach((el) => initNumberInput(el)),
  "file-upload": (root) => root.querySelectorAll<HTMLElement>('[data-midone="file-upload"]').forEach((el) => initFileUpload(el)),
  "toggle-group": (root) => root.querySelectorAll<HTMLElement>('[data-midone="toggle-group"]').forEach((el) => initToggleGroup(el)),
  steps: (root) => root.querySelectorAll<HTMLElement>('[data-midone="steps"]').forEach((el) => initSteps(el)),
  "hover-card": (root) => root.querySelectorAll<HTMLElement>('[data-midone="hover-card"]').forEach((el) => initHoverCard(el)),
  chart: async (root) => {
    const { initChart } = await chartModule();
    root.querySelectorAll<HTMLElement>('[data-midone="chart"]').forEach((el) => initChart(el));
  },
  map: async (root) => {
    const { initMap } = await mapModule();
    root.querySelectorAll<HTMLElement>('[data-midone="map"]').forEach((el) => initMap(el));
  },
  command: (root) => root.querySelectorAll<HTMLElement>('[data-midone="command"]').forEach((el) => initCommand(el, { portal: false, limit: 2 })),
  illustration: (root) => root.querySelectorAll<HTMLElement>('[data-midone="illustration"]').forEach((el) => initIllustration(el)),
  "elastic-slider": (root) => void initElasticSlider(root.querySelector<HTMLElement>('[data-midone="elastic-slider"]')!),
  "range-histogram": (root) => void initRangeHistogram(root.querySelector<HTMLElement>('[data-midone="range-histogram"]')!),
  "image-compare": (root) => void initImageCompare(root.querySelector<HTMLElement>('[data-midone="image-compare"]')!),
  calendar: (root) => void initCalendar(root.querySelector<HTMLElement>('[data-midone="calendar"]')!),
  "activity-heatmap": (root) => void initActivityHeatmap(root.querySelector<HTMLElement>('[data-midone="activity-heatmap"]')!),
  "hold-to-confirm": (root) => void initHoldToConfirm(root.querySelector<HTMLElement>('[data-midone="hold-to-confirm"]')!),
  "animated-number": (root) => {
    const count = initAnimatedNumber(root.querySelector<HTMLElement>("[data-count]")!);
    const total = initAnimatedNumber(root.querySelector<HTMLElement>("[data-total]")!);
    let n = COUNT_START;
    let i = 0;
    root.querySelectorAll<HTMLElement>("[data-step]").forEach((b) => b.addEventListener("click", () => count.update((n += Number(b.dataset.step)))));
    root.querySelector("[data-next]")!.addEventListener("click", () => total.update(TOTALS[(i = (i + 1) % TOTALS.length)]));
  },
  "file-icon": (root) => root.querySelectorAll<HTMLElement>('[data-midone="file-icon"][data-name]').forEach((el) => initFileIcon(el)),
  "date-picker": (root) => root.querySelectorAll<HTMLElement>('[data-midone="date-picker"]').forEach((el) => initDatePicker(el)),
  combobox: (root) => root.querySelectorAll<HTMLElement>('[data-midone="combobox"]').forEach((el) => initCombobox(el)),
  carousel: (root) => root.querySelectorAll<HTMLElement>('[data-midone="carousel"]').forEach((el) => initCarousel(el)),
  slider: (root) => root.querySelectorAll<HTMLElement>('[data-midone="slider"]').forEach((el) => initSlider(el)),
  pagination: (root) => root.querySelectorAll<HTMLElement>('[data-midone="pagination"]').forEach((el) => initPagination(el)),
  "scroll-area": (root) => root.querySelectorAll<HTMLElement>('[data-midone="scroll-area"]').forEach((el) => initScrollArea(el)),
  toast: (root) => {
    initToaster(root.querySelector<HTMLElement>('[data-midone="toaster"]')!);
    root.querySelector("#vanilla-notify")!.addEventListener("click", () => toaster.create({ title: "Saved", description: "Your store is updated.", type: "success" }));
    root.querySelector("#vanilla-message")!.addEventListener("click", () => toaster.create({ title: "Rina Putri", description: "Can we move the tasting to Friday?", meta: { image: PHOTO }, action: { label: "Reply", onClick: () => {} } }));
  },
  accordion: (root) => root.querySelectorAll<HTMLElement>('[data-midone="accordion"]').forEach((el) => initAccordion(el)),
  popover: (root) => {
    root.querySelectorAll<HTMLElement>('[data-midone="popover"]').forEach((el) => initPopover(el));
    root.querySelectorAll<HTMLElement>('[data-midone="tooltip"]').forEach((el) => initTooltip(el));
  },
  sheet: (root) => root.querySelectorAll<HTMLElement>('[data-midone="sheet"]').forEach((el) => initSheet(el, { portal: false })),
  avatar: (root) => root.querySelectorAll<HTMLElement>('[data-midone="avatar"]').forEach((el) => initAvatar(el)),
  select: (root) => root.querySelectorAll<HTMLElement>('[data-midone="select"]').forEach((el) => initSelect(el)),
  menu: (root) => root.querySelectorAll<HTMLElement>('[data-midone="menu"]').forEach((el) => initMenu(el)),
  "context-menu": (root) => root.querySelectorAll<HTMLElement>('[data-midone="context-menu"]').forEach((el) => initContextMenu(el)),
  menubar: (root) => root.querySelectorAll<HTMLElement>('[data-midone="menubar"]').forEach((el) => initMenubar(el)),
  splitter: (root) => root.querySelectorAll<HTMLElement>('[data-midone="splitter"]').forEach((el) => initSplitter(el)),
  breadcrumb: (root) => root.querySelectorAll<HTMLElement>('[data-midone="breadcrumb"]').forEach((el) => initBreadcrumb(el)),
  dialog: (root) => root.querySelectorAll<HTMLElement>('[data-midone="dialog"]').forEach((el) => initDialog(el, { portal: false })),
  "floating-panel": (root) => root.querySelectorAll<HTMLElement>('[data-midone="floating-panel"]').forEach((el) => initFloatingPanel(el, { portal: false })),
  tabs: (root) => root.querySelectorAll<HTMLElement>('[data-midone="tabs"]').forEach((el) => initTabs(el)),
  checkbox: (root) => {
    root.querySelectorAll<HTMLElement>('[data-midone="checkbox"]').forEach((el) => initCheckbox(el));
    root.querySelectorAll<HTMLElement>('[data-midone="radio-group"]').forEach((el) => initRadioGroup(el));
  },
  switch: (root) => root.querySelectorAll<HTMLElement>('[data-midone="switch"]').forEach((el) => initSwitch(el)),
};
/** One demo into `el`; returns what takes it out again. */
// Blocks show only on their own pages (never in the playground, whose demos are compared
// across stacks at rest: a block's timers never rest), so they load when one is shown.
// Each loads its markup and script, then starts on the markup's root ([data-midone="<name>"]).
const block = (name: string, load: () => Promise<[{ default: string }, Record<string, (el: HTMLElement) => { destroy: () => void }>]>, init: string) => async () => {
  const [{ default: html }, mod] = await load();
  return { html, start: (root: HTMLElement) => mod[init](root.querySelector(`[data-midone="${name}"]`)!).destroy };
};
const BLOCKS: Record<string, () => Promise<{ html: string; start: (root: HTMLElement) => () => void }>> = {
  "agent-runs": block("agent-runs", () => Promise.all([import("../../registry/vanilla/blocks/agent-runs.html?raw"), import("../../registry/vanilla/blocks/agent-runs.js")]), "initAgentRuns"),
  "connect-apps": block("connect-apps", () => Promise.all([import("../../registry/vanilla/blocks/connect-apps.html?raw"), import("../../registry/vanilla/blocks/connect-apps.js")]), "initConnectApps"),
  "voice-assistant": block("voice-assistant", () => Promise.all([import("../../registry/vanilla/blocks/voice-assistant.html?raw"), import("../../registry/vanilla/blocks/voice-assistant.js")]), "initVoiceAssistant"),
  "prompt-box": block("prompt-box", () => Promise.all([import("../../registry/vanilla/blocks/prompt-box.html?raw"), import("../../registry/vanilla/blocks/prompt-box.js")]), "initPromptBox"),
  "call-recap": block("call-recap", () => Promise.all([import("../../registry/vanilla/blocks/call-recap.html?raw"), import("../../registry/vanilla/blocks/call-recap.js")]), "initCallRecap"),
  "compare-answers": block("compare-answers", () => Promise.all([import("../../registry/vanilla/blocks/compare-answers.html?raw"), import("../../registry/vanilla/blocks/compare-answers.js")]), "initCompareAnswers"),
  "menu-photos": block("menu-photos", () => Promise.all([import("../../registry/vanilla/blocks/menu-photos.html?raw"), import("../../registry/vanilla/blocks/menu-photos.js")]), "initMenuPhotos"),
  "plain-reply": block("plain-reply", () => Promise.all([import("../../registry/vanilla/blocks/plain-reply.html?raw"), import("../../registry/vanilla/blocks/plain-reply.js")]), "initPlainReply"),
  "chart-answer": block("chart-answer", () => Promise.all([import("../../registry/vanilla/blocks/chart-answer.html?raw"), import("../../registry/vanilla/blocks/chart-answer.js")]), "initChartAnswer"),
  "usage-limit": block("usage-limit", () => Promise.all([import("../../registry/vanilla/blocks/usage-limit.html?raw"), import("../../registry/vanilla/blocks/usage-limit.js")]), "initUsageLimit"),
  "streaming-table": block("streaming-table", () => Promise.all([import("../../registry/vanilla/blocks/streaming-table.html?raw"), import("../../registry/vanilla/blocks/streaming-table.js")]), "initStreamingTable"),
  "cited-answer": block("cited-answer", () => Promise.all([import("../../registry/vanilla/blocks/cited-answer.html?raw"), import("../../registry/vanilla/blocks/cited-answer.js")]), "initCitedAnswer"),
  "assistant-picker": block("assistant-picker", () => Promise.all([import("../../registry/vanilla/blocks/assistant-picker.html?raw"), import("../../registry/vanilla/blocks/assistant-picker.js")]), "initAssistantPicker"),
  "prompt-improver": block("prompt-improver", () => Promise.all([import("../../registry/vanilla/blocks/prompt-improver.html?raw"), import("../../registry/vanilla/blocks/prompt-improver.js")]), "initPromptImprover"),
  "assistant-message": block("assistant-message", () => Promise.all([import("../../registry/vanilla/blocks/assistant-message.html?raw"), import("../../registry/vanilla/blocks/assistant-message.js")]), "initAssistantMessage"),
  "thinking-steps": block("thinking-steps", () => Promise.all([import("../../registry/vanilla/blocks/thinking-steps.html?raw"), import("../../registry/vanilla/blocks/thinking-steps.js")]), "initThinkingSteps"),
  "source-quote": block("source-quote", () => Promise.all([import("../../registry/vanilla/blocks/source-quote.html?raw"), import("../../registry/vanilla/blocks/source-quote.js")]), "initSourceQuote"),
  "effort-dial": block("effort-dial", () => Promise.all([import("../../registry/vanilla/blocks/effort-dial.html?raw"), import("../../registry/vanilla/blocks/effort-dial.js")]), "initEffortDial"),
  "starter-prompts": block("starter-prompts", () => Promise.all([import("../../registry/vanilla/blocks/starter-prompts.html?raw"), import("../../registry/vanilla/blocks/starter-prompts.js")]), "initStarterPrompts"),
  "answer-feedback": block("answer-feedback", () => Promise.all([import("../../registry/vanilla/blocks/answer-feedback.html?raw"), import("../../registry/vanilla/blocks/answer-feedback.js")]), "initAnswerFeedback"),
  "review-queue": block("review-queue", () => Promise.all([import("../../registry/vanilla/blocks/review-queue.html?raw"), import("../../registry/vanilla/blocks/review-queue.js")]), "initReviewQueue"),
};

/** One demo into `el`; returns what takes it out again. The chart and map arrive a moment later. */
export function mountVanillaDemo(name: string, el: HTMLElement) {
  let stopped = false;
  if (BLOCKS[name]) {
    let stop = () => {};
    BLOCKS[name]().then(({ html, start }) => {
      if (stopped) return;
      el.innerHTML = html;
      stop = start(el);
    });
    return () => {
      stopped = true;
      stop();
      el.innerHTML = "";
    };
  }
  const show = (html: string) => {
    if (stopped) return;
    el.innerHTML = html;
    init[name]?.(el);
  };
  const html = demos[name]();
  if (typeof html === "string") show(html);
  else html.then(show);
  return () => {
    stopped = true;
    el.innerHTML = "";
  };
}

export function mountVanilla() {
  for (const name of Object.keys(demos)) mountVanillaDemo(name, document.getElementById(`${name}-vanilla`)!);
}
