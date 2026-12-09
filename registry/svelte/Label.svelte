<script lang="ts">
  import type { HTMLLabelAttributes } from "svelte/elements";
  import { cn } from "./cn";

  // @midone-classes field (written by npm run sync from spec/field.js: change them there)
  const classes = {
    root: "flex w-full flex-col gap-2 data-invalid:[&_[data-part=label]]:text-danger",
    label: "font-medium",
    description: "text-sm leading-normal text-muted-foreground",
    error: "text-sm text-danger",
  } as const;
  // @end

  let { class: className = "", children, ...rest }: Omit<HTMLLabelAttributes, "class"> & { class?: string } = $props();
</script>

<!-- <Label for="email">Email</Label> -->
<label data-midone="label" class={cn(classes.label, className)} {...rest}>{@render children?.()}</label>
