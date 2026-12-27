<script setup lang="ts">
import TagsInput from "../../registry/vue/TagsInput.vue";
import { LABELS } from "../components";
</script>
<template>
  <TagsInput label="Labels" :default-value="LABELS" placeholder="Add a label" name="labels" class="max-w-sm" />
</template>
