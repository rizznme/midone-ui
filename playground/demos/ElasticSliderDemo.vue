<script setup lang="ts">
import { ref } from "vue";
import ElasticSlider from "../../registry/vue/ElasticSlider.vue";
import { VOLUME } from "../components";
const volume = ref(VOLUME);
</script>
<template>
  <ElasticSlider v-model="volume" label="Volume" suffix="%" />
</template>
