<template>
  <div
    v-if="showImpact"
    class="absolute left-1/2 bottom-16 -translate-x-1/2 size-20 animate-hex-burst"
  >
    <div class="absolute inset-0 rotate-0 bg-green-500/60 [clip-path:polygon(50%_0%,100%_25%,100%_75%,50%_100%,0%_75%,0%_25%)]" />
    <div class="absolute inset-2 rotate-45 bg-lime-400/80 shadow-[0_0_25px_#84cc16] [clip-path:polygon(50%_0%,100%_25%,100%_75%,50%_100%,0%_75%,0%_25%)]" />
  </div>
</template>

<script setup>
defineProps({
  showImpact: Boolean,
})
</script>
