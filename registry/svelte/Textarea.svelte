<script lang="ts">
  import type { HTMLTextareaAttributes } from "svelte/elements";
  import { cn } from "./cn";

  // @midone-classes input (written by npm run sync from spec/input.js: change them there)
  const classes = {
    input: {
      base: "flex w-full min-w-0 rounded-control border border-input bg-card px-3 shadow-control transition-[box-shadow,border-color] duration-150 ease-out outline-none placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring aria-invalid:border-danger aria-invalid:ring-danger/20 disabled:cursor-not-allowed disabled:opacity-50 file:me-3 file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
      size: {
        sm: "h-8 text-xs",
        md: "h-9 text-sm",
        lg: "h-10 text-base",
        xl: "h-12 text-lg",
      },
    },
    textarea: {
      base: "flex w-full min-w-0 rounded-control border border-input bg-card px-3 shadow-control transition-[box-shadow,border-color] duration-150 ease-out outline-none placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring aria-invalid:border-danger aria-invalid:ring-danger/20 disabled:cursor-not-allowed disabled:opacity-50 field-sizing-content py-2",
      size: {
        sm: "min-h-12 text-xs",
        md: "min-h-16 text-sm",
      },
    },
  } as const;
  // @end

  type Props = Omit<HTMLTextareaAttributes, "class"> & { class?: string; size?: keyof typeof classes.textarea.size };
  let { size = "md", class: className = "", value = $bindable(), ...rest }: Props = $props();
</script>

<!-- <Textarea bind:value={notes} placeholder="Notes" /> -->
<textarea bind:value data-midone="textarea" class={cn(classes.textarea.base, classes.textarea.size[size], className)} {...rest}></textarea>
