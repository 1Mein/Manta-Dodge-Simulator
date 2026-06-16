<template>
  <div v-if="spell" class="rounded-lg border border-dota-border bg-dota-card p-4 px-5">
    <div class="mb-2 flex justify-between text-xs text-dota-dim">
      <span>0ms</span>
      <span class="font-semibold text-dota-danger">Impact {{ spell.impactTimeMs }}ms</span>
      <span>{{ spell.totalDurationMs }}ms</span>
    </div>

    <div class="relative h-8 overflow-hidden rounded border border-dota-border bg-[#0d1219]">
      <div
        v-for="phase in spell.getPhases()"
        :key="phase.name"
        class="absolute top-0 h-full opacity-70"
        :style="phaseStyle(phase)"
        :title="phase.name"
      />

      <div
        v-if="showDodgeWindow"
        class="pointer-events-none absolute top-0 h-full border-x-2 border-dota-success bg-dota-success/25"
        :style="dodgeWindowStyle"
      />

      <div
        v-if="mantaPressTime !== null"
        class="absolute top-0.5 z-20 h-[calc(100%-4px)] w-1 -translate-x-1/2 rounded-sm bg-dota-manta shadow-[0_0_8px_#7b5ea7] after:absolute after:left-0 after:h-full after:max-w-20 after:w-[1000%] after:rounded-sm after:bg-dota-manta/40"
        :style="{ left: percent(mantaPressTime) + '%' }"
        title="Manta activation"
      />

      <div
        class="absolute top-0 z-30 h-full w-0.5 -translate-x-1/2 bg-dota-gold shadow-[0_0_6px_#c9a227] transition-[left] duration-[16ms] linear"
        :class="{ 'animate-pulse-gold': isCasting }"
        :style="{ left: percent(gameTime) + '%' }"
      />
    </div>

    <div class="mt-3 flex flex-wrap gap-4 text-[0.7rem] text-dota-dim">
      <span><i class="mr-1 inline-block size-2 rounded-sm bg-orange-500 align-middle" /> Cast Point</span>
      <span><i class="mr-1 inline-block size-2 rounded-sm bg-blue-500 align-middle" /> Delay / Projectile</span>
      <span><i class="mr-1 inline-block size-2 rounded-sm bg-dota-success align-middle" /> Dodge Window</span>
      <span><i class="mr-1 inline-block size-2 rounded-sm bg-dota-manta align-middle" /> Manta (100ms)</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  spell: Object,
  gameTime: { type: Number, default: 0 },
  mantaPressTime: { type: Number, default: null },
  isCasting: Boolean,
  showDodgeWindow: { type: Boolean, default: true },
})

const totalMs = computed(() => props.spell?.totalDurationMs ?? 1000)

function percent(ms) {
  return Math.min(100, (ms / totalMs.value) * 100)
}

function phaseStyle(phase) {
  const left = percent(phase.startMs)
  const width = percent(phase.endMs) - left
  return {
    left: left + '%',
    width: Math.max(width, 0.5) + '%',
    background: phase.color,
  }
}

const dodgeWindowStyle = computed(() => {
  if (!props.spell) return {}
  const w = props.spell.getDodgeWindow()
  return {
    left: percent(w.startMs) + '%',
    width: percent(w.endMs) - percent(w.startMs) + '%',
  }
})
</script>
