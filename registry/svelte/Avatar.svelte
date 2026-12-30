<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import * as zag from "@zag-js/avatar";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import { cn } from "./cn";

  import { dir } from "./dir";
  // @midone-classes avatar (written by npm run sync from spec/avatar.js: change them there)
  const classes = {
    root: "relative flex shrink-0 items-center justify-center overflow-hidden bg-muted",
    size: {
      sm: "size-9 rounded-item text-xs",
      md: "size-14 rounded-control text-sm",
      lg: "size-20 rounded-box text-lg",
    },
    bordered: "ring-1 ring-border ring-offset-2 ring-offset-card",
    image: "absolute inset-0 size-full object-cover transition-[opacity,display] duration-300 ease-out transition-discrete starting:opacity-0",
    fallback: "font-medium",
  } as const;
  // @end

  // Other HTML attributes (a style, a title, data-*) go on the root, as in the other stacks.
  type Props = Omit<HTMLAttributes<HTMLDivElement>, "class"> & { src?: string; alt?: string; fallback: string; size?: keyof typeof classes.size; bordered?: boolean; class?: string };
  let { src, alt = "", fallback, size = "md", bordered = true, class: className = "", ...rest }: Props = $props();

  const id = $props.id();
  const service = useMachine(zag.machine, () => ({ id, dir: $dir }));
  const api = $derived(zag.connect(service, normalizeProps));
</script>

<!-- <Avatar src={user.photo} alt={user.name} fallback="RP" /> -->
<div {...api.getRootProps()} {...rest} data-midone="avatar" class={cn(classes.root, classes.size[size], bordered && classes.bordered, className)}>
  {#if src}<img {...api.getImageProps()} {src} {alt} class={classes.image} />{/if}
  <span {...api.getFallbackProps()} class={classes.fallback}>{fallback}</span>
</div>
