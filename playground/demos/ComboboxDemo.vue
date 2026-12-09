<script setup lang="ts">
import Combobox from "../../registry/vue/Combobox.vue";
import { CITIES } from "../components";
</script>
<template>
  <div class="flex flex-col gap-4 max-w-md">
    <Combobox label="City" placeholder="Search a city" :items="CITIES" name="city" />
    <Combobox label="Warehouse" :items="CITIES" default-value="bandung" size="lg" />
  </div>
</template>
