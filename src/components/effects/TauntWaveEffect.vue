<template>
  <div
    v-if="showImpact"
    class="absolute left-1/2 bottom-16 -translate-x-1/2 size-32 rounded-full border-4 border-red-500/70 animate-call-wave shadow-[0_0_30px_#ef4444]"
  />
  <div
    v-if="isCasting && gameTime < spell.impactTimeMs"
    class="absolute left-1/2 top-6 -translate-x-1/2 text-4xl animate-bounce"
  >
    😤
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  spell: Object,
  gameTime: Number,
  showImpact: Boolean,
})

const isCasting = computed(() => props.gameTime >= 0)
</script>
