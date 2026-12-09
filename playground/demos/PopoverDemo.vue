<script setup lang="ts">
import Popover from "../../registry/vue/Popover.vue";
import Tooltip from "../../registry/vue/Tooltip.vue";
import Button from "../../registry/vue/Button.vue";
</script>
<template>
  <div class="flex gap-3">
    <div><Popover title="Share this store" description="Anyone with the link can see it.">
      <template #trigger="{ props }"><Button v-bind="props" look="outline" variant="ghost">Share</Button></template>
      <template #default="{ close }"><Button size="sm" @click="close">Copy link</Button></template>
    </Popover></div>
    <div><Tooltip content="Saves without closing"><template #trigger="{ props }"><Button v-bind="props">Save</Button></template></Tooltip></div>
  </div>
</template>
