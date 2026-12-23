<template>
  <div class="fog-layer">
    <div
      v-for="cell in hiddenCells"
      :key="cell.id"
      class="fog-cell"
      :class="`fog-cell--${cell.flag}`"
      :style="{
        left: `${worldToScreenX(cell.x, cell.y)}px`,
        top: `${worldToScreenY(cell.x, cell.y)}px`,
        width: `${tileSize}px`,
        height: `${tileSize / 2}px`,
      }"
    />

    <div class="fog-legend">
      <span class="fog-dot fog-dot--visible" /> видно
      <span class="fog-dot fog-dot--memory" /> в памяти
      <span class="fog-dot fog-dot--unknown" /> неизвестно
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useStore } from 'vuex'
import { useFog } from '@/composables/useFog'
import { fogStats, getFlag } from '@/store/game/fog'

interface Props {
  worldToScreenX: (x: number, y: number) => number
  worldToScreenY: (x: number, y: number) => number
  tileSize: number
}

const props = defineProps<Props>()
const store = useStore()
useFog(store)

const hiddenCells = computed(() => {
  const state = store.state.game
  const fog = state.fog
  if (!fog) return []

  // Зависимость от версии пересчёта и активной нации.
  void fog.version
  void state.activeGroup

  return (state.terrain || [])
    .map((tile: { id: string, col: number, row: number, x: number, y: number }) => {
      const flag = getFlag(state, tile.col, tile.row)
      if (flag === 'visible') return null
      return { ...tile, flag }
    })
    .filter((cell: unknown) => cell !== null) as Array<{
      id: string
      col: number
      row: number
      x: number
      y: number
      flag: string
    }>
})

const stats = computed(() => {
  const state = store.state.game
  if (!state.fog) return { unknown: 0, memory: 0, visible: 0 }
  void state.fog.version
  void state.activeGroup
  return fogStats(state)
})
</script>

<style scoped lang="scss">
.fog-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1400;
}

.fog-cell {
  position: absolute;
  transform: translate(-50%, -50%) scale(1.03);
  clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%);
}

.fog-cell--unknown {
  background: #020905;
}

.fog-cell--memory {
  background: rgba(18, 44, 30, 0.42);
}

.fog-legend {
  position: absolute;
  right: 16px;
  bottom: 16px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-radius: 8px;
  background: rgba(8, 15, 11, 0.85);
  color: #dfe8df;
  font: 11px Arial, sans-serif;
}

.fog-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  margin-left: 6px;
}

.fog-dot--visible { background: #72ff72; }
.fog-dot--memory { background: #4f8f68; }
.fog-dot--unknown { background: #050d08; border: 1px solid #456; }
</style>
