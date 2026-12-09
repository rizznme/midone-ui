<script setup lang="ts">
import DatePicker from "../../registry/vue/DatePicker.vue";
</script>
<template>
  <div class="flex flex-col gap-4 max-w-md">
    <DatePicker label="Delivery date" name="delivery_date" />
    <DatePicker label="Sale ends" default-value="2026-12-24" min="2026-12-10" locale="id-ID" size="lg" />
    <DatePicker label="Period" range default-value="2026-12-08/2026-12-14" name="period" />
  </div>
</template>
