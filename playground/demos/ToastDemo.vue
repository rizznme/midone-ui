<script setup lang="ts">
import Toaster from "../../registry/vue/Toaster.vue";
import { toaster } from "../../registry/vue/toaster";
import Button from "../../registry/vue/Button.vue";
import { PHOTO } from "../components";
const notify = () => toaster.create({ title: "Saved", description: "Your store is updated.", type: "success" });
const message = () => toaster.create({ title: "Rina Putri", description: "Can we move the tasting to Friday?", meta: { image: PHOTO }, action: { label: "Reply", onClick: () => {} } });
</script>
<template>
  <div><Button @click="notify">Notify</Button><Button look="outline" variant="ghost" @click="message">Message</Button><Toaster /></div>
</template>
