// [Mironov] Сбор статистики сеанса через сравнение снимков состояния.
import { ensureSessionStats, snapshotSession } from '@/store/game/stats'

let loopStarted = false
let lastTime = 0
let accumulator = 0
const INTERVAL = 400

export function useSessionStats(store) {
  ensureSessionStats(store.state.game)
  snapshotSession(store.state.game)

  if (loopStarted || typeof window === 'undefined') return
  loopStarted = true

  const tick = (time) => {
    const deltaTime = lastTime ? time - lastTime : 0
    lastTime = time
    accumulator += deltaTime

    if (accumulator >= INTERVAL) {
      accumulator = 0
      const state = store.state.game
      if (state) snapshotSession(state)
    }

    requestAnimationFrame(tick)
  }

  requestAnimationFrame(tick)
}
