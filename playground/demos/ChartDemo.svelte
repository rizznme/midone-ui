<script lang="ts">
  import Chart from "../../registry/svelte/Chart.svelte";
  import { MONTHS, SALES, BY_CHANNEL, SHARE } from "../components";
</script>

<div class="grid gap-10">
  <Chart type="area" labels={MONTHS} series={SALES} prefix="$" />
  <Chart type="bar" labels={MONTHS} series={BY_CHANNEL} stacked height={220} />
  <Chart type="doughnut" {...SHARE} center="1,304" centerLabel="orders" class="max-w-xs" />
</div>
