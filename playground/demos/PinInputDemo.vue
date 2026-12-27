<script setup lang="ts">
import PinInput from "../../registry/vue/PinInput.vue";
</script>
<template>
  <div class="flex flex-col gap-5">
    <PinInput label="Sign-in code" name="code" />
    <PinInput label="PIN" :length="4" size="sm" mask default-value="12" name="pin" />
  </div>
</template>
