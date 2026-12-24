<script setup lang="ts">
import Calendar from "../../registry/vue/Calendar.vue";
import { CALENDAR_EVENTS, CALENDAR_TODAY } from "../components";
</script>
<template>
  <Calendar label="Events" :events="CALENDAR_EVENTS" :today="CALENDAR_TODAY" />
</template>
