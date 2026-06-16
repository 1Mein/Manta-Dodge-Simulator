import { Hero, MantaItem } from '../entities/Hero.js'
import { Enemy } from '../entities/Enemy.js'
import { SpellType } from '../entities/Spell.js'
import { createSpell } from './SpellDatabase.js'

export const GameState = {
  IDLE: 'idle',
  COUNTDOWN: 'countdown',
  CASTING: 'casting',
  RESOLVED: 'resolved',
}

export const DodgeResult = {
  PERFECT: 'perfect',
  SUCCESS: 'success',
  LATE: 'late',
  EARLY: 'early',
  MISSED: 'missed',
  NO_MANTA: 'no_manta',
}

const WAIT_MIN_MS = 2000
const WAIT_MAX_MS = 5000

/**
 * Игровой движок — управляет сущностями и логикой manta dodge.
 */
export class GameEngine {
  constructor() {
    this.hero = new Hero()
    this.manta = new MantaItem()
    this.enemy = null
    this.spell = null
    this.state = GameState.IDLE
    this.gameTime = 0
    this.castStartTime = 0
    this.countdownMs = 0
    this.result = null
    this.mantaPressTime = null
    this.timingOffsetMs = null
    this.stats = { total: 0, success: 0, perfect: 0, streak: 0, bestStreak: 0 }
    this.showTimingBar = true
    this.practiceMode = 'single'
    this._listeners = []
    this._impactEmitted = false
    this._projectileSoundPlayed = false
    this._castStartPerf = null
    this._waitStartPerf = null
    this._waitDurationMs = 0
  }

  /** Актуальное время каста по высокоточным часам (не ждёт следующего кадра). */
  getCastElapsedMs(now = performance.now()) {
    if (this.state !== GameState.CASTING || this._castStartPerf === null) return this.gameTime
    return now - this._castStartPerf
  }

  on(event, callback) {
    const entry = { event, callback }
    this._listeners.push(entry)
    return () => {
      this._listeners = this._listeners.filter((l) => l !== entry)
    }
  }

  emit(event, data) {
    this._listeners.filter((l) => l.event === event).forEach((l) => l.callback(data))
  }

  selectSpell(spellId) {
    const def = createSpell(spellId)
    this.spell = def
    this.enemy = new Enemy(def)
  }

  startRound() {
    if (!this.spell) return

    this.resetRound()
    this.state = GameState.COUNTDOWN
    this._waitDurationMs = this._randomWaitMs()
    this._waitStartPerf = performance.now()
    this.countdownMs = this._waitDurationMs
    this.emit('stateChange', this.getSnapshot())
  }

  _randomWaitMs() {
    return WAIT_MIN_MS + Math.random() * (WAIT_MAX_MS - WAIT_MIN_MS)
  }

  resetRound() {
    this.hero.reset()
    this.manta.reset()
    if (this.enemy) this.enemy.reset()
    this.gameTime = 0
    this.castStartTime = 0
    this.result = null
    this.mantaPressTime = null
    this.timingOffsetMs = null
    this._impactEmitted = false
    this._projectileSoundPlayed = false
    this._castStartPerf = null
    this._waitStartPerf = null
    this._waitDurationMs = 0
  }

  activateManta(inputTime = performance.now()) {
    if (this.state !== GameState.CASTING) return false

    const pressTime = this.getCastElapsedMs(inputTime)
    const activated = this.manta.activate(pressTime)
    if (activated) {
      this.mantaPressTime = pressTime
      this.gameTime = pressTime
      this.hero.setInvulnerable(true)
      this.hero.setIllusions(true)
      this.emit('mantaActivated', { time: pressTime })
    }
    return activated
  }

  update(deltaMs) {
    if (this.state === GameState.COUNTDOWN) {
      const remaining = this._waitDurationMs - (performance.now() - this._waitStartPerf)
      this.countdownMs = Math.max(0, remaining)
      if (remaining <= 0) {
        this.beginCast()
      }
      this.emit('tick', this.getSnapshot())
      return
    }

    if (this.state !== GameState.CASTING) return

    this.gameTime = this.getCastElapsedMs()
    this.manta.update(deltaMs, this.gameTime)

    if (!this.manta.isInvulnerableAt(this.gameTime)) {
      this.hero.setInvulnerable(false)
    }

    if (
      !this._projectileSoundPlayed &&
      this.spell.type === SpellType.PROJECTILE &&
      this.gameTime >= this.spell.castPointMs
    ) {
      this._projectileSoundPlayed = true
      this.emit('projectileLaunch', this.getSnapshot())
    }

    const impactTime = this.spell.impactTimeMs
    if (!this._impactEmitted && this.gameTime >= impactTime) {
      this._impactEmitted = true
      this.emit('impact', this.getSnapshot())
    }

    if (this.gameTime >= impactTime + 150) {
      this.resolveRound()
    }

    this.emit('tick', this.getSnapshot())
  }

