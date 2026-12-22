<template>
  <div class="game-hud">
    <aside class="game-controls">
      <ControlsHeader
        :active-group="activeGroup"
        :is-paused="isPaused"
        @toggle-pause="togglePause"
      />

      <ControlsGroups />

      <ResourcePanel />

      <div class="hud-actions">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          type="button"
          :class="{ active: activePanel === tab.id }"
          :aria-expanded="activePanel === tab.id"
          @click="togglePanel(tab.id)"
        >
          {{ tab.label }}
        </button>
      </div>

      <span v-if="message" class="hud-message" :title="message">{{ message }}</span>
    </aside>

    <div v-if="hasSelection" class="hud-card hud-selection">
      <ControlsSelectedBuilding />
      <ControlsSelectedUnits />
      <ControlsSelfDestruct />
    </div>

    <div v-if="activePanel === 'build'" class="hud-card hud-panel">
      <button type="button" class="hud-panel-close" aria-label="Закрыть" @click="closePanel">
        ×
      </button>
      <ControlsBuild />
    </div>

    <div v-if="activePanel === 'army'" class="hud-card hud-panel">
      <button type="button" class="hud-panel-close" aria-label="Закрыть" @click="closePanel">
        ×
      </button>
      <UnitPanel />
    </div>

    <div v-if="activePanel === 'workers'" class="hud-card hud-panel">
      <button type="button" class="hud-panel-close" aria-label="Закрыть" @click="closePanel">
        ×
      </button>
      <WorkerPanel />
    </div>

    <div v-if="activePanel === 'diplomacy'" class="hud-slot-end">
      <DiplomacyPanel @close="closePanel" />
    </div>

    <div v-if="activePanel === 'saves'" class="hud-slot-end">
      <SaveLoadPanel @close="closePanel" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useStore } from 'vuex'
import ControlsBuild from './ControlsBuild.vue'
import ControlsGroups from './ControlsGroups.vue'
import ControlsHeader from './ControlsHeader.vue'
import ControlsSelectedBuilding from './ControlsSelectedBuilding.vue'
import ControlsSelectedUnits from './ControlsSelectedUnits.vue'
import ControlsSelfDestruct from './ControlsSelfDestruct.vue'
import DiplomacyPanel from './DiplomacyPanel.vue'
import ResourcePanel from './ResourcePanel.vue'
import SaveLoadPanel from './SaveLoadPanel.vue'
import WorkerPanel from './WorkerPanel.vue'
import UnitPanel from './UnitPanel.vue'
import { useEconomy } from '@/composables/useEconomy'
import { useGathering } from '@/composables/useGathering'

const tabs = [
  { id: 'build', label: 'Строительство' },
  { id: 'army', label: 'Армия' },
  { id: 'workers', label: 'Рабочие' },
  { id: 'diplomacy', label: 'Политика' },
  { id: 'saves', label: 'Сохранения' },
]

const store = useStore()
const activePanel = ref<string | null>(null)
const activeGroup = computed(() => store.state.game.activeGroup as number)
const message = computed(() =>
  store.state.game.economy?.groupMessages?.[activeGroup.value] || '',
)
const isPaused = computed(() => store.state.game.isPaused as boolean)
const selectedUnitIds = computed(() => store.state.game.selectedUnitIds as number[])
const selectedBuilding = computed(() => store.getters['game/selectedBuilding'])
const hasSelection = computed(() => selectedUnitIds.value.length > 0 || !!selectedBuilding.value)

useEconomy(store)
useGathering(store)

function togglePanel(id: string) {
  activePanel.value = activePanel.value === id ? null : id
}

function closePanel() {
  activePanel.value = null
}

function togglePause() {
  store.commit('events/enqueue', { type: 'pause' })
}
</script>

<style scoped lang="scss">
@use '@/assets/styles/tokens' as tokens;

.game-hud {
  position: absolute;
  top: 16px;
  left: 16px;
  right: 16px;
  z-index: 2500;
  display: grid;
  gap: 8px;
  justify-items: start;
  pointer-events: none;
  color: tokens.$color-white;
  font: 13px/1.45 Arial, sans-serif;
}

.game-hud > * {
  pointer-events: auto;
}

.game-controls {
  justify-self: stretch;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 10px;
  width: 100%;
  padding: 8px 10px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 12px;
  background: linear-gradient(145deg, rgba(24, 35, 29, 0.94), rgba(8, 15, 11, 0.92));
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(8px);
}

.game-controls :deep(strong),
.hud-card :deep(strong) {
  color: #b7ffc1;
  letter-spacing: 0.02em;
}

.game-hud :deep(.controls-section) {
  display: grid;
  gap: 5px;
}

.game-hud :deep(.controls-row) {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.game-controls button,
.game-controls select,
.hud-card :deep(button),
.hud-card :deep(select) {
  padding: 5px 8px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.08);
  color: #f5f8f5;
  font: inherit;
  cursor: pointer;
  transition: background-color 120ms ease, border-color 120ms ease;
}

.game-controls button:hover:not(:disabled),
.hud-card :deep(button:hover:not(:disabled)) {
  border-color: rgba(143, 255, 161, 0.75);
  background: rgba(143, 255, 161, 0.14);
}

.game-controls :deep(select option),
.hud-card :deep(select option) {
  color: #172019;
}

.game-hud :deep(.groups button) {
  flex: 1;
}

.game-controls :deep(.groups-section),
.game-controls :deep(.economy-panel) {
  display: flex;
  align-items: center;
  gap: 6px;
}

.game-controls :deep(.groups-section .controls-row) {
  width: auto;
}

.hud-card :deep(small) {
  color: #d3d9d2;
  font-size: 11px;
}

.game-controls button.active,
.hud-card :deep(button.active) {
  border-color: tokens.$color-selection;
  background: rgba(114, 255, 114, 0.16);
}

.game-controls button:disabled,
.hud-card :deep(button:disabled) {
  cursor: not-allowed;
  opacity: 0.5;
}

.hud-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.hud-message {
  flex: 1 1 140px;
  min-width: 0;
  overflow: hidden;
  color: #d3d9d2;
  font-size: 11px;
  text-align: right;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.hud-card {
  padding: 10px 12px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 12px;
  background: linear-gradient(145deg, rgba(24, 35, 29, 0.94), rgba(8, 15, 11, 0.92));
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(8px);
}

.hud-panel {
  position: relative;
  width: min(380px, 100%);
}

.game-hud .hud-panel-close {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 26px;
  height: 26px;
  padding: 0;
  font-size: 16px;
  line-height: 1;
}

.hud-selection {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 14px;
  width: fit-content;
  max-width: 100%;
}

.hud-selection :deep(.controls-section) {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 10px;
}

.hud-selection :deep(.controls-section > strong) {
  display: none;
}

.hud-selection :deep(.storage-contents) {
  margin: 0;
}

.hud-slot-end {
  justify-self: end;
  max-width: 100%;
}

@media (max-width: 700px) {
  .game-hud {
    top: 8px;
    left: 8px;
    right: 8px;
  }

  .game-controls {
    padding: 8px;
  }

  .hud-panel {
    width: 100%;
  }
}
</style>

