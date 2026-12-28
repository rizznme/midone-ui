<script setup lang="ts">
import Splitter from "../../registry/vue/Splitter.vue";
import { SPLIT, SPLIT_CLASS, SPLIT_PANEL_CLASS } from "../components";
const panels = SPLIT.map(({ text: _, ...p }) => ({ ...p, class: SPLIT_PANEL_CLASS }));
</script>
<template>
  <Splitter grip :class="SPLIT_CLASS" :panels="panels">
    <template v-for="p in SPLIT" :key="p.id" #[p.id]>{{ p.text }}</template>
  </Splitter>
</template>