  beginCast() {
    this.state = GameState.CASTING
    this._castStartPerf = performance.now()
    this.castStartTime = 0
    this.gameTime = 0
    this._impactEmitted = false
    this._projectileSoundPlayed = false
    this.enemy.startCast(0)
    this.emit('castStart', this.getSnapshot())
  }

  resolveRound() {
    this.state = GameState.RESOLVED
    this.enemy.stopCast()

    const impactTime = this.spell.impactTimeMs
    this.result = this.evaluateDodge(impactTime)
    this.timingOffsetMs = this.mantaPressTime !== null
      ? this.mantaPressTime - (impactTime - 50)
      : null

    this.updateStats(this.result)
    this.applyResultEffects()

    this.emit('resolved', this.getSnapshot())
  }

  evaluateDodge(impactTime) {
    if (this.mantaPressTime === null) {
      return DodgeResult.NO_MANTA
    }

    const pressTime = this.mantaPressTime
    const invulnStart = pressTime
    const invulnEnd = pressTime + MantaItem.SPLIT_TIME_MS

    if (this.spell.disjointable) {
      if (pressTime > impactTime) return DodgeResult.LATE
      if (invulnEnd < impactTime && pressTime + MantaItem.SPLIT_TIME_MS < impactTime) {
        const overlap = Math.min(invulnEnd, impactTime) - Math.max(invulnStart, impactTime - 50)
        if (overlap <= 0 && pressTime < impactTime) return DodgeResult.SUCCESS
      }
      const overlapStart = Math.max(invulnStart, impactTime - 50)
      const overlapEnd = Math.min(invulnEnd, impactTime + 50)
      if (overlapEnd > overlapStart) {
        const center = (invulnStart + invulnEnd) / 2
        const distFromOptimal = Math.abs(center - impactTime)
        return distFromOptimal <= 25 ? DodgeResult.PERFECT : DodgeResult.SUCCESS
      }
      if (pressTime < impactTime) return DodgeResult.EARLY
      return DodgeResult.LATE
    }

    const overlapStart = Math.max(invulnStart, impactTime - 50)
    const overlapEnd = Math.min(invulnEnd, impactTime)
    if (overlapEnd <= overlapStart) {
      if (pressTime < impactTime - 100) return DodgeResult.EARLY
      if (pressTime > impactTime) return DodgeResult.LATE
      return DodgeResult.MISSED
    }

    const center = (invulnStart + invulnEnd) / 2
    const distFromImpact = Math.abs(center - impactTime)
    if (distFromImpact <= 20) return DodgeResult.PERFECT
    return DodgeResult.SUCCESS
  }

  applyResultEffects() {
    const dodged = [DodgeResult.PERFECT, DodgeResult.SUCCESS, DodgeResult.EARLY].includes(this.result)
    if (dodged) {
      this.hero.setStunned(false)
    } else {
      this.hero.setStunned(true)
      this.hero.setIllusions(false)
    }
  }

  updateStats(result) {
    this.stats.total++
    if ([DodgeResult.PERFECT, DodgeResult.SUCCESS].includes(result)) {
      this.stats.success++
      this.stats.streak++
      this.stats.bestStreak = Math.max(this.stats.bestStreak, this.stats.streak)
    } else {
      this.stats.streak = 0
    }
    if (result === DodgeResult.PERFECT) {
      this.stats.perfect++
    }
  }

  getSnapshot() {
    return {
      state: this.state,
      gameTime: this.gameTime,
      countdownMs: this.countdownMs,
      spell: this.spell,
      hero: this.hero,
      enemy: this.enemy,
      manta: this.manta,
      result: this.result,
      mantaPressTime: this.mantaPressTime,
      timingOffsetMs: this.timingOffsetMs,
      stats: { ...this.stats },
      showTimingBar: this.showTimingBar,
      castProgress: this.enemy?.getCastProgress(this.gameTime, this.spell) ?? 0,
    }
  }
}
