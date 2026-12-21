// Сохранение и загрузка игры в несколько слотов.
import { captureActiveEvents, restoreActiveEvents } from './activeEvents'
import { replaceGameState } from './game/initialState'
import { syncActiveResources, ensureEconomyState } from './game/resources'
import { ensureFog, recomputeFog } from './game/fog'
import { ensureNationsState } from './game/nations'
import { ensureSessionStats } from './game/stats'

const STORAGE_KEY = 'rts_save_slots_v1'

export const SAVE_SLOTS = [1, 2, 3, 4, 5]

function readAll() {
  if (typeof localStorage === 'undefined') return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const list = raw ? JSON.parse(raw) : []
    return Array.isArray(list) ? list : []
  } catch (error) {
    return []
  }
}

function writeAll(list) {
  if (typeof localStorage === 'undefined') return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
}

export function listSaveSlots() {
  return readAll().sort((first, second) => first.slot - second.slot)
}

export function slotInfo(slot) {
  return readAll().find(entry => entry.slot === slot) || null
}

export function saveGameToSlot(store, slot, meta = {}) {
  const snapshot = {
    slot,
    name: meta.name || `Слот ${slot}`,
    savedAt: Date.now(),
    scenario: store.state.game?.scenario || '',
    state: JSON.parse(JSON.stringify(store.state.game)),
    // Активные события сохраняются вместе с состоянием.
    activeEvents: captureActiveEvents(store),
  }

  const list = readAll()
  const index = list.findIndex(entry => entry.slot === slot)
  if (index >= 0) list[index] = snapshot
  else list.push(snapshot)
  writeAll(list)

  return list
}

export function loadGameFromSlot(store, slot) {
  const entry = readAll().find(item => item.slot === slot)
  if (!entry || !entry.state) return false

  const restored = JSON.parse(JSON.stringify(entry.state))
  replaceGameState(store.state.game, restored)
  const game = store.state.game
  ensureEconomyState(game)
  ensureNationsState(game)
  ensureSessionStats(game)
  syncActiveResources(game)
  ensureFog(game)
  recomputeFog(game)
  // Восстанавливаем активные события поверх состояния.
  restoreActiveEvents(store, entry.activeEvents)
  return true
}

export function deleteSaveSlot(slot) {
  const list = readAll().filter(entry => entry.slot !== slot)
  writeAll(list)
  return list
}
