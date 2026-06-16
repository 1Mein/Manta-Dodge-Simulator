<template>
  <div class="mx-auto flex min-h-screen max-w-[1100px] flex-col p-6">
    <header class="mb-6 text-center">
      <h1 class="font-cinzel text-3xl tracking-widest text-dota-gold drop-shadow-[0_0_20px_rgba(201,162,39,0.3)]">
        Manta Dodge
      </h1>
      <p class="mt-1 text-sm text-dota-dim">Dota 2 Simulator — тренировка тайминга Mirror Image</p>
      <div class="mt-3 flex flex-wrap justify-center gap-6 text-sm text-dota-dim">
        <span>Успех: <strong class="text-dota-gold">{{ snapshot.stats.success }}/{{ snapshot.stats.total }}</strong></span>
        <span>Идеально: <strong class="text-dota-gold">{{ snapshot.stats.perfect }}</strong></span>
        <span>Серия: <strong class="text-dota-gold">{{ snapshot.stats.streak }}</strong></span>
        <span>Рекорд: <strong class="text-dota-gold">{{ snapshot.stats.bestStreak }}</strong></span>
      </div>
    </header>

    <main class="grid flex-1 grid-cols-1 gap-5 md:grid-cols-[280px_1fr]">
      <SpellSelector
        :selected-id="selectedSpellId"
        @select="onSelectSpell"
      />

      <section class="flex flex-col gap-4">
        <GameArena
          :hero="snapshot.hero"
          :enemy="snapshot.enemy"
          :spell="snapshot.spell"
          :game-time="snapshot.gameTime"
          :cast-progress="snapshot.castProgress"
          :is-waiting="snapshot.state === 'countdown'"
          :is-casting="snapshot.state === 'casting'"
          :result="snapshot.result"
        />

        <TimingBar
          v-if="snapshot.spell && showTimingBar"
          :spell="snapshot.spell"
          :game-time="snapshot.gameTime"
          :manta-press-time="snapshot.mantaPressTime"
          :is-casting="snapshot.state === 'casting'"
          :show-dodge-window="snapshot.state === 'resolved'"
        />

        <div v-if="snapshot.spell" class="flex gap-4 rounded-lg border border-dota-border bg-dota-panel p-4">
          <img :src="snapshot.spell.iconUrl" :alt="snapshot.spell.name" class="size-14 shrink-0 rounded-md border border-dota-border" />
          <div>
            <h3 class="text-base font-semibold">
              {{ snapshot.spell.name }}
              <span class="font-normal text-dota-dim">— {{ snapshot.spell.heroName }}</span>
            </h3>
            <p class="text-sm text-dota-dim">{{ snapshot.spell.description }}</p>
            <p class="mt-1.5 text-xs text-dota-mana">
              Impact: <strong class="text-dota-text">{{ snapshot.spell.impactTimeMs }}ms</strong>
              · Manta invuln: <strong class="text-dota-text">100ms</strong>
              · {{ snapshot.spell.disjointable ? 'Disjointable' : 'Точный тайминг' }}
            </p>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-3">
          <button
            class="flex min-w-[200px] flex-1 items-center justify-center gap-2 rounded-md border border-[#9b7ec7] bg-gradient-to-br from-[#5a3d8a] to-[#7b5ea7] px-5 py-2.5 text-base font-semibold text-white transition-all duration-150 enabled:hover:shadow-[0_0_16px_rgba(123,94,167,0.5)] disabled:cursor-not-allowed disabled:opacity-40"
            :disabled="!canManta"
            @click="onManta"
          >
            <img :src="mantaIcon" alt="Manta" class="size-7 rounded" />
            Manta Style
            <kbd class="ml-1 rounded bg-black/30 px-1.5 py-0.5 text-xs">Space</kbd>
          </button>

          <button
            class="rounded-md border border-dota-gold bg-gradient-to-br from-[#8a7020] to-dota-gold px-5 py-2.5 text-base font-semibold text-dota-bg transition-all duration-150 enabled:hover:shadow-[0_0_16px_rgba(201,162,39,0.4)] disabled:cursor-not-allowed disabled:opacity-40"
            :disabled="snapshot.state === 'casting' || snapshot.state === 'countdown'"
            @click="onStart"
          >
            {{ snapshot.state === 'resolved' ? 'Ещё раз' : 'Начать' }}
          </button>

          <label class="ml-auto flex cursor-pointer items-center gap-1.5 text-sm text-dota-dim">
            <input type="checkbox" v-model="soundEnabled" class="accent-dota-gold" />
            Звук
          </label>

          <label class="flex cursor-pointer items-center gap-1.5 text-sm text-dota-dim">
            <input type="checkbox" v-model="showTimingBar" class="accent-dota-gold" />
            Тайм-бар
          </label>
        </div>


        <ResultsPanel
          v-if="snapshot.state === 'resolved'"
          :result="snapshot.result"
          :timing-offset-ms="snapshot.timingOffsetMs"
          :spell="snapshot.spell"
        />
      </section>
    </main>

    <footer class="mt-8 text-center text-[0.7rem] text-dota-dim/70">
      Тайминги: Liquipedia 7.41d. Иконки: Steam CDN. Звуки: Dota 2 Wiki.
    </footer>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { GameEngine, GameState, DodgeResult } from './game/GameEngine.js'
