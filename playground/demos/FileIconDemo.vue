<script setup lang="ts">
import FileIcon from "../../registry/vue/FileIcon.vue";
import { FILES, PHOTO } from "../components";
</script>
<template>
  <div class="flex flex-col gap-6">
    <div class="flex flex-wrap items-end gap-5">
      <FileIcon v-for="f in FILES" :key="f" :name="f" />
      <FileIcon :src="PHOTO" name="avatar.svg" />
      <FileIcon folder />
    </div>
    <div class="flex items-end gap-5">
      <FileIcon name="a.pdf" size="sm" />
      <FileIcon name="a.pdf" />
      <FileIcon name="a.pdf" size="lg" />
      <FileIcon folder size="lg" />
    </div>
  </div>
</template>
