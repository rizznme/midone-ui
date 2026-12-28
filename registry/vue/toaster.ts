import * as zag from "@zag-js/toast";

/** A place for toasts of its own, elsewhere on the screen: createToaster({ placement: "top-end" }), shown by a Toaster given it. */
export function createToaster(options: Partial<zag.StoreProps> = {}) {
  return zag.createStore({ placement: "bottom-end", overlap: true, gap: 16, max: 5, ...options });
}

/** Make a toast from anywhere: toaster.create({ title: "Saved", description: "...", type: "success" }).
 *  A picture in place of the dot: meta: { image: url }; one button under the text: action: { label, onClick }. */
export const toaster = createToaster();
