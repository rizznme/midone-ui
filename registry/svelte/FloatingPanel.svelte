<script lang="ts">
  import type { HTMLButtonAttributes } from "svelte/elements";
  import * as zag from "@zag-js/floating-panel";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import type { Snippet } from "svelte";
  import { cn } from "./cn";

  import { dir } from "./dir";
  // @midone-classes floating-panel (written by npm run sync from spec/floating-panel.js: change them there)
  const classes = {
    positioner: "z-60",
    content: "relative flex flex-col overflow-hidden rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-150 data-[state=closed]:duration-100 bg-linear-to-b from-accent to-accent data-maximized:rounded-none data-minimized:box-content",
    drag: "shrink-0",
    header: "flex items-center gap-2.5 py-2.5 ps-4 pe-2",
    heading: "grid min-w-0 flex-1 leading-tight",
    title: "truncate text-sm font-medium",
    description: "truncate text-xs text-muted-foreground",
    control: "flex shrink-0 items-center gap-0.5",
    stage: "flex size-7 cursor-pointer items-center justify-center rounded-item text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4",
    close: "flex size-7 cursor-pointer items-center justify-center rounded-item text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4",
    body: "mx-1.5 mb-1.5 flex min-h-0 flex-1 flex-col overflow-auto rounded-[calc(var(--radius-box)-0.375rem)] border border-border bg-card",
    resize: "z-10 data-[axis=n]:h-2 data-[axis=s]:h-2 data-[axis=e]:w-2 data-[axis=w]:w-2 data-[axis=ne]:z-20 data-[axis=ne]:size-4 data-[axis=nw]:z-20 data-[axis=nw]:size-4 data-[axis=se]:z-20 data-[axis=se]:size-4 data-[axis=sw]:z-20 data-[axis=sw]:size-4",
  } as const;
  // @end

  type Size = { width: number; height: number };
  type Point = { x: number; y: number };
  const AXES = ["n", "e", "s", "w", "ne", "se", "sw", "nw"] as const;
  const GAP = 12;

  type Props = {
    title: string;
    /** A line under the title (what it is about right now). */
    description?: string;
    /** Shown before the title. */
    icon?: Snippet;
    /** More buttons in the header, before minimize, maximize and close. */
    actions?: Snippet;
    /** The button that opens and closes it: {#snippet trigger(props)}<Button {...props}>Notes</Button>{/snippet} */
    trigger?: Snippet<[HTMLButtonAttributes]>;
    children?: Snippet;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    defaultSize?: Size;
    minSize?: Size;
    /** A fixed size and no moving or resizing (a phone, where it simply fills the screen). */
    size?: Size;
    position?: Point;
    /** Where it first opens, instead of beside its trigger (a place saved from last time). */
    defaultPosition?: Point;
    /** After the person moves or resizes it: its place and size now, to save and give back. */
    onRectChange?: (rect: Point & Size) => void;
    draggable?: boolean;
    resizable?: boolean;
    /** It goes to the end of <body> (true), so a transformed parent can't move it. */
    portal?: boolean;
    class?: string;
    bodyClass?: string;
  };
  let {
    title, description, icon, actions, trigger, children, open = $bindable(), defaultOpen, onOpenChange,
    defaultSize = { width: 384, height: 480 }, minSize = { width: 280, height: 200 }, size, position, defaultPosition, onRectChange,
    draggable = true, resizable = true, portal = true, class: className = "", bodyClass = "",
  }: Props = $props();

  // Where it opens: beside its trigger, above it when there's room, its end edge lined up
  // with the trigger's; always on screen.
  const besideTrigger = (s: Size) => ({ triggerRect }: { triggerRect: DOMRect | null }): Point => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (!triggerRect) return { x: vw - s.width - GAP, y: vh - s.height - GAP };
    const above = triggerRect.top - s.height - GAP;
    const y = above >= GAP ? above : Math.min(triggerRect.bottom + GAP, vh - s.height - GAP);
    const x = Math.min(Math.max(triggerRect.right - s.width, GAP), vw - s.width - GAP);
    return { x, y: Math.max(y, GAP) };
  };
  // Svelte has no portal: the panel moves to the end of <body>, and goes with it.
  const toBody = (node: HTMLElement) => {
    if (!portal) return;
    document.body.append(node);
    return () => node.remove();
  };

  const id = $props.id();
  const service = useMachine(zag.machine, () => ({
    id, dir: $dir,
    open,
    defaultOpen,
    onOpenChange: (details: { open: boolean }) => {
      open = details.open;
      onOpenChange?.(details.open);
    },
    defaultSize,
    minSize,
    size,
    position,
    defaultPosition,
    draggable,
    resizable,
    persistRect: true,
    // A given place wins; otherwise it opens beside its trigger.
    getAnchorPosition: defaultPosition ? undefined : besideTrigger(size ?? defaultSize),
    onPositionChangeEnd: ({ position: at }: { position: Point }) => onRectChange?.({ ...at, ...api.size }),
    onSizeChangeEnd: ({ size: now }: { size: Size }) => onRectChange?.({ ...api.position, ...now }),
    translations: { minimize: "Minimize", maximize: "Maximize", restore: "Restore" },
  }));
  const api = $derived(zag.connect(service, normalizeProps));
  // While it is moved or resized, nothing on the page gets selected under the pointer.
  $effect(() => {
    document.documentElement.style.userSelect = api.dragging || api.resizing ? "none" : "";
  });
</script>

<!--
  <FloatingPanel title="Notes">
    {#snippet trigger(props)}<Button {...props}>Notes</Button>{/snippet}
    ...
  </FloatingPanel>
-->
{@render trigger?.(api.getTriggerProps())}
<div {...api.getPositionerProps()} class={classes.positioner} {@attach toBody}>
  <div {...api.getContentProps()} data-midone="floating-panel" class={cn(classes.content, className)}>
    <div {...api.getDragTriggerProps()} class={classes.drag}>
      <div {...api.getHeaderProps()} class={classes.header}>
        {@render icon?.()}
        <div class={classes.heading}>
          <h2 {...api.getTitleProps()} class={classes.title}>{title}</h2>
          {#if description}<p class={classes.description}>{description}</p>{/if}
        </div>
        <div {...api.getControlProps()} class={classes.control}>
          {@render actions?.()}
          {#if resizable}
            <button {...api.getStageTriggerProps({ stage: "minimized" })} class={classes.stage}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14" /></svg>
            </button>
            <button {...api.getStageTriggerProps({ stage: "maximized" })} class={classes.stage}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6" /><path d="M9 21H3v-6" /><path d="M21 3l-7 7" /><path d="M3 21l7-7" /></svg>
            </button>
            <button {...api.getStageTriggerProps({ stage: "default" })} class={classes.stage}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14h6v6" /><path d="M20 10h-6V4" /><path d="M14 10l7-7" /><path d="M3 21l7-7" /></svg>
            </button>
          {/if}
          <button {...api.getCloseTriggerProps()} aria-label="Close" class={classes.close}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
          </button>
        </div>
      </div>
    </div>
    <div {...api.getBodyProps()} class={cn(classes.body, bodyClass)}>{@render children?.()}</div>
    {#if resizable}
      {#each AXES as axis (axis)}
        <div {...api.getResizeTriggerProps({ axis })} class={classes.resize}></div>
      {/each}
    {/if}
  </div>
</div>
