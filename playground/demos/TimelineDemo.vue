<script setup lang="ts">
import Timeline from "../../registry/vue/Timeline.vue";
import { TIMELINE } from "../components";
</script>
<template>
  <div class="flex max-w-sm flex-col gap-8"><Timeline :items="TIMELINE" /><Timeline :items="TIMELINE"><template #extra="{ index }"><span v-if="index === 1" class="rounded-item border border-border px-2 py-1 text-xs">receipt-0412.pdf</span></template></Timeline></div>
</template>
