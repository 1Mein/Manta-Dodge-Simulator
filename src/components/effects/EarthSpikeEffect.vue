<template>
  <div
    v-if="showProjectile"
    class="absolute left-1/2 -translate-x-1/2 transition-[top] duration-[16ms] linear"
    :style="{ top: projectileTop + '%' }"
  >
    <div class="flex flex-col items-center gap-0">
      <div class="w-2 h-6 bg-gradient-to-b from-stone-400 to-amber-800 rounded-t-full shadow-[0_0_10px_#a8a29e]" />
      <div class="size-4 bg-amber-700 rotate-45 border border-amber-500" />
    </div>
  </div>
  <div
    v-if="showImpact"
    class="absolute left-1/2 bottom-14 -translate-x-1/2 flex gap-1"
  >
    <div v-for="i in 3" :key="i" class="w-2 h-12 bg-gradient-to-t from-stone-600 to-stone-300 rounded-t animate-lsa-rise" :style="{ animationDelay: i * 0.05 + 's' }" />
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  spell: Object,
  gameTime: Number,
  showImpact: Boolean,
})

const showProjectile = computed(() => props.gameTime > props.spell.castPointMs && props.gameTime < props.spell.impactTimeMs)

const projectileTop = computed(() => {
  const s = props.spell
  const progress = (props.gameTime - s.castPointMs) / (s.impactTimeMs - s.castPointMs)
  return 25 + Math.min(1, Math.max(0, progress)) * 45
})
</script>
