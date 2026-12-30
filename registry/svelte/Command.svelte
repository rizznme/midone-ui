<script lang="ts">
  import * as zag from "@zag-js/dialog";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import { tick, type Component } from "svelte";
  import { cn } from "./cn";
  import { commandGroups, commandStep, commandView, type CommandItem } from "./command-core";

  import { dir } from "./dir";
  // @midone-classes command (written by npm run sync from spec/command.js: change them there)
  const classes = {
    trigger: "relative flex h-9 cursor-pointer items-center gap-2.5 rounded-full border border-border bg-card px-3.5 text-sm text-muted-foreground shadow-control transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4",
    triggerLabel: "me-auto",
    layer: "contents",
    backdrop: "fixed inset-0 z-70 bg-overlay backdrop-blur-xs transition-[opacity,display] duration-200 ease-out transition-discrete starting:opacity-0 data-[state=closed]:opacity-0 data-[state=closed]:duration-150",
    positioner: "fixed inset-0 z-70 flex items-start justify-center px-4 pt-[10vh] transition-[display] transition-discrete duration-150",
    content: "w-full max-w-2xl overflow-hidden rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-150 data-[state=closed]:duration-100",
    title: "sr-only",
    search: "flex items-center gap-3 px-5 text-muted-foreground [&>svg]:size-[1.125rem] [&>svg]:shrink-0",
    input: "h-14 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground",
    close: "flex h-6 shrink-0 cursor-pointer items-center rounded-md border border-border px-1.5 text-xs text-muted-foreground shadow-control transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring",
    filters: "flex flex-wrap gap-2 border-t border-dashed border-border px-5 py-3.5",
    filter: "flex h-8 cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-3.5 text-sm text-muted-foreground shadow-control transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring data-selected:border-primary/30 data-selected:bg-primary/8 data-selected:text-primary [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:stroke-[1.5]",
    list: "max-h-[min(60vh,34rem)] scroll-py-2 overflow-y-auto border-t border-dashed border-border",
    group: "border-dashed border-border px-3 py-3 [[role=group]:not([hidden])~&]:border-t",
    groupHead: "flex items-center justify-between gap-3 px-2.5 pb-2",
    groupLabel: "text-xs tracking-wider text-muted-foreground uppercase",
    seeAll: "cursor-pointer text-xs text-muted-foreground outline-none hover:text-foreground focus-visible:underline",
    item: "flex cursor-pointer items-center gap-3 rounded-item px-2.5 py-2 outline-none select-none data-highlighted:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50",
    media: "flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-control border border-border bg-muted text-muted-foreground [&>img]:size-full [&>img]:object-cover [&>svg]:size-4 [&>svg]:stroke-[1.5]",
    text: "flex min-w-0 flex-1 items-baseline gap-2",
    label: "shrink-0 text-sm text-foreground",
    description: "truncate text-sm text-muted-foreground",
    hint: "ms-auto shrink-0 ps-4 text-xs text-muted-foreground",
    empty: "px-2.5 py-10 text-center text-muted-foreground",
  } as const;
  // @end

  /** An item, with an icon (any component, like a Lucide one) when it has no picture. */
  type CommandEntry = CommandItem & { icon?: Component };
  type Props = {
    items: CommandEntry[];
    onSelect?: (value: string) => void;
    placeholder?: string;
    /** Read out to screen readers as the palette's name. */
    title?: string;
    /** Shown when nothing matches. */
    empty?: string;
    /** The letter that opens it with ⌘ or Ctrl; false for none. */
    shortcut?: string | false;
    /** Words in the pill, between the icon and the shortcut. */
    label?: string;
    /** A chip per group above the list, to search in that group only. */
    filters?: boolean;
    /** An icon for a group's chip, by the group's name. */
    groupIcons?: Record<string, Component>;
    /** How many items each group shows before its "See all" (0 for all of them). */
    limit?: number;
    /** The "See all" link's words. */
    seeAll?: string;
    /** The palette goes to the end of <body> (true), or stays where it is written. */
    portal?: boolean;
    class?: string;
  };
  let { items, onSelect, label, placeholder = "Search...", title = "Search", empty = "Nothing found.", shortcut = "k", filters = false, groupIcons, limit = 0, seeAll = "See all", portal = true, class: className = "" }: Props = $props();
  // Svelte has no portal: the layer's children move to <body> and are removed with it.
  const toBody = (node: HTMLElement) => {
    if (!portal) return;
    const layer = document.createElement("div");
    layer.className = node.className;
    layer.append(...node.childNodes);
    document.body.append(layer);
    return () => layer.remove();
  };

  const id = $props.id();
  let query = $state("");
  let group = $state<string | null>(null);
  let active = $state(-1);
  let input = $state<HTMLInputElement>();
  const groups = $derived(commandGroups(items));
  const labels = $derived(groups.map((g) => g.label).filter(Boolean));
  const order = $derived(groups.flatMap((g) => g.items.map((x) => x.index)));
  const view = $derived(commandView(items, query, group, limit));
  const usable = (i: number) => view.shown[i] && !items[i].disabled;
  const optionId = (i: number) => `${id}-option-${i}`;
  const nothing = $derived(!view.shown.some(Boolean));
  const firstOf = (q: string, g: string | null) => {
    const v = commandView(items, q, g, limit);
    return commandStep(order, (i) => v.shown[i] && !items[i].disabled, -1, 1);
  };

  const service = useMachine(zag.machine, () => ({
    id, dir: $dir,
    initialFocusEl: () => input ?? null,
    onOpenChange: ({ open }: { open: boolean }) => {
      if (!open) return;
      query = "";
      group = null;
      active = firstOf("", null);
    },
  }));
  const api = $derived(zag.connect(service, normalizeProps));

  const search = (q: string) => {
    query = q;
    active = firstOf(q, group);
  };
  const narrow = (g: string | null) => {
    group = g;
    active = firstOf(query, g);
    input?.focus();
  };
  const pick = (i: number) => {
    if (i < 0 || items[i].disabled) return;
    onSelect?.(items[i].value);
    api.setOpen(false);
  };
  const onkeydown = (event: KeyboardEvent) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      active = commandStep(order, usable, active, event.key === "ArrowDown" ? 1 : -1);
    } else if (event.key === "Enter") {
      event.preventDefault();
      pick(active);
    } else if (event.key === "Backspace" && !query && group !== null) {
      narrow(null);
    }
  };
  $effect(() => {
    const i = active;
    tick().then(() => document.getElementById(optionId(i))?.scrollIntoView({ block: "nearest" }));
  });
  const onShortcut = (event: KeyboardEvent) => {
    if (!shortcut || event.key.toLowerCase() !== shortcut || !(event.metaKey || event.ctrlKey)) return;
    event.preventDefault();
    service.send({ type: "OPEN" });
  };
