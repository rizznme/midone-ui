<script lang="ts">
  import ScrollArea from "../../registry/svelte/ScrollArea.svelte";
  import { ROWS } from "../components";
</script>

<ScrollArea class="h-40 max-w-md rounded-xl border border-foreground/10">
  <div class="flex flex-col">{#each ROWS as r (r)}<div class="px-4 py-2 border-b border-foreground/5">{r}</div>{/each}</div>
</ScrollArea>
