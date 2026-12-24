<script setup lang="ts">
import { ref } from "vue";
import AnimatedNumber from "../../registry/vue/AnimatedNumber.vue";
import Button from "../../registry/vue/Button.vue";
import { COUNT_START, TOTALS, USD, COUNT_CLASS, TOTAL_CLASS } from "../components";
const count = ref(COUNT_START);
const i = ref(0);
</script>
<template>
  <div class="flex flex-col gap-6">
    <div class="flex items-center gap-3">
      <Button look="outline" size="sm" aria-label="One less" @click="count--">−</Button>
      <AnimatedNumber :value="count" :class="COUNT_CLASS" />
      <Button look="outline" size="sm" aria-label="One more" @click="count++">+</Button>
    </div>
    <div class="flex items-center gap-3">
      <AnimatedNumber :value="TOTALS[i]" :format="USD" :class="TOTAL_CLASS" />
      <Button look="flat" size="sm" @click="i = (i + 1) % TOTALS.length">Next total</Button>
    </div>
  </div>
</template>
