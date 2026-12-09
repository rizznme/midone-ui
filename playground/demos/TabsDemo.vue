<script setup lang="ts">
import Tabs from "../../registry/vue/Tabs.vue";
import { TABS } from "../components";
</script>
<template>
  <Tabs :items="TABS">
    <template v-for="t in TABS" :key="t.value" #[t.value]><p class="p-2">{{ t.text }}</p></template>
  </Tabs>
</template>
