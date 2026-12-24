<script lang="ts">
  import Calendar from "../../registry/svelte/Calendar.svelte";
  import { CALENDAR_EVENTS, CALENDAR_TODAY } from "../components";
</script>

<Calendar label="Events" events={CALENDAR_EVENTS} today={CALENDAR_TODAY} />
