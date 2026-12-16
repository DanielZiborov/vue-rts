import { ensureNationsState } from '@/store/game/nations'

let loopStarted = false

export const useNations = (store) => {
  ensureNationsState(store.state.game)

  if (loopStarted || typeof window === 'undefined')
    return
  loopStarted = true

  const tick = () => {
    const state = store.state.game
    if (state) ensureNationsState(state)
    requestAnimationFrame(tick)
  }

  requestAnimationFrame(tick)
}