<script lang="ts">
  import * as zag from "@zag-js/toast";
  import { normalizeProps, useMachine } from "@zag-js/svelte";

  // @midone-classes toast (written by npm run sync from spec/toast.js: change them there)
  const classes = {
    group: "z-80",
    root: "relative flex w-sm max-w-[calc(100vw-2rem)] flex-col gap-1 rounded-box border border-input bg-popover text-foreground py-4 ps-10 pe-5 shadow-popup [translate:var(--x)_var(--y)] [scale:var(--scale)] [z-index:var(--z-index)] [height:var(--height)] [opacity:var(--opacity)] [will-change:translate,opacity,scale] [transition:translate_400ms,scale_400ms,opacity_400ms,height_400ms,box-shadow_200ms] [transition-timing-function:cubic-bezier(0.21,1.02,0.73,1)] data-[state=closed]:[transition:translate_400ms,scale_400ms,opacity_200ms] before:absolute before:start-5 before:top-[1.375rem] before:size-2 before:rounded-full before:bg-input data-[type=success]:before:bg-success data-[type=error]:before:bg-danger data-[type=warning]:before:bg-warning data-[type=info]:before:bg-primary data-[type=loading]:before:bg-pending data-image:ps-16 data-image:before:hidden",
    image: "absolute start-4 top-4 size-9 rounded-item object-cover",
    title: "pe-6 font-medium",
    description: "text-muted-foreground",
    action: "mt-2 flex h-7 cursor-pointer items-center self-start rounded-control border border-input bg-card px-3 text-xs font-medium shadow-control outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring",
    close: "absolute end-3 top-3 size-6 flex cursor-pointer items-center justify-center rounded-item text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-3.5",
  } as const;
  // @end

  let { toast, parent, index }: { toast: zag.Options; parent: zag.GroupService; index: number } = $props();
  const service = useMachine(zag.machine, () => ({ ...toast, parent, index }));
  const api = $derived(zag.connect(service, normalizeProps));
  const image = $derived((toast.meta as { image?: string } | undefined)?.image);
</script>

<div {...api.getRootProps()} data-image={image ? "" : undefined} class={classes.root}>
  <span {...api.getGhostBeforeProps()}></span>
  {#if image}<img src={image} alt="" class={classes.image} />{/if}
  <div {...api.getTitleProps()} class={classes.title}>{api.title}</div>
  {#if api.description}<div {...api.getDescriptionProps()} class={classes.description}>{api.description}</div>{/if}
  {#if toast.action}<button {...api.getActionTriggerProps()} class={classes.action}>{toast.action.label}</button>{/if}
  <button {...api.getCloseTriggerProps()} class={classes.close}>
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
  </button>
  <span {...api.getGhostAfterProps()}></span>
</div>
