<script lang="ts">
  import { cn } from "./cn";

  // @midone-classes skeleton (written by npm run sync from spec/skeleton.js: change them there)
  const classes = {
    base: "animate-pulse bg-muted",
    shape: {
      box: "rounded-control",
      circle: "rounded-full",
    },
  } as const;
  // @end

  let { circle = false, class: className = "" }: { circle?: boolean; class?: string } = $props();
</script>

<!-- <Skeleton class="h-4 w-48" /> · <Skeleton circle class="size-10" />: hidden from screen readers; say "Loading" once on the area (role="status" aria-busy="true" aria-label="Loading"). -->
<div data-midone="skeleton" aria-hidden="true" class={cn(classes.base, classes.shape[circle ? "circle" : "box"], className)}></div>
