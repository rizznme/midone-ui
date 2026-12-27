<script setup lang="ts">
import HoverCard from "../../registry/vue/HoverCard.vue";
</script>
<template>
  <div>
    <HoverCard>
      <template #trigger="{ props }"><a v-bind="props" href="#amara" class="text-sm font-medium underline underline-offset-4">Amara Nwosu</a></template>
      <p class="text-sm font-medium">Amara Nwosu</p>
      <p class="mt-1 text-[13px] text-muted-foreground">Head of finance, Lagos. Approves refunds over $500.</p>
    </HoverCard>
  </div>
</template>
