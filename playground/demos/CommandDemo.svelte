<script lang="ts">
  import Command from "../../registry/svelte/Command.svelte";
  import { COMMANDS } from "../components";
</script>

<div><Command items={COMMANDS} filters limit={2} portal={false} /></div>
