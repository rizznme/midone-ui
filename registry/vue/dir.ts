import { ref } from "vue";

/** The page's writing direction, kept in step with <html dir>: the zag machines take it, so
 *  arrow keys, sliders, tabs and menus run right to left when the page does. */
const read = () => (typeof document !== "undefined" && document.documentElement.getAttribute("dir") === "rtl" ? "rtl" : "ltr");
const dir = ref<"ltr" | "rtl">(read());
if (typeof MutationObserver !== "undefined" && typeof document !== "undefined") {
  new MutationObserver(() => (dir.value = read())).observe(document.documentElement, { attributes: true, attributeFilter: ["dir"] });
}
export const useDir = () => dir;
