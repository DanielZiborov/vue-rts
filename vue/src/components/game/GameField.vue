<template>
  <div
    ref="gameField"
    class="game-field"
    @mousedown="handleMouseDown"
    @mousemove="selection.handleMouseMove"
    @mouseup="selection.handleMouseUp"
    @mouseleave="selection.handleMouseLeave"
    @contextmenu.prevent="commands.handleRightClick"
  >
    <div class="world" :style="worldStyle">
      <GameMap
        :tiles="tiles"
        :buildings="visibleBuildings"
        :units="visibleUnits"
        :selected-unit-ids="selectedUnitIds"
        :selected-building-id="selectedBuildingId"
        :target-position="targetPosition"
        :world-to-screen-x="worldToScreenX"
        :world-to-screen-y="worldToScreenY"
        :tile-size="TILE_SIZE"
        @select-unit="selection.selectUnit"
        @select-building="selection.selectBuilding"
      />

      <FogLayer
        :world-to-screen-x="worldToScreenX"
        :world-to-screen-y="worldToScreenY"
        :tile-size="TILE_SIZE"
      />

      <GameSelectionBox
        v-if="selection.selectionBox.value"
        :start="selection.dragStart.value"
        :current="selection.dragCurrent.value"
      />
    </div>

    <GameControls />

    <MarketPanel
      v-if="marketPopup && !result"
      :x="marketPopup.x"
      :y="marketPopup.y"
      :group-id="marketPopup.groupId"
      @close="marketPopup = null"
    />

    <button
      type="button"
      class="diplomacy-toggle"
      :class="{ active: showDiplomacy }"
      aria-label="Политика"
      :aria-expanded="showDiplomacy"
      :aria-pressed="showDiplomacy"
      @click="showDiplomacy = !showDiplomacy"
    >
      Политика
    </button>

    <DiplomacyPanel
      v-if="showDiplomacy"
      @close="showDiplomacy = false"
    />

    <GameResult
      v-if="result"
      :result="result"
      :scenario="scenario"
      @restart="startScenario"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { useStore } from 'vuex'
import DiplomacyPanel from './DiplomacyPanel.vue'
import GameControls from './GameControls.vue'
import GameMap from './GameMap.vue'
import GameResult from './GameResult.vue'
import MarketPanel from './MarketPanel.vue'
import GameSelectionBox from './GameSelectionBox.vue'
import FogLayer from './FogLayer.vue'
import { filterVisibleBuildings, filterVisibleUnits } from '@/store/game/fog'
import { useGameState } from './useGameState'
import { useGameLoop } from './useGameLoop'
import { useSelection } from './useSelection'
import { useBuildMode } from './useBuildMode'
import { useCommands } from './useCommands'
import { useAllianceAI } from '@/composables/useAllianceAI'
import { useNations } from '@/composables/useNations'

interface Position {
  x: number
  y: number
}

const TILE_SIZE = 50
const gameField = ref<HTMLElement | null>(null)
const marketPopup = ref<{ x: number, y: number, groupId: number } | null>(null)
const showDiplomacy = ref(false)
const store = useStore()
const viewport = reactive({
  width: window.innerWidth,
  height: window.innerHeight,
})
const camera = reactive({ x: 0, y: 0, speed: 500 })
const keys = new Set<string>()

const {
  tiles,
  buildings,
  units,
  selectedUnitIds,
  selectedBuildingId,
  targetPosition,
  scenario,
  result,
} = useGameState(store)

const visibleUnits = computed(() => filterVisibleUnits(store.state.game))
const visibleBuildings = computed(() => filterVisibleBuildings(store.state.game))

const worldStyle = computed(() => ({
  width: `${viewport.width}px`,
  height: `${viewport.height}px`,
}))

function worldToScreenX(worldX: number, worldY: number) {
  return viewport.width / 2 + ((worldX - camera.x) - (worldY - camera.y)) / 2
}

function worldToScreenY(worldX: number, worldY: number) {
  return viewport.height / 2 + ((worldX - camera.x) + (worldY - camera.y)) / 4
}

function screenToWorld(screenX: number, screenY: number): Position {
  const x = screenX - viewport.width / 2
  const y = screenY - viewport.height / 2

  return {
    x: camera.x + x + 2 * y,
    y: camera.y - x + 2 * y,
  }
}

