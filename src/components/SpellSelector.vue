<template>
  <aside class="max-h-[calc(100vh-120px)] overflow-y-auto rounded-lg border border-dota-border bg-dota-panel p-4">
    <h2 class="mb-3 font-cinzel text-base tracking-wide text-dota-gold">Способности</h2>

    <div class="mb-3 flex flex-wrap gap-1.5">
      <button
        v-for="d in difficulties"
        :key="d.id"
        class="rounded border px-2.5 py-1 text-xs font-semibold transition-all duration-150"
        :class="activeDifficulty === d.id
          ? 'border-dota-gold-dim bg-dota-gold/15 text-dota-gold'
          : 'border-dota-border bg-dota-card text-dota-dim hover:border-dota-gold-dim hover:text-dota-text'"
        @click="activeDifficulty = d.id"
      >
        {{ d.label }}
      </button>
    </div>

    <ul class="flex flex-col gap-1.5">
      <li
        v-for="spell in filteredSpells"
        :key="spell.id"
        class="flex cursor-pointer items-center gap-2.5 rounded-md border p-2 transition-all duration-150"
        :class="selectedId === spell.id
          ? 'border-dota-gold-dim bg-dota-gold/10'
          : 'border-transparent hover:border-dota-border hover:bg-dota-card'"
        @click="$emit('select', spell.id)"
      >
        <img
          :src="spell.iconUrl"
          :alt="spell.name"
          class="size-10 shrink-0 rounded border border-dota-border"
          loading="lazy"
          @error="onImgError"
        />
        <div class="min-w-0 flex-1 flex-col">
          <span class="block truncate text-sm font-semibold">{{ spell.name }}</span>
          <span class="block text-[0.7rem] text-dota-dim">{{ spell.heroName }}</span>
          <span class="block text-[0.65rem] text-dota-mana">{{ spell.impactTimeMs }}ms impact</span>
        </div>
        <span
          class="shrink-0 text-[0.65rem]"
          :class="{
            'text-dota-success': spell.difficulty === 'easy',
            'text-dota-gold': spell.difficulty === 'medium',
            'text-dota-danger': spell.difficulty === 'hard',
          }"
        >
          {{ difficultyLabel(spell.difficulty) }}
        </span>
      </li>
    </ul>
  </aside>
</template>

<script setup>
import { ref, computed } from 'vue'
import { getAllSpells } from '../game/SpellDatabase.js'

defineProps({
  selectedId: String,
})

defineEmits(['select'])

const activeDifficulty = ref('all')
const allSpells = getAllSpells()

const difficulties = [
  { id: 'all', label: 'Все' },
  { id: 'easy', label: 'Легко' },
  { id: 'medium', label: 'Средне' },
  { id: 'hard', label: 'Сложно' },
]

const filteredSpells = computed(() => {
  if (activeDifficulty.value === 'all') return allSpells
  return allSpells.filter((s) => s.difficulty === activeDifficulty.value)
})

function difficultyLabel(d) {
  return { easy: '★', medium: '★★', hard: '★★★' }[d] ?? d
}

function onImgError(e) {
  e.target.src = 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect fill="#1a2433" width="64" height="64"/><text x="32" y="36" text-anchor="middle" fill="#8a9aaa" font-size="10">?</text></svg>'
  )
}
</script>
