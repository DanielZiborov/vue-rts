import { processAllianceRequests } from '@/store/game/allianceAI'

let loopStarted = false
let lastTime = 0
let accumulator = 0
const INTERVAL = 900

export const useAllianceAI = (store) => {
  if (loopStarted || typeof window === 'undefined')
    return
  loopStarted = true

  const tick = (time) => {
    const deltaTime = lastTime ? time - lastTime : 0
    lastTime = time
    accumulator += deltaTime

    if (accumulator >= INTERVAL) {
      accumulator = 0
      const state = store.state.game
      if (state && !state.isPaused && !state.result) {
        processAllianceRequests(state)
      }
    }

    
    requestAnimationFrame(tick)
  }

  requestAnimationFrame(tick)
}