// Steps for plain HTML, Laravel Blade and Django. Copy the markup from steps.html (an item per
// step), then start it and move it from your own buttons:
//
//   import { initSteps } from "./steps.js";
//   const steps = initSteps(document.querySelector('[data-midone="steps"]'), { onStepChange: (i) => show(i) });
//   next.onclick = () => steps.next();
//
// data-step is the step it starts on (from 0); data-free lets any step be clicked, not only done ones.
import * as zag from "@zag-js/steps";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";

// @midone-classes steps (written by npm run sync from spec/steps.js: change them there)
const classes = {
  root: "w-full",
  list: "flex items-center gap-3",
  item: "group/step flex flex-1 items-center gap-3 last:flex-none",
  trigger: "flex shrink-0 cursor-pointer items-center gap-2.5 rounded-item text-start outline-none focus-visible:ring-3 focus-visible:ring-ring disabled:cursor-default",
  indicator: "grid size-6 shrink-0 place-items-center rounded-full border border-input bg-card text-xs font-medium tabular-nums text-muted-foreground transition-[background-color,border-color,color] duration-200 ease-out data-current:border-primary data-current:text-primary data-complete:border-primary data-complete:bg-primary data-complete:text-primary-foreground [&_svg]:size-3",
  title: "text-sm font-medium text-muted-foreground transition-colors duration-200 group-data-current/step:text-foreground group-data-complete/step:text-foreground",
  description: "block text-xs font-normal text-muted-foreground",
  separator: "h-px min-w-4 flex-1 bg-border transition-colors duration-300 data-complete:bg-primary",
};
// @end
export { classes };

const CHECK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`;
let count = 0;
// A progress list, not tabs: each step's content is the page's own, so zag's tablist roles would
// point (aria-controls) at panels that don't exist. Steps are buttons in a list; the current one
// carries aria-current="step".
const omit = (props, ...keys) => Object.fromEntries(Object.entries(props).filter(([k]) => !keys.includes(k)));

/** Starts the steps in `root`. Returns { next, prev, go(i), stop }. */
export function initSteps(root, { onStepChange } = {}) {
  const part = (name, from = root) => from.querySelector(`[data-midone-part="${name}"]`);
  const items = [...root.querySelectorAll('[data-midone-part="item"]')];
  const linear = !root.hasAttribute("data-free");
  const service = new VanillaMachine(zag.machine, {
    id: root.id || `midone-steps-${++count}`,
    dir: document.documentElement.getAttribute("dir") === "rtl" ? "rtl" : "ltr",
    count: items.length,
    defaultStep: Number(root.dataset.step ?? 0),
    linear,
    onStepChange: (d) => onStepChange?.(d.step),
  });
  const render = () => {
    const api = zag.connect(service.service, normalizeProps);
    spreadProps(root, api.getRootProps());
    spreadProps(part("list"), omit(api.getListProps(), "role", "aria-owns", "aria-orientation"));
    items.forEach((el, index) => {
      const state = api.getItemState({ index });
      spreadProps(el, api.getItemProps({ index }));
      const trigger = part("trigger", el);
      spreadProps(trigger, omit(api.getTriggerProps({ index }), "role", "aria-controls", "aria-selected"));
      trigger.disabled = linear && !state.completed;
      spreadProps(part("indicator", el), api.getIndicatorProps({ index }));
      // The step's number, or a check once done, as the other stacks draw it.
      const indicator = part("indicator", el);
      if (indicator.dataset.drawn !== String(state.completed)) {
        indicator.innerHTML = state.completed ? CHECK : String(index + 1);
        indicator.dataset.drawn = String(state.completed);
      }
      if (part("separator", el)) spreadProps(part("separator", el), api.getSeparatorProps({ index }));
    });
  };
  render();
  service.subscribe(render);
  service.start();
  const api = () => zag.connect(service.service, normalizeProps);
  return { next: () => api().goToNextStep(), prev: () => api().goToPrevStep(), go: (i) => api().setStep(i), stop: () => service.stop() };
}
