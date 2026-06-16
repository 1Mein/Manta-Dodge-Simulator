import { Entity } from './Entity.js'

const CDN_HEROES = 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes'
const CDN_ITEMS = 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items'

/**
 * Герой игрока — цель для вражеских способностей.
 */
export class Hero extends Entity {
  constructor() {
    super('player', 'Anti-Mage')
    this.heroSlug = 'antimage'
    this.position = { x: 50, y: 70 }
    this.isInvulnerable = false
    this.isStunned = false
    this.hasIllusions = false
  }

  get iconUrl() {
    return `${CDN_HEROES}/${this.heroSlug}.png`
  }

  setInvulnerable(value) {
    this.isInvulnerable = value
  }

  setStunned(value) {
    this.isStunned = value
    if (value) this.hasIllusions = false
  }

  setIllusions(value) {
    this.hasIllusions = value
  }

  reset() {
    super.reset()
    this.isInvulnerable = false
    this.isStunned = false
    this.hasIllusions = false
  }
}

/**
 * Manta Style — предмет с окном неуязвимости 0.1с (100мс).
 * Источник: Liquipedia / Dota 2 Wiki, patch 7.41d
 */
export class MantaItem extends Entity {
  static SPLIT_TIME_MS = 100
  static COOLDOWN_MS = 34000

  constructor() {
    super('manta', 'Manta Style')
    this.cooldownRemaining = 0
    this.isActive = false
    this.activationTime = null
    this.invulnEndTime = null
  }

  get iconUrl() {
    return `${CDN_ITEMS}/manta.png`
  }

  get isOnCooldown() {
    return this.cooldownRemaining > 0
  }

  get isInvulnActive() {
    return this.isActive && this.invulnEndTime !== null
  }

  /**
   * Проверяет, активна ли неуязвимость в момент gameTime.
   */
  isInvulnerableAt(gameTime) {
    if (!this.isActive || this.activationTime === null) return false
    return gameTime >= this.activationTime && gameTime < this.invulnEndTime
  }

  activate(gameTime) {
    if (this.isOnCooldown || this.isActive) return false

    this.isActive = true
    this.activationTime = gameTime
    this.invulnEndTime = gameTime + MantaItem.SPLIT_TIME_MS
    this.cooldownRemaining = MantaItem.COOLDOWN_MS
    return true
  }

  update(deltaMs, gameTime) {
    if (this.cooldownRemaining > 0) {
      this.cooldownRemaining = Math.max(0, this.cooldownRemaining - deltaMs)
    }

    if (this.isActive && gameTime >= this.invulnEndTime) {
      this.isActive = false
      this.activationTime = null
      this.invulnEndTime = null
    }
  }

  reset() {
    super.reset()
    this.cooldownRemaining = 0
    this.isActive = false
    this.activationTime = null
    this.invulnEndTime = null
  }
}
