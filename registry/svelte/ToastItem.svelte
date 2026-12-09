<script lang="ts">
  import * as zag from "@zag-js/toast";
  import { normalizeProps, useMachine } from "@zag-js/svelte";

  // @midone-classes toast (written by npm run sync from spec/toast.js: change them there)
  const classes = {
    group: "z-80",
    root: "relative flex w-sm max-w-[calc(100vw-2rem)] flex-col gap-1 rounded-xl border border-foreground/10 bg-background py-4 ps-7 pe-5 shadow-xl [translate:var(--x)_var(--y)] [scale:var(--scale)] [z-index:var(--z-index)] [height:var(--height)] [opacity:var(--opacity)] [will-change:translate,opacity,scale] [transition:translate_400ms,scale_400ms,opacity_400ms,height_400ms,box-shadow_200ms] [transition-timing-function:cubic-bezier(0.21,1.02,0.73,1)] data-[state=closed]:[transition:translate_400ms,scale_400ms,opacity_200ms] before:absolute before:inset-y-4 before:start-3 before:w-1 before:rounded-full before:bg-foreground/20 data-[type=success]:before:bg-success data-[type=error]:before:bg-danger data-[type=warning]:before:bg-warning data-[type=info]:before:bg-primary data-[type=loading]:before:bg-pending",
    title: "pe-6 font-medium",
    description: "opacity-80",
    close: "absolute end-3 top-3 flex size-6 cursor-pointer items-center justify-center rounded-lg opacity-60 outline-none hover:bg-foreground/5 hover:opacity-100 focus-visible:ring-3 focus-visible:ring-foreground/15 [&>svg]:size-3.5",
  } as const;
  // @end

  let { toast, parent, index }: { toast: zag.Options; parent: zag.GroupService; index: number } = $props();
  const service = useMachine(zag.machine, () => ({ ...toast, parent, index }));
  const api = $derived(zag.connect(service, normalizeProps));
</script>

<div {...api.getRootProps()} class={classes.root}>
  <span {...api.getGhostBeforeProps()}></span>
  <div {...api.getTitleProps()} class={classes.title}>{api.title}</div>
  {#if api.description}<div {...api.getDescriptionProps()} class={classes.description}>{api.description}</div>{/if}
  <button {...api.getCloseTriggerProps()} class={classes.close}>
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
  </button>
  <span {...api.getGhostAfterProps()}></span>
</div>
