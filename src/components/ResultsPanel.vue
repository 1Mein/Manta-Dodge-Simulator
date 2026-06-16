<template>
  <div
    class="animate-fade-in rounded-lg border p-5 text-center"
    :class="isSuccess
      ? 'border-dota-success bg-dota-success/10'
      : 'border-dota-danger bg-dota-danger/10'"
  >
    <div class="mb-2 text-4xl">{{ resultIcon }}</div>
    <h3
      class="mb-1.5 font-cinzel text-xl"
      :class="isSuccess ? (result === 'perfect' ? 'text-dota-gold' : 'text-dota-success') : 'text-dota-danger'"
    >
      {{ resultTitle }}
    </h3>
    <p class="text-sm text-dota-dim">{{ resultDesc }}</p>
    <p v-if="timingOffsetMs !== null" class="mt-3 text-sm text-dota-mana">
      Смещение:
      <strong class="text-dota-text">{{ timingOffsetMs > 0 ? '+' : '' }}{{ Math.round(timingOffsetMs) }}ms</strong>
      от оптимального момента
    </p>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { DodgeResult } from '../game/GameEngine.js'

const props = defineProps({
  result: String,
  timingOffsetMs: Number,
  spell: Object,
})

const resultMeta = {
  [DodgeResult.PERFECT]: { icon: '⚡', title: 'Идеально!', desc: 'Manta в точный момент impact. Как у pro.' },
  [DodgeResult.SUCCESS]: { icon: '✓', title: 'Успех!', desc: 'Ты уклонился от способности.' },
  [DodgeResult.EARLY]: { icon: '↑', title: 'Рано', desc: 'Manta слишком рано — неуязвимость закончилась до impact.' },
  [DodgeResult.LATE]: { icon: '↓', title: 'Поздно', desc: 'Снаряд уже попал или impact прошёл.' },
  [DodgeResult.MISSED]: { icon: '✗', title: 'Промах', desc: 'Manta не совпал с окном impact.' },
  [DodgeResult.NO_MANTA]: { icon: '!', title: 'Не нажал Manta', desc: 'Нажми Пробел или кнопку Manta Style в момент impact.' },
}

const resultIcon = computed(() => resultMeta[props.result]?.icon ?? '?')
const resultTitle = computed(() => resultMeta[props.result]?.title ?? props.result)
const resultDesc = computed(() => resultMeta[props.result]?.desc ?? '')

const isSuccess = computed(() =>
  [DodgeResult.PERFECT, DodgeResult.SUCCESS].includes(props.result)
)
</script>
