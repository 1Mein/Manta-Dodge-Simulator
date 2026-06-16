<template>
  <div
    v-if="showCharging"
    class="absolute left-1/2 bottom-16 -translate-x-1/2 size-20 rounded-full border-2 border-cyan-400/40 animate-pulse"
    :style="{ transform: `translate(-50%, 0) scale(${chargeScale})` }"
  />
  <div
    v-if="showImpact"
    class="absolute left-1/2 bottom-16 -translate-x-1/2 size-28 rounded-full border-4 border-cyan-300 animate-emp-expand shadow-[0_0_40px_#22d3ee,inset_0_0_20px_#22d3ee]"
  />
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  spell: Object,
  gameTime: Number,
  showImpact: Boolean,
})

const showCharging = computed(() => {
  return props.gameTime >= props.spell.castPointMs && props.gameTime < props.spell.impactTimeMs
})

const chargeScale = computed(() => {
  const s = props.spell
  const progress = (props.gameTime - s.castPointMs) / (s.impactTimeMs - s.castPointMs)
  return 0.5 + progress * 1.5
})
</script>
