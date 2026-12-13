<script lang="ts">
  // Thinking steps: what the assistant thinks while it works, then what it did. Thinking counts
  // the seconds while its thoughts are written out; once done it folds into "Thought for 12s"
  // over the steps it took, each with a check. Both parts open and close.
  //
  // A block: Midone UI components and tokens put together as a piece of a screen. It lives next
  // to the components it uses (blocks/ in the components' folder). The thoughts are demo data.
  import Box from "../Box.svelte";

  // Lucide icons (ISC), as their path data, so the block needs no icon package.
  const ICONS = {
    chevron: ["m18 15-6-6-6 6"],
    done: ["M22 11.08V12a10 10 0 1 1-5.93-9.14", "m9 11 3 3L22 4"],
  };

  const CARD = "flex w-full min-w-0 max-w-md flex-col gap-3 p-4";
  const THOUGHTS = [
    "The question is which drinks to cut from the winter menu. Sort the last four weeks of sales by drink, then look at the margin, so a cheap drink that sells a lot is not cut by mistake.",
    "Two drinks are new this month, so give them the weeks they have instead of four.",
  ];
  const STEPS = [
    { title: "Searched 4 weekly sales reports", note: "28 drinks" },
    { title: "Read the cost sheet", note: "Google Sheets" },
    { title: "Compared margin with sales", note: "" },
  ];
  const TEXT = THOUGHTS.join("\n");
  const THINK = 12; // seconds it thinks for
  const TOGGLE = "flex w-fit cursor-pointer items-center gap-2 rounded-item text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring";

  let { class: className = "" }: { class?: string } = $props();
  let tenths = $state(0);
  let openThoughts = $state(true);
  let openSteps = $state(true);

  // Thinking runs for THINK seconds, the thoughts written out over the first eight.
  $effect(() => {
    if (tenths >= THINK * 10) return;
    const at = tenths;
    const timer = setTimeout(() => (tenths = at + 1), 100);
    return () => clearTimeout(timer);
  });

  const done = $derived(tenths >= THINK * 10);
  const written = $derived(TEXT.slice(0, Math.round((Math.min(tenths, 80) / 80) * TEXT.length)).split("\n"));
</script>

{#snippet icon(name: keyof typeof ICONS, cls: string)}
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class={cls}>{#each ICONS[name] as d (d)}<path {d} />{/each}</svg>
{/snippet}

<Box class={className ? `${CARD} ${className}` : CARD}>
  <button type="button" aria-expanded={openThoughts} onclick={() => (openThoughts = !openThoughts)} class={[TOGGLE, "text-muted-foreground hover:text-foreground"]}>
    {#if done}{@render icon("done", "size-4 text-success")}{:else}<span class="size-4 animate-spin rounded-full border-2 border-primary/20 border-t-primary motion-reduce:animate-none"></span>{/if}
    <span class={[!done && "text-foreground"]}>{done ? `Thought for ${THINK}s` : "Thinking…"}</span>
    {#if !done}<span class="text-xs tabular-nums">{Math.floor(tenths / 10)}s</span>{/if}
    {@render icon("chevron", openThoughts ? "size-3.5 transition-transform" : "size-3.5 transition-transform rotate-180")}
  </button>
  {#if openThoughts}
    <div class="ms-2 flex flex-col gap-2 border-s border-border ps-4 text-sm leading-relaxed text-muted-foreground">
      {#each written as t, i (i)}<p>{t}</p>{/each}
    </div>
  {/if}
  {#if done}
    <button type="button" aria-expanded={openSteps} onclick={() => (openSteps = !openSteps)} class={[TOGGLE, "font-medium text-foreground"]}>
      Steps
      {@render icon("chevron", openSteps ? "size-3.5 text-muted-foreground transition-transform" : "size-3.5 text-muted-foreground transition-transform rotate-180")}
    </button>
    {#if openSteps}
      <ul class="ms-2 flex flex-col gap-2 border-s border-border ps-4">
        {#each STEPS as s (s.title)}
          <li class="flex items-center gap-2 text-sm text-foreground">
            {@render icon("done", "size-4 shrink-0 text-success")}
            {s.title}
            {#if s.note}<span class="text-xs text-muted-foreground">{s.note}</span>{/if}
          </li>
        {/each}
      </ul>
    {/if}
    <button type="button" onclick={() => (tenths = 0)} class="w-fit cursor-pointer rounded-item text-xs text-primary outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring">Think again</button>
  {/if}
</Box>
