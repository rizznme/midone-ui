<script lang="ts">
  import type { Snippet } from "svelte";
  import { cn } from "./cn";

  // @midone-classes field (written by npm run sync from spec/field.js: change them there)
  const classes = {
    root: "flex w-full flex-col gap-2 data-invalid:[&_[data-part=label]]:text-danger",
    label: "font-medium",
    description: "text-sm leading-normal text-muted-foreground",
    error: "text-sm text-danger",
  } as const;
  // @end

  type Props = { label?: string; for?: string; description?: string; error?: string; children: Snippet; class?: string };
  let { label, for: htmlFor, description, error, children, class: className = "" }: Props = $props();
</script>

<!-- <Field label="Email" for="email" description="Receipts go here." error={errors.email}><Input id="email" /></Field> -->
<div data-midone="field" data-invalid={error ? "" : undefined} class={cn(classes.root, className)}>
  {#if label}<label data-part="label" for={htmlFor} class={classes.label}>{label}</label>{/if}
  {@render children()}
  {#if error}<p data-part="error" class={classes.error}>{error}</p>{:else if description}<p data-part="description" class={classes.description}>{description}</p>{/if}
</div>
