import { readable } from "svelte/store";

/** The page's writing direction, kept in step with <html dir>: the zag machines take it ($dir), so
 *  arrow keys, sliders, tabs and menus run right to left when the page does. */
const read = (): "ltr" | "rtl" => (typeof document !== "undefined" && document.documentElement.getAttribute("dir") === "rtl" ? "rtl" : "ltr");
export const dir = readable(read(), (set) => {
  if (typeof MutationObserver === "undefined" || typeof document === "undefined") return;
  const watch = new MutationObserver(() => set(read()));
  watch.observe(document.documentElement, { attributes: true, attributeFilter: ["dir"] });
  return () => watch.disconnect();
});
