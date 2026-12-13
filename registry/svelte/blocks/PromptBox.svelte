<script lang="ts">
  // Prompt box: where you ask the café's assistant. Attach, switch web search and reasoning on or
  // off, pick the model (each costs credits), and see how much of the month's credits are used.
  // Send spends the model's credits and clears the box.
  //
  // A block: Midone UI components and tokens put together as a piece of a screen. It lives next
  // to the components it uses (blocks/ in the components' folder). The models are demo data.

  // Lucide icons (ISC), as their path data, so the block needs no icon package.
  const ICONS = {
    plus: ["M5 12h14", "M12 5v14"],
    globe: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z", "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", "M2 12h20"],
    brain: ["M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z", "M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z", "M12 5v13"],
    cube: ["M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z", "m3.3 7 8.7 5 8.7-5", "M12 22V12"],
    chevron: ["m18 15-6-6-6 6"],
    mic: ["M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z", "M19 10v2a7 7 0 0 1-14 0v-2", "M12 19v3"],
    up: ["m5 12 7-7 7 7", "M12 19V5"],
    check: ["M20 6 9 17l-5-5"],
    auto: ["M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"],
    swift: ["M13 2 3 14h9l-1 8 10-12h-9l1-8z"],
    deep: ["M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z", "m6.08 9.5-3.5 1.6a1 1 0 0 0 0 1.81l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9a1 1 0 0 0 0-1.83l-3.5-1.59", "m6.08 14.5-3.5 1.6a1 1 0 0 0 0 1.81l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9a1 1 0 0 0 0-1.83l-3.5-1.59"],
  };

  const ROUND = "inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring disabled:cursor-default disabled:opacity-50";
  const CHIP = "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-xs transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring";
  const MODELS = [
    { id: "auto", name: "Auto", text: "Picks the best one for each message", credits: 3 },
    { id: "swift", name: "Swift", text: "Quick answers for everyday questions", credits: 1 },
    { id: "deep", name: "Deep", text: "Thinks longer on work with many steps", credits: 8 },
  ] as const;
  const MONTH = 300; // credits a month

  let { class: className = "" }: { class?: string } = $props();
  let text = $state("");
  let search = $state(true);
  let reason = $state(false);
  let model = $state<(typeof MODELS)[number]["id"]>("auto");
  let open = $state(false);
  let used = $state(114);
  let root = $state<HTMLDivElement>();

  // The model list closes on a click outside it or on Escape.
  $effect(() => {
    if (!open) return;
    const away = (e: Event) => !root?.contains(e.target as Node) && (open = false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && (open = false);
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => (document.removeEventListener("pointerdown", away), document.removeEventListener("keydown", esc));
  });

  const picked = $derived(MODELS.find((m) => m.id === model)!);
  const share = $derived(Math.min(used / MONTH, 1));
  const send = () => {
    if (!text.trim()) return;
    used += picked.credits;
    text = "";
  };
  const toggle = (on: boolean) => [CHIP, on ? "border-primary/30 bg-primary/10 text-primary" : "border-border bg-card text-foreground hover:bg-accent"];
</script>

{#snippet icon(name: keyof typeof ICONS, cls: string | (string | false)[])}
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class={cls}>{#each ICONS[name] as d (d)}<path {d} />{/each}</svg>
{/snippet}

<div bind:this={root} class={["relative w-full min-w-0 max-w-lg rounded-box border border-border bg-card shadow-box", className]}>
  <textarea bind:value={text} onkeydown={(e) => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), send())} rows="2" aria-label="Message" placeholder="Ask the café assistant anything…" class="block w-full resize-none bg-transparent px-4 pt-3.5 text-sm text-foreground outline-none placeholder:text-muted-foreground"></textarea>
  <div class="flex flex-wrap items-center gap-1.5 px-3 pb-3">
    <button type="button" aria-label="Attach" class={ROUND}>{@render icon("plus", "size-4")}</button>
    <button type="button" aria-pressed={search} onclick={() => (search = !search)} class={toggle(search)}>{@render icon("globe", "size-3.5")}Search</button>
    <button type="button" aria-pressed={reason} onclick={() => (reason = !reason)} class={toggle(reason)}>{@render icon("brain", "size-3.5")}Reason</button>
    <span class="relative">
      <button type="button" aria-haspopup="listbox" aria-expanded={open} onclick={() => (open = !open)} class={[CHIP, "border-transparent text-foreground hover:bg-accent"]}>
        {@render icon("cube", "size-3.5")}{picked.name}{@render icon("chevron", ["size-3.5 text-muted-foreground transition-transform", !open && "rotate-180"])}
      </button>
      {#if open}
        <div role="listbox" aria-label="Model" class="absolute start-0 bottom-full z-10 mb-2 w-64 rounded-box border border-border bg-popover p-1.5 shadow-popup">
          {#each MODELS as m (m.id)}
            <button type="button" role="option" aria-selected={m.id === model} onclick={() => ((model = m.id), (open = false))} class="flex w-full cursor-pointer items-start gap-3 rounded-item px-2.5 py-2 text-start outline-none hover:bg-accent focus-visible:bg-accent">
              {@render icon(m.id, "mt-0.5 size-4 shrink-0 text-muted-foreground")}
              <span class="min-w-0 flex-1 leading-tight"><span class="block text-sm font-medium text-foreground">{m.name}</span><span class="mt-0.5 block text-xs text-muted-foreground">{m.text}</span></span>
              <span class="flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground">{m.credits} {m.credits === 1 ? "credit" : "credits"}{@render icon("check", ["size-3.5 text-primary", m.id !== model && "invisible"])}</span>
            </button>
          {/each}
        </div>
      {/if}
    </span>
    <span class="flex-1"></span>
    <span title={`${used} of ${MONTH} credits used this month`} class="flex items-center gap-1.5 text-xs text-muted-foreground tabular-nums">
      <svg viewBox="0 0 20 20" class="size-4 -rotate-90" aria-hidden="true">
        <circle cx="10" cy="10" r="8" fill="none" stroke-width="2.5" class="stroke-muted" />
        <circle cx="10" cy="10" r="8" fill="none" stroke-width="2.5" stroke-linecap="round" class="stroke-primary transition-[stroke-dasharray]" stroke-dasharray={`${share * 50.27} 50.27`} />
      </svg>
      {Math.round(share * 100)}%
    </span>
    <button type="button" aria-label="Talk" class={ROUND}>{@render icon("mic", "size-4")}</button>
    <button type="button" aria-label="Send" disabled={!text.trim()} onclick={send} class={[ROUND, text.trim() && "border-primary bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"]}>
      {@render icon("up", "size-4")}
    </button>
  </div>
</div>
