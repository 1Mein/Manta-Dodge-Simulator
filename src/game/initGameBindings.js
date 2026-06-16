import { GameState } from './GameEngine.js'
import { soundManager } from './SoundManager.js'

let onSnapshot = () => {}
let onResolved = () => {}

export function setGameCallbacks(callbacks) {
  if (callbacks.onSnapshot) onSnapshot = callbacks.onSnapshot
  if (callbacks.onResolved) onResolved = callbacks.onResolved
}

export function initGameBindings(engine) {
  if (engine._gameBindingsDone) return
  engine._gameBindingsDone = true

  engine.on('tick', () => {
    const snap = engine.getSnapshot()
    if (snap.state === GameState.CASTING && snap.spell) {
      soundManager.tickSpellSounds(snap.spell.id, snap.gameTime, snap.spell)
    }
    onSnapshot(snap)
  })

  engine.on('castStart', (data) => {
    if (data.spell?.castPointMs === 0) return
    soundManager.playSpellCast(data.spell?.id)
  })

  engine.on('projectileLaunch', (data) => {
    soundManager.playSpellProjectile(data.spell?.id)
  })

  engine.on('impact', (data) => {
    soundManager.playSpellImpact(data.spell?.id)
  })

  engine.on('resolved', (data) => {
    onSnapshot(engine.getSnapshot())
    onResolved(data)
  })
}
