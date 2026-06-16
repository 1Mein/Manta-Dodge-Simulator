<template>
  <div class="relative min-h-[320px] overflow-hidden rounded-lg border border-dota-border bg-gradient-to-b from-[#0d1520] via-[#141c28] to-[#0a1018]">
    <div class="relative flex h-[320px] flex-col items-center justify-between p-6">
      <!-- Background grid -->
      <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(74,158,255,0.05)_0%,transparent_60%),repeating-linear-gradient(90deg,transparent,transparent_49px,rgba(42,58,79,0.3)_49px,rgba(42,58,79,0.3)_50px)]" />

      <!-- Enemy -->
      <div
        class="relative z-10 flex flex-col items-center gap-1.5 transition-all duration-200"
        :class="{ 'animate-enemy-cast': enemy?.isCasting, 'animate-pulse': isWaiting }"
      >
        <img
          v-if="enemy"
          :src="enemy.iconUrl"
          :alt="enemy.name"
          class="size-[72px] rounded-lg border-2 object-cover shadow-[0_0_12px_rgba(196,64,64,0.3)]"
          :class="isWaiting ? 'border-dota-gold/60' : 'border-dota-danger'"
          @error="onImgError"
        />
        <div v-if="spell && isWaiting" class="flex flex-col items-center gap-1">
          <img :src="spell.iconUrl" :alt="spell.name" class="size-9 rounded border border-dota-gold/40 opacity-50" />
          <span class="text-[0.65rem] text-dota-gold/80">готовится...</span>
        </div>
        <div v-if="spell && enemy?.isCasting" class="flex flex-col items-center gap-1">
          <img :src="spell.iconUrl" :alt="spell.name" class="size-9 rounded border border-dota-gold shadow-[0_0_8px_rgba(201,162,39,0.4)]" />
          <div class="h-1 w-16 overflow-hidden rounded-full bg-dota-bg">
            <div class="h-full bg-dota-gold transition-[width] duration-75" :style="{ width: castProgress * 100 + '%' }" />
          </div>
        </div>
        <span class="text-xs font-semibold text-dota-dim">{{ enemy?.name }}</span>
      </div>

      <!-- Lane -->
      <div class="absolute inset-y-0 left-1/2 w-1 -translate-x-1/2 bg-gradient-to-b from-transparent via-dota-gold/20 to-transparent" />

      <!-- Spell effects -->
      <SpellEffects
        :spell="spell"
        :game-time="gameTime"
        :cast-progress="castProgress"
        :is-casting="isCasting"
        :show-impact="showImpact"
        :dodged="dodged"
      />

      <!-- Hero -->
      <div class="relative z-10 flex flex-col items-center gap-1.5">
        <template v-if="hero?.hasIllusions">
          <img :src="hero.iconUrl" alt="" class="absolute -left-10 top-2 size-14 rounded-md border border-dota-mana/50 opacity-60 animate-manta-split" />
          <img :src="hero.iconUrl" alt="" class="absolute -right-10 top-2 size-14 rounded-md border border-dota-mana/50 opacity-60 animate-manta-split" />
        </template>
        <img
          :src="hero?.iconUrl"
          :alt="hero?.name"
          class="size-[72px] rounded-lg border-2 border-dota-mana object-cover shadow-[0_0_12px_rgba(74,158,255,0.3)] transition-all duration-150"
          :class="{
            'animate-manta-blink border-dota-manta opacity-30 shadow-[0_0_20px_#7b5ea7]': hero?.isInvulnerable,
            'animate-hero-shake border-dota-danger grayscale-[50%] brightness-75': hero?.isStunned,
            'animate-manta-split': hero?.hasIllusions && !hero?.isInvulnerable,
          }"
          @error="onImgError"
        />
        <span class="text-xs font-semibold text-dota-dim">{{ hero?.name }}</span>
      </div>
    </div>

    <!-- Ожидание случайного каста (2–5 с), без таймера -->
    <div
      v-if="isWaiting"
      class="absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 bg-dota-bg/60"
    >
      <p class="font-cinzel text-2xl tracking-wide text-dota-gold">Готовься</p>
      <div class="flex gap-1.5">
        <span
          v-for="i in 3"
          :key="i"
          class="size-2 rounded-full bg-dota-gold/70 animate-bounce"
          :style="{ animationDelay: (i - 1) * 0.2 + 's' }"
        />
      </div>
      <p class="text-xs text-dota-dim">Каст в случайный момент</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { DodgeResult } from '../game/GameEngine.js'
import SpellEffects from './SpellEffects.vue'

const props = defineProps({
  hero: Object,
  enemy: Object,
  spell: Object,
  gameTime: Number,
  castProgress: Number,
  isWaiting: Boolean,
  isCasting: Boolean,
  result: String,
})

const showImpact = computed(() => {
  if (!props.spell || !props.isCasting) return false
  return props.gameTime >= props.spell.impactTimeMs
})

const dodged = computed(() => {
  if (!props.result) return false
  return [DodgeResult.PERFECT, DodgeResult.SUCCESS, DodgeResult.EARLY].includes(props.result)
})

function onImgError(e) {
  e.target.style.display = 'none'
}
</script>
