<script lang="ts">
  import * as zag from "@zag-js/avatar";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import { cn } from "./cn";

  // @midone-classes avatar (written by npm run sync from spec/avatar.js: change them there)
  const classes = {
    root: "relative flex shrink-0 items-center justify-center overflow-hidden bg-foreground/5",
    size: {
      sm: "size-9 rounded-lg text-xs",
      md: "size-14 rounded-xl text-sm",
      lg: "size-20 rounded-2xl text-lg",
    },
    bordered: "border-3 border-transparent ring-1 ring-foreground/20",
    image: "absolute inset-0 size-full object-cover",
    fallback: "font-medium",
  } as const;
  // @end

  type Props = { src?: string; alt?: string; fallback: string; size?: keyof typeof classes.size; bordered?: boolean; class?: string };
  let { src, alt = "", fallback, size = "md", bordered = true, class: className = "" }: Props = $props();

  const id = $props.id();
  const service = useMachine(zag.machine, () => ({ id }));
  const api = $derived(zag.connect(service, normalizeProps));
</script>

<!-- <Avatar src={user.photo} alt={user.name} fallback="RP" /> -->
<div {...api.getRootProps()} data-midone="avatar" class={cn(classes.root, classes.size[size], bordered && classes.bordered, className)}>
  {#if src}<img {...api.getImageProps()} {src} {alt} class={classes.image} />{/if}
  <span {...api.getFallbackProps()} class={classes.fallback}>{fallback}</span>
</div>
