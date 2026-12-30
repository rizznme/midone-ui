<script lang="ts">
  import * as zag from "@zag-js/menu";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import { cn } from "./cn";

  import { dir } from "./dir";
  // @midone-classes breadcrumb (written by npm run sync from spec/breadcrumb.js: change them there)
  const classes = {
    list: "flex flex-wrap items-center gap-1.5 text-muted-foreground",
    item: "inline-flex items-center",
    link: "rounded-item transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring hover:text-foreground",
    current: "font-medium text-foreground",
    separator: "flex [&>svg]:size-3.5 rtl:[&>svg]:-scale-x-100",
    more: "flex h-6 cursor-pointer items-center rounded-item px-1 transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring hover:bg-accent hover:text-foreground data-[state=open]:bg-accent data-[state=open]:text-foreground [&>svg]:size-4",
    positioner: "z-50",
    content: "min-w-40 p-1.5 rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-150 data-[state=closed]:duration-100",
    menuItem: "flex cursor-pointer items-center gap-2.5 rounded-item px-2.5 py-1.5 outline-none select-none data-highlighted:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50",
  } as const;
  // @end

  type BreadcrumbItem = { label: string; href?: string };
  // With a router, navigate opens every link through it: navigate={(href) => goto(href)}
  let { items, max, navigate, class: className = "" }: { items: BreadcrumbItem[]; max?: number; navigate?: (href: string) => void; class?: string } = $props();

  // With max, a longer trail keeps its first step and its last max - 1; the ones between
  // fold into "..." that opens them as a menu of links.
  const fold = $derived(max !== undefined && max >= 2 && items.length > max);
  const hidden = $derived(fold ? items.slice(1, items.length - (max! - 1)) : []);
  const shown = $derived(fold ? [items[0], null, ...items.slice(items.length - (max! - 1))] : items);

  const id = $props.id();
  const service = useMachine(zag.machine, () => ({ id, dir: $dir, ...(navigate && { navigate: (d: { node: HTMLAnchorElement }) => navigate(d.node.getAttribute("href")!) }) }));
  // A plain click goes through navigate; one meant for a new tab stays the browser's.
  const follow = (event: MouseEvent, href?: string) => {
    if (!navigate || !href || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(href);
  };
  const api = $derived(zag.connect(service, normalizeProps));
</script>

<!--
  <Breadcrumb items={[{ label: "Store", href: "/" }, { label: "Inventory" }]} />
  <Breadcrumb items={trail} max={3} />   (first step, "...", last two)
-->
<nav data-midone="breadcrumb" aria-label="Breadcrumb">
  <ol class={cn(classes.list, className)}>
    {#each shown as item, i (i)}
      {#if i > 0}
        <li role="presentation" aria-hidden="true" class={classes.separator}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6" /></svg>
        </li>
      {/if}
      <li class={classes.item}>
        {#if item === null}
          <button {...api.getTriggerProps()} aria-label="Show the hidden steps" class={classes.more}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" /></svg>
          </button>
          <div {...api.getPositionerProps()} class={classes.positioner}>
            <div {...api.getContentProps()} class={classes.content}>
              {#each hidden as h, j (j)}
                <a {...api.getItemProps({ value: h.href ?? String(j) })} href={h.href} onclick={(e) => follow(e, h.href)} class={classes.menuItem}>{h.label}</a>
              {/each}
            </div>
          </div>
        {:else if i === shown.length - 1 || !item.href}
          <span aria-current={i === shown.length - 1 ? "page" : undefined} class={i === shown.length - 1 ? classes.current : undefined}>{item.label}</span>
        {:else}
          <a href={item.href} onclick={(e) => follow(e, item.href)} class={classes.link}>{item.label}</a>
        {/if}
      </li>
    {/each}
  </ol>
</nav>
