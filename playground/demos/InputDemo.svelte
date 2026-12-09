<script lang="ts">
  import Input from "../../registry/svelte/Input.svelte";
  import Textarea from "../../registry/svelte/Textarea.svelte";
  import { INPUT_SIZES } from "../components";
</script>

<div class="flex flex-col gap-3 max-w-md">
  {#each INPUT_SIZES as s (s)}<Input size={s} placeholder={`Size ${s}`} />{/each}
  <Input placeholder="Invalid" aria-invalid="true" />
  <Input placeholder="Disabled" disabled />
  <Textarea size="sm" placeholder="Notes, small" />
  <Textarea placeholder="Notes" />
</div>
