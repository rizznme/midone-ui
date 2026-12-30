<script lang="ts">
  import * as zag from "@zag-js/slider";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import { cn } from "./cn";

  import { dir } from "./dir";
  // @midone-classes slider (written by npm run sync from spec/slider.js: change them there)
  const classes = {
    root: "flex w-full flex-col gap-3 data-disabled:opacity-50",
    head: "flex items-center justify-between text-xs",
    label: "font-medium",
    valueText: "text-muted-foreground tabular-nums",
    control: "relative flex h-4 items-center",
    track: "relative h-1 w-full overflow-hidden rounded-full bg-muted",
    range: "absolute h-full rounded-full bg-primary",
    thumb: "size-3.5 cursor-grab rounded-full border-2 border-primary bg-card shadow-control outline-none transition-[scale,box-shadow] duration-150 ease-out hover:scale-110 data-dragging:scale-125 data-dragging:cursor-grabbing data-focus-visible:ring-3 data-focus-visible:ring-ring",
  } as const;
  // @end

  type Value = number | number[];
  type Props = { label?: string; value?: Value; defaultValue?: Value; min?: number; max?: number; step?: number; showValue?: boolean; name?: string; disabled?: boolean; onValueChange?: (value: Value) => void; class?: string };
  let { label, value = $bindable(), defaultValue, min = 0, max = 100, step = 1, showValue = true, name, disabled, onValueChange, class: className = "" }: Props = $props();

  const list = (v?: Value) => (v === undefined ? undefined : Array.isArray(v) ? v : [v]);
  const single = !Array.isArray(value ?? defaultValue);
  const id = $props.id();
  const service = useMachine(zag.machine, () => ({
    id, dir: $dir,
    value: list(value),
    defaultValue: list(defaultValue) ?? [min],
    min,
    max,
    step,
    name,
    disabled,
    onValueChange: (d: { value: number[] }) => { value = single ? d.value[0] : d.value; onValueChange?.(value); },
  }));
  const api = $derived(zag.connect(service, normalizeProps));
</script>

<!-- <Slider bind:value={volume} label="Volume" />  ·  <Slider defaultValue={[20, 80]} label="Price" /> -->
<div {...api.getRootProps()} data-midone="slider" class={cn(classes.root, className)}>
  {#if label || showValue}
    <div class={classes.head}>
      {#if label}<label {...api.getLabelProps()} class={classes.label}>{label}</label>{/if}
      {#if showValue}<output {...api.getValueTextProps()} class={classes.valueText}>{api.value.join("–")}</output>{/if}
    </div>
  {/if}
  <div {...api.getControlProps()} class={classes.control}>
    <div {...api.getTrackProps()} class={classes.track}><div {...api.getRangeProps()} class={classes.range}></div></div>
    {#each api.value as _, index (index)}
      <div {...api.getThumbProps({ index })} class={classes.thumb}><input {...api.getHiddenInputProps({ index })} /></div>
    {/each}
  </div>
</div>
