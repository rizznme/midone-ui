<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import { cn } from "./cn";

  // @midone-classes box (written by npm run sync from spec/box.js: change them there)
  const classes = {
    base: "relative rounded-box border border-border bg-card bg-linear-to-b from-transparent to-accent shadow-box p-5 outline-none",
    raised: {
      none: "",
      single: "mb-2.5 box-stack",
      double: "mb-[18px] box-stack-2",
    },
  } as const;
  // @end

  type Props = Omit<HTMLAttributes<HTMLDivElement>, "class"> & { class?: string; raised?: keyof typeof classes.raised };
  let { raised = "none", class: className = "", children, ...rest }: Props = $props();
</script>

<!-- <Box raised="double">...</Box> -->
<div data-midone="box" class={cn(classes.base, classes.raised[raised], className)} {...rest}>{@render children?.()}</div>
