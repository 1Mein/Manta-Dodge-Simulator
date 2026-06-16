<template>
  <div class="pointer-events-none absolute inset-0 z-20 overflow-hidden">
    <!-- Cast point windup -->
    <div
      v-if="isCasting && gameTime < spell.castPointMs"
      class="absolute left-1/2 top-6 -translate-x-1/2 size-24 rounded-full border-2 border-dota-gold/60 animate-pulse"
      :style="{ opacity: castWindupOpacity }"
    />

    <!-- Spell-specific effects -->
    <component
      :is="effectComponent"
      v-if="isCasting && spell"
      :spell="spell"
      :game-time="gameTime"
      :cast-progress="castProgress"
      :show-impact="showImpact"
      :dodged="dodged"
    />
  </div>
</template>

<script setup>
import { computed, defineAsyncComponent } from 'vue'
import { SpellType } from '../entities/Spell.js'

const props = defineProps({
  spell: Object,
  gameTime: Number,
  castProgress: Number,
  isCasting: Boolean,
  showImpact: Boolean,
  dodged: Boolean,
})

const castWindupOpacity = computed(() => {
  if (!props.spell) return 0
  return Math.min(1, props.gameTime / props.spell.castPointMs) * 0.6
})

const effectMap = {
  'lina-lsa': defineAsyncComponent(() => import('./effects/FireColumnEffect.vue')),
  'sven-hammer': defineAsyncComponent(() => import('./effects/LightningProjectileEffect.vue')),
  'vs-missile': defineAsyncComponent(() => import('./effects/MagicMissileEffect.vue')),
  'axe-call': defineAsyncComponent(() => import('./effects/TauntWaveEffect.vue')),
  'lion-impale': defineAsyncComponent(() => import('./effects/EarthSpikeEffect.vue')),
  'shadow-shaman-hex': defineAsyncComponent(() => import('./effects/HexBurstEffect.vue')),
  'invoker-emp': defineAsyncComponent(() => import('./effects/EmpPulseEffect.vue')),
  'elder-titan-split': defineAsyncComponent(() => import('./effects/EarthCrackEffect.vue')),
  'puck-rift': defineAsyncComponent(() => import('./effects/ArcaneBurstEffect.vue')),
  'rubick-lift': defineAsyncComponent(() => import('./effects/TelekinesisEffect.vue')),
  'mk-boundless': defineAsyncComponent(() => import('./effects/BoundlessStrikeEffect.vue')),
}

const effectComponent = computed(() => {
  if (!props.spell) return null
  return effectMap[props.spell.id] ?? getDefaultEffect(props.spell.type)
})

function getDefaultEffect(type) {
  if (type === SpellType.PROJECTILE) return effectMap['vs-missile']
  if (type === SpellType.DELAYED_AOE) return effectMap['lina-lsa']
  return effectMap['axe-call']
}
</script>
