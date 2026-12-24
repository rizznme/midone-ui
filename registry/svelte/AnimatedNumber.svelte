<script lang="ts">
  import { cn } from "./cn";
  import { createAnimatedNumber, type AnimatedNumberHandle } from "./animated-number-core";

  // @midone-classes animated-number (written by npm run sync from spec/animated-number.js: change them there)
  const classes = {
    root: "relative inline-block whitespace-nowrap tabular-nums",
    label: "sr-only",
    number: "inline-block",
    digit: "relative inline-block -my-[0.25em] py-[0.25em] [mask-image:linear-gradient(to_bottom,transparent,#000_0.25em,#000_calc(100%-0.25em),transparent)]",
    digitSizer: "invisible",
    reel: "absolute inset-x-0 top-0 flex flex-col",
    reelDigit: "box-content block h-[1lh] py-[0.25em] text-center",
    symbol: "inline-block whitespace-pre [clip-path:inset(-0.5em_0)]",
  } as const;
  // @end

  type Props = {
    value: number;
    /** A locale or list of them, as Intl.NumberFormat takes ("en-US", "id-ID"). */
    locales?: string | string[];
    /** Intl.NumberFormat's options: { style: "currency", currency: "USD" }, { style: "percent" }, ... */
    format?: Intl.NumberFormatOptions;
    class?: string;
  };
  let { value, locales, format, class: className = "" }: Props = $props();
  let el: HTMLSpanElement;
  let flow: AnimatedNumberHandle | null = null;

  $effect(() => {
    flow = createAnimatedNumber(el, classes);
    return () => {
      flow?.destroy();
      flow = null;
    };
  });
  // format and locales by what they say, not by identity: an inline object is new each render.
  const key = $derived([value, JSON.stringify(format ?? {}), JSON.stringify(locales ?? null)].join("|"));
  $effect(() => {
    void key;
    flow?.update(value, { locales, format });
  });
</script>

<!-- <AnimatedNumber value={orders} />   <AnimatedNumber value={total} format={{ style: "currency", currency: "USD" }} /> -->
<!-- Its content is the engine's (registry/core/animated-number.ts), never Svelte's. -->
<span bind:this={el} data-midone="animated-number" class={cn(classes.root, className)}></span>
