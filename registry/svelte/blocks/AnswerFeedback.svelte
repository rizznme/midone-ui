<script lang="ts">
  // Answer feedback: the actions under a reply, and what happens on a thumbs down. It opens a
  // small form: a few reasons to pick, a note, and Send. Sending thanks you and closes it; a thumbs
  // up just thanks you.
  //
  // A block: Midone UI components and tokens put together as a piece of a screen. It lives next
  // to the components it uses (blocks/ in the components' folder). The reply is demo data.
  import Box from "../Box.svelte";
  import Button from "../Button.svelte";

  // Lucide icons (ISC), as their path data, so the block needs no icon package.
  const ICONS = {
    copy: ["M8 8h12v12H8z", "M4 16V4h12"],
    retry: ["M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", "M3 3v5h5"],
    up: ["M7 10v12", "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"],
    down: ["M17 14V2", "M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"],
    close: ["M18 6 6 18", "m6 6 12 12"],
    check: ["M20 6 9 17l-5-5"],
  };

  const CARD = "flex w-full min-w-0 max-w-md flex-col gap-3 p-4";
  const REASONS = ["Wrong numbers", "Out of date", "Too long", "Missed the point"];
  const ACTION = "flex size-7 cursor-pointer items-center justify-center rounded-item text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring aria-pressed:text-primary";

  let { class: className = "" }: { class?: string } = $props();
  let vote = $state<"up" | "down" | null>("down");
  let open = $state(true);
  let reasons = $state<string[]>(["Out of date"]);
  let note = $state("");
  let thanked = $state(false);

  const down = () => (vote === "down" ? ((vote = null), (open = false)) : ((vote = "down"), (open = true), (thanked = false)));
  const up = () => ((thanked = vote !== "up"), (vote = vote === "up" ? null : "up"), (open = false));
  const pick = (r: string) => (reasons = reasons.includes(r) ? reasons.filter((x) => x !== r) : [...reasons, r]);
  const send = () => ((open = false), (thanked = true), (reasons = []), (note = ""));
</script>

{#snippet icon(name: keyof typeof ICONS, cls: string)}
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class={cls}>{#each ICONS[name] as d (d)}<path {d} />{/each}</svg>
{/snippet}

<Box class={className ? `${CARD} ${className}` : CARD}>
  <p class="text-sm leading-relaxed text-foreground">Two supplier bills are overdue, Kopi Pagi and Susu Segar. I drafted a reminder for each.</p>
  <div class="-ms-1.5 flex items-center gap-0.5">
    <button type="button" aria-label="Copy" class={ACTION}>{@render icon("copy", "size-3.5")}</button>
    <button type="button" aria-label="Write it again" class={ACTION}>{@render icon("retry", "size-3.5")}</button>
    <button type="button" aria-label="Good answer" aria-pressed={vote === "up"} onclick={up} class={ACTION}>{@render icon("up", "size-3.5")}</button>
    <button type="button" aria-label="Bad answer" aria-pressed={vote === "down"} aria-expanded={open} onclick={down} class={ACTION}>{@render icon("down", "size-3.5")}</button>
    {#if thanked}<span class="ms-2 flex items-center gap-1 text-xs text-muted-foreground">{@render icon("check", "size-3.5 text-success")}Thanks, noted</span>{/if}
  </div>
  {#if open}
    <div class="flex flex-col gap-3 rounded-control border border-border bg-card p-3.5 shadow-control">
      <div class="flex items-center justify-between gap-3">
        <p class="text-sm font-medium text-foreground">What was off?</p>
        <button type="button" aria-label="Close" onclick={() => (open = false)} class="-me-1 flex size-6 cursor-pointer items-center justify-center rounded-item text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring">{@render icon("close", "size-3.5")}</button>
      </div>
      <div class="flex flex-wrap gap-1.5">
        {#each REASONS as r (r)}
          <button type="button" aria-pressed={reasons.includes(r)} onclick={() => pick(r)} class="h-7 cursor-pointer rounded-full border border-border px-2.5 text-xs text-foreground outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring aria-pressed:border-primary/30 aria-pressed:bg-primary/10 aria-pressed:text-primary">{r}</button>
        {/each}
      </div>
      <textarea bind:value={note} rows="3" aria-label="Details" placeholder="Anything else? (optional)" class="block w-full resize-none rounded-control border border-input bg-transparent px-3 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-ring"></textarea>
      <div class="flex justify-end gap-2">
        <Button size="sm" look="outline" variant="ghost" onclick={() => (open = false)}>Cancel</Button>
        <Button size="sm" disabled={!reasons.length && !note.trim()} onclick={send}>Send</Button>
      </div>
    </div>
  {/if}
</Box>
