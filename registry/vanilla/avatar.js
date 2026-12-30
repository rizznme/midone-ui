// Avatar for plain HTML, Laravel Blade and Django. Copy the markup from avatar.html,
// then start them once; the initials show until the picture loads, or when it can't:
//
//   import { initAvatar } from "./avatar.js";
//   document.querySelectorAll('[data-midone="avatar"]').forEach((el) => initAvatar(el));
import * as zag from "@zag-js/avatar";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";

// @midone-classes avatar (written by npm run sync from spec/avatar.js: change them there)
const classes = {
  root: "relative flex shrink-0 items-center justify-center overflow-hidden bg-muted",
  size: {
    sm: "size-9 rounded-item text-xs",
    md: "size-14 rounded-control text-sm",
    lg: "size-20 rounded-box text-lg",
  },
  bordered: "ring-1 ring-border ring-offset-2 ring-offset-card",
  image: "absolute inset-0 size-full object-cover transition-[opacity,display] duration-300 ease-out transition-discrete starting:opacity-0",
  fallback: "font-medium",
};
// @end

export { classes };

let count = 0;

/** Starts the avatar in `root` (a <div data-midone="avatar">). Returns a function that stops it. */
export function initAvatar(root) {
  const part = (name) => root.querySelector(`[data-midone-part="${name}"]`);
  const service = new VanillaMachine(zag.machine, { id: root.id || `midone-avatar-${++count}`, dir: document.documentElement.getAttribute("dir") === "rtl" ? "rtl" : "ltr" });
  const render = () => {
    const api = zag.connect(service.service, normalizeProps);
    spreadProps(root, api.getRootProps());
    if (part("image")) spreadProps(part("image"), api.getImageProps());
    spreadProps(part("fallback"), api.getFallbackProps());
  };
  render();
  service.subscribe(render);
  service.start();
  return () => service.stop();
}
