<script lang="ts">
  import * as zag from "@zag-js/combobox";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import { cn } from "./cn";

  // @midone-classes combobox (written by npm run sync from spec/combobox.js: change them there)
  const classes = {
    root: "flex w-full flex-col gap-2",
    label: "font-medium",
    control: "relative",
    input: "flex w-full min-w-0 rounded-xl border border-foreground/15 bg-background px-3 shadow-sm/5 backdrop-blur-lg transition-[color,box-shadow] outline-none placeholder:text-foreground/60 selection:bg-foreground/70 selection:text-background focus-visible:border-foreground/30 focus-visible:ring-3 focus-visible:ring-foreground/10 aria-invalid:border-danger aria-invalid:ring-danger/20 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 file:me-3 file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground pe-10",
    size: {
      sm: "h-8 text-xs",
      md: "h-9 text-sm",
      lg: "h-10 text-base",
      xl: "h-12 text-lg",
    },
    trigger: "absolute inset-y-0 end-1.5 my-auto flex size-7 cursor-pointer items-center justify-center rounded-lg opacity-60 outline-none hover:bg-foreground/5 hover:opacity-100 [&>svg]:size-4 data-[state=open]:[&>svg]:rotate-180 [&>svg]:transition",
    positioner: "z-50",
    content: "max-h-72 min-w-(--reference-width) overflow-y-auto rounded-2xl border border-foreground/10 bg-background p-1.5 shadow-xl outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
    item: "flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-1.5 outline-none select-none data-highlighted:bg-foreground/5 data-disabled:cursor-not-allowed data-disabled:opacity-50",
    itemText: "flex-1",
    itemIndicator: "flex opacity-70 [&>svg]:size-3.5",
    empty: "px-2.5 py-1.5 opacity-60",
  } as const;
  // @end

  type ComboboxItem = { value: string; label: string; disabled?: boolean };
  type Props = {
    items: ComboboxItem[];
    label?: string;
    placeholder?: string;
    value?: string | null;
    defaultValue?: string | null;
    name?: string;
    size?: keyof typeof classes.size;
    empty?: string;
    onValueChange?: (value: string | null) => void;
    class?: string;
  };
  let { items, label, placeholder, value = $bindable(), defaultValue, name, size = "md", empty = "Nothing matches.", onValueChange, class: className = "" }: Props = $props();

  const match = (text: string) => items.filter((i) => i.label.toLowerCase().includes(text.trim().toLowerCase()));
  let shown = $state(items);
  const id = $props.id();
  const service = useMachine(zag.machine, () => ({
    id,
    collection: zag.collection({ items: shown }),
    placeholder,
    value: value === undefined ? undefined : value === null ? [] : [value],
    defaultValue: defaultValue ? [defaultValue] : undefined,
    defaultInputValue: items.find((i) => i.value === (value ?? defaultValue))?.label,
    openOnClick: true,
    onOpenChange: () => (shown = items),
    onInputValueChange: (d: zag.InputValueChangeDetails) => (shown = d.reason === "input-change" ? match(d.inputValue) : items),
    onValueChange: (d: { value: string[] }) => { value = d.value[0] ?? null; onValueChange?.(value); },
  }));
  const api = $derived(zag.connect(service, normalizeProps));
</script>

<!-- <Combobox bind:value={city} label="City" placeholder="Search a city" items={cities} name="city" /> -->
<div {...api.getRootProps()} data-midone="combobox" class={cn(classes.root, className)}>
  {#if label}<label {...api.getLabelProps()} class={classes.label}>{label}</label>{/if}
  <div {...api.getControlProps()} class={classes.control}>
    <input {...api.getInputProps()} class={cn(classes.input, classes.size[size])} />
    <button {...api.getTriggerProps()} class={classes.trigger}>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6" /></svg>
    </button>
  </div>
  <div {...api.getPositionerProps()} class={classes.positioner}>
    <div {...api.getContentProps()} class={classes.content}>
      {#if shown.length === 0}<div class={classes.empty}>{empty}</div>{/if}
      {#each shown as item (item.value)}
        <div {...api.getItemProps({ item })} class={classes.item}>
          <span {...api.getItemTextProps({ item })} class={classes.itemText}>{item.label}</span>
          <span {...api.getItemIndicatorProps({ item })} class={classes.itemIndicator}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
          </span>
        </div>
      {/each}
    </div>
  </div>
  {#if name}<input type="hidden" {name} value={api.value[0] ?? ""} />{/if}
</div>
