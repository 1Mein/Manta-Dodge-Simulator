<template>
  <div
    v-if="isLifted"
    class="absolute left-1/2 bottom-20 -translate-x-1/2 transition-[bottom] duration-100"
    :style="{ bottom: liftHeight + 'px' }"
  >
    <div class="size-16 rounded-full border-2 border-violet-400/60 bg-violet-500/20 shadow-[0_0_20px_#8b5cf6] animate-pulse" />
  </div>
  <div
    v-if="showImpact"
    class="absolute left-1/2 bottom-16 -translate-x-1/2 size-20 rounded-full bg-violet-600/50 animate-impact-flash shadow-[0_0_30px_#7c3aed]"
  />
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  spell: Object,
  gameTime: Number,
  showImpact: Boolean,
})

const isLifted = computed(() => {
  const s = props.spell
  return props.gameTime >= s.castPointMs && props.gameTime < s.impactTimeMs
})

const liftHeight = computed(() => {
  const s = props.spell
  const progress = (props.gameTime - s.castPointMs) / (s.impactTimeMs - s.castPointMs)
  return 80 + progress * 60
})
</script>
