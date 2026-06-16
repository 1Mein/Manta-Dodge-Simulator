import { Entity } from './Entity.js'

const CDN_HEROES = 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes'

/**
 * Вражеский герой — кастует способности на игрока.
 */
export class Enemy extends Entity {
  constructor(spellDef) {
    super(`enemy-${spellDef.id}`, spellDef.heroName)
    this.heroSlug = spellDef.heroSlug
    this.spellDef = spellDef
    this.position = { x: 50, y: 25 }
    this.isCasting = false
    this.castStartTime = null
  }

  get iconUrl() {
    return `${CDN_HEROES}/${this.heroSlug}.png`
  }

  startCast(gameTime) {
    this.isCasting = true
    this.castStartTime = gameTime
  }

  stopCast() {
    this.isCasting = false
    this.castStartTime = null
  }

  getCastProgress(gameTime, spell) {
    if (!this.isCasting || this.castStartTime === null) return 0
    const elapsed = gameTime - this.castStartTime
    return Math.min(1, elapsed / spell.totalDurationMs)
  }

  reset() {
    super.reset()
    this.isCasting = false
    this.castStartTime = null
  }
}
