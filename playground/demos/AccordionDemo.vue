<script setup lang="ts">
import Accordion from "../../registry/vue/Accordion.vue";
import { FAQ } from "../components";
</script>
<template>
  <div class="flex flex-col gap-6 max-w-lg">
    <Accordion :items="FAQ" :default-value="['shipping']"><template v-for="f in FAQ" :key="f.value" #[f.value]>{{ f.text }}</template></Accordion>
    <Accordion :items="FAQ" variant="boxed" multiple><template v-for="f in FAQ" :key="f.value" #[f.value]>{{ f.text }}</template></Accordion>
  </div>
</template>
