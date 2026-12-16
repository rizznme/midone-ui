// Toast for plain HTML, Laravel Blade and Django. Put the empty element from toast.html
// on the page once, start it, then make toasts from anywhere:
//
//   import { initToaster, toaster } from "./toast.js";
//   initToaster(document.querySelector('[data-midone="toaster"]'));
//   toaster.create({ title: "Saved", description: "Your store is updated.", type: "success" });
import * as zag from "@zag-js/toast";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";

// @midone-classes toast (written by npm run sync from spec/toast.js: change them there)
const classes = {
  group: "z-80",
  root: "relative flex w-sm max-w-[calc(100vw-2rem)] flex-col gap-1 rounded-box border border-input bg-popover text-foreground py-4 ps-10 pe-5 shadow-popup [translate:var(--x)_var(--y)] [scale:var(--scale)] [z-index:var(--z-index)] [height:var(--height)] [opacity:var(--opacity)] [will-change:translate,opacity,scale] [transition:translate_400ms,scale_400ms,opacity_400ms,height_400ms,box-shadow_200ms] [transition-timing-function:cubic-bezier(0.21,1.02,0.73,1)] data-[state=closed]:[transition:translate_400ms,scale_400ms,opacity_200ms] before:absolute before:start-5 before:top-[1.375rem] before:size-2 before:rounded-full before:bg-input data-[type=success]:before:bg-success data-[type=error]:before:bg-danger data-[type=warning]:before:bg-warning data-[type=info]:before:bg-primary data-[type=loading]:before:bg-pending",
  title: "pe-6 font-medium",
  description: "text-muted-foreground",
  close: "absolute end-3 top-3 size-6 flex cursor-pointer items-center justify-center rounded-item text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-3.5",
};
// @end

export { classes };

/** Make a toast from anywhere: toaster.create({ title, description, type }) */
export const toaster = zag.createStore({ placement: "bottom-end", overlap: true, gap: 16, max: 5 });

const X = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>';
let count = 0;

/** Starts the toaster in `root`; each toast gets its own element and machine, gone with it. */
export function initToaster(root, store = toaster) {
  const group = new VanillaMachine(zag.group.machine, { id: root.id || `midone-toaster-${++count}`, store });
  const live = new Map(); // toast id -> { el, service, parts }
  const renderToast = ({ service, el, title, description, close, ghosts }) => {
    const api = zag.connect(service.service, normalizeProps);
    spreadProps(el, api.getRootProps());
    spreadProps(ghosts[0], api.getGhostBeforeProps());
    spreadProps(title, api.getTitleProps());
    if (title.textContent !== String(api.title ?? "")) title.textContent = api.title ?? "";
    if (api.description) {
      spreadProps(description, api.getDescriptionProps());
      if (description.textContent !== String(api.description)) description.textContent = api.description;
      if (!description.isConnected) title.after(description);
    } else description.remove();
    spreadProps(close, api.getCloseTriggerProps());
    spreadProps(ghosts[1], api.getGhostAfterProps());
  };
  const render = () => {
    const api = zag.group.connect(group.service, normalizeProps);
    spreadProps(root, api.getGroupProps());
    root.classList.add(...classes.group.split(" "));
    const toasts = api.getToasts();
    const ids = new Set(toasts.map((t) => t.id));
    for (const [id, t] of live) if (!ids.has(id)) { t.service.stop(); t.el.remove(); live.delete(id); }
    toasts.forEach((options, index) => {
      let t = live.get(options.id);
      if (!t) {
        const el = document.createElement("div");
        el.className = classes.root;
        const title = Object.assign(document.createElement("div"), { className: classes.title });
        const description = Object.assign(document.createElement("div"), { className: classes.description });
        const close = Object.assign(document.createElement("button"), { className: classes.close, innerHTML: X });
        const ghosts = [document.createElement("span"), document.createElement("span")];
        el.append(ghosts[0], title, description, close, ghosts[1]);
        root.append(el);
        const service = new VanillaMachine(zag.machine, { ...options, parent: group.service, index });
        t = { el, service, title, description, close, ghosts };
        live.set(options.id, t);
        renderToast(t);
        service.subscribe(() => renderToast(t));
        service.start();
      } else {
        t.service.updateProps({ ...options, parent: group.service, index });
      }
      renderToast(t);
    });
  };
  render();
  group.subscribe(render);
  group.start();
  return () => { for (const t of live.values()) t.service.stop(); group.stop(); };
}
