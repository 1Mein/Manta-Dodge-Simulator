<template>
  <div
    v-if="showImpact"
    class="absolute left-1/2 bottom-16 -translate-x-1/2 size-24 rounded-full bg-purple-500/50 animate-impact-flash shadow-[0_0_35px_#a855f7]"
  />
  <div
    v-if="isCasting"
    class="absolute left-1/2 top-8 -translate-x-1/2 w-16 h-16 border-2 border-purple-400/50 rounded-full animate-ping"
  />
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  gameTime: Number,
  showImpact: Boolean,
})

const isCasting = computed(() => props.gameTime < 200)
</script>
