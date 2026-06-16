<template>
  <div
    v-if="showCharging"
    class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-full bg-gradient-to-b from-amber-700/0 via-amber-600/40 to-amber-700/0 origin-center"
    :style="{ transform: `translate(-50%,-50%) scaleY(${chargeProgress})` }"
  />
  <div
    v-if="showImpact"
    class="absolute left-1/2 bottom-12 -translate-x-1/2 w-40 h-3 bg-gradient-to-r from-transparent via-amber-500 to-transparent animate-impact-flash shadow-[0_0_30px_#f59e0b]"
  />
  <div
    v-if="showImpact"
    class="absolute left-1/2 bottom-10 -translate-x-1/2 flex justify-center gap-3"
  >
    <div v-for="i in 5" :key="i" class="w-1 h-6 bg-amber-600/80 rounded-t animate-lsa-rise" :style="{ animationDelay: i * 0.04 + 's', height: (12 + i * 4) + 'px' }" />
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  spell: Object,
  gameTime: Number,
  showImpact: Boolean,
})

const showCharging = computed(() => props.gameTime >= props.spell.castPointMs && props.gameTime < props.spell.impactTimeMs)

const chargeProgress = computed(() => {
  const s = props.spell
  return (props.gameTime - s.castPointMs) / (s.impactTimeMs - s.castPointMs)
})
</script>
