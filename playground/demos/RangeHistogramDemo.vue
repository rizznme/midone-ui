<script setup lang="ts">
import { ref } from "vue";
import RangeHistogram from "../../registry/vue/RangeHistogram.vue";
import { RATE_BARS, RATE_RANGE } from "../components";
const range = ref<[number, number]>(RATE_RANGE);
</script>
<template>
  <RangeHistogram v-model="range" label="Nightly rate" :bars="RATE_BARS" :min="0" :max="300" :step="5" prefix="$" />
</template>
