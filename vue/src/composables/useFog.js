import { ensureFog, recomputeFog } from '@/store/game/fog'

let loopStarted = false
let lastTime = 0
let accumulator = 0
const INTERVAL = 300

export function useFog(store) {
  if (store.state.game) ensureFog(store.state.game)
  if (loopStarted || typeof window === 'undefined') return
  loopStarted = true

  const tick = (time) => {
    const deltaTime = lastTime ? time - lastTime : 0
    lastTime = time
    accumulator += deltaTime

    if (accumulator >= INTERVAL) {
      accumulator = 0
      const state = store.state.game
      if (state && !state.isPaused && !state.result) recomputeFog(state)
    }

    requestAnimationFrame(tick)
  }

  requestAnimationFrame(tick)
}
