import * as zag from "@zag-js/toast";

/** Make a toast from anywhere: toaster.create({ title: "Saved", description: "...", type: "success" }) */
export const toaster = zag.createStore({ placement: "bottom-end", overlap: true, gap: 16, max: 5 });
