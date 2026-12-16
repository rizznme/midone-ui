import * as zag from "@zag-js/toast";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId } from "react";
import { cn } from "./cn";

// @midone-classes toast (written by npm run sync from spec/toast.js: change them there)
const classes = {
  group: "z-80",
  root: "relative flex w-sm max-w-[calc(100vw-2rem)] flex-col gap-1 rounded-box border border-input bg-popover text-foreground py-4 ps-10 pe-5 shadow-popup [translate:var(--x)_var(--y)] [scale:var(--scale)] [z-index:var(--z-index)] [height:var(--height)] [opacity:var(--opacity)] [will-change:translate,opacity,scale] [transition:translate_400ms,scale_400ms,opacity_400ms,height_400ms,box-shadow_200ms] [transition-timing-function:cubic-bezier(0.21,1.02,0.73,1)] data-[state=closed]:[transition:translate_400ms,scale_400ms,opacity_200ms] before:absolute before:start-5 before:top-[1.375rem] before:size-2 before:rounded-full before:bg-input data-[type=success]:before:bg-success data-[type=error]:before:bg-danger data-[type=warning]:before:bg-warning data-[type=info]:before:bg-primary data-[type=loading]:before:bg-pending",
  title: "pe-6 font-medium",
  description: "text-muted-foreground",
  close: "absolute end-3 top-3 size-6 flex cursor-pointer items-center justify-center rounded-item text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-3.5",
} as const;
// @end

/** Make a toast from anywhere: toaster.create({ title: "Saved", description: "...", type: "success" }) */
export const toaster = zag.createStore({ placement: "bottom-end", overlap: true, gap: 16, max: 5 });

/** Put it once, near the root of the app: <Toaster /> */
export function Toaster({ className }: { className?: string }) {
  const service = useMachine(zag.group.machine, { id: useId(), store: toaster });
  const api = zag.group.connect(service, normalizeProps);
  return (
    <div {...api.getGroupProps()} data-midone="toaster" className={cn(classes.group, className)}>
      {api.getToasts().map((toast, index) => <Toast key={toast.id} toast={toast} parent={service} index={index} />)}
    </div>
  );
}

function Toast({ toast, parent, index }: { toast: zag.Options; parent: zag.GroupService; index: number }) {
  const service = useMachine(zag.machine, { ...toast, parent, index });
  const api = zag.connect(service, normalizeProps);
  return (
    <div {...api.getRootProps()} className={classes.root}>
      <span {...api.getGhostBeforeProps()} />
      <div {...api.getTitleProps()} className={classes.title}>{api.title}</div>
      {api.description && <div {...api.getDescriptionProps()} className={classes.description}>{api.description}</div>}
      <button {...api.getCloseTriggerProps()} className={classes.close}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
      </button>
      <span {...api.getGhostAfterProps()} />
    </div>
  );
}
