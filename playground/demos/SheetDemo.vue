<script setup lang="ts">
import Sheet from "../../registry/vue/Sheet.vue";
import Button from "../../registry/vue/Button.vue";
</script>
<template>
  <div>
    <Sheet :portal="false" title="Filters" description="Narrow the orders down.">
      <template #trigger="{ props }"><Button v-bind="props" look="outline" variant="ghost">Filters</Button></template>
      <template #default="{ close }"><Button @click="close">Show 12 orders</Button></template>
    </Sheet>
  </div>
</template>
