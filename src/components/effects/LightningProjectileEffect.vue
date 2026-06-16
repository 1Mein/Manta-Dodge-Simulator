<template>
  <div
    v-if="showProjectile"
    class="absolute left-1/2 -translate-x-1/2 transition-[top] duration-[16ms] linear"
    :style="{ top: projectileTop + '%' }"
  >
    <div class="relative">
      <div class="size-8 rounded-full bg-blue-400/30 animate-projectile-trail text-blue-400 blur-sm absolute inset-0" />
      <div class="size-8 rounded-full border-2 border-blue-300 shadow-[0_0_16px_#60a5fa] bg-blue-500/60 animate-spin-slow flex items-center justify-center">
        <div class="size-3 bg-white rounded-full shadow-[0_0_8px_#fff]" />
      </div>
    </div>
  </div>
  <div
    v-if="showImpact"
    class="absolute left-1/2 bottom-16 -translate-x-1/2 size-24 rounded-full border-4 border-blue-300/80 animate-impact-flash shadow-[0_0_40px_#60a5fa]"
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
