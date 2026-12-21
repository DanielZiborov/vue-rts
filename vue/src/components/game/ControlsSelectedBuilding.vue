<template>
  <div v-if="selectedBuilding" class="controls-section">
    <strong>Выбрано</strong>
    <span>{{ selectedBuilding.name }}{{ statusText }}</span>
    <div v-if="storageLines.length" class="storage-contents">
      <span v-for="item in storageLines" :key="item.key" class="storage-line">
        <span class="storage-icon">{{ item.icon }}</span>
        {{ item.name }}: {{ item.stored }}/{{ item.capacity }}
      </span>
    </div>
    <small v-if="canSpawn" class="spawn-hint">
      Купить персонажа можно в панели «Армия»
    </small>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useStore } from 'vuex'
import {
  RESOURCE_TYPES,
} from '@/store/game/resources'

const store = useStore()
const selectedBuilding = computed(() =>
  store.getters['game/selectedBuilding'] as {
    id: number
    groupId: number
    type: string
    name: string
    health: number
    isResourceNode?: boolean
    supply?: number
    stored?: number | Record<string, number>
    capacity?: number
  } | null,
)

const storageLines = computed(() => {
  const building = selectedBuilding.value
  if (!building || building.type !== 'storage') return []

  const stored = typeof building.stored === 'object' && building.stored
    ? building.stored
    : {}
  const capacity = Math.floor(building.capacity ?? 100)

  return Object.entries(RESOURCE_TYPES).map(([key, info]) => ({
    key,
    name: info.name,
    icon: info.icon,
    stored: Math.floor(Number(stored[key] || 0)),
    capacity,
  }))
})

const statusText = computed(() => {
  const building = selectedBuilding.value
  if (!building) return ''
  if (building.type === 'market') return ''
  if (building.type === 'storage') return ''
  if (building.isResourceNode) return ` · запас: ${Math.floor(building.supply ?? 0)}`
  return ` · HP ${Math.ceil(building.health)}`
})

const canSpawn = computed(() => selectedBuilding.value?.type === 'barracks')
</script>

<style scoped>
.controls-section > button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.spawn-cost {
  display: inline-flex;
  gap: 6px;
  font-size: 12px;
  opacity: 0.85;
}

.spawn-missing {
  color: #ffb4a8;
  font-size: 11px;
}

.storage-contents {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2px 10px;
  margin: 4px 0;
  font-size: 12px;
}

.storage-line {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
}

.storage-icon {
  font-size: 13px;
}
</style>
