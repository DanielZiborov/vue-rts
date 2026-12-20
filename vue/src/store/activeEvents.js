// [Mironov] Снимок и восстановление активных событий: очередь, движение, добыча, статусы.
function clone(value) {
  if (value == null) return value
  return JSON.parse(JSON.stringify(value))
}

export function captureActiveEvents(store) {
  const game = store.state.game || {}
  const events = store.state.events || {}

  return {
    capturedAt: Date.now(),
    queue: clone(events.queue || []),
    nextId: events.nextId || 1,
    units: (game.units || []).map(unit => ({
      id: unit.id,
      activeCommand: clone(unit.activeCommand),
      commandQueue: clone(unit.commandQueue || []),
      path: clone(unit.path || []),
      target: clone(unit.target),
      attackCooldown: unit.attackCooldown,
      worker: Boolean(unit.worker),
      workerState: unit.workerState,
      gatherNodeId: unit.gatherNodeId,
      carrying: unit.carrying,
      carryType: unit.carryType,
      carryCapacity: unit.carryCapacity,
    })),
  }
}

export function restoreActiveEvents(store, snapshot) {
  if (!snapshot) return

  // Восстанавливаем очередь событий.
  const events = store.state.events
  if (events) {
    events.queue = (snapshot.queue || []).map(event => ({ ...event }))
    events.nextId = snapshot.nextId || 1
  }

  // Восстанавливаем таймеры, движение, добычу и статусы персонажей.
  ;(snapshot.units || []).forEach((saved) => {
    const unit = (store.state.game.units || []).find(item => item.id === saved.id)
    if (!unit) return

    unit.activeCommand = saved.activeCommand ? { ...saved.activeCommand } : null
    unit.commandQueue = (saved.commandQueue || []).map(command => ({ ...command }))
    unit.path = (saved.path || []).map(point => ({ ...point }))
    unit.target = saved.target ? { ...saved.target } : null

    if (saved.attackCooldown != null) unit.attackCooldown = saved.attackCooldown
    if (saved.workerState != null) unit.workerState = saved.workerState
    if (saved.gatherNodeId != null) unit.gatherNodeId = saved.gatherNodeId
    if (saved.carrying != null) unit.carrying = saved.carrying
    if (saved.carryType != null) unit.carryType = saved.carryType
    if (saved.carryCapacity != null) unit.carryCapacity = saved.carryCapacity
  })

  // Форсируем пересчёт тумана после загрузки (если модуль подключён).
  if (store.state.game.fog) {
    store.state.game.fog.version = (store.state.game.fog.version || 0) + 1
  }
}
