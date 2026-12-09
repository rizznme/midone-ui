<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import { cn } from "./cn";

  // @midone-classes box (written by npm run sync from spec/box.js: change them there)
  const classes = {
    base: "relative rounded-xl border border-foreground/10 bg-background bg-linear-to-b from-transparent to-foreground/3 p-5 shadow-md/5 outline-none dark:to-foreground/5",
    raised: {
      none: "",
      single: "mb-3 before:absolute before:inset-x-2.5 before:-bottom-[11px] before:-z-1 before:h-[10px] before:rounded-b-xl before:border-x before:border-b before:border-foreground/10 before:bg-background before:opacity-60 before:shadow-md/5 dark:before:opacity-100",
      double: "mb-5 before:absolute before:inset-x-2.5 before:-bottom-[11px] before:-z-1 before:h-[10px] before:rounded-b-xl before:border-x before:border-b before:border-foreground/10 before:bg-background before:opacity-60 before:shadow-md/5 dark:before:opacity-100 after:absolute after:inset-x-5 after:-bottom-[21px] after:-z-2 after:h-[10px] after:rounded-b-xl after:border-x after:border-b after:border-foreground/10 after:bg-background after:opacity-50 after:shadow-md/5 dark:after:opacity-90",
    },
  } as const;
  // @end

  type Props = HTMLAttributes<HTMLDivElement> & { raised?: keyof typeof classes.raised };
  let { raised = "none", class: className = "", children, ...rest }: Props = $props();
</script>

<!-- <Box raised="double">...</Box> -->
<div data-midone="box" class={cn(classes.base, classes.raised[raised], className)} {...rest}>{@render children?.()}</div>
