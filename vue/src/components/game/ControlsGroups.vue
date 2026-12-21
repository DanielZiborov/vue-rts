<template>
  <div class="controls-section groups-section">
    <div class="controls-row groups">
      <label for="active-nation">Нация</label>
      <select id="active-nation" :value="activeGroup" @change="selectGroup">
        <option v-for="nation in nations" :key="nation.id" :value="nation.id">
          {{ nation.name }}
        </option>
      </select>
    </div>
    <small>
      {{ activeNationName }}: {{ groupUnits.length }} персонаж(а) · суммарно HP
      {{ totalHealth }}
    </small>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useStore } from 'vuex'
import { NATIONS, nationName } from '@/store/game/nations'

interface Unit {
  id: number
  groupId: number
  health: number
}

const store = useStore()
const nations = Object.values(NATIONS)
const activeGroup = computed(() => store.state.game.activeGroup as number)
const activeNationName = computed(() => nationName(activeGroup.value))
const units = computed(() => store.state.game.units as Unit[])

const groupUnits = computed(() =>
  units.value.filter(unit => unit.groupId === activeGroup.value),
)

const totalHealth = computed(() =>
  Math.ceil(groupUnits.value.reduce((sum, unit) => sum + unit.health, 0)),
)

const selectGroup = (event: Event) => {
  const target = event.target
  if (!(target instanceof HTMLSelectElement))
    return
  store.commit('events/enqueue', {
    type: 'selectGroup',
    groupId: Number(target.value),
  })
}
</script>

<style scoped lang="scss">
.groups select {
  flex: 1;
}

.groups-section small {
  display: block;
}
</style>
