<template>
  <div class="editor-grid-wrap">
    <div class="editor-grid" :style="gridStyle">
      <button
        v-for="cell in cells"
        :key="cell.key"
        type="button"
        class="editor-cell"
        :class="cellClass(cell)"
        :title="cellTitle(cell)"
        @click="handleCell(cell)"
        @contextmenu.prevent="removeCell(cell)"
      >
        <span v-if="cell.entity" class="editor-cell-icon">{{ cell.entity.icon }}</span>
        <span class="editor-cell-coord">{{ cell.col }},{{ cell.row }}</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useMapEditor } from '@/composables/useMapEditor'

const { state, cells, paintAt, removeAt } = useMapEditor()

const gridStyle = computed(() => ({
  gridTemplateColumns: `repeat(${state.size}, minmax(0, 1fr))`
}))

const cellClass = (cell) => [
  `editor-cell--${cell.terrain}`,
  cell.entity && `editor-cell--${cell.entity.kind}`,
  cell.entity && `editor-cell--group-${cell.entity.groupId}`
]

const cellTitle = (cell) =>
  `${cell.col},${cell.row}${cell.entity ? ` · ${cell.entity.label}` : ''}`

const handleCell = (cell) => paintAt(cell.col, cell.row)
const removeCell = (cell) => removeAt(cell.col, cell.row)
</script>

<style scoped lang="scss">
.editor-grid-wrap {
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: auto;
  padding: 6px;
  border-radius: 10px;
  background: rgba(0, 0, 0, 0.28);
  container-type: size;
}

.editor-grid {
  display: grid;
  gap: 3px;
  width: min(100cqw, 100cqh);
  aspect-ratio: 1;
}

.editor-cell {
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  min-width: 0;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 4px;
  cursor: pointer;
  font: inherit;
  color: #f5f8f5;
  transition: transform 80ms ease, border-color 80ms ease;
}

.editor-cell:hover {
  transform: scale(1.04);
  border-color: rgba(143, 255, 161, 0.8);
}

.editor-cell--land {
  background: #638b50;
}

.editor-cell--water {
  background: #327ba0;
}

.editor-cell--unit {
  background: #2f4a35;
}

.editor-cell--building {
  background: #4b3a2a;
}

.editor-cell--resource {
  background: #3d4a2a;
}

.editor-cell--group-1 {
  box-shadow: inset 0 0 0 2px #4f7cff;
}

.editor-cell--group-2 {
  box-shadow: inset 0 0 0 2px #ff5b54;
}

.editor-cell--group-3 {
  box-shadow: inset 0 0 0 2px #f2c94c;
}

.editor-cell--group-0 {
  box-shadow: inset 0 0 0 2px #e0b64a;
}

.editor-cell-icon {
  font-size: clamp(14px, 2.4vw, 24px);
  line-height: 1;
}

.editor-cell-coord {
  position: absolute;
  right: 2px;
  bottom: 1px;
  font-size: 8px;
  opacity: 0.55;
}
</style>