import { createInitialState } from './initialState'

export function handlePause(state, event) {
  state.isPaused = typeof event.isPaused === 'boolean'
    ? event.isPaused
    : !state.isPaused
}

export const handleScenario = (state, event) => {
  const nextState = event.scenarioState ?? createInitialState(event.name)
  Object.assign(state, nextState)
}