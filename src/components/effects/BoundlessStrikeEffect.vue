<template>
  <!-- Посох растёт во время cast point -->
  <div
    v-if="isWinding"
    class="absolute left-1/2 top-[28%] -translate-x-1/2 origin-top"
    :style="{ height: staffHeight + 'px', opacity: windOpacity }"
  >
    <div class="mx-auto h-full w-3 rounded-full bg-gradient-to-b from-amber-300 via-amber-600 to-amber-900 shadow-[0_0_16px_#f59e0b]" />
    <div class="absolute -bottom-1 left-1/2 size-4 -translate-x-1/2 rotate-45 bg-amber-500 shadow-[0_0_10px_#fbbf24]" />
  </div>

  <!-- Удар по линии -->
  <div
    v-if="showImpact"
    class="absolute left-1/2 top-[22%] bottom-[22%] w-4 -translate-x-1/2 animate-lsa-rise origin-bottom"
  >
    <div class="h-full w-full bg-gradient-to-b from-yellow-300 via-amber-500 to-orange-700 opacity-90 shadow-[0_0_30px_#f59e0b,inset_0_0_20px_#fde047]" />
  </div>

  <div
    v-if="showImpact"
    class="absolute left-1/2 bottom-[22%] -translate-x-1/2 size-24 rounded-full bg-amber-400/40 animate-impact-flash shadow-[0_0_35px_#f59e0b]"
  />
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  spell: Object,
  gameTime: Number,
  showImpact: Boolean,
})

const isWinding = computed(() => {
  return props.gameTime < props.spell.castPointMs
})

const windOpacity = computed(() => {
  return Math.min(1, props.gameTime / props.spell.castPointMs)
})

const staffHeight = computed(() => {
  const progress = Math.min(1, props.gameTime / props.spell.castPointMs)
  return 40 + progress * 120
})
</script>
