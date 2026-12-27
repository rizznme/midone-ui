<script setup lang="ts">
import NumberInput from "../../registry/vue/NumberInput.vue";
</script>
<template>
  <NumberInput label="Seats" :default-value="5" :min="1" :max="20" name="seats" class="max-w-40" />
</template>
