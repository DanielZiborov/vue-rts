import { MAP_RADIUS, TILE_SIZE } from './terrain'

export const FOG_FLAGS = {
  UNKNOWN: 'unknown',
  MEMORY: 'memory',
  VISIBLE: 'visible',
}

const DEFAULT_VISION = 5

function cellKey(col, row) {
  return `${col}:${row}`
}

export function ensureFog(state) {
  if (!state.fog) {
    state.fog = {
      flags: {},
      rememberedBuildings: {},
      playerGroup: 1,
      version: 0,
    }
  }

  const fog = state.fog
  if (!fog.flags) fog.flags = {}
  if (!fog.rememberedBuildings) fog.rememberedBuildings = {}
  if (fog.playerGroup == null) fog.playerGroup = 1
  if (fog.version == null) fog.version = 0

  return fog
}

export function playerGroupOf(state) {
  return ensureFog(state).playerGroup || 1
}

export function getFlag(state, col, row) {
  const fog = ensureFog(state)
  return fog.flags[cellKey(col, row)] || FOG_FLAGS.UNKNOWN
}

export function isCellVisible(state, col, row) {
  return getFlag(state, col, row) === FOG_FLAGS.VISIBLE
}

export function visionRadiusOf(entity) {
  if (!entity) return DEFAULT_VISION
  if (entity.isResourceNode) return 0
  if (entity.size) return Math.max(DEFAULT_VISION, entity.size + 3)
  return DEFAULT_VISION
}

function revealCell(fog, col, row) {
  if (Math.abs(col) > MAP_RADIUS || Math.abs(row) > MAP_RADIUS) return
  fog.flags[cellKey(col, row)] = FOG_FLAGS.VISIBLE
}

export function recomputeFog(state) {
  const fog = ensureFog(state)
  const player = playerGroupOf(state)

  // Всё, что было видно в прошлом кадре, становится «открытым в памяти».
  Object.keys(fog.flags).forEach((key) => {
    if (fog.flags[key] === FOG_FLAGS.VISIBLE) fog.flags[key] = FOG_FLAGS.MEMORY
  })

  const sources = [
    ...(state.units || [])
      .filter(unit => unit.groupId === player)
      .map(unit => ({ x: unit.x, y: unit.y, radius: visionRadiusOf(unit) })),
    ...(state.buildings || [])
      .filter(building => building.groupId === player)
      .map(building => ({ x: building.x, y: building.y, radius: visionRadiusOf(building) })),
  ]

  sources.forEach((source) => {
    const centerCol = Math.round(source.x / TILE_SIZE)
    const centerRow = Math.round(source.y / TILE_SIZE)
    const radius = Math.max(1, Math.ceil(source.radius))

    for (let col = centerCol - radius; col <= centerCol + radius; col++) {
      for (let row = centerRow - radius; row <= centerRow + radius; row++) {
        const deltaX = col - centerCol
        const deltaY = row - centerRow
        if (deltaX * deltaX + deltaY * deltaY <= source.radius * source.radius) {
          revealCell(fog, col, row)
        }
      }
    }
  })

  // Запоминаем ранее увиденные чужие здания.
  ;(state.buildings || []).forEach((building) => {
    if (building.groupId === player) return
    const col = Math.round(building.x / TILE_SIZE)
    const row = Math.round(building.y / TILE_SIZE)
    if (getFlag(state, col, row) === FOG_FLAGS.VISIBLE) {
      fog.rememberedBuildings[building.id] = true
    }
  })

  fog.version += 1
  return fog
}

export function isUnitVisible(state, unit) {
  if (!unit) return false
  const player = playerGroupOf(state)
  if (unit.groupId === player) return true
  return isCellVisible(
    state,
    Math.round(unit.x / TILE_SIZE),
    Math.round(unit.y / TILE_SIZE),
  )
}

export function isBuildingVisible(state, building) {
  if (!building) return false
  const player = playerGroupOf(state)
  if (building.groupId === player) return true

  const col = Math.round(building.x / TILE_SIZE)
  const row = Math.round(building.y / TILE_SIZE)
  if (isCellVisible(state, col, row)) return true

  // Ранее увиденные здания остаются в памяти, новые- скрыты.
  return Boolean(ensureFog(state).rememberedBuildings[building.id])
}

export function filterVisibleUnits(state) {
  return (state.units || []).filter(unit => isUnitVisible(state, unit))
}

export function filterVisibleBuildings(state) {
  return (state.buildings || []).filter(building => isBuildingVisible(state, building))
}

export function fogStats(state) {
  const fog = ensureFog(state)
  const stats = { unknown: 0, memory: 0, visible: 0 }

  ;(state.terrain || []).forEach((tile) => {
    const flag = fog.flags[cellKey(tile.col, tile.row)] || FOG_FLAGS.UNKNOWN
    if (stats[flag] !== undefined) stats[flag] += 1
  })

  return stats
}
