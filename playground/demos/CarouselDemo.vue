<script setup lang="ts">
import Carousel from "../../registry/vue/Carousel.vue";
import { SLIDES, SLIDE_CLASS } from "../components";
</script>
<template>
  <div class="flex flex-col gap-6 max-w-lg">
    <Carousel :count="SLIDES.length" loop><template #slide="{ index }"><div :class="SLIDE_CLASS">{{ SLIDES[index] }}</div></template></Carousel>
    <Carousel :count="SLIDES.length" :slides-per-page="2"><template #slide="{ index }"><div :class="SLIDE_CLASS">{{ SLIDES[index] }}</div></template></Carousel>
  </div>
</template>
