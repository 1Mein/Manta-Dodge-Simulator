import { Entity } from './Entity.js'

const CDN_ABILITIES = 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities'

/**
 * Типы способностей для расчёта тайминга manta dodge.
 *
 * - projectile: снаряд (можно disjoint при активации manta до попадания)
 * - delayed_aoe: задержка после cast point (LSA, Earth Splitter)
 * - instant: эффект в конце cast point (Berserker's Call)
 */
export const SpellType = {
  PROJECTILE: 'projectile',
  DELAYED_AOE: 'delayed_aoe',
  INSTANT: 'instant',
}

export const Difficulty = {
  EASY: 'easy',
  MEDIUM: 'medium',
  HARD: 'hard',
}

/**
 * Способность — содержит тайминги из Liquipedia (patch 7.41d).
 */
export class Spell extends Entity {
  constructor(def) {
    super(def.id, def.name)
    this.heroName = def.heroName
    this.heroSlug = def.heroSlug
    this.abilitySlug = def.abilitySlug
    this.type = def.type
    this.difficulty = def.difficulty
    this.disjointable = def.disjointable
    this.castPointMs = def.castPointMs
    this.effectDelayMs = def.effectDelayMs ?? 0
    this.projectileSpeed = def.projectileSpeed ?? 0
    this.castRange = def.castRange ?? 600
    this.description = def.description
    this.stunDuration = def.stunDuration ?? 0

    this.impactTimeMs = this.calculateImpactTime()
    this.totalDurationMs = this.impactTimeMs + 300
  }

  get iconUrl() {
    return `${CDN_ABILITIES}/${this.abilitySlug}.png`
  }

  calculateImpactTime() {
    switch (this.type) {
      case SpellType.PROJECTILE: {
        const flightMs = (this.castRange / this.projectileSpeed) * 1000
        return this.castPointMs + flightMs
      }
      case SpellType.DELAYED_AOE:
        return this.castPointMs + this.effectDelayMs
      case SpellType.INSTANT:
        return this.castPointMs
      default:
        return this.castPointMs
    }
  }

  /**
   * Фазы каста для визуализации на тайм-баре.
   */
  getPhases() {
    const phases = [
      { name: 'Cast Point', startMs: 0, endMs: this.castPointMs, color: '#e67e22' },
    ]

    if (this.type === SpellType.PROJECTILE) {
      phases.push({
        name: 'Projectile',
        startMs: this.castPointMs,
        endMs: this.impactTimeMs,
        color: '#3498db',
      })
    } else if (this.type === SpellType.DELAYED_AOE) {
      phases.push({
        name: 'Effect Delay',
        startMs: this.castPointMs,
        endMs: this.impactTimeMs,
        color: '#e74c3c',
      })
    }

    phases.push({
      name: 'Impact',
      startMs: this.impactTimeMs,
      endMs: this.impactTimeMs + 50,
      color: '#c0392b',
    })

    return phases
  }

  /**
   * Окно для успешного manta dodge (в мс от начала каста).
   * Manta invuln = 100ms. Для undisjointable — нужно попасть в impact.
   * Для disjointable — можно активировать до impact, пока снаряд в полёте.
   */
  getDodgeWindow() {
    if (this.disjointable) {
      return {
        startMs: 0,
        endMs: this.impactTimeMs,
        optimalMs: this.impactTimeMs - 50,
      }
    }
    return {
      startMs: this.impactTimeMs - 100,
      endMs: this.impactTimeMs,
      optimalMs: this.impactTimeMs - 50,
    }
  }
}
