<script lang="ts">
  import * as zag from "@zag-js/number-input";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import { cn } from "./cn";

  import { dir } from "./dir";
  // @midone-classes number-input (written by npm run sync from spec/number-input.js: change them there)
  const classes = {
    root: "grid gap-1.5",
    label: "text-sm font-medium",
    control: "flex w-full items-stretch overflow-hidden rounded-control border border-input bg-card shadow-control transition-[box-shadow,border-color] duration-150 ease-out focus-within:ring-3 focus-within:ring-ring data-invalid:border-danger data-disabled:cursor-not-allowed data-disabled:opacity-50",
    size: {
      sm: "h-8 text-xs",
      md: "h-9 text-sm",
      lg: "h-10 text-base",
    },
    input: "min-w-0 flex-1 bg-transparent px-3 text-center tabular-nums outline-none",
    decrement: "grid shrink-0 cursor-pointer place-items-center text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-foreground disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-3.5 border-e border-input",
    increment: "grid shrink-0 cursor-pointer place-items-center text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-foreground disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-3.5 border-s border-input",
    stepSize: {
      sm: "w-8",
      md: "w-9",
      lg: "w-10",
    },
  } as const;
  // @end

  type Props = {
    label?: string;
    size?: keyof typeof classes.size;
    value?: number;
    defaultValue?: number;
    min?: number;
    max?: number;
    step?: number;
    formatOptions?: Intl.NumberFormatOptions;
    disabled?: boolean;
    invalid?: boolean;
    name?: string;
    onValueChange?: (value: number) => void;
    "aria-label"?: string;
    class?: string;
  };
  let { label, size = "md", value = $bindable(), defaultValue, min, max, step, formatOptions, disabled, invalid, name, onValueChange, "aria-label": ariaLabel, class: className = "" }: Props = $props();

  const text = (n?: number) => (n === undefined || Number.isNaN(n) ? undefined : String(n));
  const id = $props.id();
  const service = useMachine(zag.machine, () => ({
    id, dir: $dir,
    value: text(value),
    defaultValue: text(defaultValue),
    min,
    max,
    step,
    formatOptions,
    disabled,
    invalid,
    name,
    onValueChange: (d: { valueAsNumber: number }) => {
      value = d.valueAsNumber;
      onValueChange?.(d.valueAsNumber);
    },
  }));
  const api = $derived(zag.connect(service, normalizeProps));
</script>

<!-- <NumberInput bind:value={seats} label="Seats" min={1} max={20} /> -->
<div {...api.getRootProps()} data-midone="number-input" class={cn(classes.root, className)}>
  {#if label}<label {...api.getLabelProps()} class={classes.label}>{label}</label>{/if}
  <div {...api.getControlProps()} class={cn(classes.control, classes.size[size])}>
    <button {...api.getDecrementTriggerProps()} class={cn(classes.decrement, classes.stepSize[size])}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14" /></svg>
    </button>
    <input {...api.getInputProps()} aria-label={label ? undefined : ariaLabel} class={classes.input} />
    <button {...api.getIncrementTriggerProps()} class={cn(classes.increment, classes.stepSize[size])}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
    </button>
  </div>
</div>
