<template>
  <div
    v-if="showProjectile"
    class="absolute left-1/2 -translate-x-1/2 transition-[top] duration-[16ms] linear"
    :style="{ top: projectileTop + '%' }"
  >
    <div class="relative">
      <div class="w-1 h-10 bg-gradient-to-b from-pink-300 to-pink-600 absolute left-1/2 -translate-x-1/2 -top-8 opacity-60 animate-projectile-trail text-pink-400" />
      <div class="size-7 rotate-45 bg-gradient-to-br from-pink-300 to-purple-600 shadow-[0_0_20px_#ec4899] animate-projectile-trail text-pink-500 border border-pink-200/50" />
    </div>
  </div>
  <div
    v-if="showImpact"
    class="absolute left-1/2 bottom-16 -translate-x-1/2 size-16 rounded-full bg-pink-500/50 animate-impact-flash shadow-[0_0_30px_#ec4899]"
  />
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
