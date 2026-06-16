<template>
  <div
    v-if="showDelayIndicator"
    class="absolute left-1/2 bottom-16 -translate-x-1/2 size-16 rounded-full border-2 border-orange-500/50 animate-pulse"
  />
  <div
    v-if="showImpact"
    class="absolute left-1/2 bottom-16 -translate-x-1/2 w-8 h-28 origin-bottom animate-lsa-rise"
  >
    <div class="w-full h-full bg-gradient-to-t from-orange-600 via-yellow-400 to-transparent rounded-t-full shadow-[0_0_30px_#f97316]" />
    <div class="absolute inset-0 bg-gradient-to-t from-red-600/80 to-transparent rounded-t-full blur-sm" />
  </div>
  <div
    v-if="showImpact && !dodged"
    class="absolute left-1/2 bottom-16 -translate-x-1/2 size-20 rounded-full bg-orange-500/40 animate-impact-flash"
  />
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  spell: Object,
  gameTime: Number,
  showImpact: Boolean,
  dodged: Boolean,
})

const showDelayIndicator = computed(() => {
  const s = props.spell
  return props.gameTime >= s.castPointMs && props.gameTime < s.impactTimeMs
})
</script>
