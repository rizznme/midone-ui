<script lang="ts">
  import * as zag from "@zag-js/dialog";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import { tick } from "svelte";
  import { cn } from "./cn";
  import { commandGroups, commandMatches, commandStep, type CommandItem } from "./command-core";

  // @midone-classes command (written by npm run sync from spec/command.js: change them there)
  const classes = {
    trigger: "flex h-9 cursor-pointer items-center gap-2.5 rounded-full border border-border bg-card px-3.5 text-sm text-muted-foreground shadow-control transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4",
    layer: "contents",
    backdrop: "fixed inset-0 z-70 bg-overlay backdrop-blur-xs data-[state=open]:animate-in data-[state=open]:fade-in-0",
    positioner: "fixed inset-0 z-70 flex items-start justify-center px-4 pt-[12vh]",
    content: "w-full max-w-lg overflow-hidden rounded-box border border-border bg-popover shadow-popup outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
    title: "sr-only",
    search: "flex items-center gap-2.5 border-b border-border px-4 text-muted-foreground [&>svg]:size-4 [&>svg]:shrink-0",
    input: "h-12 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground",
    list: "max-h-80 scroll-py-1.5 overflow-y-auto p-1.5",
    groupLabel: "px-2.5 pt-2 pb-1 text-xs font-medium text-muted-foreground",
    item: "flex cursor-pointer items-center gap-2.5 rounded-item px-2.5 py-1.5 outline-none select-none data-highlighted:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50",
    hint: "ms-auto truncate ps-4 text-xs text-muted-foreground",
    empty: "px-2.5 py-8 text-center text-muted-foreground",
  } as const;
  // @end

  type Props = {
    items: CommandItem[];
    onSelect?: (value: string) => void;
    placeholder?: string;
    /** Read out to screen readers as the palette's name. */
    title?: string;
    /** Shown when nothing matches. */
    empty?: string;
    /** The letter that opens it with ⌘ or Ctrl; false for none. */
    shortcut?: string | false;
    /** The palette goes to the end of <body> (true), or stays where it is written. */
    portal?: boolean;
    class?: string;
  };
  let { items, onSelect, placeholder = "Search...", title = "Search", empty = "Nothing found.", shortcut = "k", portal = true, class: className = "" }: Props = $props();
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
  let active = $state(-1);
  let input = $state<HTMLInputElement>();
  const groups = $derived(commandGroups(items));
  const order = $derived(groups.flatMap((g) => g.items.map((x) => x.index)));
  const usableFor = (q: string) => (i: number) => commandMatches(items[i], q) && !items[i].disabled;
  const optionId = (i: number) => `${id}-option-${i}`;
  const nothing = $derived(!items.some((it) => commandMatches(it, query)));

  const service = useMachine(zag.machine, () => ({
    id,
    initialFocusEl: () => input ?? null,
    onOpenChange: ({ open }: { open: boolean }) => {
      if (!open) return;
      query = "";
      active = commandStep(order, usableFor(""), -1, 1);
    },
  }));
  const api = $derived(zag.connect(service, normalizeProps));

  const search = (q: string) => {
    query = q;
    active = commandStep(order, usableFor(q), -1, 1);
  };
  const pick = (i: number) => {
    if (i < 0 || items[i].disabled) return;
    onSelect?.(items[i].value);
    api.setOpen(false);
  };
  const onkeydown = (event: KeyboardEvent) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      active = commandStep(order, usableFor(query), active, event.key === "ArrowDown" ? 1 : -1);
    } else if (event.key === "Enter") {
      event.preventDefault();
      pick(active);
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

<!-- <Command items={[{ value: "/orders", label: "Orders", group: "Pages", hint: "/orders" }]} onSelect={(to) => goto(to)} /> -->
<button {...api.getTriggerProps()} aria-label={title} class={cn(classes.trigger, className)}>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg>
  {#if shortcut}<span>⌘{shortcut.toUpperCase()}</span>{/if}
</button>
<div class={classes.layer} {@attach toBody}>
<div {...api.getBackdropProps()} class={classes.backdrop}></div>
<div {...api.getPositionerProps()} class={classes.positioner}>
  <div {...api.getContentProps()} data-midone="command" class={classes.content}>
    <h2 {...api.getTitleProps()} class={classes.title}>{title}</h2>
    <div class={classes.search}>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg>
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
    </div>
    <div role="listbox" id={`${id}-list`} aria-label={title} class={classes.list}>
      {#each groups as g, gi (gi)}
        <div role="group" hidden={!g.items.some((x) => commandMatches(x.item, query))}>
          {#if g.label}<div class={classes.groupLabel}>{g.label}</div>{/if}
          {#each g.items as { item, index } (index)}
            <!-- The keyboard drives the options from the field (aria-activedescendant). -->
            <!-- svelte-ignore a11y_click_events_have_key_events -->
            <div
              id={optionId(index)}
              role="option"
              aria-selected={String(index === active) as "true" | "false"}
              aria-disabled={item.disabled || undefined}
              data-highlighted={index === active ? "" : undefined}
              data-disabled={item.disabled ? "" : undefined}
              hidden={!commandMatches(item, query)}
              class={classes.item}
              tabindex="-1"
              onpointermove={() => !item.disabled && index !== active && (active = index)}
              onmousedown={(e) => e.preventDefault()}
              onclick={() => pick(index)}
            >
              {item.label}{#if item.hint}<span class={classes.hint}>{item.hint}</span>{/if}
            </div>
          {/each}
        </div>
      {/each}
      <div hidden={!nothing} class={classes.empty}>{empty}</div>
    </div>
  </div>
</div>
</div>
