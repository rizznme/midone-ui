<script setup lang="ts">
import * as zag from "@zag-js/avatar";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, useId } from "vue";
import { cn } from "./cn";

// @midone-classes avatar (written by npm run sync from spec/avatar.js: change them there)
const classes = {
  root: "relative flex shrink-0 items-center justify-center overflow-hidden bg-foreground/5",
  size: {
    sm: "size-9 rounded-lg text-xs",
    md: "size-14 rounded-xl text-sm",
    lg: "size-20 rounded-2xl text-lg",
  },
  bordered: "border-3 border-transparent ring-1 ring-foreground/20",
  image: "absolute inset-0 size-full object-cover",
  fallback: "font-medium",
} as const;
// @end

const props = withDefaults(defineProps<{ src?: string; alt?: string; fallback: string; size?: keyof typeof classes.size; bordered?: boolean; class?: string }>(), { alt: "", size: "md", bordered: true });
const id = useId()!;
const service = useMachine(zag.machine, { id });
const api = computed(() => zag.connect(service, normalizeProps));
</script>

<!-- <Avatar :src="user.photo" :alt="user.name" fallback="RP" /> -->
<template>
  <div v-bind="api.getRootProps()" data-midone="avatar" :class="cn(classes.root, classes.size[props.size], props.bordered && classes.bordered, props.class)">
    <img v-if="src" v-bind="api.getImageProps()" :src="src" :alt="alt" :class="classes.image" />
    <span v-bind="api.getFallbackProps()" :class="classes.fallback">{{ fallback }}</span>
  </div>
</template>
