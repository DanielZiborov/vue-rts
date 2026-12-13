// [Nozdrin] Множество наций и отношения между ними. По умолчанию все — враги.
export const NATIONS = {
  1: { id: 1, name: 'Синяя империя', color: '#4f7cff' },
  2: { id: 2, name: 'Красный легион', color: '#ff5b54' },
  3: { id: 3, name: 'Золотой союз', color: '#f2c94c' },
}

export const RELATION = {
  WAR: 'war',
  ALLY: 'ally',
  NEUTRAL: 'neutral',
}

export const RELATION_LABELS = {
  war: 'Война',
  ally: 'Союз',
  neutral: 'Нейтралитет',
}

function pairKey(first, second) {
  return [first, second].sort((a, b) => a - b).join(':')
}

export function nationName(groupId) {
  return NATIONS[groupId]?.name || `Нация ${groupId}`
}

export function nationIds() {
  return Object.keys(NATIONS).map(Number)
}

export function ensureNationsState(state) {
  if (!state.nations) {
    state.nations = {
      relations: {},
      pendingAlliance: [],
      messages: [],
      nextRequestId: 1,
    }
  }

  const nations = state.nations
  if (!nations.relations) nations.relations = {}
  if (!Array.isArray(nations.pendingAlliance)) nations.pendingAlliance = []
  if (!Array.isArray(nations.messages)) nations.messages = []
  if (!nations.nextRequestId) nations.nextRequestId = 1

  // По умолчанию все нации враждебны друг другу.
  const ids = nationIds()
  ids.forEach((first) => {
    ids.forEach((second) => {
      if (second <= first) return
      const key = pairKey(first, second)
      if (!nations.relations[key]) nations.relations[key] = RELATION.WAR
    })
  })

  return nations
}

export function getRelation(state, first, second) {
  if (first === second) return RELATION.ALLY
  const nations = ensureNationsState(state)
  return nations.relations[pairKey(first, second)] || RELATION.WAR
}

export function areAllied(state, first, second) {
  return getRelation(state, first, second) === RELATION.ALLY
}

export function areAtWar(state, first, second) {
  return getRelation(state, first, second) === RELATION.WAR
}

export function setRelation(state, first, second, relation) {
  if (first === second) return
  const nations = ensureNationsState(state)
  nations.relations[pairKey(first, second)] = relation
}

export function declareWar(state, first, second) {
  setRelation(state, first, second, RELATION.WAR)
  ensureNationsState(state).messages.push(
    `${nationName(first)} объявила войну ${nationName(second)}`,
  )
}

export function requestAlliance(state, from, to) {
  if (from === to) return null
  const nations = ensureNationsState(state)
  if (getRelation(state, from, to) === RELATION.ALLY) return null
  if (nations.pendingAlliance.some(
    request => request.from === from && request.to === to,
  )) {
    return null
  }

  const request = {
    id: nations.nextRequestId++,
    from,
    to,
    createdAt: Date.now(),
  }
  nations.pendingAlliance.push(request)
  nations.messages.push(
    `${nationName(from)} предложила союз ${nationName(to)}`,
  )
  return request
}

export function acceptAlliance(state, from, to) {
  setRelation(state, from, to, RELATION.ALLY)
  ensureNationsState(state).messages.push(
    `${nationName(to)} согласилась на союз с ${nationName(from)}`,
  )
}

export function refuseAlliance(state, from, to, reason = '') {
  ensureNationsState(state).messages.push(
    `${nationName(to)} отклонила союз с ${nationName(from)}` +
    (reason ? ` (${reason})` : ''),
  )
}

export function resolveAllianceRequest(state, request, accepted, reason = '') {
  const nations = ensureNationsState(state)
  nations.pendingAlliance = nations.pendingAlliance.filter(
    item => item.id !== request.id,
  )
  if (accepted) acceptAlliance(state, request.from, request.to)
  else refuseAlliance(state, request.from, request.to, reason)
}

export function otherNations(groupId) {
  return nationIds()
    .filter(id => id !== groupId)
    .map(id => NATIONS[id])
}

export function warsOf(state, groupId) {
  return nationIds().filter(
    id => id !== groupId && areAtWar(state, groupId, id),
  )
}

// Условная сила нации: персонажи, здания и запас золота.
export function nationStrength(state, groupId) {
  const unitPower = (state.units || [])
    .filter(unit => unit.groupId === groupId)
    .reduce((sum, unit) => sum + (unit.health || 0) + (unit.attackPower || 0) * 8, 0)

  const buildingPower = (state.buildings || [])
    .filter(building => building.groupId === groupId && !building.isResourceNode)
    .reduce((sum, building) => sum + (building.health || 0) * 0.5, 0)

  const gold = Number(
    state.groupResources?.[groupId]?.gold ??
    (groupId === (state.activeGroup || 1) ? state.resources?.gold : 0) ??
    0,
  )

  return unitPower + buildingPower + gold
}
