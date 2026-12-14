<script lang="ts">
  // Assistant picker: a small chip for which of the café's assistants you are talking to. It opens
  // the list of assistants, each with what it does; the one you pick takes the chip.
  //
  // A block: Midone UI components and tokens put together as a piece of a screen. It lives next
  // to the components it uses (blocks/ in the components' folder). The assistants are demo data.

  // Lucide icons (ISC), as their path data, so the block needs no icon package.
  const ICONS = {
    chevron: ["m6 9 6 6 6-6"],
    check: ["M20 6 9 17l-5-5"],
  };

  const ASSISTANTS = [
    { id: "ordering", name: "Ordering agent", text: "Stock, suppliers and purchase orders", letter: "O", tone: "bg-primary text-primary-foreground" },
    { id: "support", name: "Support agent", text: "Reviews, refunds and customer chats", letter: "S", tone: "bg-success text-success-foreground" },
    { id: "finance", name: "Finance agent", text: "Tills, invoices and the month's numbers", letter: "F", tone: "bg-pending text-pending-foreground" },
    { id: "writer", name: "Writer agent", text: "Menu posts, emails and signs", letter: "W", tone: "bg-danger text-danger-foreground" },
  ];

  let { class: className = "" }: { class?: string } = $props();
  let picked = $state("ordering");
  let open = $state(true); // open at first, to show the list
  let root: HTMLDivElement | undefined = $state();

  // The list closes on a click outside it or on Escape.
  $effect(() => {
    if (!open) return;
    const away = (e: Event) => !root?.contains(e.target as Node) && (open = false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && (open = false);
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => (document.removeEventListener("pointerdown", away), document.removeEventListener("keydown", esc));
  });

  const a = $derived(ASSISTANTS.find((x) => x.id === picked)!);
</script>

{#snippet icon(name: keyof typeof ICONS, cls: string)}
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class={cls}>{#each ICONS[name] as d (d)}<path {d} />{/each}</svg>
{/snippet}

<div bind:this={root} class={["relative flex min-h-72 w-full min-w-0 max-w-xs flex-col items-center", className]}>
  <button type="button" aria-haspopup="listbox" aria-expanded={open} onclick={() => (open = !open)} class="flex h-8 cursor-pointer items-center gap-2 rounded-full border border-border bg-card ps-1 pe-2.5 text-xs font-medium text-foreground shadow-control outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring">
    <span class={["flex size-6 items-center justify-center rounded-full text-[0.625rem] font-semibold", a.tone]}>{a.letter}</span>
    {a.name}
    {@render icon("chevron", open ? "size-3.5 text-muted-foreground transition-transform rotate-180" : "size-3.5 text-muted-foreground transition-transform")}
  </button>
  {#if open}
    <div role="listbox" aria-label="Assistant" class="absolute top-8 z-10 mt-2 w-72 max-w-full rounded-box border border-border bg-popover p-1.5 shadow-popup">
      {#each ASSISTANTS as x (x.id)}
        <button type="button" role="option" aria-selected={x.id === picked} onclick={() => ((picked = x.id), (open = false))} class="flex w-full cursor-pointer items-center gap-3 rounded-item px-2.5 py-2 text-start outline-none hover:bg-accent focus-visible:bg-accent">
          <span class={["flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold", x.tone]}>{x.letter}</span>
          <span class="min-w-0 flex-1 leading-tight"><span class="block text-sm font-medium text-foreground">{x.name}</span><span class="mt-0.5 block truncate text-xs text-muted-foreground">{x.text}</span></span>
          {@render icon("check", x.id !== picked ? "size-3.5 shrink-0 text-primary invisible" : "size-3.5 shrink-0 text-primary")}
        </button>
      {/each}
    </div>
  {/if}
</div>
