<script setup lang="ts">
import Chart from "../../registry/vue/Chart.vue";
import { MONTHS, SALES, BY_CHANNEL, SHARE } from "../components";
</script>
<template>
  <div class="grid gap-10">
    <Chart type="area" :labels="MONTHS" :series="SALES" prefix="$" />
    <Chart type="bar" :labels="MONTHS" :series="BY_CHANNEL" stacked :height="220" />
    <Chart type="doughnut" v-bind="SHARE" center="1,304" center-label="orders" class="max-w-xs" />
  </div>
</template>
