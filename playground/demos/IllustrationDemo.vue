<script setup lang="ts">
import Illustration from "../../registry/vue/Illustration.vue";
import { DISHES } from "../components";
</script>
<template>
  <div class="flex flex-col gap-6">
    <div class="flex flex-wrap gap-3">
      <Illustration v-for="d in DISHES" :key="d" :name="d" />
    </div>
    <div class="flex items-end gap-4">
      <Illustration name="burger" size="sm" />
      <Illustration name="burger" />
      <Illustration name="burger" size="lg" />
      <Illustration name="burger" size="xl" />
    </div>
  </div>
</template>
