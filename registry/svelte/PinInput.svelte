<script lang="ts">
  import * as zag from "@zag-js/pin-input";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import { cn } from "./cn";

  import { dir } from "./dir";
  // @midone-classes pin-input (written by npm run sync from spec/pin-input.js: change them there)
  const classes = {
    root: "grid gap-1.5",
    label: "text-sm font-medium",
    control: "flex items-center gap-2",
    input: "rounded-control border border-input bg-card text-center font-medium tabular-nums shadow-control transition-[box-shadow,border-color] duration-150 ease-out outline-none placeholder:text-muted-foreground/60 focus-visible:ring-3 focus-visible:ring-ring data-complete:border-primary/60 data-invalid:border-danger disabled:cursor-not-allowed disabled:opacity-50",
    size: {
      sm: "size-8 text-sm",
      md: "size-9 text-base",
      lg: "size-11 text-lg",
    },
  } as const;
  // @end

  type Props = {
    label?: string;
    length?: number;
    size?: keyof typeof classes.size;
    value?: string;
    defaultValue?: string;
    type?: "numeric" | "alphanumeric" | "alphabetic";
    mask?: boolean;
    otp?: boolean;
    disabled?: boolean;
    invalid?: boolean;
    name?: string;
    onValueChange?: (value: string) => void;
    onComplete?: (value: string) => void;
    class?: string;
  };
  let { label, length = 6, size = "md", value = $bindable(), defaultValue, type = "numeric", mask, otp, disabled, invalid, name, onValueChange, onComplete, class: className = "" }: Props = $props();

  const split = (s?: string) => (s === undefined ? undefined : s.split("").slice(0, 32));
  const id = $props.id();
  const service = useMachine(zag.machine, () => ({
    id, dir: $dir,
    count: length,
    value: split(value),
    defaultValue: split(defaultValue),
    type,
    mask,
    otp,
    disabled,
    invalid,
    name,
    placeholder: "",
    onValueChange: (d: { valueAsString: string }) => {
      value = d.valueAsString;
      onValueChange?.(d.valueAsString);
    },
    onValueComplete: (d: { valueAsString: string }) => onComplete?.(d.valueAsString),
  }));
  const api = $derived(zag.connect(service, normalizeProps));
</script>

<!-- <PinInput bind:value={code} label="Sign-in code" otp onComplete={verify} /> -->
<div {...api.getRootProps()} data-midone="pin-input" class={cn(classes.root, className)}>
  {#if label}<label {...api.getLabelProps()} class={classes.label}>{label}</label>{/if}
  <div {...api.getControlProps()} class={classes.control}>
    {#each api.items as index (index)}
      <input {...api.getInputProps({ index })} class={cn(classes.input, classes.size[size])} />
    {/each}
  </div>
  <input {...api.getHiddenInputProps()} />
</div>
