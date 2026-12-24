<script lang="ts">
  import type { HTMLSelectAttributes } from "svelte/elements";
  import { cn } from "./cn";

  // @midone-classes native-select (written by npm run sync from spec/native-select.js: change them there)
  const classes = {
    root: "relative flex w-full",
    select: "flex w-full min-w-0 rounded-control border border-input bg-card shadow-control transition-[box-shadow,border-color] duration-150 ease-out outline-none placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring aria-invalid:border-danger aria-invalid:ring-danger/20 disabled:cursor-not-allowed disabled:opacity-50 file:me-3 file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground appearance-none cursor-pointer ps-3 pe-9",
    size: {
      sm: "h-8 text-xs",
      md: "h-9 text-sm",
      lg: "h-10 text-base",
      xl: "h-12 text-lg",
    },
    chevron: "pointer-events-none absolute inset-y-0 end-3 my-auto flex items-center text-muted-foreground [&>svg]:size-4",
  } as const;
  // @end

  type Props = Omit<HTMLSelectAttributes, "size" | "class"> & { class?: string; size?: keyof typeof classes.size };
  let { size = "md", class: className = "", value = $bindable(), children, ...rest }: Props = $props();
</script>

<!-- <NativeSelect bind:value={country}><option>Indonesia</option></NativeSelect> -->
<span data-midone="native-select" class={cn(classes.root, className)}>
  <select bind:value class={cn(classes.select, classes.size[size])} {...rest}>{@render children?.()}</select>
  <span aria-hidden="true" class={classes.chevron}>
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6" /></svg>
  </span>
</span>