</script>

<svelte:window onkeydown={onShortcut} />

<!-- <Command items={[{ value: "/orders", label: "Orders", group: "Pages", description: "Every order today", icon: ReceiptText }]} filters limit={3} onSelect={(to) => goto(to)} /> -->
<!-- Named by its label when it shows one, else by the title (in sr-only text, not aria-label, so the
     name always holds the text on the button); the ⌘K hint is for the eye, aria-keyshortcuts says it. -->
<button {...api.getTriggerProps()} aria-keyshortcuts={shortcut ? `Meta+${shortcut.toUpperCase()} Control+${shortcut.toUpperCase()}` : undefined} class={cn(classes.trigger, className)}>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg>
  {#if label}<span class={classes.triggerLabel}>{label}</span>{:else}<span class="sr-only">{title}</span>{/if}
  {#if shortcut}<span aria-hidden="true">⌘{shortcut.toUpperCase()}</span>{/if}
</button>
<div class={classes.layer} {@attach toBody}>
<div {...api.getBackdropProps()} class={classes.backdrop}></div>
<div {...api.getPositionerProps()} class={classes.positioner}>
  <div {...api.getContentProps()} data-midone="command" class={classes.content}>
    <h2 {...api.getTitleProps()} class={classes.title}>{title}</h2>
    <div class={classes.search}>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg>
      <input
        bind:this={input}
        type="text"
        role="combobox"
        aria-expanded="true"
        aria-autocomplete="list"
        aria-controls={`${id}-list`}
        aria-activedescendant={active >= 0 ? optionId(active) : undefined}
        autocomplete="off"
        spellcheck="false"
        {placeholder}
        value={query}
        class={classes.input}
        oninput={(e) => search(e.currentTarget.value)}
        {onkeydown}
      />
      <button type="button" aria-label="Close" class={classes.close} onclick={() => api.setOpen(false)}>esc</button>
    </div>
    {#if filters && labels.length}
      <div role="group" aria-label="Search in" class={classes.filters}>
        {#each labels as g (g)}
          {@const Icon = groupIcons?.[g]}
          <button
            type="button"
            aria-pressed={group === g ? "true" : "false"}
            data-selected={group === g ? "" : undefined}
            class={classes.filter}
            onmousedown={(e) => e.preventDefault()}
            onclick={() => narrow(group === g ? null : g)}
          >{#if Icon}<Icon />{/if}{g}</button>
        {/each}
      </div>
    {/if}
    <div role="listbox" id={`${id}-list`} aria-label={title} class={classes.list}>
      {#each groups as g, gi (gi)}
        <div role="group" hidden={!g.items.some((x) => view.shown[x.index])} class={classes.group}>
          {#if g.label}
            <div class={classes.groupHead}>
              <span class={classes.groupLabel}>{g.label}</span>
              {#if limit}<button type="button" tabindex="-1" hidden={!view.more[g.label]} class={classes.seeAll} onmousedown={(e) => e.preventDefault()} onclick={() => narrow(g.label)}>{seeAll}</button>{/if}
            </div>
          {/if}
          {#each g.items as { item, index } (index)}
            {@const Icon = item.icon}
            <!-- The keyboard drives the options from the field (aria-activedescendant). -->
            <!-- svelte-ignore a11y_click_events_have_key_events -->
            <div
              id={optionId(index)}
              role="option"
              aria-selected={String(index === active) as "true" | "false"}
              aria-disabled={item.disabled || undefined}
              data-highlighted={index === active ? "" : undefined}
              data-disabled={item.disabled ? "" : undefined}
              hidden={!view.shown[index]}
              class={classes.item}
              tabindex="-1"
              onpointermove={() => !item.disabled && index !== active && (active = index)}
              onmousedown={(e) => e.preventDefault()}
              onclick={() => pick(index)}
            >
              {#if item.image || Icon}<span class={classes.media}>{#if item.image}<img src={item.image} alt="" />{:else if Icon}<Icon />{/if}</span>{/if}
              <span class={classes.text}><span class={classes.label}>{item.label}</span>{#if item.description}<span class={classes.description}>{item.description}</span>{/if}</span>
              {#if item.hint}<span class={classes.hint}>{item.hint}</span>{/if}
            </div>
          {/each}
        </div>
      {/each}
      <div hidden={!nothing} class={classes.empty}>{empty}</div>
    </div>
  </div>
</div>
</div>
