<template>
  <div class="controls-section">
    <strong>Строительство</strong>
    <div class="controls-row">
      <button
        type="button"
        :class="{ active: buildMode === 'barracks' }"
        @click="setBuildMode('barracks')"
      >
        Казарма 2×2
      </button>
      <button
        type="button"
        :class="{ active: buildMode === 'outpost' }"
        @click="setBuildMode('outpost')"
      >
        Пост 3×3
      </button>
    </div>
    <small v-if="buildMode">Кликни по суше, чтобы поставить здание</small>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useStore } from 'vuex'

const store = useStore()
const buildMode = computed(() => store.state.game.buildMode as string | null)

function setBuildMode(type: string) {
  store.commit('events/enqueue', {
    type: 'buildMode',
    buildingType: buildMode.value === type ? null : type,
  })
}
</script>
