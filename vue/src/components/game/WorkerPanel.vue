<template>
  <div class="controls-section workers-panel">
    <strong>Рабочие и добыча</strong>

    <div class="controls-row">
      <button
        type="button"
        :disabled="!canHireWorker"
        :title="hireTitle"
        @click="hireWorker"
      >
        Нанять рабочего ({{ workerCost.gold }} золота)
      </button>
    </div>

    <div class="controls-row">
      <button
        type="button"
        :disabled="!canConvertSelected"
        :title="convertTitle"
        @click="convertSelected"
      >
        Сделать выбранных рабочими ({{ convertCost.gold }} золота)
      </button>
      <button
        type="button"
        :disabled="!canAssignNearest"
        :title="assignTitle"
        @click="assignNearest"
      >
        Добывать ближайшее
      </button>
    </div>

    <small v-if="hint">{{ hint }}</small>

    <div v-if="workerCargo.length" class="worker-cargo">
      <small>Груз выбранных рабочих</small>
      <div v-for="line in workerCargo" :key="line.id" class="worker-cargo-row">
        <span class="worker-cargo-id">Рабочий #{{ line.id }}</span>
        <span v-for="item in line.items" :key="item.key" class="worker-cargo-item">
          {{ item.icon }} {{ item.name }}: {{ item.amount }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'
import {
  CONVERT_WORKER_COST,
  MAX_WORKERS_PER_NODE,
  applyWorkerProfile,
  createWorker,
  orderWorkerToNode,
} from '@/store/game/gathering'
import {
  RESOURCE_TYPES,
  WORKER_COST,
  getGroupResources,
  setGroupMessage,
  spendResources,
} from '@/store/game/resources'
import { nationName } from '@/store/game/nations'

const store = useStore()
const workerCost = WORKER_COST
const convertCost = CONVERT_WORKER_COST

const activeGroup = computed(() => store.state.game.activeGroup || 1)

const workers = computed(() =>
  (store.state.game.units || []).filter(
    unit => unit.worker && unit.groupId === activeGroup.value,
  ),
)

const selectedUnits = computed(() => {
  const ids = store.state.game.selectedUnitIds || []
  return (store.state.game.units || []).filter(
    unit => ids.includes(unit.id) && unit.groupId === activeGroup.value,
  )
})

const canConvert = computed(() =>
  selectedUnits.value.some(unit => !unit.worker),
)

const workerCargo = computed(() =>
  selectedUnits.value
    .filter(unit => unit.worker && unit.cargo)
    .map(unit => ({
      id: unit.id,
      items: Object.entries(RESOURCE_TYPES)
        .map(([key, info]) => ({
          key,
          icon: info.icon,
          name: info.name,
          amount: Math.floor(Number(unit.cargo[key] || 0)),
        }))
        .filter(item => item.amount > 0),
    }))
    .filter(line => line.items.length),
)

const nodes = computed(() =>
  (store.state.game.buildings || []).filter(
    building => building.isResourceNode && building.supply > 0,
  ),
)

const gold = computed(() => {
  const pile = getGroupResources(store.state.game, activeGroup.value)
  return Math.floor(Number(pile.gold || 0))
})

const canHireWorker = computed(() => gold.value >= workerCost.gold)

const hireTitle = computed(() =>
  canHireWorker.value ? '' : `Не хватает золота: ${workerCost.gold - gold.value}`,
)

const canConvertSelected = computed(() =>
  canConvert.value && gold.value >= convertCost.gold,
)

const convertTitle = computed(() => {
  if (!canConvert.value)
    return 'Выберите персонажа, чтобы сделать его рабочим'
  if (gold.value < convertCost.gold)
    return `Не хватает золота: ${convertCost.gold - gold.value}`
  return ''
})

const hasFreeNode = computed(() =>
  nodes.value.some((node) => {
    const busy = (store.state.game.units || []).filter(
      unit => unit.worker && unit.gatherNodeId === node.id,
    ).length
    return busy < MAX_WORKERS_PER_NODE
  }),
)

const canAssignNearest = computed(() =>
  workers.value.length > 0 && nodes.value.length > 0 && hasFreeNode.value,
)

const assignTitle = computed(() => {
  if (!workers.value.length)
    return 'Сначала наймите рабочего'
  if (!nodes.value.length)
    return 'Нет доступных объектов ресурсов с запасом'
  if (!hasFreeNode.value)
    return `На всех объектах уже максимум рабочих (${MAX_WORKERS_PER_NODE})`
  return ''
})

const hint = computed(() => {
  if (canConvert.value && gold.value < convertCost.gold)
    return convertTitle.value
  if (gold.value < workerCost.gold)
    return hireTitle.value
  if (!canAssignNearest.value)
    return assignTitle.value
  return ''
})

function setMessage(text) {
  setGroupMessage(store.state.game, store.state.game.activeGroup, text)
}

function hireWorker() {
  const state = store.state.game
  if (!spendResources(state, workerCost, state.activeGroup)) {
    setMessage(`${nationName(state.activeGroup)}: недостаточно золота для найма рабочего`)
    return
  }

  const storage = (state.buildings || []).find(
    building => building.type === 'storage' && building.groupId === state.activeGroup,
  )

  const x = storage ? storage.x + 60 : 0
  const y = storage ? storage.y + 50 : 0
  createWorker(state, state.activeGroup, x, y)
  setMessage(`${nationName(state.activeGroup)}: нанят рабочий — укажите объект добычи правой кнопкой`)
}

function convertSelected() {
  const state = store.state.game
  const candidates = selectedUnits.value.filter(
    unit => !unit.worker && unit.groupId === state.activeGroup,
  )
  let converted = 0

  for (const unit of candidates) {
    if (!spendResources(state, convertCost, state.activeGroup)) {
      setMessage(`${nationName(state.activeGroup)}: недостаточно золота — ${convertCost.gold} за рабочего`)
      break
    }

    applyWorkerProfile(unit, 'idle')
    converted++
  }

  if (converted > 0) {
    setMessage(`${nationName(state.activeGroup)}: рабочих из выбранных — ${converted}`)
  }
}

function assignNearest() {
  const state = store.state.game
  const pool = selectedUnits.value.filter(unit => unit.worker).length
    ? selectedUnits.value.filter(unit => unit.worker)
    : workers.value
  if (!pool.length) return

  const available = nodes.value.slice()
  if (!available.length) {
    setMessage('Нет доступных объектов ресурсов')
    return
  }

  let assigned = 0
  pool.forEach((unit) => {
    const ordered = available
      .slice()
      .sort((first, second) =>
        Math.hypot(first.x - unit.x, first.y - unit.y) -
        Math.hypot(second.x - unit.x, second.y - unit.y),
      )

    for (const node of ordered) {
      if (orderWorkerToNode(state, unit, node)) {
        assigned++
        break
      }
    }
  })

  if (!assigned) {
    setMessage('На ближайших объектах уже максимум рабочих')
    return
  }
  setMessage(
    `Рабочих отправлено на добычу: ${assigned} (не более 3 на объект)`,
  )
}
</script>

<style scoped>
.worker-cargo {
  display: grid;
  gap: 3px;
  margin-top: 6px;
  padding: 6px 8px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.08);
}

.worker-cargo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 10px;
  font-size: 12px;
}

.worker-cargo-id {
  opacity: 0.75;
}

.worker-cargo-item {
  white-space: nowrap;
}
</style>