import { MantaItem } from './entities/Hero.js'
import { soundManager } from './game/SoundManager.js'
import SpellSelector from './components/SpellSelector.vue'
import GameArena from './components/GameArena.vue'
import TimingBar from './components/TimingBar.vue'
import ResultsPanel from './components/ResultsPanel.vue'

const engine = new GameEngine()
const snapshot = ref(engine.getSnapshot())
const selectedSpellId = ref('lina-lsa')
const showTimingBar = ref(true)
const soundEnabled = ref(true)

const mantaIcon = new MantaItem().iconUrl

engine.selectSpell(selectedSpellId.value)

const canManta = computed(() =>
  snapshot.value.state === GameState.CASTING && !snapshot.value.manta.isOnCooldown
)

watch(soundEnabled, (v) => soundManager.setEnabled(v))

let lastTime = 0
let rafId = null

function tick(now) {
  if (!lastTime) lastTime = now
  const delta = now - lastTime
  lastTime = now
  engine.update(delta)
  rafId = requestAnimationFrame(tick)
}

function onSelectSpell(id) {
  selectedSpellId.value = id
  engine.selectSpell(id)
  snapshot.value = engine.getSnapshot()
  soundManager.setCurrentSpell(id)
  soundManager.playUi('select')
}

function onStart() {
  soundManager.resetRound()
  engine.startRound()
  snapshot.value = engine.getSnapshot()
}

function onManta() {
  const activated = engine.activateManta()
  if (activated) soundManager.playManta()
  snapshot.value = engine.getSnapshot()
}

function onKeydown(e) {
  if (e.code === 'Space') {
    e.preventDefault()
    onManta()
  }
  if (e.code === 'Enter' && snapshot.value.state !== GameState.CASTING) {
    onStart()
  }
}

function onResolved(data) {
  const { result } = data
  if ([DodgeResult.PERFECT, DodgeResult.SUCCESS].includes(result)) {
    soundManager.playUi(result === DodgeResult.PERFECT ? 'dodgePerfect' : 'dodgeSuccess')
  }
}

const unsubscribers = []

function bindEngineSounds() {
  unsubscribers.push(
    engine.on('tick', () => {
      const snap = engine.getSnapshot()
      if (snap.state === GameState.CASTING && snap.spell) {
        soundManager.tickSpellSounds(snap.spell.id, snap.gameTime, snap.spell)
      }
      snapshot.value = snap
    }),
    engine.on('castStart', (data) => {
      // При cast point 0 звук играет только на impact
      if (data.spell?.castPointMs === 0) return
      soundManager.playSpellCast(data.spell?.id)
    }),
    engine.on('projectileLaunch', (data) => soundManager.playSpellProjectile(data.spell?.id)),
    engine.on('impact', (data) => soundManager.playSpellImpact(data.spell?.id)),
    engine.on('resolved', (data) => {
      snapshot.value = engine.getSnapshot()
      onResolved(data)
    }),
  )
}

onMounted(() => {
  soundManager.setCurrentSpell(selectedSpellId.value)
  bindEngineSounds()
  rafId = requestAnimationFrame(tick)
  window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  unsubscribers.forEach((unsub) => unsub())
  unsubscribers.length = 0
  if (rafId) cancelAnimationFrame(rafId)
  window.removeEventListener('keydown', onKeydown)
})
</script>
