<script setup lang="ts">
import Badge from "../../registry/vue/Badge.vue";
import { BUTTON_LOOKS, BUTTON_VARIANTS, label } from "../components";
</script>
<template>
  <div class="flex flex-col gap-2">
    <div v-for="look in BUTTON_LOOKS" :key="look" class="flex flex-wrap gap-2"><Badge v-for="v in BUTTON_VARIANTS" :key="v" :look="look" :variant="v">{{ label(v) }}</Badge></div>
  </div>
</template>
