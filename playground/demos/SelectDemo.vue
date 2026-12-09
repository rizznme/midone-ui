<script setup lang="ts">
import Select from "../../registry/vue/Select.vue";
import { PLANS, SIZES_T } from "../components";
</script>
<template>
  <div class="flex flex-col gap-4 max-w-md">
    <Select label="Plan" placeholder="Pick a plan" :items="PLANS" name="plan" />
    <Select label="Size" :items="SIZES_T" default-value="m" size="lg" />
  </div>
</template>
