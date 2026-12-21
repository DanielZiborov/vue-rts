// [Mironov] Статистика сеанса по каждой нации: ресурсы, потери персонажей и зданий.
export function ensureSessionStats(state) {
  if (!state.sessionStats) {
    state.sessionStats = {
      groups: {},
      prev: null,
      startedAt: Date.now(),
    }
  }

  const stats = state.sessionStats
  if (!stats.groups) stats.groups = {}
  if (!('prev' in stats)) stats.prev = null
  return stats
}

function ensureGroup(stats, groupId) {
  const id = Number(groupId) || 0
  if (!stats.groups[id]) {
    stats.groups[id] = { gathered: 0, unitsLost: 0, buildingsLost: 0 }
  }
  return stats.groups[id]
}

export function totalResources(state) {
  const resources = state.resources || {}
  return Object.values(resources).reduce(
    (sum, value) => sum + Number(value || 0),
    0,
  )
}

export function snapshotSession(state) {
  const stats = ensureSessionStats(state)

  const units = new Map()
  ;(state.units || []).forEach(unit => units.set(unit.id, unit.groupId))

  const buildings = new Map()
  ;(state.buildings || []).forEach((building) => {
    if (!building.isResourceNode) buildings.set(building.id, building.groupId)
  })

  const resources = totalResources(state)
  const previous = stats.prev

  if (previous) {
    const delta = resources - (previous.resources || 0)
    if (delta > 0) {
      ensureGroup(stats, state.activeGroup || 1).gathered += delta
    }

    Object.entries(previous.units || {}).forEach(([id, groupId]) => {
      if (!units.has(Number(id))) ensureGroup(stats, groupId).unitsLost += 1
    })

    Object.entries(previous.buildings || {}).forEach(([id, groupId]) => {
      if (!buildings.has(Number(id))) {
        ensureGroup(stats, groupId).buildingsLost += 1
      }
    })
  }

  units.forEach(groupId => ensureGroup(stats, groupId))
  buildings.forEach(groupId => ensureGroup(stats, groupId))

  stats.prev = {
    units: Object.fromEntries(units),
    buildings: Object.fromEntries(buildings),
    resources,
  }

  return stats
}

export function resetSessionStats(state) {
  state.sessionStats = null
  return snapshotSession(state)
}

export function statsRows(state) {
  const stats = ensureSessionStats(state)
  return Object.entries(stats.groups)
    .map(([groupId, values]) => ({
      groupId: Number(groupId),
      gathered: Math.round(values.gathered || 0),
      unitsLost: values.unitsLost || 0,
      buildingsLost: values.buildingsLost || 0,
    }))
    .sort((first, second) => first.groupId - second.groupId)
}
