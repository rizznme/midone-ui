<script lang="ts">
  // Prompt improver: write a few words, and Improve turns them into a fuller prompt, written into
  // the box as you watch. Undo brings your own words back.
  //
  // A block: Midone UI components and tokens put together as a piece of a screen. It lives next
  // to the components it uses (blocks/ in the components' folder). The improved prompt is demo data.
  import Button from "../Button.svelte";

  // Lucide icons (ISC), as their path data, so the block needs no icon package.
  const SPARKLES = ["M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"];

  const START = "flyer for the winter menu";
  const IMPROVED =
    "Design an A5 flyer for Midone Café's winter menu. Lead with the cold brew tonic and the caramel latte, list the four new drinks with their prices, and keep the café's warm, simple look. Add the Braga address and opening hours at the bottom, and leave room for a QR code to the menu.";

  let { class: className = "" }: { class?: string } = $props();
  let text = $state(START);
  let before = $state<string | null>(null); // your words while improving
  let written = $state(0);

  // The better prompt is written in, four characters at a time.
  $effect(() => {
    if (before === null || written >= IMPROVED.length) return;
    const at = written;
    const timer = setTimeout(() => {
      written = Math.min(IMPROVED.length, at + 4);
      text = IMPROVED.slice(0, written);
    }, 30);
    return () => clearTimeout(timer);
  });

  const writing = $derived(before !== null && written < IMPROVED.length);
</script>

<div class={["flex w-full min-w-0 max-w-lg flex-col rounded-box border border-border bg-card shadow-box", className]}>
  <textarea value={text} readonly={writing} oninput={(e) => ((text = e.currentTarget.value), (before = null), (written = 0))} rows="5" aria-label="Prompt" placeholder="Describe what you want" class="block w-full resize-none bg-transparent px-4 pt-3.5 text-sm leading-relaxed text-foreground outline-none placeholder:text-muted-foreground"></textarea>
  <div class="flex items-center gap-2 px-3 pt-1 pb-3">
    <span class="min-w-0 flex-1 truncate ps-1 text-xs text-muted-foreground">{writing ? "Improving…" : before !== null ? "Improved: more to go on" : "A few words is enough"}</span>
    {#if before !== null && !writing}
      <Button size="sm" look="text" variant="ghost" onclick={() => ((text = before ?? text), (before = null), (written = 0))}>Undo</Button>
    {/if}
    <Button size="sm" look="outline" variant="ghost" disabled={!text.trim() || before !== null} onclick={() => ((before = text), (written = 0))}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="text-primary">{#each SPARKLES as d (d)}<path {d} />{/each}</svg>
      Improve
    </Button>
  </div>
</div>
