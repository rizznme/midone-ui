<script lang="ts">
  import Breadcrumb from "../../registry/svelte/Breadcrumb.svelte";
  import { CRUMBS, LONG_CRUMBS } from "../components";
</script>

<div class="flex flex-col gap-4"><Breadcrumb items={CRUMBS} /><Breadcrumb items={LONG_CRUMBS} max={3} /></div>
