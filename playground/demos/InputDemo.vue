<script setup lang="ts">
import Input from "../../registry/vue/Input.vue";
import Textarea from "../../registry/vue/Textarea.vue";
import { INPUT_SIZES } from "../components";
</script>
<template>
  <div class="flex flex-col gap-3 max-w-md">
    <Input v-for="s in INPUT_SIZES" :key="s" :size="s" :placeholder="`Size ${s}`" />
    <Input placeholder="Invalid" aria-invalid="true" />
    <Input placeholder="Disabled" disabled />
    <Textarea size="sm" placeholder="Notes, small" />
    <Textarea placeholder="Notes" />
  </div>
</template>
