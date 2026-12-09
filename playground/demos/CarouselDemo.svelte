<script lang="ts">
  import Carousel from "../../registry/svelte/Carousel.svelte";
  import { SLIDES, SLIDE_CLASS } from "../components";
</script>

<div class="flex flex-col gap-6 max-w-lg">
  <Carousel count={SLIDES.length} loop>{#snippet slide(index)}<div class={SLIDE_CLASS}>{SLIDES[index]}</div>{/snippet}</Carousel>
  <Carousel count={SLIDES.length} slidesPerPage={2}>{#snippet slide(index)}<div class={SLIDE_CLASS}>{SLIDES[index]}</div>{/snippet}</Carousel>
</div>
