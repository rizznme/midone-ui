<script lang="ts">
  // Menu photos: the assistant draws four pictures for the new winter drinks. Each tile counts up
  // as it is made, then shows its drink; pick the one that goes on the menu. Make again starts over.
  //
  // A block: Midone UI components and tokens put together as a piece of a screen. It lives next
  // to the components it uses (blocks/ in the components' folder). The pictures are demo data.
  import Box from "../Box.svelte";
  import Button from "../Button.svelte";
  import Illustration from "../Illustration.svelte";

  // Lucide icons (ISC), as their path data, so the block needs no icon package.
  const ICONS = {
    image: ["M3 3h18v18H3z", "M9 9h.01", "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"],
    check: ["M20 6 9 17l-5-5"],
  };

  const CARD = "flex w-full min-w-0 max-w-lg flex-col gap-2 bg-[color-mix(in_oklab,var(--color-card)_55%,var(--color-background))] from-transparent to-transparent p-2";
  const PANEL = "rounded-[calc(var(--radius-box)-0.25rem)] border border-border bg-card";
  const PROMPT = "Four winter drinks for the Braga menu: flat, bright, on a warm table.";
  // Each picture, and how many percent it gains in a tenth of a second.
  const PICTURES = [
    { dish: "coldbrew", label: "Cold brew tonic", speed: 3 },
    { dish: "latte", label: "Caramel latte", speed: 2 },
    { dish: "milkshake", label: "Mocha shake", speed: 4 },
    { dish: "tea", label: "Ginger tea", speed: 2.5 },
  ] as const;

  let { class: className = "" }: { class?: string } = $props();
  let tick = $state(0); // tenths of a second since it started
  let picked = $state<number | null>(null);

  const progress = $derived(PICTURES.map((p) => Math.min(100, Math.floor(tick * p.speed))));
  const ready = $derived(progress.filter((p) => p === 100).length);
  $effect(() => {
    if (ready === PICTURES.length) return;
    const n = tick;
    const timer = setTimeout(() => (tick = n + 1), 100);
    return () => clearTimeout(timer);
  });
</script>

{#snippet icon(name: keyof typeof ICONS, cls: string)}
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class={cls}>{#each ICONS[name] as d (d)}<path {d} />{/each}</svg>
{/snippet}

<Box class={className ? `${CARD} ${className}` : CARD}>
  <div class="flex items-center gap-3 px-2 pt-1">
    <span class="flex size-9 shrink-0 items-center justify-center rounded-control border border-border bg-card text-foreground">{@render icon("image", "size-4")}</span>
    <div class="min-w-0 flex-1 leading-tight">
      <p class="text-sm font-medium text-foreground">Menu photos</p>
      <p class="mt-0.5 text-xs text-muted-foreground">Square · 4 pictures</p>
    </div>
    <span aria-live="polite" class="shrink-0 text-xs text-muted-foreground tabular-nums">{ready} of {PICTURES.length} ready</span>
  </div>
  <div class={[PANEL, "flex flex-col gap-3 p-3"]}>
    <p class="text-sm text-foreground">{PROMPT}</p>
    <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {#each PICTURES as p, i (p.dish)}
        {#if progress[i] < 100}
          <div class="relative aspect-square animate-pulse rounded-control bg-muted motion-reduce:animate-none">
            <span class="absolute start-1.5 top-1.5 rounded-full bg-card px-1.5 py-0.5 text-[0.6875rem] font-medium text-foreground tabular-nums shadow-control">{progress[i]}%</span>
          </div>
        {:else}
          <button type="button" aria-pressed={picked === i} aria-label={`Use ${p.label}`} onclick={() => (picked = i)} class="group relative cursor-pointer rounded-control outline-none focus-visible:ring-3 focus-visible:ring-ring">
            <Illustration name={p.dish} label={p.label} class="size-auto w-full" />
            {#if picked === i}<span class="absolute end-1.5 top-1.5 flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground ring-2 ring-card">{@render icon("check", "size-3")}</span>{/if}
          </button>
        {/if}
      {/each}
    </div>
    <div class="flex items-center justify-between gap-3 border-t border-dashed border-border pt-3">
      <span class="truncate text-xs text-muted-foreground">{picked === null ? (ready === PICTURES.length ? "Pick one for the menu" : "Drawing…") : `${PICTURES[picked].label} goes on the menu`}</span>
      <Button size="sm" look="outline" variant="ghost" disabled={ready < PICTURES.length} onclick={() => ((tick = 0), (picked = null))}>Make again</Button>
    </div>
  </div>
</Box>
