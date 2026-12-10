<template>
  <div v-if="selectedBuilding" class="controls-section">
    <strong>Выбрано</strong>
    <span>{{ selectedBuilding.name }}{{ statusText }}</span>
    <button
      v-if="canSpawn"
      type="button"
      :disabled="selectedBuilding.groupId !== activeGroup"
      @click="spawnUnit"
    >
      Создать персонажа
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useStore } from 'vuex'

const store = useStore()
const activeGroup = computed(() => store.state.game.activeGroup as number)
const selectedBuilding = computed(() =>
  store.getters['game/selectedBuilding'] as {
    id: number
    groupId: number
    type: string
    name: string
    health: number
    isResourceNode?: boolean
    supply?: number
  } | null,
)

const statusText = computed(() => {
  const building = selectedBuilding.value
  if (!building) return ''
  if (building.type === 'market') return ''
  if (building.isResourceNode) return ` · запас: ${Math.floor(building.supply ?? 0)}`
  return ` · HP ${Math.ceil(building.health)}`
})

const canSpawn = computed(() => selectedBuilding.value?.type === 'barracks')

function spawnUnit() {
  if (!selectedBuilding.value) return

  store.commit('events/enqueue', {
    type: 'spawn',
    buildingId: selectedBuilding.value.id,
  })
}
</script>
