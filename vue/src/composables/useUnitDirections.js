let loopStarted = false
let lastTime = 0
const previousPositions = new Map()

export const DIRECTION_NAMES = ['E', 'SE', 'S', 'SW', 'W', 'NW', 'N', 'NE']

function quantizeDirection(deltaX, deltaY) {
  const angle = Math.atan2(deltaY, deltaX)
  const step = Math.PI / 4
  const index = Math.round(angle / step)
  return ((index % 8) + 8) % 8
}

export function useUnitDirections(store) {
  if (loopStarted || typeof window === 'undefined') return
  loopStarted = true

  const tick = (time) => {
    const state = store.state.game
    if (state && !state.isPaused) {
      const alive = new Set()
      ;(state.units || []).forEach((unit) => {
        alive.add(unit.id)
        const previous = previousPositions.get(unit.id)
        if (previous) {
          const deltaX = unit.x - previous.x
          const deltaY = unit.y - previous.y
          if (Math.hypot(deltaX, deltaY) > 0.4) {
            unit.direction = quantizeDirection(deltaX, deltaY)
            unit.directionName = DIRECTION_NAMES[unit.direction]
          }
        }
        previousPositions.set(unit.id, { x: unit.x, y: unit.y })
      })

      previousPositions.forEach((_, id) => {
        if (!alive.has(id)) previousPositions.delete(id)
      })
    }
    lastTime = time
    requestAnimationFrame(tick)
  }

  requestAnimationFrame(tick)
}
