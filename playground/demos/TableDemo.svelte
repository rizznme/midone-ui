<script lang="ts">
  import Table from "../../registry/svelte/Table.svelte";
  import { COLUMNS, ORDERS } from "../components";
</script>

<div class="flex flex-col gap-6">
  <Table columns={COLUMNS} rows={ORDERS} />
  <Table columns={COLUMNS} rows={ORDERS} variant="boxed" raised="single" />
</div>