function localPosition(event: MouseEvent): Position | null {
  if (!gameField.value) return null
  const rect = gameField.value.getBoundingClientRect()
  return { x: event.clientX - rect.left, y: event.clientY - rect.top }
}

function enqueue(event: Record<string, unknown>) {
  store.commit('events/enqueue', event)
}

const selection = useSelection({
  units: visibleUnits,
  selectedUnitIds,
  worldToScreenX,
  worldToScreenY,
  screenToWorld,
  localPosition,
  enqueue,
  gameField,
})

const buildMode = useBuildMode({
  store,
  localPosition,
  screenToWorld,
  enqueue,
})

function handleBuildingContextMenu(buildingId: number, event: MouseEvent) {
  const building = buildings.value.find(
    (item: { id: number, type: string, groupId: number }) =>
      item.id === buildingId,
  )
  if (
    !building ||
    building.type !== 'market' ||
    building.groupId !== store.state.game.activeGroup
  ) {
    return false
  }

  marketPopup.value = {
    x: event.clientX,
    y: event.clientY,
    groupId: building.groupId,
  }
  return true
}

const commands = useCommands({
  store,
  selectedUnitIds,
  localPosition,
  screenToWorld,
  enqueue,
  onBuildingContextMenu: handleBuildingContextMenu,
})

function handleMouseDown(event: MouseEvent) {
  marketPopup.value = null
  if (buildMode.tryBuild(event)) return
  selection.handleMouseDown(event)
}

function updateCamera(deltaTime: number) {
  let directionX = 0
  let directionY = 0

  if (keys.has('a') || keys.has('arrowleft')) directionX -= 1
  if (keys.has('d') || keys.has('arrowright')) directionX += 1
  if (keys.has('w') || keys.has('arrowup')) directionY -= 1
  if (keys.has('s') || keys.has('arrowdown')) directionY += 1
  if (directionX === 0 && directionY === 0) return

  const length = Math.hypot(directionX, directionY)
  directionX /= length
  directionY /= length
  const moveX = directionX * camera.speed * deltaTime
  const moveY = directionY * camera.speed * deltaTime
  camera.x += moveX + 2 * moveY
  camera.y += -moveX + 2 * moveY
}

const gameLoop = useGameLoop(store, updateCamera)
useNations(store)
useAllianceAI(store)

function handleKeyDown(event: KeyboardEvent) {
  const key = event.key.toLowerCase()
  if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)) {
    event.preventDefault()
    keys.add(key)
  }

  commands.handleGroupKeyDown(event)
}

function handleKeyUp(event: KeyboardEvent) {
  keys.delete(event.key.toLowerCase())
}

function handleResize() {
  viewport.width = window.innerWidth
  viewport.height = window.innerHeight
}

function startScenario(name: string) {
  enqueue({ type: 'scenario', name })
}

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown)
  window.addEventListener('keyup', handleKeyUp)
  window.addEventListener('resize', handleResize)
  gameLoop.start()
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeyDown)
  window.removeEventListener('keyup', handleKeyUp)
  window.removeEventListener('resize', handleResize)
  gameLoop.stop()
})
</script>

<style scoped lang="scss">
@use '@/assets/styles/tokens' as tokens;

.game-field {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  background: tokens.$color-ground;
  user-select: none;
}

.world {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.diplomacy-toggle {
  position: absolute;
  top: 16px;
  left: 392px;
  z-index: 2500;
  min-height: 34px;
  padding: 6px 14px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 8px;
  background: linear-gradient(145deg, rgba(24, 35, 29, 0.94), rgba(8, 15, 11, 0.92));
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
  color: #f5f8f5;
  font: 13px/1.45 Arial, sans-serif;
  cursor: pointer;
  backdrop-filter: blur(8px);
  transition: border-color 120ms ease, background-color 120ms ease;
}

.diplomacy-toggle:hover,
.diplomacy-toggle.active {
  border-color: rgba(143, 255, 161, 0.75);
  background: rgba(143, 255, 161, 0.14);
}

@media (max-width: 700px) {
  .diplomacy-toggle {
    top: 8px;
    left: auto;
    right: 8px;
  }
}
</style>
