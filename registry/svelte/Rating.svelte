<script lang="ts">
  import * as zag from "@zag-js/rating-group";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import { cn } from "./cn";

  import { dir } from "./dir";
  // @midone-classes rating (written by npm run sync from spec/rating.js: change them there)
  const classes = {
    root: "grid gap-1.5",
    label: "text-sm font-medium",
    control: "flex items-center gap-0.5",
    item: "group/star relative grid cursor-pointer place-items-center rounded-item text-foreground/15 outline-none transition-[scale] duration-150 ease-spring hover:scale-115 focus-visible:ring-3 focus-visible:ring-ring data-readonly:cursor-default data-readonly:hover:scale-100 data-disabled:cursor-not-allowed data-disabled:opacity-50",
    size: {
      sm: "[&_svg]:size-4",
      md: "[&_svg]:size-5",
      lg: "[&_svg]:size-6",
    },
    star: "fill-current",
    lit: "absolute inset-0 m-auto fill-current text-warning opacity-0 transition-opacity duration-150 group-data-highlighted/star:opacity-100 group-data-half/star:[clip-path:inset(0_50%_0_0)] rtl:group-data-half/star:[clip-path:inset(0_0_0_50%)]",
  } as const;
  // @end

  const STAR = "M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.54L12 17.5l-5.87 3.08 1.12-6.54L2.5 9.41l6.56-.95z";
  type Props = {
    label?: string;
    count?: number;
    size?: keyof typeof classes.size;
    value?: number;
    defaultValue?: number;
    allowHalf?: boolean;
    readOnly?: boolean;
    disabled?: boolean;
    name?: string;
    onValueChange?: (value: number) => void;
    "aria-label"?: string;
    class?: string;
  };
  let { label, count = 5, size = "md", value = $bindable(), defaultValue, allowHalf, readOnly, disabled, name, onValueChange, "aria-label": ariaLabel, class: className = "" }: Props = $props();

  const id = $props.id();
  const service = useMachine(zag.machine, () => ({
    id, dir: $dir,
    count,
    value,
    defaultValue,
    allowHalf,
    readOnly,
    disabled,
    name,
    onValueChange: (d: { value: number }) => {
      value = d.value;
      onValueChange?.(d.value);
    },
  }));
  const api = $derived(zag.connect(service, normalizeProps));
</script>

<!-- <Rating bind:value={score} label="How was it?" />   <Rating value={4.5} allowHalf readOnly size="sm" /> -->
<div {...api.getRootProps()} data-midone="rating" aria-label={ariaLabel} class={cn(classes.root, className)}>
  {#if label}<label {...api.getLabelProps()} class={classes.label}>{label}</label>{/if}
  <div {...api.getControlProps()} class={classes.control}>
    {#each api.items as index (index)}
      <span {...api.getItemProps({ index })} class={cn(classes.item, classes.size[size])}>
        <svg viewBox="0 0 24 24" aria-hidden="true" class={classes.star}><path d={STAR} /></svg>
        <svg viewBox="0 0 24 24" aria-hidden="true" class={classes.lit}><path d={STAR} /></svg>
      </span>
    {/each}
  </div>
  <input {...api.getHiddenInputProps()} />
</div>
