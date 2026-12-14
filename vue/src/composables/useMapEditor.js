import { computed, reactive } from 'vue'

const DEFAULT_RESOURCES = () => ({ wood: 100, stone: 60, ore: 30, gold: 80 })

export const RESOURCE_ICONS = {
  forest: '🌲',
  stone: '🪨',
  ore: '⛏️',
  gold: '🪙',
  storage: '📦',
  market: '🏪',
  barracks: '🏰',
  outpost: '🗼'
}

export const UNIT_ICONS = {
  melee: '⚔️',
  ranged: '🏹',
  worker: '🧑‍🌾'
}

export const BUILDING_LABELS = {
  barracks: 'Казарма',
  outpost: 'Пост',
  storage: 'Склад',
  market: 'Рынок'
}

const state = reactive({
  size: 6,
  initialized: false,
  grid: [],
  tool: 'land',
  buildingType: 'barracks',
  unitRole: 'melee',
  units: [],
  buildings: [],
  nextUnitId: 1,
  nextBuildingId: 1,
  resources: { 1: DEFAULT_RESOURCES(), 2: DEFAULT_RESOURCES() },
  victory: { mode: 'destroy_all', goldTarget: 500 },
  name: 'Новый сценарий'
})

const emptyGrid = (size) =>
  Array.from({ length: size }, () =>
    Array.from({ length: size }, () => 'land'))

const ensureInitialized = () => {
  if (state.initialized)
    return

  state.grid = emptyGrid(state.size)
  state.initialized = true
}

export const cellToWorld = (col, row, size) => {
  const span = 56
  const step = size > 1 ? span / (size - 1) : 0
  return {
    col: Math.round(-span / 2 + col * step),
    row: Math.round(-span / 2 + row * step)
  }
}

const GROUP_BY_TOOL = {
  'unit-ally': 1,
  'unit-enemy': 2,
  'building-ally': 1,
  'building-enemy': 2
}

export const useMapEditor = () => {
  ensureInitialized()

  const initGrid = (size) => {
    const nextSize = Math.max(2, Math.min(12, Math.round(Number(size) || 6)))
    state.size = nextSize
    state.grid = emptyGrid(nextSize)
    state.units = []
    state.buildings = []
    state.nextUnitId = 1
    state.nextBuildingId = 1
    state.initialized = true
  }

  const inBounds = (col, row) =>
    col >= 0 && row >= 0 && col < state.size && row < state.size

  const clearCell = (col, row) => {
    state.units = state.units.filter(u => !(u.col === col && u.row === row))
    state.buildings = state.buildings.filter(b => !(b.col === col && b.row === row))
  }

  const addUnit = (col, row, groupId, role) => {
    if (!inBounds(col, row))
      return

    clearCell(col, row)
    state.units.push({ id: state.nextUnitId++, col, row, groupId, role })
  }

  const addBuilding = (col, row, groupId, type, isResource) => {
    if (!inBounds(col, row))
      return

    clearCell(col, row)
    state.buildings.push({
      id: state.nextBuildingId++, col, row, groupId, type,
      isResource: Boolean(isResource)
    })
  }

  const paintAt = (col, row) => {
    if (!inBounds(col, row))
      return

    const { tool } = state

    if (tool === 'land' || tool === 'water') {
      state.grid[row][col] = tool
      return
    }

    if (tool === 'erase') {
      clearCell(col, row)
      return
    }

    const groupId = GROUP_BY_TOOL[tool]
    if (groupId) {
      tool.startsWith('unit-')
        ? addUnit(col, row, groupId, state.unitRole)
        : addBuilding(col, row, groupId, state.buildingType, false)
      return
    }

    if (tool.startsWith('resource-')) {
      addBuilding(col, row, 0, tool.replace('resource-', ''), true)
    }
  }

  const removeAt = (col, row) => inBounds(col, row) && clearCell(col, row)
  const clearAll = () => initGrid(state.size)

  const setResource = (side, type, value) => {
    if (!state.resources[side]) state.resources[side] = DEFAULT_RESOURCES()
    state.resources[side][type] = Math.max(0, Math.round(Number(value) || 0))
  }

  const serialize = () => ({
    name: state.name,
    size: state.size,
    grid: state.grid.map(row => row.slice()),
    units: state.units.map(u => ({ ...u })),
    buildings: state.buildings.map(b => ({ ...b })),
    resources: {
      1: { ...state.resources[1] },
      2: { ...state.resources[2] }
    },
    victory: { ...state.victory }
  })

  const loadScenario = (scenario) => {
    if (!scenario)
      return

    const size = Math.max(2, Math.min(12, Math.round(scenario.size || 6)))

    state.size = size
    state.grid = scenario.grid?.length === size
      ? scenario.grid.map(row => row.slice())
      : Array.from({ length: size }, (_, row) =>
          Array.from({ length: size }, (_, col) =>
            scenario.grid?.[row]?.[col] || 'land'))
    state.units = (scenario.units || []).map(u => ({ ...u }))
    state.buildings = (scenario.buildings || []).map(b => ({ ...b }))

    const maxId = (arr) =>
      arr.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0)

    state.nextUnitId = 1 + maxId(state.units)
    state.nextBuildingId = 1 + maxId(state.buildings)
    state.resources = {
      1: { ...DEFAULT_RESOURCES(), ...(scenario.resources?.[1] || {}) },
      2: { ...DEFAULT_RESOURCES(), ...(scenario.resources?.[2] || {}) }
    }
    state.victory = { mode: 'destroy_all', goldTarget: 500, ...(scenario.victory || {}) }
    state.name = scenario.name || 'Сценарий'
    state.initialized = true
  }

  const cells = computed(() => {
    const result = []
    const { size } = state

    for (let row = 0; row < size; row++) {
      for (let col = 0; col < size; col++) {
        const terrain = state.grid[row]?.[col] || 'land'
        const unit = state.units.find(u => u.col === col && u.row === row)
        const building = state.buildings.find(b => b.col === col && b.row === row)

        let entity = null
        if (unit) {
          entity = {
            kind: 'unit',
            icon: UNIT_ICONS[unit.role] || '⚔️',
            label: unit.role === 'ranged' ? 'Стрелок' : 'Мечник',
            groupId: unit.groupId
          }
        } else if (building) {
          entity = {
            kind: building.isResource ? 'resource' : 'building',
            icon: RESOURCE_ICONS[building.type] || '🏠',
            label: BUILDING_LABELS[building.type] || building.type,
            groupId: building.groupId
          }
        }
        
        result.push({ key: `${col}:${row}`, col, row, terrain, entity })
      }
    }
    return result
  })

  return {
    state,
    cells,
    initGrid,
    paintAt,
    removeAt,
    clearAll,
    setResource,
    serialize,
    loadScenario
  }
}