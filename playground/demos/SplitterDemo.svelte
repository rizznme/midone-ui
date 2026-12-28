<script lang="ts">
  import Splitter from "../../registry/svelte/Splitter.svelte";
  import { SPLIT, SPLIT_CLASS, SPLIT_PANEL_CLASS } from "../components";
</script>

{#snippet list()}{SPLIT[0].text}{/snippet}
{#snippet detail()}{SPLIT[1].text}{/snippet}
<Splitter grip class={SPLIT_CLASS} panels={[{ ...SPLIT[0], class: SPLIT_PANEL_CLASS, content: list }, { ...SPLIT[1], class: SPLIT_PANEL_CLASS, content: detail }]} />
