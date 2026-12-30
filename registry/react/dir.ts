import { useSyncExternalStore } from "react";

/** The page's writing direction, kept in step with <html dir>: the zag machines take it, so
 *  arrow keys, sliders, tabs and menus run right to left when the page does. */
const read = (): "ltr" | "rtl" => (typeof document !== "undefined" && document.documentElement.getAttribute("dir") === "rtl" ? "rtl" : "ltr");
function subscribe(change: () => void) {
  if (typeof MutationObserver === "undefined" || typeof document === "undefined") return () => {};
  const watch = new MutationObserver(change);
  watch.observe(document.documentElement, { attributes: true, attributeFilter: ["dir"] });
  return () => watch.disconnect();
}
export const useDir = () => useSyncExternalStore(subscribe, read, () => "ltr" as const);
