<script setup lang="ts">
import ActivityHeatmap from "../../registry/vue/ActivityHeatmap.vue";
import { HEATMAP_DAYS, HEATMAP_END } from "../components";
</script>
<template>
  <ActivityHeatmap label="Orders" unit="orders" :days="HEATMAP_DAYS" :end="HEATMAP_END" />
</template>
