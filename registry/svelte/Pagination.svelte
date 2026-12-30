<script lang="ts">
  import * as zag from "@zag-js/pagination";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import { cn } from "./cn";

  import { dir } from "./dir";
  // @midone-classes pagination (written by npm run sync from spec/pagination.js: change them there)
  const classes = {
    root: "flex flex-wrap items-center gap-1",
    item: "inline-flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-control px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring hover:bg-accent data-selected:border data-selected:border-border data-selected:bg-card data-selected:font-medium data-selected:shadow-control",
    step: "inline-flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-control px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring hover:bg-accent gap-1 data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:hover:bg-transparent [&>svg]:size-4 rtl:[&>svg]:-scale-x-100",
    ellipsis: "inline-flex h-9 min-w-9 items-center justify-center text-sm text-muted-foreground",
  } as const;
  // @end

  type Props = { count: number; pageSize?: number; page?: number; defaultPage?: number; siblingCount?: number; onPageChange?: (page: number) => void; class?: string };
  let { count, pageSize = 10, page = $bindable(), defaultPage = 1, siblingCount = 1, onPageChange, class: className = "" }: Props = $props();

  const id = $props.id();
  const service = useMachine(zag.machine, () => ({ id, dir: $dir, count, pageSize, page, defaultPage, siblingCount, onPageChange: (d: { page: number }) => { page = d.page; onPageChange?.(d.page); } }));
  const api = $derived(zag.connect(service, normalizeProps));
</script>

<!-- <Pagination bind:page count={120} pageSize={10} /> -->
<nav {...api.getRootProps()} data-midone="pagination" class={cn(classes.root, className)}>
  <button {...api.getPrevTriggerProps()} class={classes.step}>
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6" /></svg>
  </button>
  {#each api.pages as p, index (index)}
    {#if p.type === "page"}
      <button {...api.getItemProps(p)} class={classes.item}>{p.value}</button>
    {:else}
      <span {...api.getEllipsisProps({ index })} class={classes.ellipsis}>…</span>
    {/if}
  {/each}
  <button {...api.getNextTriggerProps()} class={classes.step}>
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6" /></svg>
  </button>
</nav>
