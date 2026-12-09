<script setup lang="ts">
import Checkbox from "../../registry/vue/Checkbox.vue";
import RadioGroup from "../../registry/vue/RadioGroup.vue";
import { PLANS, SIZES_T } from "../components";
</script>
<template>
  <div class="flex flex-col gap-6">
    <div class="flex flex-col gap-3">
      <Checkbox label="Accept the terms" />
      <Checkbox label="Remember me" default-checked />
      <Checkbox label="Select all" default-checked="indeterminate" />
      <Checkbox label="Locked" disabled />
    </div>
    <RadioGroup label="Plan" :items="PLANS" default-value="monthly" name="plan" />
    <RadioGroup label="Size" :items="SIZES_T" orientation="horizontal" name="size" />
  </div>
</template>
