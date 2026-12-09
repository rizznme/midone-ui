<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import { cn } from "./cn";

  // @midone-classes box (written by npm run sync from spec/box.js: change them there)
  const classes = {
    base: "relative rounded-box border border-border bg-card bg-linear-to-b from-transparent to-accent shadow-box p-5 outline-none",
    raised: {
      none: "",
      single: "isolate mb-3 before:absolute before:inset-x-2.5 before:-bottom-[11px] before:-z-1 before:h-[10px] before:rounded-b-box before:border-x before:border-b before:border-border before:bg-card before:bg-linear-to-b before:from-accent before:to-accent before:shadow-box",
      double: "isolate mb-5 before:absolute before:inset-x-2.5 before:-bottom-[11px] before:-z-1 before:h-[10px] before:rounded-b-box before:border-x before:border-b before:border-border before:bg-card before:bg-linear-to-b before:from-accent before:to-accent before:shadow-box after:absolute after:inset-x-5 after:-bottom-[21px] after:-z-2 after:h-[10px] after:rounded-b-box after:border-x after:border-b after:border-border after:bg-card after:bg-linear-to-b after:from-accent after:to-accent after:opacity-70 after:shadow-box",
    },
  } as const;
  // @end

  type Props = Omit<HTMLAttributes<HTMLDivElement>, "class"> & { class?: string; raised?: keyof typeof classes.raised };
  let { raised = "none", class: className = "", children, ...rest }: Props = $props();
</script>

<!-- <Box raised="double">...</Box> -->
<div data-midone="box" class={cn(classes.base, classes.raised[raised], className)} {...rest}>{@render children?.()}</div>
