<script lang="ts">
  import * as zag from "@zag-js/tags-input";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import { cn } from "./cn";

  import { dir } from "./dir";
  // @midone-classes tags-input (written by npm run sync from spec/tags-input.js: change them there)
  const classes = {
    root: "grid gap-1.5",
    label: "text-sm font-medium",
    control: "flex min-h-9 w-full flex-wrap items-center gap-1.5 rounded-control border border-input bg-card px-2 py-1.5 shadow-control transition-[box-shadow,border-color] duration-150 ease-out focus-within:ring-3 focus-within:ring-ring data-invalid:border-danger data-disabled:cursor-not-allowed data-disabled:opacity-50",
    item: "contents",
    tag: "inline-flex h-6 max-w-full items-center gap-1 rounded-item bg-muted ps-2 pe-0.5 text-xs font-medium outline-none data-highlighted:ring-2 data-highlighted:ring-ring",
    text: "truncate",
    remove: "grid size-5 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground [&_svg]:size-3",
    edit: "h-6 w-20 rounded-item bg-transparent px-2 text-xs outline-none ring-2 ring-ring",
    input: "h-6 min-w-24 flex-1 bg-transparent px-1 text-sm outline-none placeholder:text-muted-foreground",
  } as const;
  // @end

  type Props = {
    label?: string;
    value?: string[];
    defaultValue?: string[];
    placeholder?: string;
    max?: number;
    disabled?: boolean;
    invalid?: boolean;
    name?: string;
    onValueChange?: (value: string[]) => void;
    class?: string;
  };
  let { label, value = $bindable(), defaultValue, placeholder, max, disabled, invalid, name, onValueChange, class: className = "" }: Props = $props();

  const id = $props.id();
  const service = useMachine(zag.machine, () => ({
    id, dir: $dir,
    value,
    defaultValue,
    max,
    disabled,
    invalid,
    name,
    addOnPaste: true,
    blurBehavior: "add" as const,
    onValueChange: (d: { value: string[] }) => {
      value = d.value;
      onValueChange?.(d.value);
    },
  }));
  const api = $derived(zag.connect(service, normalizeProps));
</script>

<!-- <TagsInput bind:value={labels} label="Labels" placeholder="Add a label" /> -->
<div {...api.getRootProps()} data-midone="tags-input" class={cn(classes.root, className)}>
  {#if label}<label {...api.getLabelProps()} class={classes.label}>{label}</label>{/if}
  <div {...api.getControlProps()} class={classes.control}>
    {#each api.value as tag, index (`${tag}-${index}`)}
      <span {...api.getItemProps({ index, value: tag })} class={classes.item}>
        <span {...api.getItemPreviewProps({ index, value: tag })} class={classes.tag}>
          <span {...api.getItemTextProps({ index, value: tag })} class={classes.text}>{tag}</span>
          <button {...api.getItemDeleteTriggerProps({ index, value: tag })} class={classes.remove}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
          </button>
        </span>
        <input {...api.getItemInputProps({ index, value: tag })} class={classes.edit} />
      </span>
    {/each}
    <input {...api.getInputProps()} placeholder={api.atMax ? undefined : placeholder} class={classes.input} />
  </div>
  <input {...api.getHiddenInputProps()} />
</div>
