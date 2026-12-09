<script setup lang="ts">
import Button from "../../registry/vue/Button.vue";
import { BUTTON_LOOKS, BUTTON_SIZES, BUTTON_VARIANTS, label } from "../components";
</script>
<template>
  <div class="flex flex-col gap-3">
    <div v-for="look in BUTTON_LOOKS" :key="look" class="flex flex-wrap gap-2">
      <Button v-for="v in BUTTON_VARIANTS" :key="v" :look="look" :variant="v">{{ label(v) }}</Button>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <Button v-for="s in BUTTON_SIZES" :key="s" :size="s">Size {{ s }}</Button>
    </div>
  </div>
</template>
