<script lang="ts">
  import * as zag from "@zag-js/switch";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import { cn } from "./cn";

  import { dir } from "./dir";
  // @midone-classes switch (written by npm run sync from spec/switch.js: change them there)
  const classes = {
    root: "group/switch inline-flex items-center gap-3 cursor-pointer data-disabled:cursor-not-allowed data-disabled:opacity-50",
    control: "relative block shrink-0 rounded-full border border-input bg-muted transition-[background-color,border-color,box-shadow] duration-200 ease-out data-[state=checked]:border-primary data-[state=checked]:bg-primary data-focus-visible:ring-3 data-focus-visible:ring-ring",
    size: {
      sm: "h-4 w-7",
      md: "h-5 w-9",
    },
    thumb: "absolute inset-y-0 start-0 block w-1/2 transition-[inset-inline-start] duration-300 ease-spring data-[state=checked]:start-1/2 before:absolute before:inset-0.5 before:rounded-full before:transition-[scale,background-color] before:duration-150 before:ease-out group-active/switch:before:scale-x-[1.18] before:bg-card before:shadow-control dark:not-data-[state=checked]:before:bg-foreground data-[state=checked]:before:bg-primary-foreground",
    label: "select-none",
  } as const;
  // @end

  type Props = {
    label?: string;
    size?: keyof typeof classes.size;
    checked?: boolean;
    defaultChecked?: boolean;
    disabled?: boolean;
    name?: string;
    onCheckedChange?: (checked: boolean) => void;
    /** Its name for screen readers, when it has no label. */
    "aria-label"?: string;
    class?: string;
  };
  let { label, size = "md", checked = $bindable(), defaultChecked, disabled, name, onCheckedChange, "aria-label": ariaLabel, class: className = "" }: Props = $props();

  const id = $props.id();
  const service = useMachine(zag.machine, () => ({
    id, dir: $dir,
    checked,
    defaultChecked,
    disabled,
    name,
    onCheckedChange: (details: { checked: boolean }) => {
      checked = details.checked;
      onCheckedChange?.(details.checked);
    },
  }));
  const api = $derived(zag.connect(service, normalizeProps));
</script>

<!-- <Switch bind:checked={autopilot} label="Autopilot" /> -->
<label {...api.getRootProps()} data-midone="switch" aria-label={ariaLabel} class={cn(classes.root, className)}>
  <input {...api.getHiddenInputProps()} />
  <span {...api.getControlProps()} class={cn(classes.control, classes.size[size])}>
    <span {...api.getThumbProps()} class={classes.thumb}></span>
  </span>
  {#if label}<span {...api.getLabelProps()} class={classes.label}>{label}</span>{/if}
</label>
