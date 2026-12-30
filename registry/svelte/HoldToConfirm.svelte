<script lang="ts">
  import { untrack } from "svelte";
  import { cn } from "./cn";
  import { createHoldToConfirm, type HoldToConfirmHandle } from "./hold-to-confirm-core";

  // @midone-classes hold-to-confirm (written by npm run sync from spec/hold-to-confirm.js: change them there)
  const classes = {
    root: "relative inline-flex h-10 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-control border border-danger/40 bg-card px-4 text-sm font-medium text-danger shadow-control outline-none select-none transition-[scale] duration-150 ease-out focus-visible:ring-3 focus-visible:ring-ring active:scale-[0.97] data-done:border-success/40 data-done:text-success data-disabled:pointer-events-none data-disabled:opacity-50",
    fill: "pointer-events-none absolute inset-0 origin-left rtl:origin-right bg-danger/15 data-done:bg-success/15",
    label: "relative flex items-center gap-2",
    icon: "size-4 shrink-0",
  } as const;
  // @end

  /** Only what is set, so a prop left out keeps the engine's own. */
  const set = <T extends object>(o: T) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)) as Partial<T>;

  type Props = { label: string; doneLabel?: string; duration?: number; resetAfter?: number; disabled?: boolean; onConfirm?: () => void; class?: string };
  let { label, doneLabel, duration = 1200, resetAfter = 2500, disabled, onConfirm, class: className = "" }: Props = $props();
  let el: HTMLButtonElement;
  let flow: HoldToConfirmHandle | null = null;
  const options = () => set({ label, doneLabel, duration, resetAfter, disabled });

  $effect(() => {
    flow = createHoldToConfirm(el, classes, { ...untrack(options), onConfirm: () => onConfirm?.() } as Parameters<typeof createHoldToConfirm>[2]);
    return () => {
      flow?.destroy();
      flow = null;
    };
  });
  // By what they say, not by identity: an inline object or array is new each render.
  const key = $derived(JSON.stringify(options()));
  $effect(() => {
    void key;
    untrack(() => flow?.update(options()));
  });
</script>

<!-- <HoldToConfirm label="Hold to delete" doneLabel="Deleted" onConfirm={deleteProject} /> -->
<!-- Its content is the engine's (registry/core/hold-to-confirm.ts), never Svelte's. -->
<button bind:this={el} type="button" data-midone="hold-to-confirm" class={cn(classes.root, className)}></button>
