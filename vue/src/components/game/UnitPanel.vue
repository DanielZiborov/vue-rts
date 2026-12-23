<template>
  <div v-if="building" class="controls-section unit-panel">
    <strong>Армия</strong>
    <div class="controls-row">
      <button
        v-for="option in options"
        :key="option.role"
        type="button"
        :disabled="!option.affordable"
        :title="buttonTitle(option)"
        @click="buyUnit(option.role)"
      >
        <span>{{ option.label }}</span>
        <span class="unit-cost">
          <span v-for="item in option.cost" :key="item.key">{{ item.icon }}{{ item.amount }}</span>
        </span>
      </button>
    </div>
    <small v-if="!anyAffordable">Не хватает: {{ missing }}</small>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'
import { canSpawnUnits } from '@/store/game/buildings'
import {
  SPAWN_COST,
  WORKER_COST,
  canAfford,
  costItems,
  formatMissingResources,
} from '@/store/game/resources'
import { UNIT_ROLES } from '@/store/game/units'

const store = useStore()
const missing = computed(() => formatMissingResources(store.state.game, SPAWN_COST))

const options = computed(() =>
  [
    {
      role: 'melee',
      label: `Купить: ${UNIT_ROLES.melee.roleName.toLowerCase()}`,
      cost: SPAWN_COST,
    },
    {
      role: 'ranged',
      label: `Купить: ${UNIT_ROLES.ranged.roleName.toLowerCase()}`,
      cost: SPAWN_COST,
    },
    {
      role: 'worker',
      label: 'Нанять рабочего',
      cost: WORKER_COST,
    },
  ].map((option) => ({
    ...option,
    cost: costItems(option.cost),
    affordable: canAfford(store.state.game, option.cost),
    missing: formatMissingResources(store.state.game, option.cost),
  })),
)

const anyAffordable = computed(() =>
  options.value.some(option => option.affordable),
)

const building = computed(() => {
  const state = store.state.game
  const selected = store.getters['game/selectedBuilding']
  return canSpawnUnits(selected, state.activeGroup) ? selected : null
})

const buttonTitle = (option) => {
  if (!building.value) return 'Выберите казарму или пост'
  if (!option.affordable) return `Не хватает: ${option.missing}`
  return ''
}

const buyUnit = (role) => {
  const option = options.value.find(item => item.role === role)
  if (!building.value || !option?.affordable) return

  store.commit('events/enqueue', {
    type: 'spawn',
    buildingId: building.value.id,
    role,
  })
}
</script>

<style scoped lang="scss">
.unit-panel button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.unit-cost {
  display: inline-flex;
  gap: 6px;
  font-size: 12px;
  opacity: 0.85;
}
</style>
