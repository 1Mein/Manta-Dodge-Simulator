import { GameEngine } from './GameEngine.js'

/** Один экземпляр на всё приложение — не пересоздаётся при HMR App.vue */
export const engine = new GameEngine()

let rafId = null
let lastTime = 0

/** Один RAF-цикл на сессию — защита от дублей при HMR */
export function startGameLoop() {
  if (rafId !== null) return

  function frame(now) {
    if (!lastTime) lastTime = now
    const delta = now - lastTime
    lastTime = now
    engine.update(delta)
    rafId = requestAnimationFrame(frame)
  }

  rafId = requestAnimationFrame(frame)
}
