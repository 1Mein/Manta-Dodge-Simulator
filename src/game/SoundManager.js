import { SPELL_SOUNDS, ITEM_SOUNDS, getSpellSounds } from './SpellSounds.js'

/**
 * Менеджер звуков — воспроизводит оригинальные звуки из Dota 2 Wiki.
 */
export class SoundManager {
  constructor() {
    this.enabled = true
    this.volume = 0.7
    this._cache = new Map()
    this._currentSpellId = null
    this._played = new Set()
    this._playedUrls = new Set()
  }

  setEnabled(value) {
    this.enabled = value
  }

  setVolume(value) {
    this.volume = Math.max(0, Math.min(1, value))
    this._cache.forEach((audio) => {
      audio.volume = this.volume
    })
  }

  setCurrentSpell(spellId) {
    this._currentSpellId = spellId
    if (spellId) this.preloadSpell(spellId)
  }

  preloadSpell(spellId) {
    const sounds = getSpellSounds(spellId)
    if (!sounds) return
    Object.values(sounds).forEach((url) => this._getAudio(url))
    this._getAudio(ITEM_SOUNDS.manta)
  }

  playSpellCast(spellId = this._currentSpellId) {
    const sounds = getSpellSounds(spellId)
    if (!sounds?.cast) return
    this._playOnce(`cast:${spellId}`, sounds.cast)
  }

  playSpellProjectile(spellId = this._currentSpellId) {
    const sounds = getSpellSounds(spellId)
    if (!sounds?.projectile) return
    // Не играть снаряд, если уже был cast (избегает двойного звука)
    if (this._played.has(`cast:${spellId}`)) return
    this._playOnce(`projectile:${spellId}`, sounds.projectile, 0.6)
  }

  playSpellDelay(spellId = this._currentSpellId) {
    const sounds = getSpellSounds(spellId)
    if (!sounds?.delay) return
    this._playOnce(`delay:${spellId}`, sounds.delay, 0.8)
  }

  playSpellImpact(spellId = this._currentSpellId, volume = 1) {
    const sounds = getSpellSounds(spellId)
    if (!sounds?.impact) return
    // Не повторять, если impact = cast (EMP, Waning Rift)
    if (sounds.impact === sounds.cast && this._played.has(`cast:${spellId}`)) return
    this._playOnce(`impact:${spellId}`, sounds.impact, volume)
  }

  playManta() {
    this._playOnce('manta', ITEM_SOUNDS.manta, 0.85)
  }

  playUi(type) {
    if (!this.enabled) return
    const ctx = this._getAudioContext()
    if (!ctx) return

    const uiSounds = {
      countdown: () => this._beep(ctx, 440, 0.08, 0.35),
      select: () => this._beep(ctx, 330, 0.05, 0.25),
      dodgeSuccess: () => this._chime(ctx, [523, 659, 784], 0.1, 0.3),
      dodgePerfect: () => this._chime(ctx, [784, 988, 1175], 0.12, 0.4),
    }
    uiSounds[type]?.()
  }

  tickSpellSounds(spellId, gameTime, spell) {
    if (!this.enabled || !spell) return

    if (spell.id === 'elder-titan-split') {
      const delayStart = spell.castPointMs + 400
      if (gameTime >= delayStart && gameTime < spell.impactTimeMs) {
        this.playSpellDelay(spellId)
      }
    }
  }

  resetRound() {
    this._played.clear()
    this._playedUrls.clear()
  }

  _playOnce(key, url, volumeScale = 1) {
    if (this._played.has(key) || this._playedUrls.has(url)) return
    this._played.add(key)
    this._playedUrls.add(url)
    this._play(url, volumeScale)
  }

  _getAudio(url) {
    if (!this._cache.has(url)) {
      const audio = new Audio(url)
      audio.preload = 'auto'
      audio.volume = this.volume
      this._cache.set(url, audio)
    }
    return this._cache.get(url)
  }

  _play(url, volumeScale = 1) {
    if (!this.enabled || !url) return

    const audio = new Audio(url)
    audio.volume = this.volume * volumeScale
    audio.play().catch(() => {})
  }

  _audioCtx = null

  _getAudioContext() {
    if (this._audioCtx) return this._audioCtx
    try {
      this._audioCtx = new (window.AudioContext || window.webkitAudioContext)()
      return this._audioCtx
    } catch {
      return null
    }
  }

  _beep(ctx, freq, duration, peak) {
    const osc = ctx.createOscillator()
    const g = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.value = freq
    g.gain.value = peak * this.volume
    osc.connect(g)
    g.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + duration)
  }

  _chime(ctx, freqs, noteDuration, peak) {
    freqs.forEach((freq, i) => {
      setTimeout(() => this._beep(ctx, freq, noteDuration, peak), i * 80)
    })
  }
}

export const soundManager = new SoundManager()
