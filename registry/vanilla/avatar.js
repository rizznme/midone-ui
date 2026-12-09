// Avatar for plain HTML, Laravel Blade and Django. Copy the markup from avatar.html,
// then start them once; the initials show until the picture loads, or when it can't:
//
//   import { initAvatar } from "./avatar.js";
//   document.querySelectorAll('[data-midone="avatar"]').forEach((el) => initAvatar(el));
import * as zag from "@zag-js/avatar";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";

// @midone-classes avatar (written by npm run sync from spec/avatar.js: change them there)
const classes = {
  root: "relative flex shrink-0 items-center justify-center overflow-hidden bg-foreground/5",
  size: {
    sm: "size-9 rounded-lg text-xs",
    md: "size-14 rounded-xl text-sm",
    lg: "size-20 rounded-2xl text-lg",
  },
  bordered: "border-3 border-transparent ring-1 ring-foreground/20",
  image: "absolute inset-0 size-full object-cover",
  fallback: "font-medium",
};
// @end

export { classes };

let count = 0;

/** Starts the avatar in `root` (a <div data-midone="avatar">). Returns a function that stops it. */
export function initAvatar(root) {
  const part = (name) => root.querySelector(`[data-midone-part="${name}"]`);
  const service = new VanillaMachine(zag.machine, { id: root.id || `midone-avatar-${++count}` });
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
